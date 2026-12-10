# RideShare — Java 10

## Çfarë ndërtova
Kërkesa e Artës për udhëtimin e Dritonit dhe listë e kërkesave të shoferit.

- Arta dërgon kërkesën përmes serverit (`components/Kerkesa.tsx` → `app/kerkesat/actions.ts` → `lib/kerkesat.ts` → Neon).
- Shoferi lexon kërkesat për udhëtimin e tij dhe mund të pranoi një (`components/KerkesatLista.tsx`).

## Provat që bëra

### Prova 1: Kërkesa dërgon dhe shfaqet shoferin.
**Hapat.** Hap `/java-10-test`, kliko "Dërgo kërkesën".
**Pritshmëria.** Kërkesa shfaqet në listë të shoferit me statusin "në pritje"; mesazhi i përgjigjes së Artës shfaqet.
**Vëzhgimi.** U testua me të dhëna fiktive: kërkesa u dërgua dhe u shfaq në listë.

### Prova 2: Pranimi i kërkesës.
**Hapat.** Kliko "Prano kërkesën" në listë.
**Pritshmëria.** Statusi kalon në "e pranua" dhe një vend bëhet i lirë.
**Vëzhgimi.** U testua me një handler që kthen sukses; mesazhi i pranimit shfaqet.

## Ku gjendet puna
- `lib/kerkesat.ts`, `app/kerkesat/actions.ts`, `components/Kerkesa.tsx`, `components/KerkesatLista.tsx`.
- `app/udhetimi/[id]/kerkesa/page.tsx`, `app/panel/page.tsx`, `app/java-10-test/page.tsx`.
- `schema-java10.sql`, `mobile-week10.json`, `java-10.md`.

## Çfarë mbetet për përmirësim
- Realizimi i kërkesës dhe të leximit në produksion përmësojnë dy ekrane; auto-refreshi çdo 5 sekonda duhet i integruar në ekranin e shoferit.

## Ndihma nga AI
Përdora AI për të shkruar funksionet dhe kontrollet; verifikova me build dhe test headless.

## Përfundim
Kërkesa dërgon nga Artë te shoferi; shoferi mund të pranoi. Në Java 10 syno të dy ekrane, një gjendje.
