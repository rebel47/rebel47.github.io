# Mohammad Ayaz Alam - AI Engineer & Applied ML Developer Portfolio

Personal portfolio website showcasing production multi-agent systems, local LLM applications, enterprise NLP frameworks, and scalable machine learning pipelines.

Live website: [rebel47.github.io](https://rebel47.github.io)

## Features

- **Recruiter-focused layout**: core qualifications, current roles, key metrics, and CV / Portfolio PDF downloads up front.
- **Featured projects** with architecture breakdowns, plus a **searchable project archive** with category filters.
- **Experience timeline**, skills matrix, education and certifications.
- **Light & dark themes** with system-preference detection and saved preference.
- **No client-side framework**: the output is static HTML, CSS and a few small vanilla JS modules. [Eleventy](https://www.11ty.dev/) assembles the page at build time.

## Editing content

All page content lives in YAML files under [`src/_data/`](src/_data/). You rarely need to touch HTML.

| To change…                                        | Edit                                                      |
| ------------------------------------------------- | --------------------------------------------------------- |
| Name, email, social links, CV path, SEO text, nav | [`site.yml`](src/_data/site.yml)                          |
| Availability pill, bio, portrait facts            | [`hero.yml`](src/_data/hero.yml)                          |
| Fast-facts cards (90M+, 2+ Yrs, …)                | [`metrics.yml`](src/_data/metrics.yml)                    |
| Featured project cards                            | [`projects/featured.yml`](src/_data/projects/featured.yml) |
| Project archive table                             | [`projects/archive.yml`](src/_data/projects/archive.yml)   |
| Archive filter categories                         | [`projects/categories.yml`](src/_data/projects/categories.yml) |
| Work experience                                   | [`experience.yml`](src/_data/experience.yml)              |
| Skills and spoken languages                       | [`skills.yml`](src/_data/skills.yml)                      |
| Degrees and certifications                        | [`education.yml`](src/_data/education.yml)                |

Each file starts with a comment describing its fields. A few conventions:

- **Bold text**: bullet-style fields (project features, experience highlights, skills, hero bio) accept inline Markdown such as `**FastAPI**`. If a line *starts* with `**`, wrap it in quotes, because YAML treats a leading `*` specially.
- **Counts are automatic**: "View All N Projects", the filter pill and the status bar are computed from `archive.yml`.
- **Replacing the CV**: overwrite `src/assets/CV.pdf` (or `Portfolio.pdf`). The public URL stays `/assets/CV.pdf`, and the "Portfolio PDF (N Pages)" label updates itself.
- **Social share image** (the preview LinkedIn/Slack show): after changing your name, role, summary or photo, run `npm run social-card` to regenerate `src/assets/social-preview.jpg`. Requires Google Chrome.
- **Section headings and intros** (e.g. "Selected Systems & Products") live in the section templates in [`src/_includes/sections/`](src/_includes/sections/).

## Run locally

Requires Node.js 20+.

```sh
npm install
npm start        # dev server with live reload at http://localhost:8080
npm run build    # production build into _site/
```

## Deployment

Every push to `master` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the site and publishes `_site/` to GitHub Pages. Pull requests run the build only, so broken YAML or templates are caught before merge.

One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Project structure

```
src/
  index.njk                 Page composition: the order of sections
  _data/                    Content (YAML), see "Editing content" above
  _includes/
    layouts/base.njk        <head>, meta tags, theme bootstrap, header/footer
    sections/               One template per page section
    partials/               Header, footer, project card, archive, shared macros
    previews/               Decorative mockups shown in featured cards
  _config/icons.js          SVG icon set, used as {% icon "name" %}
  css/
    main.css.11ty.js        Bundles the files below into /css/main.css (order = cascade)
    tokens.css              Colors, shadows, radii, fonts (light + dark)
    base.css                Reset and base element styles
    components/             Buttons, badges, tags
    layout/                 Header, footer, shared section styles
    sections/               One stylesheet per page section, media queries included
  js/
    main.js                 Entry point
    theme.js, mobile-nav.js, copy-email.js, archive.js, scrollspy.js, contact-form.js
  assets/                   CV, Portfolio PDF, favicons, social card → /assets/
  image/                    Headshot (WebP), project logos and screenshots → /image/
scripts/social-card.mjs     Generates the social share image (npm run social-card)
eleventy.config.js          Build configuration
```

## Contact

- **Email**: [alam.ayaz47@gmail.com](mailto:alam.ayaz47@gmail.com)
- **LinkedIn**: [linkedin.com/in/ayaz-alam](https://linkedin.com/in/ayaz-alam)
- **GitHub**: [github.com/rebel47](https://github.com/rebel47)
