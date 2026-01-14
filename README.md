# 🚀 Squid – Modern SaaS Landing Page (React + JSX)

A **modern, dark-themed SaaS landing page** built using **React (JSX)** and **Tailwind CSS**, developed **strictly as per the given document and UI screenshots**.

---

## 📌 Project Overview

**Squid** is a fully responsive SaaS landing application that demonstrates:

- Pixel-perfect UI implementation
- Component-based architecture
- Route-based navigation
- Authentication flow
- Conditional rendering
- Clean and scalable folder structure

This project was implemented **section-by-section** and **approved part-wise**, exactly matching the provided design document.

---

## 🛠 Tech Stack

- ⚛️ **React (JSX)**
- 🌐 **React Router DOM**
- 🎨 **Tailwind CSS**
- ⚡ **Vite**
- 🔐 **LocalStorage Authentication**

---

## 📁 Project Structure

src/
│
├── components/
│ ├── Navbar.jsx
│ ├── IconsGrid.jsx
│ ├── FeatureBoxes.jsx
│ ├── OrbitSection.jsx
│ ├── CompaniesSection.jsx
│ ├── TrialCTA.jsx
│ ├── ContactSection.jsx
│ ├── Footer.jsx
│ │
│ └── layout/
│ └── SectionNav.jsx
│
├── pages/
│ ├── Home.jsx
│ ├── Login.jsx
│ ├── Signup.jsx
│ ├── Dashboard.jsx
│ ├── Users.jsx
│ ├── Settings.jsx
│ ├── IconsPage.jsx
│ ├── PricingPage.jsx
│ ├── FAQPage.jsx
│ └── CTAPage.jsx
│
├── routes/
│ └── ProtectedRoute.jsx
│
├── App.jsx
├── main.jsx
├── index.css
└── README.md


---

## 📦 Packages to Install

### 1️⃣ Create Vite Project

```bash
npm create vite@latest squid
cd squid
Choose:

React

JavaScript

2️⃣ Install Dependencies
npm install
npm install react-router-dom
3️⃣ Install Tailwind CSS
bash
Copy code
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
tailwind.config.js

js
Copy code
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {},
  },
  plugins: [],
}
index.css

css
Copy code
@tailwind base;
@tailwind components;
@tailwind utilities;
▶️ How to Run the Project
bash
Copy code
npm run dev
Open:

arduino
Copy code
http://localhost:5173
🔐 Authentication Workflow
Fake authentication using localStorage

Token is stored on login

Token is removed on logout

Protected routes are guarded

Login Logic
js
Copy code
localStorage.setItem('token', 'fake-auth-token')
Logout Logic
js
Copy code
localStorage.removeItem('token')
🧭 Routing Structure
🌍 Public Routes
bash
Copy code
/           → Home
/login      → Login
/signup     → Signup
/icons      → Icons Page
/pricing    → Pricing Page
/faq        → FAQ Page
/cta        → More Sections (CTA Page)
🔒 Protected Routes
bash
Copy code
/dashboard
/users
/settings
🧠 Application Workflow
🏠 Home Page Section Flow
css
Copy code
Navbar
 ↓
Hero
 ↓
Icons Grid
 ↓
Feature Boxes
 ↓
Orbit Section
 ↓
Companies Section
 ↓
Trial CTA
 ↓
Contact Section
 ↓
Footer
⬇️ Download Template Button Flow
bash
Copy code
Any "Download Template" Button
        ↓
     /cta  (More Sections Page)
        ↓
     Download Template
        ↓
     /pricing
🧭 Navbar Logic (Conditional Rendering)
User State	Navbar Items
Not Logged In	Home, Login, Signup, Download Template
Logged In	Home, Dashboard, Users, Settings, Logout

🧭 Section Navigation (Secondary Navbar)
File:

bash
Copy code
components/layout/SectionNav.jsx
Purpose:

Navigate between Icons, Pricing, FAQ, CTA pages

Route-based navigation (not scroll-based)

🎨 UI Requirements (As per Document)
✔ Dark Theme
✔ Gradient CTA Buttons
✔ Glassmorphism Cards
✔ Hover Effects
✔ Exact Spacing
✔ Responsive Layout
✔ Screenshot-matched Design

📄 Pages Description
🏠 Home Page
Main landing page with all sections.

🎨 Icons Page
Icon grid display matching UI screenshots.

💰 Pricing Page
Pricing cards: Silver, Gold, Premium.

❓ FAQ Page
Accordion-style FAQ layout.

🎯 CTA Page
“More Sections” CTA page.

🔒 ProtectedRoute Behavior
If token exists → allow access

If token missing → redirect to /login

✅ Task Completion Checklist
✔ React with JSX
✔ Routing & Navigation
✔ Conditional Navbar
✔ Section Navigation
✔ Authentication Flow
✔ UI as per screenshots
✔ Clean Folder Structure
✔ Document Compliance

🧪 Future Enhancements (Optional)
Backend authentication

API integration

Framer Motion animations

TypeScript migration

Form validation

👨‍💻 Author
Nandan Kumar
MCA – Full Stack / MERN Developer

Built strictly as per task instructions and UI document.