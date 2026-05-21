# Koteswararao Nandikolu — Portfolio

A premium, production-ready personal portfolio built with **React.js** and **CSS custom properties**.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm start
# → Opens at http://localhost:3000
```

---

## 📁 Project Structure

```
portfolio/
├── public/
│   └── index.html              ← HTML shell (fonts loaded here)
├── src/
│   ├── assets/
│   │   └── images/             ← ★ Put profile pic + project screenshots here
│   ├── components/
│   │   ├── Loading.jsx         ← Intro animation
│   │   ├── Navbar.jsx          ← Sticky nav + hamburger
│   │   ├── Hero.jsx            ← Typing hero + avatar
│   │   ├── About.jsx           ← Bio + animated counters
│   │   ├── Skills.jsx          ← Skill cards + progress bars
│   │   ├── Projects.jsx        ← Project cards (image support)
│   │   ├── Experience.jsx      ← Internship timeline
│   │   ├── Achievements.jsx    ← Awards + certifications
│   │   ├── Education.jsx       ← Edu timeline
│   │   ├── Contact.jsx         ← Contact form + info
│   │   └── Footer.jsx
│   ├── data/
│   │   └── portfolioData.js    ← ★ Edit ALL content here
│   ├── App.js                  ← Root: theme, cursor, observers
│   └── index.css               ← Global styles + CSS variables
├── package.json
└── tailwind.config.js
```

---

## 🖼️ Adding Your Profile Picture

1. Copy your photo into `src/assets/images/` (e.g. `profile.jpg`)
2. Open `src/data/portfolioData.js`
3. Change:
   ```js
   profilePic: null,
   ```
   to:
   ```js
   profilePic: require('./assets/images/profile.jpg'),
   ```

---

## 🖼️ Adding Project Screenshots

1. Take a screenshot of each project (1200×700 px recommended) and save to `src/assets/images/`
   - `wikipedia.png`
   - `expense.png`
   - `finance.png`

2. In `src/data/portfolioData.js`, update each project's `image` field:
   ```js
   image: require('../assets/images/wikipedia.png'),
   ```
   If no image is set (`null`), the card shows a beautiful gradient fallback automatically.

---

## ✏️ Editing Content

**All text, links, skills, and projects live in one file:**

```
src/data/portfolioData.js
```

- `personal`      → name, email, phone, LinkedIn, GitHub, profile pic
- `skills`        → categories + skill items with percentage
- `projects`      → title, image, description, tech tags, GitHub/demo links
- `experience`    → internship details
- `achievements`  → rank, scores
- `certifications`→ cert cards
- `education`     → degree, school, GPA

---

## 🌐 Deploying

### Vercel (recommended)
```bash
npm install -g vercel
npm run build
vercel --prod
```
Or connect your GitHub repo at vercel.com → New Project → auto-deploys on push.

### Netlify
```bash
npm run build
# Drag-and-drop the /build folder at netlify.com/drop
```
Or connect GitHub repo → Build command: `npm run build` → Publish dir: `build`

---

## ✨ Features
- 🌙 Dark / Light mode toggle
- ⌨️ Animated typing hero (5 roles including Spring Boot)
- 🖼️ Profile picture with spinning ring + floating skill chips
- 📸 Real project screenshots with gradient fallback
- 📊 Scroll-triggered skill progress bars
- 🔢 Animated stat counters
- 👁️ Section reveal on scroll
- 🖱️ Custom cursor with ring follow
- 📈 Scroll progress bar
- 📱 Fully responsive (mobile hamburger menu)
- 🚀 Production-ready build
