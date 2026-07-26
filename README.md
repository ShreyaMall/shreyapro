# Shreya Mall - Premium Portfolio

A full-featured, production-ready personal portfolio built with React (Vite), React Router, Tailwind CSS, Bootstrap, Framer Motion, React Icons, and EmailJS.

## Features
- **Modern Premium Design**: Dark and Light mode support with glassmorphism UI.
- **Fully Responsive**: Mobile-first approach, looks great on all screen sizes.
- **Smooth Animations**: Powered by Framer Motion and custom CSS keyframes.
- **Interactive Elements**: Custom cursor, floating background blobs, scroll progress bar, and animated page transitions.
- **Complete Sections**: Home, About, Skills, Projects, Experience, Education, Certificates, Services, Testimonials, Blog, and Contact.
- **Working Contact Form**: Integrated with EmailJS.

## Tech Stack
- React 18
- Vite
- Tailwind CSS v3
- Bootstrap (for layout structures as requested)
- Framer Motion
- React Router DOM
- React Icons
- React Fast Marquee
- React Type Animation
- EmailJS

## Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Configure EmailJS
Update the credentials in `src/components/Contact.jsx` with your own keys from [EmailJS](https://www.emailjs.com/):
- `YOUR_SERVICE_ID`
- `YOUR_TEMPLATE_ID`
- `YOUR_PUBLIC_KEY`

### 3. Start development server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) to view it in your browser.

## Customization
- **Theme Colors**: Easily customizable in `tailwind.config.js`.
- **Content Data**: All section data is stored in the `src/data/` folder for easy updates.

## License
MIT License
