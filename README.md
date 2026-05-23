# Muhammad Talha — Portfolio

Premium, fully responsive developer portfolio built with **React.js (JSX)**, **Vite**, and **Tailwind CSS**.

## Tech Stack

- React.js + JSX
- Vite
- Tailwind CSS v4
- Framer Motion
- React Icons / Lucide React
- EmailJS
- React Router DOM
- Swiper.js
- AOS + Framer Motion animations

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Environment Variables

Copy `.env.example` to `.env` and fill in your values:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
VITE_GITHUB_USERNAME=your_github_username
```

### EmailJS Setup

1. Create an account at [emailjs.com](https://www.emailjs.com/)
2. Add an email service and template with fields: `name`, `email`, `message`
3. Copy your Service ID, Template ID, and Public Key to `.env`

### GitHub Stats

Set `VITE_GITHUB_USERNAME` to your GitHub username for live contribution graphs and language stats.

## Customization

- **Personal info & links:** `src/constants/index.js`
- **Projects:** `src/data/projects.js`
- **Skills:** `src/data/skills.js`
- **Experience:** `src/data/experience.js`
- **CV file:** Resume at `public/Talha_Saleem_Resume.png` (downloaded via “Download CV”)

## Build

```bash
npm run build
npm run preview
```

## Features

- Dark / Light mode
- Glassmorphism UI
- Particle background
- Custom cursor (desktop)
- Typing animation
- Animated counters
- Project cards with hover effects
- Testimonials slider
- Infinite tech marquee
- GitHub stats integration
- EmailJS contact form
- Loading screen
- Back-to-top button
- SEO meta tags
- Fully responsive design

---

Built with React.js & Tailwind CSS
