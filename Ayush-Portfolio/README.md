# Ayush Singh Rawat - Personal Portfolio

This is a personal portfolio website built with React, Vite, TypeScript, and Tailwind CSS.

## Features
- Responsive design for all devices
- Dark/light mode toggle
- Interactive UI with animations
- Contact form with EmailJS integration

## Development

To start the development server:
```
npm install
npm run dev
```

## Build

```
npm run build
```

## Contact form setup (EmailJS)
1. Create a free account at https://www.emailjs.com
2. Add an email service, and a template that uses the fields `user_name`, `user_email` and `message`
3. Copy `.env.example` to `.env` and fill in the three values below (also add them as environment variables on your hosting platform)

## Environment Variables
- VITE_EMAILJS_SERVICE_ID
- VITE_EMAILJS_TEMPLATE_ID
- VITE_EMAILJS_PUBLIC_KEY
