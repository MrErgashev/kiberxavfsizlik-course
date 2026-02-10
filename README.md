# Kiberxavfsizlik Kursi

Boshlang'ich daraja kiberxavfsizlik mikro-kursi — O'zbek tilida (Lotin).

## Sayt

**Live:** https://MrErgashev.github.io/kiberxavfsizlik-course/

## Xususiyatlar

- 30 ta dars (har bir slayd = 1 dars)
- Har bir dars: 1 jumlada, tushuntirish, terminlar, hayotiy misol, viktorina, xulosa
- Glossary (Lug'at) — barcha atamalar alifbo tartibida
- Qidiruv — darslar va lug'at bo'yicha
- Progress tracking — localStorage orqali
- 5 ta interaktiv simulyatsiya (xavfsiz, sintetik ma'lumotlar)

## Lokal ishga tushirish

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## PPT dan kontentni yangilash

1. PPTX faylni `source/` papkasiga joylashtiring
2. Slaydlarni chiqarib olish:
   ```bash
   npx tsx scripts/extract-pptx.ts source/your-file.pptx
   ```
3. Kontent generatsiya:
   ```bash
   npx tsx scripts/generate-content.ts scripts/raw-slides.json
   ```
4. Build va deploy:
   ```bash
   npm run build
   git add . && git commit -m "Update content" && git push
   ```

## Deploy

GitHub Actions avtomatik ravishda `main` branchga push qilinganda saytni deploy qiladi.

## Texnologiyalar

- Vite + React + TypeScript
- Tailwind CSS v4
- React Router (HashRouter)
- Fuse.js (qidiruv)
- @dnd-kit (drag-and-drop)
- GitHub Pages + GitHub Actions
