<div align="center">
  <br />
  <h1>✨ harry.dev ✨</h1>
  <p>
    <strong>A glassmorphic, 3D-infused, highly interactive personal portfolio built for modern web developers.</strong>
  </p>
  <br />
</div>

<hr />

## 🧠 The Vision (Why this exists)

Most developer portfolios are glorified PDFs. They list skills, show a few screenshots, and call it a day. **`harry.dev`** was built with a different philosophy: **The portfolio shouldn't just *show* the work; it should *be* the work.** 

This project is designed to be an interactive experience that proves technical competence through execution. It focuses heavily on performance, high-end aesthetics (glassmorphism), and developer-centric humor. It’s built to make recruiters say "ooh" and other developers say "how did he do that?" before immediately inspecting the DOM.

---

## 🛠️ The Tech Stack (How it works)

This project leverages a modern, robust, and animation-heavy front-end stack to achieve its fluid feel:

- **Core:** React 18, TypeScript, Vite
- **Routing:** React Router v6 (Client-side routing with `AnimatePresence` for seamless page transitions)
- **Styling:** Tailwind CSS (extended with custom CSS variables and glassmorphism utilities)
- **Animations:** Framer Motion (page transitions, micro-interactions, mobile menu)
- **3D Graphics:** Three.js (dynamic, interactive background scene)
- **Icons:** Lucide React

---

## 🚀 The Features (What has been done)

Every component in this project was built from scratch to serve a specific purpose and maintain a cohesive "builder energy" throughout the application.

### 1. Dynamic 5-Theme Engine 🎨
The site features a custom context-driven theme system. It seamlessly interpolates CSS variables and directly mutates the Three.js WebGL renderer in real-time without dropping frames.
- **Light:** Clean, minimal, standard.
- **Glass Aurora:** Deep purples and teals behind heavily frosted glass.
- **Midnight Gold:** Dark luxury with sharp gold wireframes.
- **Cyber Neon:** High-contrast hacker aesthetics.
- **??? (The 5th Theme):** A secret theme that requires specific knowledge to unlock.

### 2. Interactive Terminal (About Page) 💻
Replacing the standard "camera-shy" portrait is a fully functional React terminal component. 
- It parses commands like `help`, `whoami`, `skills`, `contact`, and `clear`.
- Features an organic auto-typing effect, syntax highlighting, and a blinking cruiser.

### 3. Animated Service Cards ⚙️
Static cards are boring. The services page features cards built with `framer-motion` that visually demonstrate the skill:
- **Frontend:** A code window that programmatically types out the exact React component rendering it.
- **Backend:** SVGs representing data packets flowing securely between an Auth node and a Database node.
- **Product:** An interactive "solar system" of nodes (MVP, AI, Revenue) that orbit and react to user hover events.

### 4. Live Status Indicator (SA Time) 🇿🇦
A dynamic badge that sits in the footer (and contact page) calculating current time in Johannesburg (GMT+2) and displaying a real-time status:
- `00:00 - 08:00`: 💤 Usually sleeping (or debugging a typo)
- `08:00 - 09:00`: ☕ Getting coffee, back shortly
- `09:00 - 18:00`: 💻 Writing code and breaking things
- `18:00 - 00:00`: ⚡ Running on fumes and caffeine

### 5. Liquid Glass SideRail Navigation 🧭
An iOS 26-inspired left navigation rail featuring a custom `useLensMagnify` hook. As your mouse moves near the rail, the icons smoothly magnify toward your cursor using spring physics.

### 6. Responsive Mobile Navigation 📱
A sleek hamburger menu that triggers a full-screen, blurry glass overlay using Framer Motion. It intelligently locks background scrolling to prevent user frustration.

### 7. Custom Error Handling (404 Page) 🚨
A catch-all `*` wildcard route intercepts broken links, displaying a massive glitched-out 404 message (using CSS mix-blend modes for a chromatic aberration effect) with humorous, self-aware copy.

---

## 🐇 The Rabbit Hole (Easter Eggs)

If you build a developer portfolio without hiding things in the code, did you even build it?

### **1. The Konami Code 🎮**
Hidden within the app is a global listener tracking keystrokes. If a user types the classic sequence (`Up, Up, Down, Down, Left, Right, Left, Right, B, A`), the site undergoes a massive transformation:
- **Global CSS Hijacking:** A massive CSS override strips all UI colors, replacing them with a strict `#00ff41` neon green on a transparent black glass background.
- **Digital Rain Canvas:** `MatrixRain.tsx` boots up in the root layout, rendering classic descending katakana characters over the entire screen.
- **Overclocked 3D Scene:** The `ThreeBackground` animation loop detects the state change and multiplies the rotation velocities of the Torus Knot and sparks by 15x.
- **Hacker Modal:** A secret modal appears awarding the user for their statistical improbability, granting access to the "Developer Stats" (like cups of coffee consumed).

### **Chances of Adding More Easter Eggs?**
**Extremely High.** 
The architecture is set up to easily support more hidden layers. Future ideas include:
- Typing `sudo rm -rf /` in the Terminal to trigger a fake site deletion animation.
- A hidden mini-game (like Pong or Snake) built entirely out of DOM elements hidden inside the 404 page.
- Secret keyboard shortcuts that trigger UI sound effects (mechanical keyboard clacks).

---

## 💻 Local Development

Want to spin this up locally?

```bash
# 1. Clone the repository
git clone https://github.com/HarryMofoka/Portfolio-site.git

# 2. Navigate to the directory
cd Portfolio-site

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

*Built with caffeine, React, and a refusal to use CSS templates.*
