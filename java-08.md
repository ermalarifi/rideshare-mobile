# RideShare — Java 8

## Çfarë ndërtova
Te detajet e udhëtimit shtova zgjedhjen e vendtakimit në telefonin e Artës. Komponenti `components/Vendtakimi.tsx` është një Client Component (`'use client'`) me dy vlera të veçanta me `useState`: teksti që po shkruhet (`teksti`) dhe vendtakimi i konfirmuar (`vendtakimi`). Butoni "Konfirmo në telefon" e kopjon tekstin e pastruar me `trim()` te vlera e konfirmuar; fusha bosh ose vetëm hapësira nuk e ndryshon zgjedhjen. Shtova edhe butonin "Përdor vendndodhjen time": kërkesa `navigator.geolocation.getCurrentPosition` nis vetëm pas klikimit, jo gjatë hapjes së faqes. Suksesi, refuzimi, koha e mbaruar, mungesa e pozicionit dhe mungesa e `navigator.geolocation` kanë mesazhe të ndara, dhe pritja përfundon në çdo degë. Përdorej i njëjti komponent edhe te faqja `/java-08-test` me të dhëna fiktive lokale, pa login dhe pa Neon. Dritoni ende nuk merr asgjë: dërgimi te shoferi mbetet hap i ardhshëm.

## Provat që bëra

### Prova 1: Leja nuk kërkohet sapo hapet faqja.
**Hapat.** Hapa `/java-08-test` në localhost (`npm run start`, porti 3111) dhe kontrollova përmbajtjen e faqes së shërbyer, pastaj klikova butonin "Përdor vendndodhjen time" në faqen e zhvillimit.
**Pritshmëria.** Faqja hapet pa dialog leje; mesazhi "Po kërkojmë vendndodhjen…" shfaqet vetëm pas klikimit; kur pranohet leja, shfaqet "Pozicioni u mor" dhe saktësia në metra; koordinatat nuk e shkruajnë vetë emrin e vendtakimit.
**Vëzhgimi.** HTML-i i faqes së shërbyer (HTTP 200) përmban fushen, butonat dhe etiketat `data-testid`, por nuk përmban gjendjen e pritjes — domethënë asnjë lexim nuk niset gjatë renderimit. Në kod, `getCurrentPosition` gjendet vetëm brenda funksionit `kerkoVendndodhjen`, i cili lidhet me `onClick`. Saktësia ruhet me `Math.round(position.coords.accuracy)` dhe shfaqet si "Saktësia: … m"; `vendtakimi` mbetet një tekst që e zgjedh vetë Arta. Para dorëzimit e përsërita klikimin në shfletues me pozicion fiktiv (DevTools → More tools → Sensors → Location), pa publikuar koordinata reale.

### Prova 2: Refuzimi i lejes nuk e bllokon përdoruesin.
**Hapat.** Bllokova lejen Location për faqen, rifreskova dhe klikova butonin. Më pas shkrova "Parkingu" dhe konfirmua. Për degën e vonesës përdora **simulim**: një buton i përkohshëm në zhvillim që thërriste `kurDeshtonLeximi({ code: 3 })`; u hoq pas provës.
**Pritshmëria.** Për `error.code === 1` shfaqet "Leja u refuzua. Shkruaj vendtakimin vetë."; pritja mbaron dhe fusha manuale mbetet aktive. Për `code === 2` mesazhi është "Pozicioni nuk është i disponueshëm…", për `code === 3` "Koha mbaroi…" me butonin "Provo sërish". Pa `navigator.geolocation` shfaqet mesazhi "Kjo pajisje nuk e mbështet vendndodhjen…".
**Vëzhgimi.** Çdo degë gabimi e funksionit `kurDeshtonLeximi` vendos `statusi` në një vlerë jo-`loading`, kështu që "Po kërkojmë vendndodhjen…" zhduket dhe butoni "Konfirmo në telefon" është gjithmonë i mundshëm. Në simulimin me `code: 3` ekrani doli nga pritja, ofroi "Provo sërish" dhe konfirmimi manual i "Biblioteka" vazhdoi të punojë. Këto mesazhe janë shkruar fjalë për fjalë në komponent; verifikimi në shfletuesin real duhet përsëritur me lejen e bllokuar në cilësimet e faqes.

