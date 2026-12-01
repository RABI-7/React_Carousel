# Ex.05 – Explore the World: Interactive Image Carousel

A modern, responsive travel destination Image Carousel application built with **React**, **React Hooks**, **CSS3**, and **Vite**, featuring a dark luxury aesthetic and zero external carousel libraries.

## Features

- **Smooth Sliding Transitions**: Hardware-accelerated horizontal track transition (`translate3d`) with subtle image zoom and animated caption reveal.
- **Infinite Looping**: Seamlessly wraps from the last destination back to the first and vice versa.
- **Autoplay with Hover Pause/Resume**: Automatically advances slides every 3 seconds, pauses immediately when the pointer hovers over the carousel, and resumes when the pointer leaves.
- **Manual Play / Pause Control**: Interactive status pill lets users toggle autoplay on or off at any time while displaying live playback state (`Autoplay`, `Paused on hover`, or `Paused`).
- **Clickable Dot Indicators**: Dynamic dot/pill navigation below the image stage that updates automatically and jumps directly to any slide.
- **Slide Metadata & Counter**: Displays destination location badge, title, short description, and current image counter (e.g., `2 / 6`).
- **Keyboard & Touch Support**: Navigate with `ArrowLeft` / `ArrowRight` keyboard keys or touch swipe gestures on mobile devices.
- **Responsive Design**: Adapts cleanly across desktop, tablet, and mobile viewports with accessible ARIA roles and reduced-motion support.

## Technologies Used

- **React 19** (Functional Components)
- **React Hooks**: `useState`, `useEffect`, `useRef`, `useCallback`
- **JavaScript (ES6+)**
- **CSS3** (Flexbox, custom properties, backdrop-filter glassmorphism, responsive media queries)
- **Vite 6**

## Project Structure

```text
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── components/
    │   ├── ImageCarousel.jsx
    │   └── ImageCarousel.css
    ├── data/
    │   └── images.js
    ├── App.jsx
    ├── App.css
    └── main.jsx
```

## Installation & Running

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. **Create a production build**:
   ```bash
   npm run build
   ```

4. **Preview the production build locally**:
   ```bash
   npm run preview
   ```
