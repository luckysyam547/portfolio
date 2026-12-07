# Budithi Syampadma Sashank — Personal Portfolio Website

A professional, minimal **LIGHT-themed** portfolio website engineered for **Budithi Syampadma Sashank**, Computer Engineering Diploma student at **Andhra Polytechnic, Kakinada** (Amalapuram, Andhra Pradesh, India).

Designed with high-contrast navy and blue accents on a crisp white background, this portfolio positions the candidate for broad entry-level / fresher software and IT engineering roles (Software Engineer, Python Developer, Backend/Full-Stack Trainee, IT Systems & Support).

---

## 🚀 Live Demo & Structure

- **Design Philosophy:** Minimal, accessible, light theme (`#FFFFFF` background, `#0F172A` deep navy, `#2563EB` accent blue, and `#F8FAFC` slate card backgrounds).
- **Core Technology Stack:** Zero-dependency, standards-compliant HTML5, modern CSS3 custom properties, and vanilla ES6 JavaScript.
- **Key Sections:**
  1. **Top Announcement Bar:** Real-time seeking opportunities banner.
  2. **Header & Navigation:** Responsive sticky navigation with mobile drawer and active scroll spy.
  3. **Hero Section:** Clear fresher positioning, verified status pills, social links, and quick action buttons.
  4. **About Me:** Academic journey, verified location (Amalapuram, AP), core strengths, languages (English, Telugu), and soft skills.
  5. **Skills & Competencies:** Interactive category filter tabs for Programming Languages (Python, Java, C++, C, HTML/CSS, SQL), Core CS (DSA, DBMS, Networks, OS, Android Dev), Databases (SQL, MongoDB, JSON), Developer Tools (Git/GitHub, VS Code, Android Studio), and UI/UX Design (Figma, Canva, Photoshop).
  6. **Featured Project (SLMS):** Comprehensive technical breakdown of the **SLMS** (Python LAN monitoring and administration dashboard monitoring 19 computers with sockets, threading, JSON serialization, and Tkinter GUI) with interactive modal architecture deep-dive.
  7. **Education Timeline:** 
     - *Diploma in Computer Engineering*, Andhra Polytechnic, Kakinada (3rd Year / 6th Sem, Exp. 2027, Score: 59.33%).
     - *Secondary School Certificate (SSC)*, Sasi EM High School, Velivennu (CBSE, 74.8%, 2024).
  8. **Workshops:** Generative AI Workshop by *IncuXAI* (2026) and hands-on system laboratory work.
  9. **Contact & Connect:** Functional message form with client-side validation, direct social links (GitHub: [luckysyam547](https://github.com/luckysyam547), LinkedIn: [syampadma-sashank-budithi](https://www.linkedin.com/in/syampadma-sashank-budithi)), and editable placeholders for email and phone with instant copy-to-clipboard toast notifications.
  10. **Modals:** System architecture modal for SLMS and guidance modal for adding resume PDF.

---

## 📁 File Structure

```text
portfolio/
├── index.html                   # Semantic HTML5 single-page portfolio
├── css/
│   └── styles.css               # Light theme, responsive layouts & animations
├── js/
│   └── main.js                  # Scroll spy, modals, drawer, skills filter & form validation
├── assets/
│   ├── avatar.svg               # Geometric monogram vector avatar (BSS)
│   ├── slms-preview.svg         # SLMS 19-Node LAN dashboard illustration
│   └── resume-placeholder.txt   # Step-by-step instructions for dropping resume.pdf
└── README.md                    # Project documentation & deployment guide
```

---

## ✏️ Replacing Editable Placeholders

In accordance with strict verification guidelines, personal contact details and resume files are stored as clearly marked editable placeholders. Follow these steps to customize them:

### 1. Update Email Address
1. Open `index.html` in your text editor.
2. Search for: `[YOUR_EMAIL@DOMAIN.COM]`.
3. Replace it with your active email (e.g., `sashank.budithi@example.com`).

### 2. Update Phone Number
1. Search for: `[+91-XXXXXXXXXX]`.
2. Replace it with your actual contact number.

### 3. Attach Your Resume PDF
1. Save your completed resume PDF as `resume.pdf`.
2. Place the file inside the `assets/` folder (`assets/resume.pdf`).
3. In `index.html`, update the button from the modal trigger to a direct download link:
   ```html
   <a href="assets/resume.pdf" download="Budithi_Syampadma_Sashank_Resume.pdf" class="btn btn-primary">
     <i class="fa-regular fa-file-pdf"></i> Download Resume
   </a>
   ```

---

## 🌐 Deployment Instructions

### Option 1: Deploy to GitHub Pages (Recommended)
Because the candidate's GitHub username is `luckysyam547`, you can host this directly for free on GitHub:

1. Initialize git and commit the files:
   ```bash
   cd c:\projects\portfolio
   git init
   git add .
   git commit -m "Initial commit: Budithi Syampadma Sashank portfolio"
   ```
2. Create a repository on GitHub named `portfolio` (or `<username>.github.io`):
   ```bash
   git branch -M main
   git remote add origin https://github.com/luckysyam547/portfolio.git
   git push -u origin main
   ```
3. Enable GitHub Pages:
   - On GitHub, go to your repository **Settings** &rarr; **Pages**.
   - Under **Build and deployment** &rarr; **Branch**, select `main` and root `/`.
   - Click **Save**.
   - Your website will be live at: `https://luckysyam547.github.io/portfolio/`

---

### Option 2: Deploy to Vercel
1. Install Vercel CLI (optional) or use [vercel.com](https://vercel.com).
2. If using CLI:
   ```bash
   npm i -g vercel
   vercel
   ```
3. Or log into the Vercel dashboard, click **Add New Project**, import your GitHub repository, and click **Deploye**. No build command is required.

---

### Option 3: Deploy to Netlify
1. Log into [netlify.com](https://www.netlify.com).
2. Drag and drop the `portfolio` folder directly into the Netlify Drop box.
3. Your site is deployed immediately with a custom HTTPS URL.

---

### Option 4: Run Locally for Testing
You can preview the website immediately on your computer:
- **Using Python 3:**
  ```bash
  python -m http.server 8000
  ```
  Open `http://localhost:8000` in any web browser.
- **Using VS Code Live Server:**
  Right-click `index.html` and click **"Open with Live Server"**.

---

## 🎯 Verification & Integrity
- **Name:** BUDITHI SYAMPADMA SASHANK
- **Location:** Amalapuram, Andhra Pradesh, India
- **College:** Andhra Polytechnic, Kakinada (Diploma in Computer Engineering, 3rd Year / 6th Sem, Exp. 2027, 59.33%)
- **School:** Sasi EM High School, Velivennu (SSC, CBSE, 74.8%, 2024)
- **Flagship Project:** SLMS (Python LAN Monitoring & Administration Dashboard monitoring 19 computers; socket, threading, JSON, Tkinter)
- **Workshop:** Generative AI, IncuXAI (2026)
- **GitHub:** [https://github.com/luckysyam547](https://github.com/luckysyam547)
- **LinkedIn:** [https://www.linkedin.com/in/syampadma-sashank-budithi](https://www.linkedin.com/in/syampadma-sashank-budithi)
