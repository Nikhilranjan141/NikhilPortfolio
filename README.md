# Nikhil Ranjan Kumar — Developer Portfolio

Personal portfolio of **Nikhil Ranjan Kumar**, a Computer Science & Engineering student and full-stack developer based in Bhopal, India.

**Live website:** https://YOUR-DOMAIN.vercel.app/

## Built with

- Semantic HTML
- CSS
- Vanilla JavaScript
- GSAP and ScrollTrigger for motion
- Lenis for smooth scrolling

The portfolio is a lightweight static website. Project and profile content is maintained in `config.js`; `script.js` renders the configured projects, skills, navigation links and interactions.

## Portfolio sections

- Introduction and developer profile
- About and specialization
- Selected projects
- Technical skills
- Frequently asked questions
- Contact form and social links

## Featured projects

- **DISHAA** — A hackathon frontend for browsing PM internship opportunities, with a floating chatbot.
- **Adarsh Gram** — A village development monitoring dashboard with maps, charts and gap analysis.
- **SecureFin** — A fintech fraud detection dashboard with a transaction alert feed, detection rules, suspicious users and analytics.
- **Lawyer Times** — A legal news platform with articles, court-wise sections and news gathered from feeds.
- **FlowLimiter** — Full-stack MERN rate limiting system with three algorithms, Redis-backed atomic enforcement and a React admin dashboard.
- **ApiVigil** — AI-powered API observability platform with ML-based anomaly detection and a RAG pipeline for root-cause analysis.
- **Resume Builder** — A resume builder with multiple templates, live preview and AI-assisted content through an OpenAI-compatible API.
- **ReachInbox** — An email scheduling platform with a React dashboard, CSV upload, BullMQ and Redis job queues and rate limiting.
- **AI Co-Pilot** — An AI assistant for public administration work: document summaries, meetings, complaints, schedules and speeches.
- **RakshakX** — A fraud intelligence console with a transaction simulator, risk gauge and community dashboard, built in React.
- **Virtual Assistant** — Shipra, a browser voice assistant that listens to commands, replies aloud and opens websites.
- **GitHub Profile App** — Search a GitHub username and see the profile and its repositories.
- **Quiz App** — An interactive quiz application built with React.
- **Flappy Bird** — A Flappy Bird style game that runs in the browser.
- **QR Code Generator** — A small web tool that generates a QR code from the text or link you enter.

Project source links are configured individually in `config.js`. Repositories that are private or not confirmed are not exposed as public Code links.

## Run locally

No build step or package installation is required for the static portfolio.

You can serve the directory with any local static file server. For example, with Python installed:

```bash
python -m http.server 8000
```

Then open http://localhost:8000/.

## Design assets

- `assets/hero-bg.webp` — mountain landscape behind the hero (CSS background).
- `assets/og-image.jpg` — 1200×630 social share image (Open Graph / Twitter card).
- `assets/portrait-cutout.webp` — portrait with transparent background, aligned to the arch in the hero background. Its position is set in `style.css` (`.hero-person`); if you replace either image, keep the arch aligned.

## Deployment and SEO files

The site is deployed on Vercel.

- `robots.txt` identifies the sitemap.
- `sitemap.xml` lists the canonical, indexable portfolio pages.
- `vercel.json` configures response security headers.

## Contact

- GitHub: https://github.com/Nikhilranjan141
- LinkedIn: https://www.linkedin.com/in/nikhil-ranjan-kumar-b5b6b9321
- LeetCode: https://leetcode.com/u/Nikhilranjandev/
- GeeksforGeeks: https://www.geeksforgeeks.org/profile/nikhilranjan141
- Email: nikhilranjanlkr@gmail.com
