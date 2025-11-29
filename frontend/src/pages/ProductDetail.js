import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  CheckCircle, Star, ArrowLeft, ShoppingCart, Shield, 
  Truck, Award, Package, ChevronRight, Info, Zap 
} from 'lucide-react';
import axios from 'axios';
import { useCart } from '../App';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ProductDetail = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('features');
  const [mainImage, setMainImage] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(`${API}/products/${productId}`);
        const productData = response.data;
        setProduct(productData);
        
        // Set default variant and image
        if (productData.variants.length > 0) {
          setSelectedVariant(productData.variants[0]);
          setMainImage(productData.variants[0].image_url);
        }
      } catch (error) {
        console.error('Error fetching product:', error);
        toast.error('Failed to load product');
        setTimeout(() => navigate('/products'), 2000);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productId, navigate]);

  const handleVariantChange = (variant) => {
    setSelectedVariant(variant);
    setMainImage(variant.image_url);
  };

  const handleAddToCart = async () => {
    if (!selectedVariant) {
      toast.error('Please select a variant');
      return;
    }

    if (selectedVariant.stock_quantity === 0) {
      toast.error('This variant is out of stock');
      return;
    }

    try {
      await addToCart(product.id, selectedVariant.id, quantity, selectedVariant.price);
    } catch (error) {
      console.error('Failed to add to cart:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="hh-glass p-8 rounded-2xl">
          <div className="flex items-center gap-3">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-american-orange"></div>
            <div className="text-chrome font-medium">Loading product...</div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="hh-glass p-8 rounded-2xl text-center">
          <h2 className="text-2xl font-bold text-chrome mb-4">Product Not Found</h2>
          <Link to="/products" className="hh-btn">
            <ArrowLeft size={18} />
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <section className="hh-container py-6 border-b border-industrial-steel">
        <div className="flex items-center gap-2 text-sm text-text-subtle">
          <Link to="/" className="hover:text-american-orange transition-colors">Home</Link>
          <ChevronRight size={16} />
          <Link to="/products" className="hover:text-american-orange transition-colors">Products</Link>
          <ChevronRight size={16} />
          <span className="text-white">{product.name}</span>
        </div>
      </section>

      {/* Main Product Section */}
      <section className="hh-container py-12">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="hh-glass rounded-2xl overflow-hidden aspect-square bg-gunmetal-black group">
              <img
                src={mainImage}
                alt={`${product.name} - ${selectedVariant?.name}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.made_in_usa && (
                  <div className="hh-chip hh-chip-success backdrop-blur-md">
                    <Award size={14} />
                    <span>Made in USA</span>
                  </div>
                )}
              </div>
            </div>

            {/* Thumbnail Gallery */}
            <div className="grid grid-cols-4 gap-3">
              {product.variants.map((variant) => (
                <button
                  key={variant.id}
                  onClick={() => handleVariantChange(variant)}
                  className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                    selectedVariant?.id === variant.id
                      ? 'border-american-orange'
                      : 'border-industrial-steel hover:border-matte-silver'
                  }`}
                >
                  <img
                    src={variant.image_url}
                    alt={variant.name}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>

            {/* Trust Indicators */}
            <div className="hh-glass p-6 rounded-xl">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Shield size={20} className="text-american-orange" />
                  <div>
                    <div className="font-semibold text-white">Lifetime Warranty</div>
                    <div className="text-text-subtle">Guaranteed forever</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Truck size={20} className="text-american-orange" />
                  <div>
                    <div className="font-semibold text-white">Free Shipping</div>
                    <div className="text-text-subtle">Orders over $75</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Award size={20} className="text-american-orange" />
                  <div>
                    <div className="font-semibold text-white">Made in USA</div>
                    <div className="text-text-subtle">Premium quality</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Package size={20} className="text-american-orange" />
                  <div>
                    <div className="font-semibold text-white">Easy Returns</div>
                    <div className="text-text-subtle">30-day guarantee</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="space-y-6">
            {/* Product Name & Description */}
            <div>
              <h1 className="display-font text-4xl md:text-5xl mb-4">{product.name}</h1>
              <p className="text-lg text-text-primary leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Price */}
            <div className="hh-glass p-6 rounded-xl">
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-bold text-american-orange">
                  ${selectedVariant?.price}
                </span>
                <span className="text-text-subtle line-through text-xl">
                  ${(selectedVariant?.price * 1.2).toFixed(2)}
                </span>
                <span className="hh-chip hh-chip-success text-xs">
                  Save 20%
                </span>
              </div>
            </div>

            {/* Variant Selector */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                <Zap size={18} className="text-american-orange" />
                Select Finish
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {product.variants.map((variant) => (
                  <button
                    key={variant.id}
                    onClick={() => handleVariantChange(variant)}
                    className={`p-4 rounded-xl border-2 transition-all text-left ${
                      selectedVariant?.id === variant.id
                        ? 'border-american-orange bg-american-orange bg-opacity-10'
                        : 'border-steel-blue-tint hover:border-matte-silver'
                    }`}
                  >
                    <div className="font-semibold text-white text-lg">
                      {variant.name}
                    </div>
                    <div className="text-2xl font-bold text-american-orange mt-1">
                      ${variant.price}
                    </div>
                    <div className="text-xs text-text-subtle mt-1">
                      SKU: {variant.sku}
                    </div>
                    {variant.stock_quantity > 0 ? (
                      <div className="text-xs text-green-400 mt-1">
                        ✓ In Stock ({variant.stock_quantity} available)
                      </div>
                    ) : (
                      <div className="text-xs text-red-400 mt-1">
                        Out of Stock
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selector */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-3">Quantity</h3>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-12 rounded-lg border border-steel-blue-tint hover:border-matte-silver flex items-center justify-center text-xl font-bold"
                >
                  −
                </button>
                <input
                  type="number"
                  min="1"
                  max={selectedVariant?.stock_quantity || 1}
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-20 h-12 text-center text-xl font-bold hh-input"
                />
                <button
                  onClick={() => setQuantity(Math.min(selectedVariant?.stock_quantity || 1, quantity + 1))}
                  className="w-12 h-12 rounded-lg border border-steel-blue-tint hover:border-matte-silver flex items-center justify-center text-xl font-bold"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <div className="space-y-3">
              <button
                onClick={handleAddToCart}
                disabled={!selectedVariant || selectedVariant.stock_quantity === 0}
                className={`hh-btn w-full justify-center text-lg py-4 ${
                  !selectedVariant || selectedVariant.stock_quantity === 0
                    ? 'opacity-50 cursor-not-allowed'
                    : ''
                }`}
              >
                <ShoppingCart size={20} />
                {selectedVariant?.stock_quantity === 0 
                  ? 'Out of Stock' 
                  : `Add to Cart - $${(selectedVariant?.price * quantity).toFixed(2)}`
                }
              </button>
              
              <Link
                to="/products"
                className="hh-btn-ghost w-full justify-center text-center py-3 flex items-center"
              >
                <ArrowLeft size={18} />
                Continue Shopping
              </Link>
            </div>

            {/* Special Offers */}
            <div className="hh-glass p-6 rounded-xl space-y-3">
              <div className="flex items-start gap-3">
                <Info size={20} className="text-american-orange mt-0.5" />
                <div className="text-sm">
                  <div className="font-semibold text-white mb-1">Special Discounts Available</div>
                  <div className="text-text-subtle space-y-1">
                    <div>🎖️ <Link to="/veterans" className="text-american-orange hover:underline">Veterans save 15%</Link></div>
                    <div>🏍️ <Link to="/groups" className="text-american-orange hover:underline">Motorcycle clubs get group discounts</Link></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs Section */}
      <section className="hh-container py-12">
        <div className="hh-glass rounded-2xl overflow-hidden">
          {/* Tab Headers */}
          <div className="flex border-b border-industrial-steel">
            <button
              onClick={() => setActiveTab('features')}
              className={`flex-1 py-4 px-6 font-semibold text-lg transition-colors ${
                activeTab === 'features'
                  ? 'bg-american-orange bg-opacity-10 text-american-orange border-b-2 border-american-orange'
                  : 'text-text-subtle hover:text-white'
              }`}
            >
              Features & Benefits
            </button>
            <button
              onClick={() => setActiveTab('specs')}
              className={`flex-1 py-4 px-6 font-semibold text-lg transition-colors ${
                activeTab === 'specs'
                  ? 'bg-american-orange bg-opacity-10 text-american-orange border-b-2 border-american-orange'
                  : 'text-text-subtle hover:text-white'
              }`}
            >
              Specifications
            </button>
            <button
              onClick={() => setActiveTab('description')}
              className={`flex-1 py-4 px-6 font-semibold text-lg transition-colors ${
                activeTab === 'description'
                  ? 'bg-american-orange bg-opacity-10 text-american-orange border-b-2 border-american-orange'
                  : 'text-text-subtle hover:text-white'
              }`}
            >
              Description
            </button>
          </div>

          {/* Tab Content */}
          <div className="p-8">
            {activeTab === 'features' && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-white mb-6">Key Features</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {product.features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle size={24} className="text-american-orange mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-text-primary text-lg">{feature}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'specs' && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-white mb-6">Technical Specifications</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key} className="flex justify-between items-center border-b border-industrial-steel pb-3">
                      <span className="text-text-subtle capitalize">{key.replace('_', ' ')}</span>
                      <span className="text-white font-semibold">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'description' && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-white mb-6">Product Description</h2>
                <div className="text-text-primary text-lg leading-relaxed space-y-4">
                  <p>{product.long_description}</p>
                  
                  <div className="mt-6 p-6 bg-american-orange bg-opacity-10 border border-american-orange rounded-xl">
                    <h3 className="text-xl font-bold text-american-orange mb-3">Why Choose HeelHook?</h3>
                    <p className="text-text-primary">
                      Every HeelHook product is engineered with precision and manufactured in the USA 
                      using premium materials. We stand behind our products with a lifetime warranty 
                      because we know they're built to last. Join thousands of riders who have 
                      discovered the difference HeelHook makes on every ride.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Related Products / CTA */}
      <section className="hh-container py-12">
        <div className="hh-metallic-gradient rounded-2xl p-12 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Transform Your Ride?
          </h2>
          <p className="text-xl text-text-primary mb-8 max-w-2xl mx-auto">
            Experience the HeelHook difference. Premium comfort, unmatched durability, 
            backed by our lifetime warranty.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/veterans" className="hh-btn">
              🎖️ Veterans Save 15%
            </Link>
            <Link to="/groups" className="hh-btn">
              🏍️ Group Discounts
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;