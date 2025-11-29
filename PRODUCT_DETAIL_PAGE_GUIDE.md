# HeelHook Product Detail Page - Complete Implementation Guide

## 📦 What's Included

This package contains everything you need to implement the HeelHook Product Detail Page in your Shopify store:

1. **SHOPIFY_PRODUCT_DETAIL_PAGE.liquid** - Complete HTML/Liquid template
2. **SHOPIFY_PRODUCT_DETAIL_STYLES.css** - All CSS styling
3. **This guide** - Step-by-step installation instructions

---

## 🎯 Page Features

### Visual Elements
- ✅ **Large Product Image Gallery** with zoom on hover
- ✅ **Thumbnail Navigation** (up to 4 images)
- ✅ **Premium Badges** (Made in USA, In Stock, Out of Stock)
- ✅ **Trust Indicators Box** (Lifetime Warranty, Free Shipping, Made in USA, Easy Returns)
- ✅ **Breadcrumb Navigation** (Home > Products > Product Name)
- ✅ **Variant Selector** with visual cards (Chrome, Black Chrome finishes)
- ✅ **Dynamic Pricing** that updates based on variant selection
- ✅ **Quantity Selector** with +/- buttons
- ✅ **Add to Cart Button** with shopping cart icon
- ✅ **Special Offers Banner** (Veterans & Group Discounts)
- ✅ **Tabbed Content** (Features, Specifications, Description)
- ✅ **Call-to-Action Section** at bottom

### Functionality
- ✅ Image gallery switching
- ✅ Variant selection updates price, image, and availability
- ✅ Quantity controls with min/max validation
- ✅ Dynamic total price calculation
- ✅ Tab switching without page reload
- ✅ Form submission to Shopify cart
- ✅ Responsive mobile design

---

## 📁 File Installation

### Step 1: Install the Liquid Template

**Option A: As a Product Template (Recommended)**

1. In Shopify Admin, go to **Online Store → Themes**
2. Click **Actions → Edit code** on your active theme
3. Under **Sections**, click **Add a new section**
4. Name it: `heelhook-product-template`
5. Replace all content with the code from **SHOPIFY_PRODUCT_DETAIL_PAGE.liquid**
6. Click **Save**

