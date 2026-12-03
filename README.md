# Madinaxon Mansurova — Portfolio

Shaxsiy portfolio sayti: dasturchi va grafik dizayner sifatida ishlar, xizmatlar va aloqa maʼlumotlari.

**Jonli sayt:** https://madinamansurova064.github.io/portfolio/

![Portfolio kartasi](images/og.jpg)

## Nima bor

- Ikki til: oʻzbek va ingliz (`UZ` / `EN`)
- Yorugʻ va qorongʻi mavzu, tanlov `localStorage`da saqlanadi
- Moslashuvchan dizayn va mobil menyu
- Interaktiv detallar: parallax teglar, sudraladigan stikerlar, 3D kartochkalar
- Koʻnikmalar Figma “qatlamlari” koʻrinishida
- Loyihalar `js/data.js` faylidan avtomatik chiqadi
- Tashqi kutubxonalarsiz: faqat HTML, CSS va JavaScript
- `prefers-reduced-motion` va klaviatura bilan boshqarish qoʻllab-quvvatlanadi

## Tuzilma

```
index.html              sahifa
css/style.css           barcha uslublar
js/data.js              matnlar, koʻnikmalar, loyihalar, kontaktlar
js/main.js              til, mavzu, menyu va animatsiyalar
images/                 rasm va ikonkalar
.github/workflows/      GitHub Pages avtomatik deploy
```

## Matn yoki loyiha qoʻshish

Barcha matnlar `js/data.js` faylida:

- `I18N` — ikki tildagi matnlar
- `SKILLS` — koʻnikmalar va darajalar (1–5)
- `PROJECTS` — loyihalar. Yangi loyiha qoʻshish uchun massivga yangi obyekt qoʻshing:
  `cover`, `tags`, `live`, `code` va `uz`/`en` tavsiflari.
- `CONTACT` — email va GitHub havolasi

## Lokal koʻrish

`index.html` faylini brauzerda ochish kifoya. Yoki:

```bash
python -m http.server 8000
```

soʻng `http://localhost:8000` manzilini oching.

## Deploy

`main` branchga har bir push avtomatik ravishda GitHub Pagesʼga chiqadi
(`.github/workflows/pages.yml`). Sayt manzili:

https://madinamansurova064.github.io/portfolio/
