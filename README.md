# Mayank Singh — Software & DevOps Engineer

**Builds software that ships, runs in production, and automates the boring parts.**

My personal portfolio: Node.js and Python services, Go for platform infrastructure, Kubernetes on AWS, CI/CD and GitOps, plus the products I build and run on the side. A monochrome banner with an orbiting astronaut and a live deploy terminal open the page, followed by an interactive CI/CD pipeline, hands-on product previews, my toolkit, and experience at IBM and Deloitte.

[Live portfolio](https://mayank-singh.vercel.app/) · [GitHub](https://github.com/MS170998) · [LinkedIn](https://linkedin.com/in/mayanksingh17) · [Email](mailto:smayankanand3@gmail.com)

![Portfolio introduction: monochrome banner with the 3D astronaut, Mayank Singh’s profile, and a deploy terminal](screenshots/home.webp)

## Featured products

| Product | What it does | Try it |
| --- | --- | --- |
| **Hello Drawing** | A free online whiteboard for sketching, drawing, and thinking visually. No sign-up; drawings are saved in your browser. | [hellodrawing.com](https://hellodrawing.com/) |
| **RealTimeNote** | Share a live room link to read and edit text together across devices. No account or installation needed. | [realtimenote.com](https://realtimenote.com/) |
| **Recto** | A free, open-source resume builder that runs entirely in the browser and exports print-ready A4 PDFs. | [rectocv.live](https://rectocv.live/) |
| **Physio with Monica** | Free illustrated, bilingual (English and Hindi) home-exercise guides for physiotherapy patients and their families. | [physiowithmonica.online](https://physiowithmonica.online/) |

![Products section with the Recto and Physio with Monica homepages](screenshots/products.webp)

## Inside the portfolio

- **Introduction:** A monochrome banner with the 3D astronaut orbited by tech badges, a profile row, and a terminal that types out a deploy.
- **Impact and How I ship:** Count-up stats from real work, and an interactive CI/CD pipeline (Code → Build → Containerize → Deploy → Observe) that runs when you scroll to it.
- **Products:** See the real Recto and Physio with Monica homepages, recolor a Hello Drawing sketch, or type into a mirrored RealTimeNote. Each card links to the live product.
- **Skills and experience:** Grouped skills with brand icons and a glass lens that follows your pointer, plus expandable IBM and Deloitte entries with metrics and certifications.
- **Light and dark themes:** A clean single-column layout with a theme toggle. The saved theme is applied before first paint, so there is no flash.
- **Command menu:** Press ⌘K / Ctrl+K to jump to a section, open a product, copy the email address, or change theme and motion.
- **Accessibility:** A skip link, visible keyboard focus, labeled controls, a focus-trapped command menu, and support for reduced-motion preferences. A footer control also turns motion on or off.
- **Performance:** The 3D scene loads only after the page is idle, renders only while visible, and its texture is pre-converted to greyscale (no per-frame CSS filter). The terminal animation pauses off-screen and stops after a few runs.

The drawing and note previews run locally in the portfolio; nothing is sent anywhere.

## Built with

| Layer | Tools |
| --- | --- |
| Interface | React 18, JavaScript, CSS |
| 3D scene | Three.js, React Three Fiber |
| Fonts | Geist, Geist Mono, Instrument Serif (Google Fonts) |
| Development and build | Vite, PostCSS (Autoprefixer) |
| Deployment | Vercel |

## Run locally

You’ll need Node.js, npm, and Git.

```bash
git clone https://github.com/MS170998/Portfolio-website.git
cd Portfolio-website
npm ci
npm run dev
```

Open the local URL printed by Vite. Press `Ctrl+C` in the terminal to stop the server.

The portfolio runs entirely in the browser. No environment variables, backend service, or API keys are required.

## Build and preview

```bash
npm run build
npm run preview
```

The production build is written to `dist/`. The preview command serves that build locally; open the URL printed in the terminal and press `Ctrl+C` when finished.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server with hot reload. |
| `npm run build` | Generate the production build in `dist/`. |
| `npm run preview` | Serve the production build for local review. |

## Project structure

```text
public/
  favicon.svg                 Portfolio monogram
  products/                   Product screenshots used in previews
screenshots/                  Images used in this README
src/
  assets/3d/spaceman.glb      Astronaut model (greyscale texture)
  components/
    Navbar.jsx                Floating navigation and theme toggle
    Hero.jsx                  Banner, profile, about, deploy terminal, connect links
    Spaceman.jsx              3D astronaut scene
    Section.jsx               Shared section frame with a header row
    Pipeline.jsx              Impact stats and the CI/CD pipeline
    Projects.jsx              Product content and interactive previews
    Experience.jsx            Skills and experience
    SkillIcon.jsx             Brand and line icons for skills
    Contact.jsx               Closing call to action
    CommandPalette.jsx        ⌘K / Ctrl+K command menu
  data/index.js               Navigation, stats, pipeline, skills, experience
  data/brandIcons.js          Brand logo paths from Simple Icons
  utils/hooks.js              Scroll reveal, in-view, and count-up helpers
  App.jsx                     Page composition, theme and motion preferences
  index.css                   Styling, themes, and responsive layouts
  main.jsx                    React entry point
index.html                    Metadata, fonts, and the pre-paint theme script
```

### Update the content

- **Products:** Edit the `products` array in `src/components/Projects.jsx`. The preview components live in the same file.
- **Stats, pipeline, skills, experience, and navigation:** Edit `src/data/index.js`.
- **Introduction and about:** Edit `src/components/Hero.jsx`.
- **Contact details:** The email address and social links are in `src/data/index.js`.
- **Appearance:** Edit `src/index.css`; theme colors are CSS variables at the top. Page titles, fonts, and social metadata live in `index.html`.

## Deployment

The portfolio is live at [mayank-singh.vercel.app](https://mayank-singh.vercel.app/). The connected Vercel project automatically deploys pushes to `main`.

For a new Vercel setup, import this repository, select the **Vite** framework preset, use `npm run build` as the build command, and `dist` as the output directory. No environment variables are needed.

## Credits

- [Falling spaceman model](https://sketchfab.com/3d-models/tenhun-falling-spaceman-fanart-9fd80b6a259f41fd99e6f56eee686dc5) by **wallmasterr**.
- Brand icons from [Simple Icons](https://simpleicons.org/) (CC0 1.0).
- Layout inspired by [rakshity.me](https://rakshity.me/).
