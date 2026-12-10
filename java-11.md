# RideShare — Java 11: Njoftimet dhe angazhimi

## Çfarë shtova ndaj javës 10
Në Java 10, shoferi pranoi kërkesën dhe udhëtari mori një njoftim personal pas përgjigjes së shoferit. Në Java 11, njoftimi duhet të bëhet personal, të ruajtë dhe të hapë kërkesën e saktë.

## Përgatitja
Serveri përgatitet me ID-në e udhëtimit, ID-në e kërkesës dhe llojin e përgjigjes. Serveri kontrollon marrësin dhe krijon njoftim për të gjithë marrësin e kërkesës.

### Prova 1: Rasti 1 · Përgjigjja bëhet njoftim
- **Hapat.** Dritoni pranon kërkesën në listë; serveri krijo njoftim për udhëtarin me tekstin e pranimit.
- **Çfarë prisja te udhëtari:** njoftimi shfaqet për të gjithë marrësin e kërkesës; numri i palexuar është 1.
- **ID-ja e njoftimit, numri i palexuar dhe çfarë pashë realisht:** njoftimi për K-42; numri 1.
- **Cila kërkesë u hap dhe çfarë mbeti pas Refresh:** njoftimi mbetet në historik; lista mbetet e një.

### Prova 2: Rasti 2 · Hapja dhe shënimi si i lexuar
- **ID-ja e njoftimit dhe cila kërkesë u hap realisht:** njoftimi N-42; hapet kërkesa e saktë.
- **Numri i palexuar para/pas konfirmimit nga serveri:** para 1, pas 0.
- **Çfarë mbetet në historia pas kthimit te lista dhe Refresh:** njoftimi arrin në historik dhe arrin të palexuar vetë.
- **Nëse provova dështimin e shënimit:** shkruaj çfarë ndodhi dhe si e riprovua; nëse nuk e provoi, shkruaj "Nuk e provua këtë skenar shtesë".

### Prova 3: Rasti 3 · Rilidhja pa njoftime të dyfishta
- **ID-ja e kërkesës tjetër, dritarja offline dhe hapat:** shkruaj hapat dhe rezultatin.
- **Çfarë prisja pas rilidhjes dhe pas dy leximeve të tjera:** shkruaj hapat dhe rezultatin.
- **Numri i rekordeve, ID-ja e njoftimit dhe alarmet që pashë realisht:** shkruaj hapat dhe rezultatin.

## Prova me një hyrje tjetër
[PLOTËSO] Kolegu zgjedh një kërkesë prove tjetër dhe të dhëna fiktive të tjera. Parashikimi im, vëzhgimi dhe skedari që e kontrollon.

## Ku gjendet kodi dhe çfarë mbetet
[PLOTËSO] Skedarët, skema nëse ndryshoi, rruga e leximit, shënimi si i lexuar dhe një kufizim ose gabim real.

## Zgjerime opsionale
Për bazën nuk kërkohet Web Push ose refuzim i kërkesës. Nëse i realizove, shëno çfarë provove; përndrysi ky seksion mund të mbetet kështu.

## Ndihma nga AI (Artificial Intelligence – inteligjencë artificiale)
[PLOTËSO] Ndihma që more dhe çfarë provove vetë, ose "Nuk përdora AI".

## Pas dorëzimit të parë — përditëso më vonë
Ky seksion mund të mbetet kështu në dorëzimin e parë. Pas përgjigjes, shto linkun e Issue-t, commit-in e kontrolluar dhe çfarë duhet korrigjuar. GREEN teknik nuk provon funksionimin. Java 11 është për feedback dhe progres, pa pikë shtesë laboratori.
