from fastapi import FastAPI, APIRouter, HTTPException, Depends
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone
from passlib.context import CryptContext
from jose import JWTError, jwt
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
import re

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Security setup
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
SECRET_KEY = os.environ.get("SECRET_KEY", "heelhook-secret-key-change-in-production")
ALGORITHM = "HS256"
security = HTTPBearer()

# Create the main app
app = FastAPI(title="HeelHook API", description="Premium Motorcycle Heel Support")
api_router = APIRouter(prefix="/api")

# Models
class ProductVariant(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str  # "Chrome" or "Black Chrome"
    price: float
    sku: str
    stock_quantity: int
    image_url: str

class Product(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    description: str
    long_description: str
    category: str
    variants: List[ProductVariant]
    features: List[str]
    specifications: dict
    made_in_usa: bool = True
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class CartItem(BaseModel):
    product_id: str
    variant_id: str
    quantity: int = 1
    price: float

class Cart(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: Optional[str] = None
    session_id: str
    items: List[CartItem] = []
    total_amount: float = 0.0
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class User(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: EmailStr
    first_name: str
    last_name: str
    phone: Optional[str] = None
    is_veteran: bool = False
    veteran_verified: bool = False
    motorcycle_groups: List[str] = []
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class UserCreate(BaseModel):
    email: EmailStr
    password: str
    first_name: str
    last_name: str
    phone: Optional[str] = None
    is_veteran: bool = False

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class VeteranApplication(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    military_branch: str
    service_years: str
    discharge_type: str
    verification_document: Optional[str] = None
    status: str = "pending"  # pending, approved, denied
    submitted_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class GroupApplication(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    group_name: str
    contact_person: str
    email: EmailStr
    phone: str
    group_size: int
    group_type: str  # "motorcycle club", "riding group", "dealer", "other"
    description: str
    website: Optional[str] = None
    requested_discount: Optional[float] = None
    status: str = "pending"
    submitted_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

# Helper functions
def hash_password(password: str) -> str:
    return pwd_context.hash(password)

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)

def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.now(timezone.utc).timestamp() + (24 * 60 * 60)  # 24 hours
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    try:
        payload = jwt.decode(credentials.credentials, SECRET_KEY, algorithms=[ALGORITHM])
        user_id: str = payload.get("sub")
        if user_id is None:
            raise HTTPException(status_code=401, detail="Invalid authentication credentials")
    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid authentication credentials")
    
    user = await db.users.find_one({"id": user_id}, {"_id": 0})
    if user is None:
        raise HTTPException(status_code=404, detail="User not found")
    return User(**user)

# Shopify Integration
# Note: Using requests library for Shopify API calls instead of shopify library
# due to Python 3 compatibility issues with shopify package
import httpx
from datetime import timedelta

# Shopify configuration
SHOPIFY_API_KEY = os.environ.get("SHOPIFY_API_KEY")
SHOPIFY_SECRET_KEY = os.environ.get("SHOPIFY_SECRET_KEY") 
SHOPIFY_STORE_URL = os.environ.get("SHOPIFY_STORE_URL")
SHOPIFY_API_VERSION = os.environ.get("SHOPIFY_API_VERSION", "2024-01")
SHOPIFY_ACCESS_TOKEN = os.environ.get("SHOPIFY_ACCESS_TOKEN")

def get_shopify_headers():
    """Get Shopify API headers"""
    if not SHOPIFY_ACCESS_TOKEN:
        raise HTTPException(status_code=500, detail="Shopify access token not configured")
    
    return {
        "X-Shopify-Access-Token": SHOPIFY_ACCESS_TOKEN,
        "Content-Type": "application/json"
    }

def get_shopify_api_url(endpoint: str) -> str:
    """Build Shopify API URL"""
    return f"https://{SHOPIFY_STORE_URL}/admin/api/{SHOPIFY_API_VERSION}/{endpoint}"

# Routes
@api_router.get("/")
async def root():
    return {"message": "Welcome to HeelHook API - Premium Motorcycle Heel Support"}

# Product routes
@api_router.get("/products", response_model=List[Product])
async def get_products():
    products = await db.products.find({}, {"_id": 0}).to_list(100)
    return [Product(**product) for product in products]

@api_router.get("/products/{product_id}", response_model=Product)
async def get_product(product_id: str):
    product = await db.products.find_one({"id": product_id}, {"_id": 0})
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    return Product(**product)

# Auth routes
@api_router.post("/auth/register")
async def register(user_data: UserCreate):
    # Check if user exists
    existing_user = await db.users.find_one({"email": user_data.email})
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Create user
    hashed_password = hash_password(user_data.password)
    user = User(
        email=user_data.email,
        first_name=user_data.first_name,
        last_name=user_data.last_name,
        phone=user_data.phone,
        is_veteran=user_data.is_veteran
    )
    
    user_doc = user.model_dump()
    user_doc['password'] = hashed_password
    user_doc['created_at'] = user_doc['created_at'].isoformat()
    
    await db.users.insert_one(user_doc)
    
    # Create token
    access_token = create_access_token(data={"sub": user.id})
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": user
    }

@api_router.post("/auth/login")
async def login(login_data: UserLogin):
    user = await db.users.find_one({"email": login_data.email}, {"_id": 0})
    if not user or not verify_password(login_data.password, user['password']):
        raise HTTPException(status_code=401, detail="Incorrect email or password")
    
    access_token = create_access_token(data={"sub": user['id']})
    user_obj = User(**user)
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": user_obj
    }

# Cart routes
@api_router.get("/cart/{session_id}", response_model=Cart)
async def get_cart(session_id: str):
    cart = await db.carts.find_one({"session_id": session_id}, {"_id": 0})
    if not cart:
        # Create empty cart
        new_cart = Cart(session_id=session_id)
        cart_doc = new_cart.model_dump()
        cart_doc['created_at'] = cart_doc['created_at'].isoformat()
        cart_doc['updated_at'] = cart_doc['updated_at'].isoformat()
        await db.carts.insert_one(cart_doc)
        return new_cart
    return Cart(**cart)

@api_router.post("/cart/{session_id}/add")
async def add_to_cart(session_id: str, item: CartItem):
    cart = await db.carts.find_one({"session_id": session_id})
    
    if not cart:
        cart = Cart(session_id=session_id)
        cart_doc = cart.model_dump()
        cart_doc['created_at'] = cart_doc['created_at'].isoformat()
        cart_doc['updated_at'] = cart_doc['updated_at'].isoformat()
        await db.carts.insert_one(cart_doc)
    else:
        cart = Cart(**cart)
    
    # Add or update item
    existing_item = None
    for i, cart_item in enumerate(cart.items):
        if cart_item.product_id == item.product_id and cart_item.variant_id == item.variant_id:
            existing_item = i
            break
    
    if existing_item is not None:
        cart.items[existing_item].quantity += item.quantity
    else:
        cart.items.append(item)
    
    # Update total
    cart.total_amount = sum(item.price * item.quantity for item in cart.items)
    cart.updated_at = datetime.now(timezone.utc)
    
    # Save to database
    cart_doc = cart.model_dump()
    cart_doc['updated_at'] = cart_doc['updated_at'].isoformat()
    await db.carts.replace_one({"session_id": session_id}, cart_doc, upsert=True)
    
    return {"message": "Item added to cart", "cart": cart}

# Veterans application
@api_router.post("/veterans/apply")
async def apply_veteran_discount(application: VeteranApplication, current_user: User = Depends(get_current_user)):
    application.user_id = current_user.id
    app_doc = application.model_dump()
    app_doc['submitted_at'] = app_doc['submitted_at'].isoformat()
    
    await db.veteran_applications.insert_one(app_doc)
    return {"message": "Veteran discount application submitted successfully"}

# Group application
@api_router.post("/groups/apply")
async def apply_group_discount(application: GroupApplication):
    app_doc = application.model_dump()
    app_doc['submitted_at'] = app_doc['submitted_at'].isoformat()
    
    await db.group_applications.insert_one(app_doc)
    return {"message": "Group discount application submitted successfully"}

# Shopify integration routes
@api_router.get("/shopify/products")
async def get_shopify_products():
    """Sync products from Shopify store"""
    try:
        headers = get_shopify_headers()
        url = get_shopify_api_url("products.json?limit=250")
        
        async with httpx.AsyncClient() as client:
            response = await client.get(url, headers=headers, timeout=30.0)
            response.raise_for_status()
            data = response.json()
        
        shopify_products = data.get("products", [])
        synced_products = []
        
        for shopify_product in shopify_products:
            # Transform Shopify product to our format
            variants = []
            for variant in shopify_product.get("variants", []):
                # Get first image or product image
                image_url = ""
                if shopify_product.get("images"):
                    image_url = shopify_product["images"][0].get("src", "")
                
                variants.append(ProductVariant(
                    id=str(variant["id"]),
                    name=variant.get("title") or variant.get("option1") or "Default",
                    price=float(variant.get("price", 0)),  
                    sku=variant.get("sku") or f"HH-{variant['id']}",
                    stock_quantity=variant.get("inventory_quantity", 0),
                    image_url=image_url
                ))
            
            product = Product(
                id=str(shopify_product["id"]),
                name=shopify_product["title"],
                description=shopify_product.get("body_html", "HeelHook motorcycle accessory"),
                long_description=shopify_product.get("body_html", "Premium HeelHook product for motorcycle comfort"),
                category=shopify_product.get("product_type", "motorcycle_accessories"),
                variants=variants,
                features=[
                    "Synced from Shopify",
                    "Real-time inventory",
                    "Professional quality"
                ],
                specifications={
                    "vendor": shopify_product.get("vendor", "HeelHook"),
                    "product_type": shopify_product.get("product_type", ""),
                    "shopify_id": str(shopify_product["id"])
                }
            )
            
            # Store in MongoDB
            product_doc = product.model_dump()
            product_doc['created_at'] = product_doc['created_at'].isoformat()
            
            await db.products.replace_one(
                {"id": product.id},
                product_doc,
                upsert=True
            )
            
            synced_products.append(product)
        
        return {
            "message": f"Successfully synced {len(synced_products)} products from Shopify",
            "products": synced_products
        }
        
    except Exception as e:
        logger.error(f"Shopify sync error: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Failed to sync Shopify products: {str(e)}")

@api_router.get("/shopify/store-info")
async def get_shopify_store_info():
    """Get Shopify store information"""
    try:
        headers = get_shopify_headers()
        url = get_shopify_api_url("shop.json")
        
        async with httpx.AsyncClient() as client:
            response = await client.get(url, headers=headers, timeout=30.0)
            response.raise_for_status()
            data = response.json()
        
        shop = data.get("shop", {})
        
        return {
            "shop_name": shop.get("name"),
            "domain": shop.get("domain"),
            "email": shop.get("email"),
            "currency": shop.get("currency"),
            "timezone": shop.get("timezone"),
            "plan_name": shop.get("plan_name")
        }
    except Exception as e:
        logger.error(f"Shopify store info error: {str(e)}")  
        raise HTTPException(status_code=500, detail=f"Failed to get store info: {str(e)}")

# Initialize sample data
@api_router.post("/init-data")
async def initialize_sample_data():
    # Try to sync from Shopify first
    if SHOPIFY_ACCESS_TOKEN:
        try:
            await get_shopify_products()
            return {"message": "Products synced from Shopify successfully"}
        except Exception as e:
            logger.warning(f"Shopify sync failed, using sample data: {str(e)}")
    
    # Fallback to sample data if Shopify sync fails
    existing_products = await db.products.count_documents({})
    if existing_products > 0:
        return {"message": "Sample data already exists"}
    
    # Create HeelHook products
    heelhook_product = Product(
        name="HeelHook Pro",
        description="Premium motorcycle heel support engineered for the long haul",
        long_description="The HeelHook Pro provides ergonomic relief, reducing heel, knee and back fatigue on long rides. Made from premium materials with a lifetime warranty. Compatible with most motorcycle footpegs and floorboards.",
        category="motorcycle_accessories",
        variants=[
            ProductVariant(
                name="Chrome",
                price=89.99,
                sku="HH-PRO-CHR",
                stock_quantity=50,
                image_url="https://images.unsplash.com/photo-1704747178164-683814546c73?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwxfHxjaHJvbWUlMjBtb3RvcmN5Y2xlfGVufDB8fHx8MTc2MDIxODU4N3ww&ixlib=rb-4.1.0&q=85"
            ),
            ProductVariant(
                name="Black Chrome",
                price=94.99,
                sku="HH-PRO-BLK",
                stock_quantity=30,
                image_url="https://images.unsplash.com/photo-1691995456307-053d6c227492?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwyfHhjaHJvbWUlMjBtb3RvcmN5Y2xlfGVufDB8fHx8MTc2MDIxODU4N3ww&ixlib=rb-4.1.0&q=85"
            )
        ],
        features=[
            "Ergonomic heel support design",
            "Reduces fatigue on long rides",
            "Premium materials and construction",
            "Easy installation - no tools required",
            "Compatible with most motorcycles",
            "Lifetime warranty",
            "Made in USA"
        ],
        specifications={
            "material": "Aircraft-grade aluminum",
            "weight": "1.2 lbs",
            "dimensions": "4.5\" x 3.2\" x 1.8\"",
            "compatibility": "Universal fit for most motorcycles",
            "installation": "Tool-free installation",
            "warranty": "Lifetime warranty"
        }
    )
    
    product_doc = heelhook_product.model_dump()
    product_doc['created_at'] = product_doc['created_at'].isoformat()
    
    await db.products.insert_one(product_doc)
    
    return {"message": "Sample data initialized successfully"}

# Include router
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()