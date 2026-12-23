# Brunsbo Gästgifveri – demo

Next.js, React och TypeScript med ren CSS. Inga animationsbibliotek.

## Kom igång

    npm install
    npm run dev

Öppna http://localhost:3000. Kräver Node 20.9 eller nyare.

## Var saker ligger

- `src/lib/site.ts`: rum, tider, priser, lokaler och länkar, på svenska och engelska
- `src/components/`: en fil per del av sidan
- `src/app/globals.css`: färger överst, all rörelse längst ner
- `public/img/`: hotellets egna foton, uppskalade med Real-ESRGAN

## Demo eller live

`LIVE = false` i `site.ts` döljer sidan för Google och märker den "Designförslag".
Sätt `true` först när hotellet har sagt ja.

## Lägga ut på Vercel

Importera repot. Inga miljövariabler behövs.

## Kolla med hotellet före lansering

- Tar Ekobyn 90 eller 100 personer? Deras sidor säger olika, här står 90.
- Är postnumret 532 94 eller 532 96? Här står 532 94.
- Tiderna är de ordinarie. Bara nyårsafton är inlagd som stängd.
- Byt gärna till originalfoton. Några rumsbilder var bara 500 pixlar breda.
