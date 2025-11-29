# HeelHook Products Page - Shopify Integration Guide

## 🎯 Quick Overview
This guide contains everything you need to integrate the HeelHook Products page with your Shopify store. The React app is fully built and working - it just needs product data from your Shopify store.

---

## ✅ What's Already Built & Working

### Frontend (React Application)
- ✅ **Premium UI/UX** with HeelHook brand styling
- ✅ **Product Grid Display** (2-column responsive layout)
- ✅ **Variant Selection** (Chrome vs Black Chrome finishes)
- ✅ **Add to Cart** functionality
- ✅ **Sort & Filter** capabilities
- ✅ **Mobile Responsive** design
- ✅ **Trust Indicators** (Made in USA, Lifetime Warranty, Free Shipping)
- ✅ **Stock Status** badges
- ✅ **Dynamic Pricing** based on selected variant

### Backend (FastAPI + MongoDB)
- ✅ **REST API** for products
- ✅ **Cart Management** system
- ✅ **Shopify Integration Ready** (just needs your Admin API Token)
- ✅ **Product Sync** endpoint
- ✅ **Database** storage with MongoDB

---

## 🔑 What You Need to Provide

### 1. Shopify Admin API Access Token
**This is the ONLY thing blocking the integration.**

**Where to find it:**
1. Log into your Shopify Admin: https://1kqjd8-pk.myshopify.com/admin
2. Go to **Settings** (bottom left)
3. Click **Apps and sales channels**
4. Click **Develop apps**
5. Select your app (or create new custom app if needed)
6. Click **API credentials** tab
7. Under "Admin API access token", click **Reveal token once**
8. Copy the token (starts with `shpat_`)

**⚠️ Important:** Save this token immediately - Shopify only shows it once!

Once you have it, the backend will automatically sync all your Shopify products.

---

## 🛒 Setting Up Products in Shopify

### Product Structure
Each product should have:

#### Basic Information
- **Title:** "HeelHook Pro" (or your product name)
- **Description:** Rich text with product details and benefits
- **Product Type:** "Motorcycle Accessories"
- **Vendor:** "HeelHook USA"
- **Tags:** `motorcycle`, `comfort`, `premium`, `made-in-usa`

#### Variants (Finish Options)
Set up variants with **Option Name: "Finish"**

**Example Variants:**
1. **Chrome Finish**
   - SKU: `HH-PRO-CHR`
   - Price: $89.99
   - Inventory: 50 units
   - Weight: 1.2 lbs

2. **Black Chrome Finish**
   - SKU: `HH-PRO-BLK`
   - Price: $94.99
   - Inventory: 30 units
   - Weight: 1.2 lbs

#### Images
- Upload **square images** (1:1 aspect ratio, 2000x2000px minimum)
- Use high-quality product photography
- Add multiple angles if available
- Each variant can have its own image

### Product Features to Include
In the product description (you can use HTML):
```html
<ul>
  <li>Ergonomic heel support design</li>
  <li>Reduces fatigue on long rides</li>
  <li>Premium materials and construction</li>
  <li>Easy installation - no tools required</li>
  <li>Compatible with most motorcycles</li>
  <li>Lifetime warranty</li>
  <li>Made in USA</li>
</ul>
```

---

## 📊 How the Sync Works

### Automatic Product Sync
Once you provide the Admin API Token:

1. **Backend calls:** `GET /api/shopify/products`
2. **System fetches:** All products from your Shopify store
3. **Transforms data:** Converts Shopify format to HeelHook format
4. **Stores in DB:** Saves to MongoDB for fast access
5. **Frontend displays:** Products appear on the React app

### Data Mapping
```
Shopify Field → HeelHook Field
─────────────────────────────────
title → name
body_html → description
product_type → category
variants → variants array
  ├─ title → variant name
  ├─ price → variant price
  ├─ sku → variant SKU
  ├─ inventory_quantity → stock_quantity
  └─ image → image_url
```

---

## 🎨 SKU Naming Convention

We recommend using this format for consistency:

**Format:** `HH-[PRODUCT]-[FINISH]`

**Examples:**
- `HH-PRO-CHR` → HeelHook Pro, Chrome
- `HH-PRO-BLK` → HeelHook Pro, Black Chrome
- `HH-LTE-CHR` → HeelHook Lite, Chrome (for future products)

