# ÀRÍKÉ — Pampered on Sight

Adire fabrics and made-to-order clothing. React 18 + Vite.

## Run

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into /dist
```

## Before launch

1. **WhatsApp number**: set `WA_NUMBER` in `src/config.js` (digits only, with country code).
2. **Logo**: replace `src/components/Mark.jsx` and the wordmark in `Header.jsx` / `Footer.jsx` with the original logo file.
3. **Dream Avenue font**: add it with an `@font-face` rule in `src/styles/base.css`. Until then headings use Cormorant Garamond.
4. **Products**: edit `FABRICS` and `CLOTHES` in `src/config.js`. Patterns `p1`–`p6` live in `src/styles/patterns.css`; swap for real photos when ready.
5. **Testimonials**: add real customer words in `src/components/Testimonial.jsx`.

## Structure

```
src/
  App.jsx               page order
  config.js             WhatsApp number, messages, product data
  utils.js              reduced-motion helper
  hooks/                useSmoothScroll
  components/           Header, Hero, MagneticButton, ProductSection, Product,
                        About, HowItWorks, Testimonial, DeliveryFaqs, Footer,
                        BackToTop, PatternBand, WaLink, Mark
  styles/               base, header, buttons, hero, patterns, cards,
                        sections, backtotop, responsive
```
