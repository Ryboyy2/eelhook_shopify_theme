# HeelHook Veterans Discount Page - Complete Implementation Guide

## 📦 What You're Getting

Complete Veterans discount page with:
- Hero section with military badge
- Benefits grid (15% off, giving back, community)
- Application form with verification
- FAQ section
- CTA section
- Full Shopify integration

---

## 🎯 Page Features

### Visual Elements
- ✅ **Military-themed hero** with "Honoring Our Heroes" badge
- ✅ **Large headline:** "VETERANS DISCOUNT PROGRAM"
- ✅ **15% discount highlight** in orange
- ✅ **Trust indicators:** All Branches, Quick Verification, Lifetime Discount
- ✅ **3-card benefits grid** (15% Off Forever, Giving Back, Community First)
- ✅ **Application form** with branch selection, service years, discharge type
- ✅ **Login requirement notice** for non-logged-in users
- ✅ **FAQ section** (5 questions)
- ✅ **CTA section** with contact support link

### Functionality
- ✅ Form validation
- ✅ Customer login check
- ✅ Shopify contact form integration
- ✅ Auto-tagging applications ("veterans-discount-application")
- ✅ Success message after submission
- ✅ Responsive mobile design

---

## 📁 Files Included

1. **SHOPIFY_VETERANS_PAGE.liquid** - Complete Liquid template
2. **SHOPIFY_VETERANS_STYLES.css** - All CSS styling
3. **This guide** - Installation & setup instructions

---

## 🚀 Installation Instructions

### Step 1: Create the Veterans Page in Shopify

**Option A: Create as Page Template (Recommended)**

1. Go to Shopify Admin → **Online Store → Themes**
2. Click **Actions → Edit code**
3. Under **Templates**, click **Add a new template**
4. Select **page** as template type
5. Name it: `veterans`
6. Click **Create template**
7. Replace all content with code from **SHOPIFY_VETERANS_PAGE.liquid**
8. Click **Save**

9. Then create the actual page:
   - Go to **Online Store → Pages**
   - Click **Add page**
   - Title: "Veterans Discount"
   - URL handle: `veterans`
   - Content: (leave empty or add brief intro)
   - Under **Theme template**, select `page.veterans`
   - Click **Save**

**Option B: Direct Page Creation**

1. Go to **Online Store → Pages → Add page**
2. Title: "Veterans Discount"
3. URL handle: `veterans`
4. In the content editor, switch to **HTML** mode
5. Paste the entire code from **SHOPIFY_VETERANS_PAGE.liquid**
6. Click **Save**

### Step 2: Add CSS Styles

1. In **Themes → Edit code**
2. Under **Assets**, find `theme.scss.liquid` or `theme.css`
3. Scroll to the bottom
4. Add comment: `/* HeelHook Veterans Page Styles */`
5. Paste entire content from **SHOPIFY_VETERANS_STYLES.css**
6. Click **Save**

### Step 3: Add Google Fonts (If Not Already Added)

In `theme.liquid` (under **Layout**), add before `</head>`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Saira+Condensed:wght@400;600;700;800;900&family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
```

### Step 4: Update Navigation Links

Make sure your navigation menus link to the Veterans page:

1. Go to **Online Store → Navigation**
2. Edit your main menu
3. Add menu item:
   - **Name:** "Veterans"
   - **Link:** `/pages/veterans`
4. Click **Save**

---

## 🔗 Linking from Other Pages

The Veterans page is automatically linked from:

### Products Page
- Bottom CTA section: "🎖️ Veterans Save 15%"
- URL: `/pages/veterans` or `/veterans`

### Product Detail Page
- Special offers banner: "🎖️ Veterans save 15%"
- Bottom CTA section: "🎖️ Veterans Save 15%"

### To Add Links on Homepage:

In your homepage code, add:

```html
<a href="/pages/veterans" class="hh-btn">
  🎖️ Veterans Save 15%
</a>
```

Or in Liquid:

```liquid
<a href="{{ pages.veterans.url }}" class="hh-btn">
  🎖️ Veterans Save 15%