**Benefits:**
- Easy inventory management
- Clear product identification
- Scalable for new products
- Professional appearance

---

## 🔄 Real-Time Updates (Optional)

### Shopify Webhooks
For real-time inventory and product updates, set up these webhooks:

**In Shopify Admin → Settings → Notifications → Webhooks:**

1. **Product Updates**
   - Event: `products/update`
   - URL: `https://your-domain.com/api/webhooks/shopify/product-update`

2. **Inventory Changes**
   - Event: `inventory_levels/update`
   - URL: `https://your-domain.com/api/webhooks/shopify/inventory-update`

3. **Product Creation**
   - Event: `products/create`
   - URL: `https://your-domain.com/api/webhooks/shopify/product-create`

*(Note: Webhook endpoints are not yet implemented but can be added if you need real-time sync)*

---

## 💰 Pricing & Discounts

### Current Pricing Structure
- **Chrome Finish:** $89.99
- **Black Chrome Finish:** $94.99

### Discount Codes to Create in Shopify
1. **VETERAN15**
   - Type: Percentage
   - Value: 15% off
   - Usage: For verified veterans

2. **GROUPBUY**
   - Type: Bulk discount
   - Value: Custom (based on order size)
   - Usage: For motorcycle clubs/groups

### Free Shipping Threshold
- Set up free shipping for orders **$75+**
- Configure in: Shopify Admin → Settings → Shipping and delivery

---

## 📸 Image Requirements

### Product Photography Guidelines

**Dimensions:**
- Minimum: 2000 x 2000 pixels
- Recommended: 2400 x 2400 pixels
- Format: JPG or PNG
- Max file size: 20MB per image

**Style:**
- Square aspect ratio (1:1)
- Clean, professional background
- Good lighting (avoid harsh shadows)
- Multiple angles (front, side, installed)
- Both finish options photographed

**Suggested Shots:**
1. Product alone on neutral background
2. Product installed on motorcycle footpeg
3. Close-up of finish detail
4. Side profile view
5. Packaging shot (optional)

---

## 🧪 Testing the Integration

### Step-by-Step Test Process

1. **Provide Admin API Token** to the development team
2. **Backend syncs** products from Shopify
3. **Verify products appear** on Products page
4. **Test variant selection:**
   - Click different finishes
   - Verify price updates
   - Verify image changes
5. **Test Add to Cart:**
   - Click "Add to Cart"
   - Verify toast notification
   - Check cart icon updates
6. **Test sorting:**
   - Sort by price (low to high)
   - Sort by price (high to low)
7. **Test responsive design:**
   - View on mobile device
   - Verify layout adapts

### What to Check
- ✅ All products display correctly
- ✅ Images load properly
- ✅ Prices match Shopify
- ✅ Stock quantities accurate
- ✅ SKUs display correctly
- ✅ Add to Cart works
- ✅ Variant selection updates price/image
- ✅ Made in USA badge shows
- ✅ Stock status correct

---

## 🚨 Troubleshooting

### Products Not Showing
**Check:**
1. Admin API Token is correct (starts with `shpat_`)
2. Token has `read_products` permission
3. Products are published in Shopify
4. Backend sync endpoint was called: `GET /api/shopify/products`

### Images Not Loading
**Check:**
1. Images uploaded to Shopify
2. Image URLs are public (not password-protected)
3. Images are in supported format (JPG, PNG, WEBP)

### Variant Selection Not Working
**Check:**
1. Product has multiple variants in Shopify
2. Variants have different prices/SKUs
3. Each variant has unique ID

### Out of Stock Shows Wrong
**Check:**
1. Inventory tracking enabled in Shopify
2. Stock quantities set correctly
3. Sync recently run to get latest inventory

---

## 📱 Mobile Experience

The Products page is fully responsive:

**Mobile (< 768px):**
- Single column product grid
- Stacked variant buttons
- Full-width action buttons
- Touch-optimized buttons (44px min height)
- Readable font sizes

**Tablet (768px - 1023px):**
- 1-2 column grid
- Balanced layout
- Easy thumb navigation

**Desktop (1024px+):**
- 2 column grid
- Hover effects
- Premium visual effects

---

## 🎨 Brand Consistency

