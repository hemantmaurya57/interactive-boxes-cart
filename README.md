# BOGO Pricing Component 🛍️

A modern, interactive pricing component with "Buy One Get One" offers. Built with pure HTML, CSS, and JavaScript - no frameworks or libraries required!

## 🌟 Features

- **Interactive Pricing Cards** - Click to expand and see options
- **Smooth Animations** - Beautiful transitions and hover effects
- **Custom Radio Buttons** - Styled radio inputs with smooth selection
- **Dynamic Price Updates** - Total price updates based on selection
- **Responsive Design** - Works perfectly on mobile and desktop
- **Size & Color Selection** - Dropdown menus for product variants
- **Most Popular Badge** - Highlight recommended options
- **Zero Dependencies** - Pure vanilla HTML, CSS, and JavaScript

## 📁 Project Structure

```
bogo-pricing/
│
├── index.html    # Main HTML structure
├── styles.css    # All styling and animations
├── script.js     # JavaScript functionality
└── README.md     # Documentation (this file)
```

## 🚀 Quick Deploy to Netlify

### Method 1: Drag & Drop (Easiest - 2 minutes)

1. **Download all files** to a folder on your computer:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `README.md`

2. **Go to Netlify Drop**: https://app.netlify.com/drop

3. **Drag the entire folder** (not individual files) to the Netlify Drop area

4. **Done!** Your site is live instantly with a URL like:
   ```
   https://amazing-einstein-a1b2c3.netlify.app
   ```

### Method 2: Using Netlify CLI (For Developers)

1. **Install Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   ```

2. **Navigate to project folder**:
   ```bash
   cd bogo-pricing
   ```

3. **Deploy**:
   ```bash
   netlify deploy
   ```

4. **For production deployment**:
   ```bash
   netlify deploy --prod
   ```

### Method 3: GitHub + Netlify (Continuous Deployment)

1. **Create a GitHub repository** and push your files:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/bogo-pricing.git
   git push -u origin main
   ```

2. **Connect to Netlify**:
   - Go to https://app.netlify.com
   - Click "Add new site" → "Import an existing project"
   - Choose "GitHub"
   - Select your repository
   - Click "Deploy site"

3. **Automatic Updates**: Now every push to GitHub automatically updates your live site!

## 🎨 Customization Guide

### Change Colors
Edit these values in `styles.css`:
```css
/* Primary color (pink) */
#ff4d79  /* Change this to your brand color */

/* Background colors */
#f5f5f5  /* Page background */
#fff5f7  /* Active card background */
```

### Modify Prices
Edit the prices object in `script.js`:
```javascript
const prices = {
    0: 10.00,   // 1 Unit price
    1: 18.00,   // 2 Units price
    2: 24.00    // 3 Units price
};
```

### Add More Size/Color Options
In `index.html`, modify the select options:
```html
<select>
    <option value="xs">XS</option>
    <option value="s">S</option>
    <option value="m">M</option>
    <option value="l">L</option>
    <option value="xl">XL</option>
    <option value="xxl">XXL</option>
</select>
```

## 🖥️ Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

## 📱 Responsive Breakpoints

- **Desktop**: > 480px (full layout)
- **Mobile**: ≤ 480px (stacked layout)

## ⚡ Performance Optimizations

- Minimal CSS with efficient selectors
- Vanilla JavaScript (no framework overhead)
- Optimized animations using CSS transforms
- Lightweight - Total size < 15KB

## 🛠️ Local Development

1. **Clone or download** the files
2. **Open** `index.html` in your browser
3. **Edit** files in your favorite code editor
4. **Refresh** browser to see changes

### Live Server (Optional)
For auto-refresh during development:
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx live-server

# Using VS Code
# Install "Live Server" extension and right-click index.html → "Open with Live Server"
```

## 📝 Custom Domain on Netlify

1. After deployment, go to your Netlify dashboard
2. Click on "Domain settings"
3. Add custom domain (e.g., `pricing.yourdomain.com`)
4. Follow DNS configuration instructions

## 🔧 Environment Variables (Optional)

If you need to add API keys or configuration:

1. Create a `netlify.toml` file:
```toml
[build]
  publish = "."

[context.production.environment]
  API_URL = "https://api.example.com"
```

## 🐛 Troubleshooting

### Site not updating after deployment?
- Clear browser cache (Ctrl+Shift+R or Cmd+Shift+R)
- Check Netlify deploy logs for errors

### Styles not loading?
- Ensure `styles.css` is in the same folder as `index.html`
- Check file names are exact (case-sensitive)

### JavaScript not working?
- Open browser console (F12) to check for errors
- Ensure `script.js` is in the same folder as `index.html`

## 📊 Features Checklist

- [x] Interactive price cards
- [x] Expand/collapse animation
- [x] Custom radio buttons
- [x] Size selection dropdowns
- [x] Color selection dropdowns
- [x] Dynamic price calculation
- [x] Responsive mobile design
- [x] Hover effects
- [x] Keyboard navigation
- [x] Add to cart functionality

## 🤝 Contributing

Feel free to fork this project and customize it for your needs!

## 📄 License

This project is open source and available for personal and commercial use.

## 🎯 Live Demo

Once deployed to Netlify, your live demo will be available at:
```
https://your-site-name.netlify.app
```

## 💡 Tips for Netlify Deployment

1. **Free Hosting**: Netlify offers free hosting for static sites
2. **HTTPS**: Automatic SSL certificates (HTTPS) included
3. **CDN**: Global CDN for fast loading worldwide
4. **Forms**: Can add Netlify Forms for contact functionality
5. **Analytics**: Basic analytics available in free tier

## 📧 Support

If you have any questions about deployment, feel free to check:
- [Netlify Documentation](https://docs.netlify.com)
- [Netlify Support Forum](https://answers.netlify.com)

---

**Made with ❤️ using pure HTML, CSS, and JavaScript**

**Ready to deploy in under 2 minutes!** 🚀