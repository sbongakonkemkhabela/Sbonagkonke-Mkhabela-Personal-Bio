# Sbonagkonke Mkhabela Personal Bio

<div align="center">

# Sbongakonke Mkhabela

### Personal Portfolio · Education · Technology

An editorial-style portfolio telling the story of my path into software engineering.

**[View the live site →](https://sbongakonkemkhabelapersonalbioo.vercel.app/)**

![HTML5](https://img.shields.io/badge/HTML5-242522?style=flat&logo=html5&logoColor=F5F1E8)
![CSS3](https://img.shields.io/badge/CSS3-242522?style=flat&logo=css3&logoColor=F5F1E8)
![JavaScript](https://img.shields.io/badge/JavaScript-242522?style=flat&logo=javascript&logoColor=F5F1E8)
![License: MIT](https://img.shields.io/badge/License-MIT-777A60?style=flat)

</div>



---

## About this project

I am an Information Technology student at Eduvos, majoring in Software Engineering. This website presents my educational journey, the work I am doing to keep developing as a programmer, and my goals for the future. It also supports my university bursary application.

It is designed as a short story in five chapters rather than a conventional CV page: **The Beginning**, **The Turning Point**, **The Work Continues**, **The Future** and **The Opportunity**. It then closes with supporting documents and contact details.

## Features

- Editorial design with a serif and sans-serif type pairing and a restrained, earthy palette
- Fully responsive layout, recomposed for tablet and mobile instead of just shrunk
- Accessible mobile navigation with keyboard support (Escape closes the menu)
- Gentle scroll-reveal animations that switch off for visitors who prefer reduced motion
- Skip link, visible focus states, labelled form fields and semantic HTML5
- Contact form that opens the visitor's email app with the message pre-filled (no server required)
- Zero frameworks and zero build step

## Built with

| Technology | Used for |
|---|---|
| **HTML5** | Page structure and semantic content |
| **CSS3** | Design tokens (custom properties), grid and flexbox layout, responsive rules, animation |
| **JavaScript (vanilla)** | Mobile menu, scroll-reveal, contact form handling |
| **Google Fonts** | Playfair Display (headlines) and DM Sans (body text) |

## Project structure

```
portfolio/
├── index.html          # Page content and structure
├── styles.css          # Design tokens, layout, responsive and reduced-motion rules
├── script.js           # Mobile menu, scroll-reveal, contact form
├── assets/
│   └── images/         # Screenshots and images
├── cv.pdf              # My CV (add this file to enable the CV link)
├── .gitignore
├── LICENSE
└── README.md
```

## Getting started

### Prerequisites

A modern web browser (Chrome, Edge, Firefox or Safari). Nothing else needs to be installed.

### Run it locally

```bash
# 1. Clone the repository
git clone https://github.com/sbongakonkemkhabela/portfolio.git

# 2. Move into the folder
cd portfolio

# 3. Open index.html in your browser
#    macOS:    open index.html
#    Windows:  start index.html
#    Linux:    xdg-open index.html
```

You can also serve it locally if you prefer:

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

## Customising

All colours, fonts and spacing are CSS custom properties at the top of `styles.css`:

```css
:root {
  --ivory: #F5F1E8;
  --charcoal: #242522;
  --olive: #777A60;
  --serif: 'Playfair Display', Georgia, serif;
  --sans: 'DM Sans', system-ui, sans-serif;
}
```

Change them there and the whole site updates. To add a project, copy the `.feature` block in the Chapter 3 section of `index.html` and update the title, description, tags and links.

## Deployment

The site is hosted with GitHub Pages:

1. Push the repository to GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then save.
4. The site goes live at `https://sbongakonkemkhabela.github.io/portfolio/`.

## Accessibility

- Logical heading hierarchy and semantic landmarks (`header`, `nav`, `main`, `section`, `footer`)
- Colour choices checked for readable contrast
- Fully keyboard-navigable, with visible focus indicators
- Descriptive link text, and external links announce that they open in a new tab
- `prefers-reduced-motion` respected

## Roadmap

- [ ] Add a live demo link and screenshot for each project
- [ ] Add verified certificate links
- [ ] Add my CV as a downloadable PDF

## Author

**Sbongakonke Mkhabela**

- GitHub: [@sbongakonkemkhabela](https://github.com/sbongakonkemkhabela)
- LinkedIn: [sbongakonkemkhabela](https://linkedin.com/in/sbongakonkemkhabela)
- Email: [mkhabelafefe@gmail.com](mailto:mkhabelafefe@gmail.com)

## Licence

Released under the [MIT Licence](LICENSE). The personal written content and story on the site are my own, so please don't copy them as yours. You're welcome to reuse the code structure and styling.
