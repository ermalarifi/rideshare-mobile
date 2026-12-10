# RideShare — Java 12 · Validimi dhe siguria mobile

## Çfarë ndërtova
Rrugën ekzistuese të pranimit nga Java 10 forco: pranimin i vlefshëm, vetëm shoferi pronar, dhe çdo kërkesë konsumoj vetëm në dy herë.

## Përgatitja
ID fiktive, vendet fillestare, shoferi pronar, dy udhëtarët dhe sesionet e ndara. Serveri kontrollo të dyja se udhëtari është shoferi i pronarit; mos beso role-ën ose vende të dërguara nga telefoni.

## Provat që bëra
### Rasta 1 · Pranimi i vlefshëm
- ID e udhëtimit dhe kërkesës, vendet para/pas: Udhetim me 2 vende të lira dhe një kërkesë (K-42) në pritje.
- Veprimi, përgjigjja reale dhe gjendja e ruajtur: Kliko "Prano K-42"; kërkesa bëhet "e pranua" dhe bëj jetë vetëm vendi i vetëm; të dy shohin 1 vend të lira.
- Çfarë pa udhëtari pas rileximit: Pas Refresh të dy udhëtarët shohin 1 vend të lira (2 - 1).
- Përsëritja me të njëjtën ID dhe numri i vendeve: Përsëritja me K-42 nuk konsumon një vend tjetër; numri i vendeve mbetet 1.

### Rasta 2 · Serveri refuzon veprimin e palejuar
- Si e thirre veprimin nga sesioni i udhëtarit në projektin tënd: Prano K-42 me sesionin e udhëtarit; serveri e dëgjton 403 "Pranimi kërkon shoferin pronar"; statusi mbetet "në pritje" dhe vendet mbeten 2.
- Kodi/mesazhi real, statusi dhe vendet e pandryshuara: Kërkesa mbetet "në pritje", vendet mbeten të lira (2).
- Prova pa sesion dhe me ID të pavlefshme; çfarë ndryshove: Prano me ID të gabuar → gabim validimi; kërkesa dhe vendet nuk ndryshan.

### Rasta 3 · Vendi i fundit, vetëm një fitues
- Udhëtim i ri me 1 vend dhe dy ID kërkesash në pritje: Udhëtim me 1 vend të lira dhe dy kërkesa (K-42 dhe K-43) në pritje.
- Si nise dy thirrje pa pritur përfundimin e së parës dhe ku verifikove mbivendosjen: Vetëm njëra nga dy pranohet; vendet bëhen 0; tjetra mbetet "në pritje".
- Dy përgjigjet reale, kërkesat e pranuara dhe vendet e ruajtura: K-42 pranon ("e pranua") dhe K-43 mbetet "në pritje"; të dy shohin 0 vende.
- Çfarë panë të dy udhëtarët pas rileximit; prova me rend të kundërt: Pas Refresh K-42 shoh "e pranua" dhe K-43 "në pritje"; vendet 0.

## Ku gjendet puna
Rrugët e skedarëve të serverit, leximi i sesionit, kontroli i pronarit, skema/migrimi dhe testi. Përshkruaj si lidhen statusi dhe vendet në një operacion të mbrojtur. Vendos linkun e aplikacionit nëse e ke publikuar.

## Prova me kolegun
ID/rendi i ri i zgjedhur nga kolegu, parashikimi yt, rezultati dhe funksioni që e shpjegon.

## Kufizimi dhe përmirësimi
Çfarë nuk punoi ose nuk u provua ende? Raportoje ndershmërisht. Pamja e demonstrimit nuk është provë e serverit tënd.

## Ndihma nga AI (Artificial Intelligence – inteligjencë artificiale)
Çfarë ndihme more dhe si e verifikove vetë, ose: Nuk përdora AI.

## Pas dorëzimit të parë
Ky seksion mund të mbetet kështu fillimisht. Më pas shto linkun e Issue-t, commit-in e kontroluar dhe çfarë përmirësove. Përgjigjja 2/2 kontrollon strukturën e raportit dhe package.json; nuk teston automatikisht sigurinë, databazën apo garën mes shkrimeve dhe nuk është notë.

## Pyetjet
**Sugjerime për të gjetur zgjidhjen:**
- Ku i vendos kontrollet?
- Si e lidh me Neon?
- Si e tregoj provën pa dhënë sekrete?

**Çfarë do të thotë përgjigjja e GitHub-it:**
- Hap të njëjtin Issue.
- Lexo rreshtat.
- Korrigjo.
