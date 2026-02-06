# Professional Portfolio Website

A modern, responsive portfolio website built with HTML, CSS, and JavaScript featuring a beautiful UI/UX design.

## 🌟 Features

- **Modern Design**: Clean and professional interface with gradient accents
- **Fully Responsive**: Works seamlessly on desktop, tablet, and mobile devices
- **Multiple Pages**: 
  - Home (Hero section with featured projects)
  - About (Experience, education, services)
  - Projects (Filterable project showcase)
  - Skills (Technical and soft skills)
  - Contact (Form with validation)
- **Interactive Elements**:
  - Smooth scrolling
  - Typing animation
  - Scroll reveal animations
  - Project filtering
  - FAQ accordion
  - Form validation
  - Mobile navigation menu
- **Performance Optimized**: Fast loading with optimized assets
- **SEO Friendly**: Proper meta tags and semantic HTML

## 📁 Project Structure

```
Pro_portfolio/
├── index.html              # Homepage
├── pages/
│   ├── about.html         # About page
│   ├── projects.html      # Projects showcase
│   ├── skills.html        # Skills and expertise
│   └── contact.html       # Contact form
├── css/
│   └── style.css          # Main stylesheet
├── js/
│   ├── main.js            # Main JavaScript
│   ├── projects.js        # Projects filtering
│   └── contact.js         # Contact form handling
├── assets/
│   └── images/            # Images and illustrations
└── README.md              # Documentation
```

## 🚀 Getting Started

### Installation

1. Clone or download this repository
2. No build process required - it's vanilla HTML, CSS, and JavaScript
3. Open `index.html` in your browser

### Customization

#### Update Personal Information

1. **Edit HTML files**: Replace placeholder text with your information
   - Name, title, description
   - Social media links
   - Contact information
   - Project details
   - Skills and percentages

2. **Replace Images**: 
   - Add your profile picture in `assets/images/profile.jpg`
   - Add project screenshots in `assets/images/project*.jpg`
   - Replace hero illustration if desired

3. **Update Colors** (in `css/style.css`):
   ```css
   :root {
       --primary-color: #6366f1;     /* Main brand color */
       --secondary-color: #8b5cf6;   /* Secondary brand color */
       --accent-color: #ec4899;      /* Accent color */
   }
   ```

4. **Modify Content**:
   - Edit projects in `pages/projects.html`
   - Update experience timeline in `pages/about.html`
   - Adjust skills and percentages in `pages/skills.html`

## 📱 Responsive Breakpoints

- **Desktop**: > 1024px
- **Tablet**: 768px - 1024px
- **Mobile**: < 768px

## 🎨 Color Scheme

- **Primary**: Indigo (#6366f1)
- **Secondary**: Purple (#8b5cf6)
- **Accent**: Pink (#ec4899)
- **Text**: Gray scale (#1f2937 - #9ca3af)
- **Background**: White (#ffffff) & Light gray (#f9fafb)

## 🔧 Features to Add

- [ ] Connect contact form to a backend service (EmailJS, Formspree, etc.)
- [ ] Add real project images and descriptions
- [ ] Connect to actual social media profiles
- [ ] Add blog section
- [ ] Implement dark mode
- [ ] Add testimonials section
- [ ] Include resume/CV download
- [ ] Add loading animations
- [ ] Implement analytics (Google Analytics)

## 📝 Contact Form Setup

The contact form currently simulates submission. To make it functional:

### Option 1: Using EmailJS
1. Sign up at [EmailJS](https://www.emailjs.com/)
2. Add your service, template, and public key
3. Update `contact.js` with EmailJS integration

### Option 2: Using Formspree
1. Sign up at [Formspree](https://formspree.io/)
2. Update form action: `<form action="https://formspree.io/f/YOUR_ID">`

### Option 3: Custom Backend
- Create your own API endpoint
- Update the `simulateFormSubmission` function in `contact.js`

## 🌐 Deployment

### GitHub Pages
1. Push code to GitHub repository
2. Go to Settings > Pages
3. Select branch and save
4. Your site will be live at `https://username.github.io/repo-name`

### Netlify
1. Drag and drop the folder to [Netlify](https://www.netlify.com/)
2. Or connect your Git repository
3. Instant deployment with free SSL

### Vercel
1. Install Vercel CLI: `npm install -g vercel`
2. Run `vercel` in project directory
3. Follow the prompts

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork this project and customize it for your own use!

## 💡 Tips

- Test your website on multiple devices and browsers
- Optimize images before uploading (use tools like TinyPNG)
- Ensure all links work before deploying
- Replace placeholder content with real content
- Update meta descriptions for better SEO
- Add Google Analytics for tracking visitors

## 🔗 Useful Resources

- [Font Awesome Icons](https://fontawesome.com/)
- [Google Fonts](https://fonts.google.com/)
- [Unsplash](https://unsplash.com/) - Free high-quality images
- [SVG Backgrounds](https://www.svgbackgrounds.com/)
- [Can I Use](https://caniuse.com/) - Browser compatibility

## 📧 Support

If you have any questions or need help customizing this portfolio, feel free to reach out!

---

**Made with ❤️ for developers, designers, and creatives**