7. Then go to **Templates → product.liquid** (or create it if doesn't exist)
8. Replace content with:
```liquid
{% section 'heelhook-product-template' %}
```

**Option B: Direct Template Override**

1. Go to **Templates → product.liquid**
2. Click on it to edit
3. Replace ALL content with the code from **SHOPIFY_PRODUCT_DETAIL_PAGE.liquid**
4. Click **Save**

### Step 2: Install the CSS Styles

**Option A: Theme.scss.liquid (Recommended)**

1. Under **Assets**, find and click `theme.scss.liquid` or `theme.css.liquid`
2. Scroll to the bottom of the file
3. Add a comment: `/* HeelHook Product Detail Page Styles */`
4. Paste the entire content of **SHOPIFY_PRODUCT_DETAIL_STYLES.css**
5. Click **Save**

**Option B: Separate CSS File**

1. Under **Assets**, click **Add a new asset**
2. Create a new file: `heelhook-product.css`
3. Paste the entire content of **SHOPIFY_PRODUCT_DETAIL_STYLES.css**
4. Click **Save**
5. In your `theme.liquid` (under **Layout**), add before `</head>`:
```liquid
{{ 'heelhook-product.css' | asset_url | stylesheet_tag }}
```

### Step 3: Add Google Fonts (If Not Already Added)

Add these font imports to your theme's `<head>` section in `theme.liquid`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Saira+Condensed:wght@400;600;700;800;900&family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
```

---

## 🏷️ Product Setup in Shopify

### Product Structure

For the page to display correctly, your products should be set up as follows:

#### 1. Basic Product Info
- **Title**: "HeelHook Pro" (or your product name)
- **Description**: Add detailed product information (shows in Description tab)
- **Product Type**: "Motorcycle Accessories"
- **Vendor**: "HeelHook USA"
- **Tags**: Add `made-in-usa` tag (enables the Made in USA badge)

#### 2. Variants (Important!)
Create variants with **Option Name: "Finish"**

**Example Variants:**

| Variant Title | Price | Compare At Price | SKU | Inventory |
|--------------|-------|------------------|-----|-----------|
| Chrome | $89.99 | $107.99 | HH-PRO-CHR | 50 |
| Black Chrome | $94.99 | $113.99 | HH-PRO-BLK | 30 |

**Important Fields:**
- **SKU**: Must be set (displays on variant selector)
- **Compare at price**: Shows strikethrough price and discount badge
- **Inventory quantity**: Shows stock status and "X available" message
- **Allow customers to purchase when out of stock**: Disable this

#### 3. Product Images
- Upload high-quality square images (2000x2000px minimum)
- First 4 images will show as thumbnails
- Each variant can have its own image (Shopify will automatically associate)
- Images should be JPG or PNG format

#### 4. Product Description Template

Use this format in your product description:

```
The HeelHook Pro provides ergonomic relief, reducing heel, knee and back fatigue on long rides. Made from premium materials with a lifetime warranty. Compatible with most motorcycle footpegs and floorboards.

<strong>What You Get:</strong>
• Precision-engineered heel support
• Tool-free installation system
• Lifetime warranty coverage
• Made in USA quality guarantee

<strong>Perfect For:</strong>
• Long-distance touring
• Daily commuting
• Cruiser and touring bikes
• Riders seeking comfort

<strong>Installation:</strong>
Simply attach to your existing footpegs or floorboards. No drilling or permanent modifications required. Fits most standard motorcycle footpegs.
```

---

## 🎨 Customization Guide

### Color Adjustments

The design uses HeelHook brand colors. If you need to adjust:

**Primary Colors** (in CSS file):
```css
/* Background colors */
#1A1A1A - Main black background
#2F3236 - Secondary dark gray
#242424 - Deep asphalt

/* Accent colors */
#FF6A00 - American Orange (buttons, prices, accents)
#D1D1D1 - Matte Silver (borders, text)

/* Text colors */
#FFFFFF - White text
rgba(255, 255, 255, 0.85) - Primary text (slightly transparent)
rgba(255, 255, 255, 0.6) - Subtle text
```

### Font Adjustments

**Headings** (product title):
```css
font-family: 'Saira Condensed', 'Oswald', sans-serif;
font-weight: 900;
text-transform: uppercase;
```

**Body text**:
```css
font-family: 'Inter', sans-serif;
font-weight: 400-600;
```

### Button Styles

Primary button (Add to Cart):
```css
.hh-btn-primary {
  background: rgba(255, 255, 255, 0.06);
  border: 1.5px solid #D1D1D1;
  color: #FFFFFF;
}

.hh-btn-primary:hover {
  border-color: #FF6A00;
  box-shadow: 0 0 20px rgba(255, 106, 0, 0.2);
}
```

---

## 🔧 Functionality Reference

### JavaScript Functions

The template includes these interactive functions:

**1. Change Main Image**
```javascript
function changeMainImage(imageUrl, thumbnail)
```
- Switches the main product image
- Updates active thumbnail indicator
- Called when clicking thumbnail buttons

**2. Update Variant**
```javascript
function updateVariant(radio)
```
- Updates displayed price
- Changes main image to variant image
- Recalculates total price based on quantity
- Updates active variant styling
- Called when selecting a variant radio button

**3. Change Quantity**
```javascript
function changeQuantity(delta)
```
- Increases or decreases quantity
- Respects min (1) and max (stock quantity) limits
- Updates total price display
- Called by +/- buttons

**4. Switch Tab**
```javascript
function switchTab(tabName)
```
- Shows/hides tab content
- Updates active tab styling
- Called by tab header buttons

---

## 📱 Mobile Responsiveness

The design is fully responsive with these breakpoints:

**Desktop** (1024px+):
- 2-column layout (image gallery + product info side by side)
- 2-column variant grid
- 2-column features/specs grid
- Horizontal tab headers

**Tablet** (768px - 1023px):
- Single column layout
- Product info below images
- Adjusted spacing

**Mobile** (< 768px):
- Single column everything
- Stacked variant selector
- Vertical tab headers
- Touch-optimized buttons (48px height)
- Simplified trust indicators

---

## 🧪 Testing Checklist

After installation, test these features:

### Visual Testing
- [ ] Page loads with proper styling
- [ ] Brand fonts display correctly (Saira Condensed, Inter)
- [ ] Images load properly
- [ ] Badges show correctly (Made in USA, In Stock)
- [ ] Trust indicators box displays
- [ ] Price displays with correct formatting
- [ ] Variant selector shows all options
- [ ] Tabs switch properly
- [ ] CTA section displays at bottom

### Functionality Testing
- [ ] Click thumbnail changes main image
- [ ] Select different variant updates:
  - Price display
  - Main image (if variant has unique image)
  - Stock status
  - Total price calculation
- [ ] Quantity +/- buttons work
- [ ] Manual quantity input works (respects min/max)
- [ ] Add to Cart button:
  - Submits form when clicked
  - Adds correct variant to cart
  - Shows correct total price
  - Disabled when out of stock
- [ ] Tab switching works (Features, Specs, Description)
- [ ] Links work (breadcrumb, Continue Shopping, special offers)

### Mobile Testing
- [ ] Layout adapts on small screens
- [ ] Touch targets are large enough
- [ ] Images scale properly
- [ ] Text remains readable
- [ ] Buttons are easily tappable

### Cross-browser Testing
- [ ] Chrome
- [ ] Safari
- [ ] Firefox
- [ ] Edge
- [ ] Mobile browsers (iOS Safari, Chrome Android)

---

## 🔍 Troubleshooting

### Problem: Styles Not Applying

**Solution 1:** Clear Shopify cache
- Edit any character in your CSS file
- Save
- Refresh your product page with **Ctrl+Shift+R** (hard refresh)

**Solution 2:** Check CSS file location
- Verify CSS is in `assets/` folder
- Check `theme.liquid` has the stylesheet link
- Make sure class names in HTML match CSS

**Solution 3:** Check for CSS conflicts
- Your theme might have conflicting styles
- Add `!important` to critical styles if needed
- Use more specific selectors

### Problem: JavaScript Not Working

**Check 1:** Console errors
- Open browser Developer Tools (F12)
- Check Console tab for errors
- Common issues: jQuery conflicts, other scripts interfering

**Check 2:** Script placement
- JavaScript should be at the bottom of the template
- Inside `<script>` tags, not external file

**Check 3:** Function names
- Make sure `onclick` attributes match function names exactly
- JavaScript is case-sensitive

### Problem: Images Not Showing

**Check 1:** Image URLs
- Liquid filters might need adjustment for your theme
- Try: `{{ image | img_url: 'large' }}` instead of `{{ image | img_url: '1000x1000' }}`

**Check 2:** Product images uploaded
- Verify images are uploaded to the product in Shopify admin
- Check image file formats (JPG, PNG work best)

**Check 3:** Image associations
- Variants should have images associated
- First image becomes default

### Problem: Variant Selector Not Showing

**Check 1:** Product has variants
- Product must have at least 2 variants
- Check in Shopify admin under product edit page

**Check 2:** Template section
```liquid
{% unless product.has_only_default_variant %}
```
This hides the selector if only one variant exists

### Problem: Add to Cart Not Working

**Check 1:** Form structure
```liquid
{% form 'product', product, id: 'hh-product-form' %}
```
This Shopify form tag is required

**Check 2:** Input names
- Variant selector must have `name="id"`
- Quantity input must have `name="quantity"`

**Check 3:** Submit button
- Must be inside the form
- Must have `type="submit"` or `name="add"`

---

## 📊 Performance Optimization

### Image Optimization
- Use Shopify's image CDN (automatic)
- Specify image sizes in Liquid filters: `| img_url: '1000x1000'`
- Use WebP format when possible
- Lazy load images below the fold (optional)

### CSS Optimization
- CSS is already minified-ready (remove comments in production)
- Consider combining all CSS into one file
- Use CSS minifier before deployment

### JavaScript Optimization
- JS is vanilla (no jQuery dependency)
- Functions are lightweight and efficient
- No external libraries loaded

---

## 🔗 Required Pages

The template links to these pages. Make sure they exist:

1. **Homepage**: `/` (breadcrumb link)
2. **Products/Collections**: `/collections/all` (breadcrumb, Continue Shopping button)
3. **Veterans Page**: `/pages/veterans` (special offers, CTA section)
4. **Groups Page**: `/pages/groups` (special offers, CTA section)

**To create these pages:**
1. Shopify Admin → Online Store → Pages
2. Create new page with URL handle matching above
3. Add relevant content

---

## 🎨 Design Elements Explained

### Glass Morphism
The design uses "glass morphism" effect:
```css
background: rgba(255, 255, 255, 0.06);
backdrop-filter: blur(12px);
border: 1px solid rgba(209, 209, 209, 0.15);
```
This creates a frosted glass appearance.

### Hover Effects
Images zoom on hover:
```css
transition: transform 0.7s ease;
```
```css
:hover {
  transform: scale(1.05);
}
```

### Trust Indicators
Icons with text create credibility:
- Lifetime Warranty (shield icon)
- Free Shipping (truck icon)
- Made in USA (star icon)
- Easy Returns (package icon)

### Variant Cards
Visual variant selector instead of dropdown:
- Larger click targets
- Shows price immediately
- Displays stock status
- Better UX than standard Shopify selector

---

## 💡 Best Practices

### Product Photography
- Use consistent lighting across all product photos
- Square format (1:1 aspect ratio) works best
- Show product from multiple angles
- Include lifestyle shots if possible
- Photograph each variant separately

### Product Descriptions
- Use HTML formatting in description field
- Break into sections with headings
- Use bullet points for easy scanning
- Include benefits, not just features
- Answer common questions preemptively

### Variant Setup
- Keep variant titles short (one or two words)
- Use clear differentiation (Chrome vs Black Chrome)
- Set compare-at prices for discount badges
- Always fill in SKU field
- Maintain accurate inventory counts

### Mobile Experience
- Test on actual mobile devices
- Check button sizes (minimum 44x44px)
- Ensure text is readable without zoom
- Test form submission on mobile
- Verify images load quickly

---

## 📈 Conversion Optimization Tips

### Above the Fold
- Product image loads immediately
- Price and main CTA visible
- Trust badges prominent
- Made in USA badge for credibility

### Urgency & Scarcity
- Stock counter ("50 available")
- Discount badge ("Save 20%")
- Compare-at pricing (strikethrough)

### Social Proof
- "Join thousands of riders..." messaging
- Trust indicators (warranty, free shipping)
- Premium positioning ("Premium Collection" badge)

### Clear CTAs
- Large, obvious Add to Cart button
- Secondary CTAs (Veterans, Groups) for non-converting visitors
- Continue Shopping for browsers

---

## 🚀 Go-Live Checklist

Before launching to customers:

### Pre-Launch
- [ ] Test on desktop (Chrome, Safari, Firefox)
- [ ] Test on mobile (iOS, Android)
- [ ] Test add to cart flow
- [ ] Verify all images load
- [ ] Check all links work
- [ ] Test variant switching
- [ ] Verify quantity controls
- [ ] Check tab functionality
- [ ] Test on actual devices
- [ ] Get feedback from team

### Launch Day
- [ ] Clear Shopify cache
- [ ] Test checkout process end-to-end
- [ ] Monitor for errors (check Console)
- [ ] Verify analytics tracking
- [ ] Check mobile performance
- [ ] Test with real customers (small group)

### Post-Launch
- [ ] Monitor page load speed
- [ ] Track conversion rate
- [ ] Gather customer feedback
- [ ] Watch for errors in logs
- [ ] Optimize based on data

---

## 📞 Support & Help

### Common Questions

**Q: Can I use this with any Shopify theme?**
A: Yes! This is standalone code that works with any theme. It overrides the default product page.

**Q: Will this work with my existing Shopify products?**
A: Yes, as long as your products have the standard Shopify structure (title, variants, images, etc.)

**Q: Can I customize the colors?**
A: Absolutely! See the "Customization Guide" section above for color variables.

**Q: Does this work on Shopify's Free plan?**
A: Yes, all Shopify plans allow theme code editing.

**Q: Can I have multiple product templates?**
A: Yes! In Shopify admin, you can assign different templates to different products.

**Q: Will this slow down my site?**
A: No, the code is optimized and uses no external libraries. Performance should be excellent.

---

## 📝 Summary

**You now have:**
- ✅ Complete product detail page template (Liquid/HTML)
- ✅ Full stylesheet (CSS) with HeelHook branding
- ✅ JavaScript functionality (image gallery, variants, quantity, tabs)
- ✅ Responsive mobile design
- ✅ Installation instructions
- ✅ Troubleshooting guide
- ✅ Customization options

**To implement:**
1. Copy Liquid template to your theme
2. Copy CSS to your theme's stylesheet
3. Add Google Fonts to theme.liquid
4. Set up your products with proper variants
5. Test thoroughly
6. Launch!

**Result:**
A premium, professional product page that matches HeelHook's brand and provides an excellent user experience.

---

**Need Help?** Review the Troubleshooting section or contact your developer with:
- Screenshots of any errors
- Browser console logs (F12 → Console tab)
- Steps to reproduce the issue
- Your Shopify theme name and version

**Ready to impress your customers!** 🏍️✨
