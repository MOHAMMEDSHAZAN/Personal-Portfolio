<<<<<<< HEAD
# Personal Portfolio Website

A modern, fully responsive personal portfolio website built with HTML5, CSS3, and JavaScript.

## 🎯 Features

✅ **Responsive Design** - Works seamlessly on mobile, tablet, and desktop devices
✅ **Dark/Light Mode** - Theme toggle with local storage persistence
✅ **Smooth Animations** - Elegant transitions and scroll animations
✅ **Mobile Navigation** - Hamburger menu for mobile devices
✅ **Hero Section** - Eye-catching introduction with call-to-action buttons
✅ **About Section** - Personal introduction with statistics
✅ **Projects Showcase** - Grid layout for displaying portfolio projects
✅ **Skills Section** - Categorized skills and technologies
✅ **Contact Form** - Functional contact form with validation
✅ **Social Links** - Links to social media profiles
✅ **Modern UI** - Clean and professional design with gradients

## 📁 Project Structure

```
Personal Portfolio/
├── index.html          # Main HTML file
├── styles.css          # CSS styling with responsive design
├── script.js           # JavaScript for interactivity
└── README.md           # This file
```

## 🚀 Getting Started

### Option 1: Open Directly in Browser
1. Right-click on `index.html`
2. Select "Open with" → Choose your browser (Chrome, Firefox, Edge, etc.)

### Option 2: Use a Local Server (Recommended)
Windows PowerShell:
```powershell
# Using Python 3
python -m http.server 8000

# Or using Python 2
python -m SimpleHTTPServer 8000
```

Then open your browser and navigate to: `http://localhost:8000`

### Option 3: VS Code Live Server
1. Install the "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

## 🎨 Customization Guide

### Update Personal Information

#### In `index.html`:
- **Line 26**: Change "Mohamed" to your name in the hero title
- **Line 27**: Update your profession/subtitle
- **Line 32-35**: Update social media links (GitHub, LinkedIn, Twitter)
- **Line 85-91**: Modify the about section text
- **Line 164-210**: Add your actual project information
- **Line 256-268**: Update contact information (email, phone, location)

### Colors and Branding

Edit the CSS variables in `styles.css` (lines 6-15):

```css
:root {
    --primary-color: #6366f1;      /* Change to your brand color */
    --secondary-color: #ec4899;    /* Change to your secondary color */
    --dark-bg: #0f172a;
    --light-bg: #f8fafc;
    /* ... other variables ... */
}
```

### Add Project Images

Replace placeholder icons with actual project images:

1. Add images to your portfolio folder
2. In `index.html`, find the `.project-image` divs
3. Replace the icon divs with `<img>` tags:

```html
<div class="project-image">
    <img src="path-to-your-image.jpg" alt="Project name">
</div>
```

### Update Skills

Edit the skills categories in `index.html` (lines 249-268) to match your actual skills.

### Change Logo Text

In `index.html` line 20: Replace "Mohamed" with your name or initials.

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px to 1023px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

## 🌙 Dark Mode

The website includes a dark mode toggle:
- Click the moon/sun icon in the navigation bar
- Theme preference is saved in browser local storage
- Persists across page refreshes

## 📧 Contact Form

The contact form includes:
- Basic validation
- Success message feedback
- Form reset after submission

To make it fully functional, you'll need to:
1. Set up a backend service (Node.js, Python Flask, etc.)
2. Use a service like Formspree, Netlify Forms, or EmailJS

Example with EmailJS:
```javascript
// Add EmailJS library to index.html
// Update the form submission handler in script.js
```

## 🔧 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📦 Dependencies

- **Font Awesome 6.4.0** - Icon library (CDN)
- No build tools required!
- Pure HTML, CSS, and JavaScript

## 🚀 Deployment Options

### GitHub Pages
1. Create a GitHub repository
2. Push this folder to the repository
3. Enable GitHub Pages in repository settings
4. Your site will be live at `https://your-username.github.io`

### Netlify
1. Connect your GitHub repository to Netlify
2. Set build settings (no build required)
3. Deploy with one click

### Vercel
1. Import project from GitHub
2. Configure and deploy
3. Get a live URL instantly

### Traditional Hosting
1. Upload files to your web hosting via FTP/SFTP
2. Access via your domain

## 📝 Performance Tips

1. Optimize images to reduce file size
2. Use lazy loading for images
3. Minify CSS and JavaScript for production
4. Enable gzip compression on server
5. Use a CDN for faster delivery

## 🔒 SEO Optimization

Already included:
- Semantic HTML5 elements
- Meta tags for mobile
- Proper heading hierarchy
- Alt text support

Add for better SEO:
```html
<!-- In <head> section -->
<meta name="description" content="Your portfolio description">
<meta name="keywords" content="developer, web design, portfolio">
<meta name="author" content="Your Name">
```

## 📄 License

This portfolio template is free to use and modify for personal use.

## 🤝 Getting Help

- Check the code comments for detailed explanations
- Review CSS variables for easy customization
- Test on multiple devices using browser DevTools

---

**Happy building! 🎉**

For questions or improvements, feel free to modify the code and make it your own!
=======
# Personal-Portfolio
A modern and responsive personal portfolio showcasing my skills, projects, certifications, and achievements as a developer. Built to highlight my technical expertise, academic journey, and passion for creating innovative solutions.
>>>>>>> fd9536f85d0beea66710d9c171b671a24d453123