### Design Elements Used
- **Fonts:** Saira Condensed (headings), Inter (body)
- **Colors:**
  - Gunmetal Black: #1A1A1A (background)
  - American Orange: #FF6A00 (accents)
  - Matte Silver: #D1D1D1 (borders)
- **Effects:**
  - Glass morphism panels
  - Metallic gradients
  - Smooth hover animations
  - Premium badge styling

### Matching Other Pages
The Products page design matches your homepage:
- Same header/footer
- Consistent button styles
- Identical color scheme
- Matching typography
- Unified glass morphism effects

---

## 🔐 Security Notes

### API Token Security
- **Never** commit the Admin API Token to Git
- Store in environment variables only
- Rotate token if ever exposed
- Use minimum required permissions

### Permissions Required
Your Shopify app needs:
- ✅ `read_products` - To fetch product data
- ✅ `read_inventory` - To get stock levels
- ⚠️ `write_orders` - Only if handling checkout (optional)

---

## 📈 Next Steps After Integration

### Immediate
1. Provide Admin API Token
2. Verify product sync works
3. Test all functionality
4. Upload high-quality images to Shopify
5. Set up discount codes
6. Configure shipping rates

### Short-term
1. Add more product variants (if needed)
2. Create product collections
3. Set up abandoned cart recovery
4. Configure email notifications
5. Add customer reviews (optional)

### Future Enhancements
1. Product quick view modal
2. Wishlist functionality
3. Product comparison feature
4. Size/fit guide
5. AR preview (augmented reality)
6. Stock notification signup

---

## 📞 Support

### Common Questions

**Q: Can I edit product info in the React app?**
A: No, all product data comes from Shopify. Edit in Shopify Admin and re-sync.

**Q: How often does data sync?**
A: Currently manual. Call sync endpoint or set up webhooks for real-time.

**Q: Can I have more than 2 variants?**
A: Yes! The system supports unlimited variants per product.

**Q: Will this work with my existing Shopify theme?**
A: This is a separate React app. It can coexist with your Shopify store.

**Q: Can customers checkout on the React app?**
A: Cart is stored, but checkout redirects to Shopify Checkout for payment processing.

**Q: What about taxes and shipping calculations?**
A: Handled by Shopify during checkout process.

---

## 📝 Checklist for Launch

### Pre-Launch
- [ ] Admin API Token provided
- [ ] Products synced successfully
- [ ] High-quality images uploaded
- [ ] Product descriptions written
- [ ] SKUs configured
- [ ] Inventory quantities set
- [ ] Discount codes created
- [ ] Shipping rates configured
- [ ] Tax settings verified
- [ ] All pages tested (mobile + desktop)

### Launch Day
- [ ] Final product sync
- [ ] Test checkout flow end-to-end
- [ ] Verify analytics tracking
- [ ] Check error monitoring
- [ ] Test email notifications
- [ ] Announce to customers

### Post-Launch
- [ ] Monitor orders daily
- [ ] Check inventory levels
- [ ] Respond to customer inquiries
- [ ] Gather user feedback
- [ ] Plan improvements

---

## 📊 Current System Status

### ✅ Working
- React frontend fully functional
- Product display with variants
- Cart system
- Sort/filter
- Responsive design
- Backend API
- Database storage

### ⏳ Pending
- Shopify Admin API Token (from you)
- High-quality product images (upload to Shopify)
- Shopify discount codes setup
- Shipping configuration

### 🔮 Future
- Real-time webhooks
- Product reviews
- Wishlist feature
- Advanced filtering
- Product recommendations

---

## 🎉 Summary

**You have a fully-functional, premium-looking Products page that's ready to connect to Shopify!**

**To activate:**
1. Get your Shopify Admin API Access Token (`shpat_...`)
2. Provide it to the development team
3. System automatically syncs your products
4. Upload great product photos to Shopify
5. Test everything
6. Launch!

**The page features:**
- Professional HeelHook branding
- Intuitive variant selection
- Mobile-responsive design
- Fast performance
- Clean, modern UI
- Ready for e-commerce

---

**Questions or issues?** Contact the development team with:
- Screenshots of any errors
- Specific steps to reproduce issues
- Your Shopify store URL
- Browser/device information

**Ready to launch!** 🚀
