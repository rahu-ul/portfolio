# Rahul Sharma Portfolio

A modern, responsive developer portfolio showcasing my projects, skills, open-source work, education, and experience as a MERN stack developer and Computer Science student.

The portfolio is built as an animated single-page application with React, TypeScript, Vite, Tailwind CSS, and Framer Motion.

## Highlights

- Responsive layout for desktop, tablet, and mobile
- Dark and light theme support
- Animated hero section with a typing effect
- Filterable project showcase
- Skills, experience, education, achievements, and current-focus sections
- Live GitHub contribution chart
- Downloadable resume
- Contact form interface
- Scroll spy navigation, custom cursor, loading screen, and back-to-top control
- SEO metadata and deployment configuration for Vercel and Netlify

## Featured Projects

- **PlayHub** - MERN video streaming platform with Gemini-powered features
- **RapidKV** - High-performance Java in-memory key-value store
- **Shopora** - Full-stack e-commerce platform
- **Monestry 360** - Smart India Hackathon MERN platform
- **Anuvaad India** - E-commerce platform connecting Indian artisans with NRIs
- **RideFlow** - Location-aware MERN ride-booking platform
- **Spotify Clone** - Responsive music streaming interface built with vanilla web technologies
- **Golden Knot Display** - Responsive digital wedding invitation

## Tech Stack

| Area | Technologies |
| --- | --- |
| Frontend | React, TypeScript, Tailwind CSS |
| Build Tool | Vite |
| Animation | Framer Motion |
| Icons | React Icons |
| Routing | React Router DOM |
| Deployment | Vercel, Netlify |

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm

### Installation

```bash
git clone <your-repository-url>
cd portfolio
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Available Scripts

```bash
npm run dev      # Start the development server
npm run build    # Type-check and create a production build
npm run preview  # Preview the production build locally
npm run lint     # Run ESLint
```

## Project Structure

```text
portfolio/
|-- public/
|   |-- project/             # Project images
|   |-- resume.pdf           # Downloadable resume
|   |-- favicon.svg
|   `-- robots.txt
|-- src/
|   |-- components/
|   |   |-- layout/          # Navbar and footer
|   |   |-- sections/        # Portfolio page sections
|   |   `-- ui/              # Reusable UI components
|   |-- data/index.ts        # Portfolio content and links
|   |-- hooks/               # Theme, typing, scroll, and count hooks
|   |-- types/               # TypeScript interfaces
|   |-- utils/               # Shared utilities
|   |-- App.tsx
|   |-- index.css
|   `-- main.tsx
|-- netlify.toml
|-- vercel.json
|-- tailwind.config.js
`-- vite.config.ts
```

## Customization

Most portfolio content is managed in [`src/data/index.ts`](src/data/index.ts). Update this file to change:

- Navigation items
- Social links
- Hero typing text and statistics
- Projects
- Skills
- Experience
- Education
- Achievements

Other useful customization points:

- Update personal introduction and avatar in `src/components/sections/HeroSection.tsx`
- Update current focus cards in `src/components/sections/CurrentFocusSection.tsx`
- Update GitHub username and pinned repositories in `src/components/sections/GitHubSection.tsx`
- Update contact details in `src/components/sections/ContactSection.tsx`
- Replace `public/resume.pdf` with the latest resume
- Update SEO metadata, canonical URL, and social preview data in `index.html`
- Change colors, fonts, and design tokens in `tailwind.config.js` and `src/index.css`

> Note: The contact form currently simulates a successful submission. Connect it to EmailJS, Formspree, or a backend API before using it in production.

## Production Build

```bash
npm run build
npm run preview
```

The production output is generated in the `dist` directory.

## Deployment

The repository includes configuration for both Vercel and Netlify.

### Vercel

Import the repository into Vercel and use:

- Build command: `npm run build`
- Output directory: `dist`

### Netlify

Import the repository into Netlify and use:

- Build command: `npm run build`
- Publish directory: `dist`

Both deployment configurations include single-page application routing support.

## Contact

- GitHub: [github.com/rahu-ul](https://github.com/rahu-ul)
- LinkedIn: [linkedin.com/in/rahu-ul](https://www.linkedin.com/in/rahu-ul/)
- Email: [rahul.sharma2023@glbajajgroup.org](mailto:rahul.sharma2023@glbajajgroup.org)

## License

This project is intended for personal portfolio use. Feel free to use it as inspiration for your own portfolio, but replace the personal content, projects, and branding.