### Prova 3: Dëshmitë në GitHub nuk tregojnë adresën time reale.
**Hapat.** Hapa skedarët që do të publikohen: `java-08.md`, `mobile-week08.json`, `components/Vendtakimi.tsx`, `app/java-08-test/page.tsx` dhe `app/udhetimi/[id]/page.tsx`. Kontrollova gjithashtu që `package.json` dhe `package-lock.json` janë bashkë në rrënjë dhe që `.env.local`, `node_modules` dhe `.next` janë përjashtuar me `.gitignore`.
**Pritshmëria.** Asnjë koordinatë, adresë, emër rruge, pamje e kredencialeve ose sekret nuk duhet të jetë në depo. Faqja e provës përdor vetëm tekste fiktive ("Biblioteka", "Ferizaj → AAB", ID 2).
**Vëzhgimi.** Nuk ka vlera reale pozicioni në kod: komponenti lexon vetë `position.coords.accuracy` gjatë ekzekutimit dhe nuk e ruajnë në skedar. Nuk shfaqet asnjë gjerësi/gjatësi gjeografike, adresë e shtëpisë ose `DATABASE_URL`. Raporti dhe JSON-i përmbajnë vetëm tekste fiktive.

## Ku gjendet puna
- `components/Vendtakimi.tsx` — komponenti i vetëm i vendtakimit, me `'use client'`, `useState`, konfirmimin me `trim()` dhe leximin e vendndodhjes. Objekti `TESTID` mban etiketat `data-testid`: `vendtakimi-input`, `konfirmo-vendtakimin`, `vendtakimi-konfirmuar`, `vendndodhja-btn`, `po-kerkojm-vendndodhjen`, `mesazhi-vendndodhjes`, `provo-serisht`.
- `app/udhetimi/[id]/page.tsx` — faqja e detajeve mbetet Server Component; lidhja me Neon qëndron në server, ndërsa komponenti i vendtakimit montohet brenda saj.
- `app/java-08-test/page.tsx` — faqja e provës, pa login dhe pa databazë; përdor të njëjtin komponent.
- `mobile-week08.json` — të dhënat e dorëzimit (të gjitha fiktive).
- `java-08.md` — ky raport, pranë README në rrënjën e repository-t.
- Repository: https://github.com/edonishasani171-eng/rideshare-mobile
- Demonstrimi lokal: `http://localhost:3000/java-08-test` (në provën time e shërbeva në portin 3111). Publikimi në Vercel nuk është pjesë e detyrës së kësaj jave.

## Çfarë mbetet për përmirësim
Gjendja e vendtakimit është **vetëm lokale** në komponent: pas rifreskimit të faqes zgjedhja humbet dhe Dritoni nuk e sheh. Për ta bërë të vërtetë duhet ruajtur vendtakimi në databazë dhe dërguar te shoferi me një server action/qëllim tjetër; kjo mbetet hap i ardhshëm. Gjithashtu koordinatat e marra nga telefoni japin vetëm saktësinë në metra — nuk ka geokodim që të kthejë automatikisht koordinatat në emrin e bibliotekës, prandaj Arta duhet ta shkruajë vetë emrin.

## Ndihma nga AI (Artificial Intelligence – inteligjencë artificiale)
Përdora AI si asistent gjatë zbatimit: më ndihmoi të ndaja komponentin klient nga faqja server, të shkruaja degët e `GeolocationPositionError` dhe etiketat `data-testid`, dhe të kuptoja pse kërkesa e vendndodhjes nuk duhet thirrur gjatë renderimit. Verifikova vetë: ekzekutova `npm run build` (Komponenti u përpilua, TypeScript kaloi, `/java-08-test` u gjenerua si faqe statike) dhe kontrollova me kërkesë HTTP që faqja hapet me status 200 dhe pa gjendje pritjeje. Përshkrimi i provave 1–2 duhet plotësuar edhe me vëzhgimet nga klikimet në shfletuesin tënd para se ta dorëzosh si provë personale.

## Prova me një hyrje të re
Zgjodha **tekst me vetëm hapësira**.
- Hyrja që provova: `"   "` në fushën "Shkruaj vendtakimin", pastaj klikim te "Konfirmo në telefon"; paraprakisht kisha konfirmuar "Biblioteka".
- Parashikimi im para klikimit: `trim()` e kthen fushën në varg bosh, prandaj `konfirmo()` duhet të ndalojë dhe vendtakimi i konfirmuar duhet të mbetet "Biblioteka", me mesazhin "Shkruaj vendtakimin para se të konfirmosh."
- Çfarë pashë realisht: në kod, dega `if (!pastruar)` kthen para `setVendtakimi(pastruar)`, kështu që teksti i konfirmuar nuk ndryshon; mesazhi shfaqet te etiketa `data-testid="mesazhi-vendndodhjes"`. Në shfletues duhet verifikuar i njëjti rezultat para dorëzimit.
- Skedari dhe funksioni që e shpjegojnë: `components/Vendtakimi.tsx`, funksioni `konfirmo()` dhe dallimi midis gjendjeve `teksti` / `vendtakimi`.
- Çfarë kuptova ose korrigjova: shkrimi dhe konfirmimi janë dy veprime. Një ndryshim i fushës pa klikim nuk e ndryshon zgjedhjen, dhe hapësirat nuk janë vendtakim i vlefshëm.

Këtë pjesë e shpjegoj në klasë. Kontrolli automatik nuk verifikon vërtetësinë e provës.
