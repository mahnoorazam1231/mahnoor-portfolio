# Mahnoor Azam — Portfolio

A fully responsive personal portfolio landing page built with React.js and
Tailwind CSS, created as part of the MERN stack internship task.

## Project Overview

A single-page portfolio with a sticky navigation bar, hero section, About
Me, Skills, Projects, Contact (with a working contact form UI), and a
footer. The hero features a small canvas-based animation of moving,
connecting "agents" — a nod to the agent-based modeling project featured
later on the page.

## Live Demo

`Add your Vercel/Netlify link here after deploying`

## Technologies Used

- React.js (Vite)
- Tailwind CSS
- JavaScript (ES6+)
- HTML5 Canvas (hero animation)

## Folder Structure

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── AgentNetwork.jsx   # animated canvas used inside Hero
│   ├── About.jsx
│   ├── Skills.jsx
│   ├── Projects.jsx
│   ├── Contact.jsx
│   └── Footer.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## Installation Steps

1. Clone the repository:
   ```
   git clone https://github.com/<your-username>/<your-repo-name>.git
   cd <your-repo-name>
   ```
2. Install dependencies:
   ```
   npm install
   ```
3. Start the development server:
   ```
   npm run dev
   ```
4. Open the printed local URL (usually `http://localhost:5173`) in your browser.

## Build for Production

```
npm run build
```

The optimized output is generated in the `dist/` folder.

## Notes

- Replace the placeholder GitHub/LinkedIn links in `Contact.jsx`,
  `Footer.jsx`, and `Projects.jsx` with your real profile and repo URLs.
- The contact form is UI-only; connect it to a service like Formspree or
  your own backend if you want it to actually send messages.
