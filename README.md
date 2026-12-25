# Krishna's Portfolio

[![Live Website](https://img.shields.io/badge/Live-Website-2ea44f?style=for-the-badge&logo=githubpages)](https://doondisatyakrishna.github.io/Krishna_Portfolio/)
[![Deployment](https://github.com/doondisatyakrishna/Krishna_Portfolio/actions/workflows/pages.yml/badge.svg)](https://github.com/doondisatyakrishna/Krishna_Portfolio/actions/workflows/pages.yml)

My personal portfolio website showcasing my projects, technical skills, experience, interests and learning journey in Data Analytics, Data Science, Machine Learning and Software Development.

The portfolio includes a built-in content management system that allows me to publish blogs and update portfolio information without manually modifying the source code.

**[Visit Portfolio ↗](https://doondisatyakrishna.github.io/Krishna_Portfolio/)**

---

## Features

- Responsive glassmorphism design
- Smooth animations and transitions
- Project showcase with category filtering
- Markdown-supported blogging system
- Blog search and category filtering
- Integrated content management editor
- Editable profile, skills, experience and interests
- Social and professional profile integration
- GitHub-based content storage and version control
- Automated deployment through GitHub Actions

## Tech Stack

| Technology | Purpose |
|---|---|
| React | User interface |
| TypeScript | Application development |
| Vite | Development and production builds |
| Tailwind CSS | Styling and responsive design |
| Motion | Animations and transitions |
| React Markdown | Blog rendering |
| Lucide React | Interface icons |
| Simple Icons | Social platform icons |
| GitHub REST API | Content management |
| GitHub Actions | CI/CD |
| GitHub Pages | Hosting |

## Architecture

The portfolio follows a Git-based content management approach. All portfolio information and blog posts are maintained in a centralized JSON file.

```mermaid
flowchart TD
    A[Content Editor] --> B[GitHub API]
    B --> C[Update content.json]
    C --> D[GitHub Repository]
    D --> E[GitHub Actions]
    E --> F[Production Build]
    F --> G[GitHub Pages]
    G --> H[Visitors]
```

Each published update creates a new commit and automatically triggers a production deployment.

This architecture provides version history, content recovery and static hosting without requiring a separate database or continuously running backend server.

## Project Structure

```text
Krishna_Portfolio/
├── .github/
│   └── workflows/
│       └── pages.yml
├── public/
├── scripts/
│   ├── dev.mjs
│   └── setup.mjs
├── src/
│   ├── components/
│   ├── App.tsx
│   ├── Editor.tsx
│   ├── content.json
│   ├── data.ts
│   ├── store.ts
│   ├── types.ts
│   ├── main.tsx
│   ├── editor.css
│   └── index.css
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Local Development

### Prerequisites

- Node.js 24
- npm
- Git
- GitHub CLI (for publishing)

### Installation

Clone the repository:

```bash
git clone https://github.com/doondisatyakrishna/Krishna_Portfolio.git
cd Krishna_Portfolio
```

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Open the local portfolio at:

```text
http://127.0.0.1:5173/
```

### Production Build

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Updating Portfolio Content

For an already configured development environment:

```bash
git pull --ff-only
npm run dev
```

1. Open the private local editor URL displayed in the terminal.
2. Select **Open with GitHub CLI**.
3. Update the required portfolio sections.
4. Click **Publish all changes**.
5. Wait for the automated deployment to complete.

Content updates are committed directly to GitHub through the editor. Manual commits and pushes are unnecessary for routine content changes.

## Content Management

The editor supports the following sections:

| Section | Capabilities |
|---|---|
| Profile | Personal information, education, résumé and social links |
| Projects | Add, edit, categorize and remove projects |
| Experience | Manage professional experience and internships |
| Skills | Organize technical skills by category |
| Blogs | Write, preview, edit and publish Markdown articles |
| Interests | Manage personal and technical interests |
| News | Publish achievements and recent updates |

## Deployment

The website is automatically built and deployed to GitHub Pages whenever changes are pushed to the `main` branch.

Deployment progress can be monitored through [GitHub Actions](https://github.com/doondisatyakrishna/Krishna_Portfolio/actions).

## Acknowledgements

The original portfolio design was adapted from a friend's portfolio and customized with additional content management, blogging and automated publishing functionality.

## Connect With Me

- [Portfolio](https://doondisatyakrishna.github.io/Krishna_Portfolio/)
- [GitHub](https://github.com/doondisatyakrishna)
- [LinkedIn](https://www.linkedin.com/in/doondisatyakrishna/)

---

**Thirnati Doondi Satya Krishna**

Data Analytics · Data Science · Machine Learning · Backend Development