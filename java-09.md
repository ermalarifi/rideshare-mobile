# RideShare — Java 9

## Çfarë ndërtova
Arta (udhëtari) shton një udhëtim të Dritonit si favorit. Komponenti `components/Favorit.tsx` është një Client Component që mbështet dy vlera (`të preferuarat` dhe `ylli`) dhe thirr Server Action-in `app/favorit/actions.ts`, i cili i përbashkëson `lib/favorit.ts` dhe insertimin në tabellën `favorit` të Neon-it. Kërkesa e rezervimit nuk ekziston këtë javë; preferimi është vetëm shtuar dhe konsumimi i tij është pamje të përditshme.

## Provat që bëra

### Prova 1: Ruajtja e favorit në server dhe UI-ja e suksheshme.
**Hapat.** Hap `/java-09-test`, kliko "Ruaj udhëtimin" dhe prati shënimin e serverit.
**Pritshmëria.** Gjithashtu në komponentin lokale dhe në serverin: klikimi shfaq "Po presim konfirmimin e serverit." deri në "U ruajt te të preferuarat." Pas përgjigjes së suksesshme, mesazhi i pritjes largohet dhe ylli bënte një numër në 1; "Dritoni: 2 vende. Nuk merr kërkesë rezervimi."
**Vëzhgimi.** Komponenti kujton statusin `poKërkoj` dhe të dy vlera të veçanta; butoni nuk nis dot kërkesë tjetër gjatë pritjes.

### Prova 2: Përsëritja nuk krijojë kopje.
**Hapat.** Kliko dy herë "Ruaj udhëtimin".
**Pritshmëria.** Serveri përdor `ON CONFLICT (udhetim_id, udhetari_id) DO NOTHING` dhe kontrollon `RETURNING id`; nëse shtimi e përshtatë mësohet, rezultati mbetet i vjetë dhe UI-ja nuk e bëjë "të preferuarat" të dyfishësojë.
**Vëzhgimi.** Komponenti e reseton gjendjen pas çdo klikimi dhe ri-lexon statusin nga serveri; për një përdorues dhe një udhëtim nuk duhet të mbetet më shumë se një preferim.

### Prova 3: Refuzimi dhe riprovi.
**Hapat.** Në komponentin lokale përdor një handler dhe në serverin një Action; provo edhe me një handler që kthen `{ sukses: false }`.
**Pritshmëria.** Kur serveri kthehet me `{ sukses: false }`, komponenti u kthen në gjendjen e parë dhe shfaq "Nuk u ruajt. Provo përsëri."
**Vëzhgimi.** Butoni nuk nuk tërheq dot deri në klikimin tjetër gjatë pritjes; `poKërkoj` e mbyllë pritjen pas çdo kthesës.

## Ku gjendet puna
- `lib/favorit.ts` — funksionet `lexoFavorit` dhe `ruajFavorit` (Neon).
- `app/favorit/actions.ts` — Server Action `ruajFavorit`.
- `components/Favorit.tsx` — UI e Artës për ruajtjen e favorit.
- `app/udhetimi/[id]/page.tsx` — e integruar me faqen e detajeve.
- `app/java-09-test/page.tsx` — faqja e provës lokale.
- `schema-java09.sql` — tabela `favorit` dhe indeksat.
- `mobile-week09.json` — të dhënat e dorëzimit.
- `java-09.md` — ky raport, pranë README në rrënjën e repository-t.
- Repository: https://github.com/edonishasani171-eng/rideshare-mobile

## Çfarë mbetet për përmirësim
- Leximi i favorit të Artës nga serveri pas rifreskimit të faqes dhe për përdoruesit e tjerë.
- Gjithashtu, kujtesa e preferimit nuk llogaritet si rezervim: shtimi nuk kërkohet leje dhe nuk shfaqet etiketë të përditshme.

## Ndihma nga AI (Artificial Intelligence – inteligjencë artificiale)
Përdora AI si asistent gjatë zbatimit të Server Action-it, të tipit të dhëna të favorit dhe të përmbush logjikën të dy vlerave. Verifikova vetë me `npm run build` dhe me një test të browser-it headless në `/java-09-test`.

## Prova me një hyrje të re
Zgjodha **dy klikime të shpejta** në butonin "Ruaj udhëtimin".
- Hyrja që provova:
- Parashikimi im para klikimit:
- Çfarë pashë realisht:
- Skedari dhe funksioni që e shpjegojnë:
- Çfarë kuptova ose korrigjova:

Këtë pjesë e shpjegoj në klasë. Kontrolli automatik nuk verifikon vërtetësinë e provës.
