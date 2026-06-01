# SECR4483 — Security Learning Hub 🛡️

Interactive study notes + MCQ quiz app for **SECR4483 Secure Programming**.  
Built with React + Vite, served by nginx, containerised with Docker.

---

## 📦 What's inside

```
secr4483-app/
├── Dockerfile          ← Multi-stage build (node → nginx)
├── docker-compose.yml  ← One-command start
├── nginx.conf          ← SPA routing + caching config
├── package.json        ← React 18 + Vite 5
├── vite.config.js      ← Build config
├── index.html          ← HTML entry point
└── src/
    ├── main.jsx        ← React root
    ├── App.jsx         ← All UI components (Home, Chapter, README, Quiz)
    ├── data.js         ← All 6 chapters: notes + 60 MCQ questions
    ├── markdown.js     ← Lightweight markdown → HTML renderer
    └── index.css       ← Full dark-theme stylesheet
```

---

## 🚀 Quick Start (Docker — recommended)

### Prerequisites
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running

### Run with Docker Compose
```bash
# 1. Clone / unzip the project folder
cd secr4483-app

# 2. Build and start (first time ~1-2 min)
docker compose up --build

# 3. Open in browser
open http://localhost:3000
```

### Useful commands
```bash
docker compose up -d          # Run in background (detached)
docker compose down           # Stop the container
docker compose logs -f        # Live logs
docker compose up --build     # Rebuild after code changes
docker ps                     # Check running containers
```

---

## 💻 Run Without Docker (dev mode)

### Prerequisites
- Node.js 18+ installed

```bash
cd secr4483-app
npm install
npm run dev
# → Opens at http://localhost:5173
```

### Build for production
```bash
npm run build       # outputs to /dist
npm run preview     # preview the production build locally
```

---

## 🎓 App Features

| Feature | Description |
|---------|-------------|
| 📁 **6 Chapter Folders** | Topics 1–6, each with colour-coded cards |
| 📖 **README Viewer** | Full lecture notes rendered as markdown |
| ⚡ **Practice Mode** | Instant feedback + explanation after each answer |
| 📝 **Exam Mode** | Answers hidden until the end |
| 🎲 **Mixed Quiz** | 60 questions shuffled from all chapters |
| 📊 **Results Screen** | Score, percentage, grade, per-question review |

### Chapters covered
1. 🛡️ Fundamentals of Security — CIA Triad, Security Goals
2. 🏗️ Secure Systems Design — 8 Threat Categories
3. ⚙️ Secure Design Principles — 13 Security Principles
4. 🔑 Password Security — Hashing, Salting, 4 Attack Categories
5. 💉 SQL Injection Protection — Attack Types, Parameterized Queries
6. ⚡ Cross-Site Scripting — Reflected, Stored, DOM-based, CSRF

---

## 🐳 Docker Details

The Dockerfile uses a **multi-stage build**:

```
Stage 1 (node:20-alpine)   → npm install + vite build → /dist
Stage 2 (nginx:alpine)     → copy /dist → serve on port 80
```

Final image size: ~25 MB (nginx:alpine is very lightweight)

Port mapping: `localhost:3000` → container port `80`

---

## 🛠️ Troubleshooting

**Port 3000 already in use?**
```bash
# Edit docker-compose.yml, change the port:
ports:
  - "8080:80"     # use 8080 instead
# then visit http://localhost:8080
```

**Container won't start?**
```bash
docker compose logs secr4483-app   # check error output
```

**Want to update the app?**
```bash
# Edit src/ files, then:
docker compose up --build
```
