# CÉGNÉV KFT. - Generálkivitelező Weboldal

Modern, prémium weboldal egy magyar építőipari generálkivitelező cégnek.

## 🎨 Design Jellemzők

- **Színpaletta**: Sötét háttér (#111110), fehér tartalom, arany akcentszín (#c8a96e)
- **Tipográfia**: Barlow Condensed + Barlow (Google Fonts)
- **Reszponzív**: Mobile-first megközelítés, teljes reszponzivitás
- **Animációk**: Scroll-on-enter fade-in effektek, hover animációk

## 📋 Szekciók

1. **Navigáció** - Fix header, menü, CTA gomb
2. **Hero** - Főcím, statisztikák, akciógombok
3. **Szolgáltatások** - 15 szakterület, kártyarács, hover effektek
4. **Miért minket** - 4 előny, számozottan
5. **Folyamat** - 5 lépéses timeline, horizontális layout
6. **Referenciák** - Projektek galériája, aszimmetrikus grid
7. **Rólunk** - Képes szekció, statisztikák
8. **Kapcsolat** - Elérhetőségek, kontakt form
9. **Footer** - Linkek, elérhetőségek, copyright
10. **Lebegő CTA** - Fix gomb jobb alsó sarokban

## 🚀 Technológiák

- HTML5
- CSS3 (Flexbox, Grid, Animációk)
- Vanilla JavaScript
- Google Fonts

## 🛠️ Telepítés & Futtatás

1. Klónozza a repository-t
2. Nyissa meg az `index.html` fájlt egy böngészőben
3. Kész! Nincsenek további függőségek.

## ✨ Funkciók

- ✅ Reszponzív design (mobile, tablet, desktop)
- ✅ Smooth scroll navigáció
- ✅ Scroll animációk (fade-in + translateY)
- ✅ Lebegő CTA gomb (eltűnik a kapcsolat szekcióban)
- ✅ Működő kontakt form validációval
- ✅ Hover effektek gombök és kártyákon
- ✅ Fixed navbar scroll effektus
- ✅ Szürke placeholder fotók

## 📝 Testreszabás

### Cégnév módosítása
Keress a `CÉGNÉV KFT.` stringre és cseréld le mindenhol.

### Kontakt adatok
A `<section class="contact">` szekcióban módosítsd az elérhetőségeket.

### Szín módosítása
A `styles.css` fájlban az `:root` szekciót szerkeszd:

```css
:root {
    --color-dark: #111110;      /* Sötét háttér */
    --color-accent: #c8a96e;    /* Arany szín */
    --color-light: #f5f3ef;     /* Világos háttér */
}
```

### Valódi fotók beillesztése
Helyettesítsd a `.placeholder-box` és `.reference-image` elemeket valódi képekkel:

```html
<div class="reference-image" style="background-image: url('your-image.jpg');"></div>
```

## 📱 Reszponzív Breakpointok

- **Desktop**: 1200px+
- **Tablet**: 768px - 1024px
- **Mobile**: < 768px

## 📄 Fájlstruktúra

```
nconstruct/
├── index.html       # HTML szerkezet
├── styles.css       # Stílusok
├── script.js        # JavaScript interaktivitás
└── README.md        # Ez a fájl
```

## 🔗 Hasznos linkek

- [Google Fonts - Barlow](https://fonts.google.com/specimen/Barlow)
- [CSS Grid Guide](https://css-tricks.com/snippets/css/complete-guide-grid/)
- [Intersection Observer API](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API)

## 📄 Licenc

Saját használatra.

## 👨‍💼 Szerzõ

Generálkivitelezõ weboldal - 2025