</a>
```

---

## 📝 How the Form Works

### Form Submission Flow

1. **Customer logs in** (required for application)
2. **Fills out form:**
   - Branch of Service (dropdown)
   - Years of Service (text input)
   - Discharge Type (dropdown)
   - Verification Document (optional text input)
3. **Clicks "Submit Application"**
4. **Shopify processes** form via contact form
5. **Application tagged** with "veterans-discount-application"
6. **You receive email** with application details
7. **Customer receives** confirmation message

### Reviewing Applications

**To view applications:**
1. Shopify Admin → **Customers**
2. Filter by tag: `veterans-discount-application`
3. Review customer information
4. Verify veteran status
5. Apply discount tag to customer account

**To set up automatic discount:**
1. Go to **Discounts** → **Create discount code**
2. Name: `VETERAN15`
3. Type: Percentage
4. Value: 15%
5. Minimum requirements: None
6. Customer eligibility: Specific customer tags
7. Add tag: `verified-veteran`
8. Save

**After verifying:**
1. Go to customer profile
2. Add tag: `verified-veteran`
3. Customer can now use code `VETERAN15` for 15% off

---

## 🎨 Customization Guide

### Colors

```css
/* Primary colors */
#1A1A1A - Main background
#2F3236 - Secondary background
#FF6A00 - Orange accent (change all instances)
#FFFFFF - White text
rgba(255, 255, 255, 0.85) - Primary text
rgba(255, 255, 255, 0.6) - Subtle text
```

### Fonts

**Headings:**
```css
font-family: 'Saira Condensed', 'Oswald', sans-serif;
font-weight: 900;
text-transform: uppercase;
```

**Body:**
```css
font-family: 'Inter', sans-serif;
font-weight: 400-600;
```

### Discount Percentage

To change from 15% to another amount:

1. Search for `15%` in the Liquid file
2. Replace all instances with your desired percentage
3. Update button text: "Veterans Save 15%"
4. Update form intro: "Get 15% off"

---

## 📧 Email Notifications

When a customer submits the form, you'll receive an email with:

**Subject:** Contact form submission from [Customer Name]

**Body:**
```
Name: John Doe
Email: john@example.com
Tag: veterans-discount-application

