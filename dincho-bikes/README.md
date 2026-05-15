# Dincho Bikes — Website

Premium website voor Dincho Bikes, Maastricht.

## Pagina's

| Bestand | Pagina |
|---|---|
| `index.html` | Homepage |
| `about.html` | Over Ons |
| `services.html` | Services |
| `bikes.html` | Fietsen (met filter) |
| `repairs.html` | Reparaties + Prijzen |
| `reviews.html` | Alle klantreviews |
| `gallery.html` | Galerij |
| `contact.html` | Contact + FAQ + Map |

## Structuur

```
dincho-bikes/
├── index.html
├── about.html
├── services.html
├── bikes.html
├── repairs.html
├── reviews.html
├── gallery.html
├── contact.html
├── sitemap.xml
├── robots.txt
├── css/
│   └── styles.css
├── js/
│   └── script.js
└── images/
    ├── storefront.jpg
    ├── interior1.jpg
    ├── interior2.jpg
    ├── workshop.jpg
    ├── logo.png
    ├── bike1.jpg
    ├── bike2.jpg
    └── bike3.jpg
```

## Deployment

Upload alle bestanden naar je webhosting (bijv. via FTP of cPanel).

### Vereisten
- Geen server-side taal nodig (puur HTML/CSS/JS)
- Werkt op elke standaard webhosting
- Aanbevolen: HTTPS inschakelen via Let's Encrypt

### Google Maps (contact.html)
Vervang de Maps iframe `src` URL in `contact.html` met jouw echte Google Maps Embed API URL:
1. Ga naar [Google Maps Embed API](https://developers.google.com/maps/documentation/embed/get-started)
2. Genereer een embed URL voor "Tongersestraat 12a01, 6211 LV Maastricht"
3. Vervang de `src` van het `<iframe>` in `contact.html`

### Contactformulier
Het contactformulier simuleert momenteel een verzending. Koppel het aan een echte back-end via:
- **Formspree** (gratis): voeg `action="https://formspree.io/f/YOURCODE"` toe aan het `<form>` element
- **Netlify Forms**: voeg `data-netlify="true"` toe aan het `<form>` element
- Of gebruik een eigen PHP/Node.js handler

## Winkelinfo

- **Naam**: Dincho Bikes
- **Adres**: Tongersestraat 12a01, 6211 LV Maastricht
- **Tel**: +31 68 328 8777
- **E-mail**: info@fietswinkelmaastricht.nl
- **BTW**: NL856075255B02
- **Openingstijden**: Ma 12-18 | Di-Wo-Vr 10-18 | Do 10-20 | Za 10-15 | Zo Gesloten

## Design

- **Kleuren**: Navy `#0B2D5C` · Orange `#F26A21` · Green `#009B72` · Cream `#F7F5F2`
- **Fonts**: Bebas Neue (display) · DM Serif Display (serif) · DM Sans (body)
- **Features**: Sticky navbar · Mobile menu · Scroll reveal · Parallax · Marquee reviews · Bike filter · Gallery lightbox · FAQ accordion · Animated counters
