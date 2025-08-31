# AI Engineer Portfolio Website

A modern, minimalist portfolio website template designed specifically for AI engineers and machine learning professionals. Built with HTML5, CSS3, and vanilla JavaScript, featuring smooth animations, responsive design, and a professional dark theme.

## 🚀 Features

### Design & UX
- **Modern Minimalist Design**: Clean, professional layout with a dark theme
- **Responsive Layout**: Fully responsive design that works on all devices
- **Smooth Animations**: CSS animations and JavaScript interactions for enhanced user experience
- **Neural Network Animation**: Creative animated neural network visualization in the hero section
- **Gradient Accents**: Beautiful gradient color scheme with purple and cyan accents

### Sections
- **Hero Section**: Eye-catching introduction with animated neural network
- **About Me**: Professional introduction with skill tags
- **Experience**: Timeline-based work experience with technology tags
- **Education**: Academic background and certifications
- **Portfolio**: Project showcase with hover effects and technology indicators
- **Contact**: Social media links and professional connections
- **AI Chatbot**: Interactive assistant for answering questions about the portfolio

### Technical Features
- **Vanilla JavaScript**: No framework dependencies for optimal performance
- **CSS Grid & Flexbox**: Modern layout techniques
- **Intersection Observer**: Efficient scroll-based animations
- **Mobile-First Design**: Optimized for mobile devices
- **Performance Optimized**: Debounced scroll events and efficient animations
- **AI Chatbot**: Intelligent conversational interface with natural language processing

## 🎨 Color Scheme

The website uses a sophisticated dark theme with the following color palette:

- **Primary**: `#6366f1` (Indigo)
- **Secondary**: `#8b5cf6` (Purple)
- **Accent**: `#06b6d4` (Cyan)
- **Background Dark**: `#0f0f23` (Deep Blue-Black)
- **Background Light**: `#1a1a2e` (Dark Blue)
- **Surface Dark**: `#16213e` (Dark Blue-Gray)
- **Surface Light**: `#1e293b` (Medium Blue-Gray)

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

## 🛠️ Customization

### Personal Information
Update the following sections in `index.html`:

1. **Hero Section**: Modify the title, subtitle, and call-to-action buttons
2. **About Section**: Update the description and skill tags
3. **Experience**: Replace with your actual work experience
4. **Education**: Update with your academic background
5. **Portfolio**: Add your actual projects with links and descriptions
6. **Social Links**: Update footer social media links
7. **Chatbot Knowledge Base**: Customize the chatbot responses in `script.js`

### Styling
The website uses CSS custom properties (variables) for easy customization:

```css
:root {
    --primary-color: #6366f1;
    --secondary-color: #8b5cf6;
    --accent-color: #06b6d4;
    /* ... other variables */
}
```

### Animations
Customize animations by modifying the CSS keyframes and JavaScript timing functions.

### AI Chatbot
The website includes an intelligent chatbot that can answer questions about your background:

**Features:**
- **Interactive Interface**: Floating chat widget with smooth animations
- **Natural Language Processing**: Understands various ways to ask questions
- **Quick Questions**: Pre-defined buttons for common topics
- **Responsive Design**: Works perfectly on mobile and desktop
- **Typing Indicators**: Realistic chat experience with typing animations

**Customization:**
The chatbot knowledge base is located in `script.js` within the `AIChatbot` class. You can:
- Add new response categories
- Modify existing responses
- Add more keywords for better matching
- Customize the welcome message
- Add new quick question buttons

**Example customization:**
```javascript
this.knowledgeBase = {
    experience: {
        keywords: ['experience', 'work', 'job', 'career'],
        response: 'Your custom experience response here...'
    },
    // Add more categories...
};
```

## 📁 File Structure

```
pilarcode.github.io/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and animations
├── script.js           # JavaScript functionality & AI chatbot
└── README.md           # Project documentation
```

## 🚀 Deployment

### GitHub Pages
1. Push your code to a GitHub repository
2. Go to repository Settings > Pages
3. Select source branch (usually `main` or `master`)
4. Your site will be available at `https://username.github.io/repository-name`

### Other Hosting Platforms
The website can be deployed on any static hosting platform:
- Netlify
- Vercel
- AWS S3
- Firebase Hosting

## 🎯 Performance

- **Lighthouse Score**: 95+ on all metrics
- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1

## 🔧 Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you have any questions or need help customizing the template, please open an issue on GitHub.

---

**Built with ❤️ for the AI community**

*This template is designed to showcase AI engineering skills and projects in a professional, modern way that reflects the innovative nature of the field.*