Branch: army
Service Years: 2010-2015
Discharge Type: honorable
Verification Document: [optional]
```

### Setting Up Custom Email Template

1. Go to **Settings → Notifications**
2. Find **Customer contact form**
3. Edit email template
4. Add logic to detect veterans applications:

```liquid
{% if form.tags contains 'veterans-discount-application' %}
  <h2>Veterans Discount Application</h2>
  <p><strong>Branch:</strong> {{ form.branch }}</p>
  <p><strong>Service Years:</strong> {{ form.service_years }}</p>
  <p><strong>Discharge Type:</strong> {{ form.discharge_type }}</p>
{% endif %}
```

---

## 🧪 Testing Checklist

### Visual Testing
- [ ] Page loads with proper styling
- [ ] Hero section displays correctly
- [ ] Benefits grid shows 3 cards
- [ ] Form displays all fields
- [ ] FAQ section appears
- [ ] CTA section at bottom
- [ ] Responsive mobile view
- [ ] All text readable

### Functionality Testing
- [ ] Form requires login
- [ ] All dropdown options work
- [ ] Form validation works (required fields)
- [ ] Submit button functional
- [ ] Success message appears
- [ ] Email notification sent
- [ ] Customer tagged correctly
- [ ] Links work (Contact Support)

### Cross-Browser Testing
- [ ] Chrome
- [ ] Safari
- [ ] Firefox
- [ ] Mobile browsers

---

## 📱 Mobile Responsiveness

The design adapts for mobile:

**Desktop (1024px+):**
- 3-column benefits grid
- Wide form layout
- Large headings

**Tablet (768px - 1023px):**
- Single column grid
- Adjusted spacing

**Mobile (< 768px):**
- Single column everything
- Smaller headings
- Stacked badges
- Full-width buttons

---

## 🔐 Security & Privacy

### Form Data Handling
- All data submitted to Shopify servers
- Secure HTTPS connection required
- Customer email already stored in Shopify
- Additional info stored as contact form data

### Verification Documents
- Text field for document numbers (not file upload)
- No sensitive documents stored on page
- Customer can provide info securely

### Privacy Considerations
- Add privacy policy link in form
- Mention how data is used
- GDPR compliance if needed

---

## 💡 Best Practices

### Verification Process
1. **Quick review:** 24-48 hours
2. **Ask for proof:** DD-214, VA ID, military ID
3. **Manual verification:** Check ID.me or similar
4. **Apply discount:** Add customer tag
5. **Send confirmation:** Email with discount code

### Customer Experience
- Keep form simple (4 fields)
- Clear instructions
- Fast approval process
- Automatic discount application
- Lifetime benefit (no expiration)

### Marketing
- Promote on homepage
- Feature in email campaigns
- Share on social media
- Partner with veteran organizations
- Add to footer

---

## 🎖️ Veteran Discount Best Practices

### Who to Include
- All branches (Army, Navy, Air Force, Marines, Coast Guard, Space Force)
- National Guard and Reserves
- Active duty service members
- Veterans (any discharge type)
- Consider military spouses/dependents

### Verification Services
- ID.me (most popular)
- SheerID
- VerifyPass
- Manual verification (DD-214)

### Discount Structure
- **Percentage:** 15% (industry standard: 10-20%)
- **No minimum:** Allow on any purchase
- **Stackable:** Can combine with sale items (your choice)
- **Lifetime:** No expiration once verified

---

## 📊 Tracking & Analytics

### Metrics to Track
- Application submissions per week
- Approval rate
- Time to verify
- Discount redemption rate
- Veteran customer lifetime value
- Referral from veteran customers

### Google Analytics Events
Add this to track form submissions:

```javascript
gtag('event', 'veterans_application', {
  'event_category': 'Veterans',
  'event_label': 'Form Submission'
});
```

---

## 🔄 Workflow After Launch

### Weekly Tasks
1. Review new applications
2. Verify veteran status
3. Apply customer tags
4. Send approval emails

### Monthly Tasks
1. Analyze conversion rates
2. Check discount usage
3. Gather feedback
4. Update FAQ if needed

### Ongoing
1. Respond to inquiries promptly
2. Thank veterans for their service
3. Feature veteran customers (with permission)
4. Donate to veteran causes

---

## 🎯 FAQ Management

The page includes 5 FAQs. To add more:

1. In the Liquid file, find the FAQ section
2. Copy an existing `.hh-faq-item` block
3. Update the `<h3>` question
4. Update the `<p>` answer
5. Save

**Common additional FAQs:**
- Can I use the discount more than once?
- Do you verify through ID.me?
- What if I don't have my DD-214?
- Can my spouse use my discount?
- Do you support veteran charities?

---

## 📞 Support

### Customer Questions

**"How do I apply?"**
- Log in or create account
- Fill out form on veterans page
- Wait 24-48 hours for approval

**"I submitted but haven't heard back."**
- Check spam folder
- Email: support@heelhookusa.com
- Applications reviewed within 48 hours

**"I lost my DD-214."**
- Contact VA for copy
- Can use VA ID card instead
- Military ID also acceptable

---

## 🚀 Launch Checklist

### Pre-Launch
- [ ] Page created and styled
- [ ] Form tested (submission works)
- [ ] Email notifications set up
- [ ] Discount code created (VETERAN15)
- [ ] Customer tagging system ready
- [ ] FAQ reviewed and accurate
- [ ] Links added to other pages
- [ ] Mobile tested
- [ ] Privacy policy updated

### Launch
- [ ] Publish page
- [ ] Add to navigation menu
- [ ] Announce on homepage
- [ ] Post on social media
- [ ] Email existing veteran customers
- [ ] Update footer

### Post-Launch
- [ ] Monitor submissions
- [ ] Respond to applications quickly
- [ ] Track conversion rates
- [ ] Gather feedback
- [ ] Adjust process as needed

---

## 📝 Content Modifications

### To Change Discount Percentage

Find and replace in Liquid file:
- `15%` → `[Your %]`
- `15% off` → `[Your %] off`

In CSS, no changes needed (percentage is text content)

### To Add More Branches

In the form section, add options to the branch dropdown:

```html
<option value="your-branch">Your Branch Name</option>
```

### To Modify Success Message

Find this section in Liquid:

```liquid
<p>
  Thank you for your service! We've received your application...
</p>
```

Update text as desired.

---

## 🎉 Summary

You now have:
- ✅ Complete Veterans discount page
- ✅ Application form with Shopify integration
- ✅ Auto-tagging system
- ✅ FAQ section
- ✅ Mobile-responsive design
- ✅ HeelHook branding

**To implement:**
1. Create page in Shopify
2. Add Liquid template code
3. Add CSS to theme
4. Set up discount code
5. Test thoroughly
6. Launch!

**The page will automatically link from:**
- Products page
- Product detail pages
- Navigation menu (after you add it)

---

**Ready to honor those who served!** 🎖️🇺🇸

**Questions?** Refer to the troubleshooting section or contact your developer.

**Document Version:** 1.0  
**Last Updated:** November 2025  
**Created for:** HeelHook USA
