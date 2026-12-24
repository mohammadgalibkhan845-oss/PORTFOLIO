# MohammadGalibKhan.Dev — Portfolio Website

Personal portfolio website for **Mohammad Galib Khan** — Software Developer | Java & DSA | AI Enthusiast.

Built with **React 19** and **Vite 6** featuring an editorial graph-paper aesthetic, torn-paper transitions, scroll-linked parallax, polaroid project cards, responsive layouts across desktop/tablet/mobile, direct CV download, and WhatsApp quick chat.

## Highlights

- **Hero Section**: Curved SVG `PORTFOLIO` display lettering with scroll-linked `--sy` parallax, high-resolution transparent portrait cutout, availability status indicator, and direct CTAs.
- **About (`HELLO`)**: Selection-boxed ID card with `Download CV` button (`public/Mohammad_Galib_Khan_CV.pdf`), introduction, Education (`B.Tech, Computer Science Engineering`, `3rd Year`, JNCT Bhopal / RGPV), 12-tile Skills grid with tooltips, and project/community highlights.
- **Name Band**: Torn-paper dark marquee section with dual solid/outline scrolling typography, angled stickers, and pinned polaroid cutout.
- **Featured Work (`THE WORK`)**: Taped polaroid cards opening an accessible detail modal (`Escape` / backdrop / close button + focus restore) with full descriptions, tech tags, live URLs, and GitHub repositories:
  - **Client Acquisition Funnel System (NexLeads)** — [Live](https://www.nexleads.tech/) · [GitHub](https://github.com/mohammadgalibkhan845-oss/Funnel-Aquisition-)
  - **Civic Reporting System (Jan-Seva)** — [Live](https://jan-seva-web.vercel.app/) · [GitHub](https://github.com/salmanxdev/Jan-Seva)
- **What I Do**: Numbered index covering Web Development, Backend & APIs, DevOps & Cloud, and AI & Automation (`NEW`).
- **Contact (`LET'S TALK.`)**: Lined-paper contact note form with client-side validation (`mailto:`), social links (GitHub, LinkedIn, Instagram), and floating WhatsApp button.

## Performance & Accessibility

- Preconnected Google Fonts (`Archivo`, `Caveat`, `JetBrains Mono`) with zero render-blocking CSS `@import`.
- Optimized WebP assets (`fetchPriority="high"` hero cutout at `2.4×` Retina resolution; `loading="lazy"` + `decoding="async"` on below-the-fold media).
- GPU-composited scroll layers (`translateZ(0)`, `will-change: transform`) with `prefers-reduced-motion` support.
- Semantic `<main>` landmark, explicit button types, modal focus management, and zero horizontal overflow from `360px` to `1440px+`.

## Project Structure

```text
├── index.html                        # Entry HTML, meta tags & Google Fonts preconnect
├── vite.config.js                    # Vite + React configuration
├── public/
│   ├── favicon.svg                   # Site favicon
│   └── Mohammad_Galib_Khan_CV.pdf    # Downloadable CV
└── src/
    ├── main.jsx                      # React root
    ├── App.jsx                       # Portfolio sections & interactive modal/form
    ├── styles.css                    # Complete design system, animations & responsive rules
    ├── components/
    │   └── Torn.jsx                  # Deterministic torn-paper clip-path wrapper
    ├── hooks/
    │   └── useMotion.js              # Scroll parallax (--sy) & reveal observer hooks
    ├── data/
    │   └── portfolio.js              # Personal details, skills, projects, services & links
    └── assets/                       # Optimized WebP portraits & project screenshots
```

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Contact

- **Email**: [mohammadgalibkhan845@gmail.com](mailto:mohammadgalibkhan845@gmail.com)
- **GitHub**: [github.com/mohammadgalibkhan845-oss](https://github.com/mohammadgalibkhan845-oss)
- **LinkedIn**: [linkedin.com/in/mohammad-galib-khan-252693386](https://www.linkedin.com/in/mohammad-galib-khan-252693386/)
- **Instagram**: [instagram.com/galib.core](https://www.instagram.com/galib.core/)
