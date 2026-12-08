# Footer Section UI Upgrade

Responsive runnable recreation of the attached **FOOTER SECTION UI UPGRADE** video.

## Included sections

### Basic Footer
- Design&Code logo and short brand description
- Social links: Facebook, X, Instagram, LinkedIn, YouTube
- Quick Links, Company and Support columns
- Newsletter email field with submit button
- Copyright row, Privacy Policy, Terms of Service and Sitemap

### Premium Footer
- Branded introduction and colorful social links
- Product, Company and Resources link columns with icons
- Highlighted newsletter card: “Stay in the Loop”
- Email subscription field and privacy/terms consent checkbox
- Decorative purple accents and bottom legal navigation

## Functionality
- Responsive desktop, tablet and mobile layout
- Email input validation
- Premium newsletter requires the consent checkbox
- Submit confirmation feedback
- Navigation placeholders show a helper toast until real destinations are connected

## Run locally
No framework or dependencies required.

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Structure

```text
footer-section-ui-upgrade/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── README.md
```

## Source fidelity
The video clearly shows the Basic Footer Section and Premium Footer Section. Its HTML/CSS source panels are partly readable; the visible premium footer structure and selected CSS rules (grid columns, social shadows, Facebook color, link alignment and transition) are reproduced in the code preview. The rest is a complete implementation of the visible design, not a byte-for-byte copy of an original repository.

Newsletter submissions are front-end demo behavior only. Connect an email marketing service or backend endpoint before production.
