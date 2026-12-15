---
title: Bijdragen & Support
---

# Bijdragen en support

OpenAmber is een communityproject. Hulp is altijd welkom, ook als je geen code schrijft.

## Hulp vragen of een fout melden

- Zoek eerst bij [Problemen & FAQ](./troubleshooting.html).
- Meld een fout of stel een vraag bij de [issues van de firmware](https://github.com/Jordi1990/openamber/issues). Vermeld je firmwareversie, je board en wat je ziet; logs of een schermafbeelding helpen veel.
- Klopt er iets niet in deze documentatie, pas het dan direct aan (zie hieronder) of meld het bij de issues van de firmware.

## Zo help je mee

- **Testen**: zet het updatekanaal op [Bèta](./installatie/firmware-flashen.html#updaten-en-updatekanaal) en meld wat je tegenkomt. Nieuwe functies komen eerst in de bèta.
- **Analytics aanzetten**: met [Analytics versturen](./configuratie-algemeen.html#categorie-analytics) deel je anonieme meetgegevens. Die helpen om de regeling (zoals de defrost) te verbeteren voor alle Amber-modellen. Je ziet je eigen apparaat terug op het [dashboard](https://openamber.nl/devices).
- **Documentatie verbeteren**: onder elke pagina staat de link *Bewerk deze pagina op GitHub*.
- **Code**: pull requests zijn welkom op [GitHub](https://github.com/Jordi1990/openamber). De firmware is ESPHome-YAML met C++-regelaars in `src/openamber`.

## Documentatie lokaal draaien

Deze site is gemaakt met VuePress. Met Node.js 18 of hoger:

```bash
git clone https://github.com/Jordi1990/openamber-docs.git
cd openamber-docs
npm install
npm run docs:dev
```

Open daarna `http://localhost:8080`.

## Licentie

OpenAmber is open source onder de [GNU GPL v3](https://github.com/Jordi1990/openamber/blob/main/LICENSE).
