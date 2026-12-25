# 🏆 Capsule - Awwwards SOTD Clone

![Capsule Showcase](https://raw.githubusercontent.com/ShowravKormokar/capsule/refs/heads/main/frontend/src/assets/showcase-img.png)

> ⚠️ **This website is still under construction. Not fully responsive yet. Try to see in desktop mode (1200px to 1900px width). Thanks🚨☠️**

A faithful React.js clone of the **"awwwards"** ([Awwwards.com](https://www.awwwards.com/sites/capsules-r)) SOTD-winning **"Capsule"** website by Moyra ([capsule.moyra.co](https://capsule.moyra.co)), which won Awwwards Site of the Day. This project was built for learning purposes to master advanced frontend techniques like scroll-triggered animations, smooth page transitions, and responsive design.

## 🚀 Live Demo

[View Live Project](https://showravkormokar.github.io/capsule/)

## ✨ Features

- **Smooth Animations:** Recreated the sophisticated scroll-driven animations from the original site using GSAP.
- **Modern Stack:** Built with a cutting-edge tech stack including React, Vite, and Tailwind CSS.
- **Pixel-Perfect UI:** Focused on replicating the original design's visual appeal and user interface details.
- **Smooth Scrolling:** Lenis-powered smooth scrolling for seamless page navigation.
- **Responsive Layout:** Optimized primarily for desktop screens (1200px–1900px).

## 🛠️ Tech Stack

| Layer | Technology | Version |
|-------|------------|---------|
| Framework | [React](https://reactjs.org/) | ^19.1.0 |
| Build Tool | [Vite](https://vitejs.dev/) | ^6.3.5 |
| Styling | [Tailwind CSS](https://tailwindcss.com/) | ^4.1.8 |
| Routing | [React Router DOM](https://reactrouter.com/) | ^7.6.2 |
| Animations | [GSAP](https://gsap.com/) | ^3.13.0 |
| GSAP React | [@gsap/react](https://github.com/gsap-gsap/react) | ^2.1.2 |
| Smooth Scroll | [Lenis](https://github.com/studio-freight/lenis) | ^1.0.42 |
| Icons | [React Icons](https://react-icons.github.io/react-icons/) | ^5.5.0 |
| Responsive Helpers | [react-responsive](https://github.com/contra/react-responsive) | ^10.0.1 |
| Deployment | [gh-pages](https://github.com/tschaub/gh-pages) | ^6.3.0 |

## 📦 Installation & Setup

To run this project locally, follow these steps:

1. **Clone the repository**
   ```bash
   git clone https://github.com/showravkormokar/capsule.git
   cd capsule
   ```

2. **Install dependencies**
   ```bash
   cd frontend
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:5173` by default.

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview the production build**
   ```bash
   npm run preview
   ```

## 📁 Project Structure

```
capsule/
├── frontend/                 # React Vite application
│   ├── public/
│   ├── src/
│   │   ├── assets/           # Images, videos, favicon
│   │   ├── components/       # Reusable UI components
│   │   ├── constants/        # Static data (welcome, feedback, activities)
│   │   ├── layouts/          # Page layout wrappers
│   │   ├── lib/              # Utility libraries (Lenis)
│   │   ├── pages/            # Page components
│   │   ├── Router/           # React Router configuration
│   │   ├── App.jsx
│   │   ├── index.css         # Tailwind CSS base styles
│   │   └── main.jsx          # Entry point
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── LICENSE.md
├── README.md
└── package.json              # Root metadata
```

## 🪧 Notice

To build this website only for study purposes and understanding animation and increase design knowledge.
All rights reserved ([capsule.moyra.co](https://capsule.moyra.co))

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests to improve this clone.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -m 'Add some feature'`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Open a pull request

## 📄 License

This project is licensed under the MIT License. See the [LICENSE.md](LICENSE.md) file for details.
