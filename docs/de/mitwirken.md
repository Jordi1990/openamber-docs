---
title: Mitwirken & Support
---

# Mitwirken und Support

OpenAmber ist ein Community-Projekt. Hilfe ist immer willkommen, auch wenn du keinen Code schreibst.

## Hilfe holen oder einen Fehler melden

- Suche zuerst unter [Probleme & FAQ](./fehlerbehebung.html).
- Melde einen Fehler oder stelle eine Frage in den [Issues der Firmware](https://github.com/Jordi1990/openamber/issues). Nenne deine Firmwareversion, deine Platine und was du siehst; Logs oder ein Screenshot helfen sehr.
- Stimmt etwas in dieser Dokumentation nicht, ändere es direkt (siehe unten) oder melde es in den Issues der Firmware.

## So hilfst du mit

- **Testen**: Stelle den Update-Kanal auf [Beta](./installation/firmware-flashen.html#updates-und-update-kanal) und melde, worauf du stößt. Neue Funktionen kommen zuerst in die Beta.
- **Analytics einschalten**: Mit [Analytics senden](./einstellungen-allgemein.html#kategorie-analytics) teilst du anonyme Messdaten. Sie helfen, die Regelung (etwa das Abtauen) für alle Amber-Modelle zu verbessern. Dein eigenes Gerät siehst du im [Dashboard](https://openamber.nl/devices).
- **Dokumentation verbessern**: Unter jeder Seite steht der Link *Diese Seite auf GitHub bearbeiten*.
- **Code**: Pull Requests sind auf [GitHub](https://github.com/Jordi1990/openamber) willkommen. Die Firmware besteht aus ESPHome-YAML mit C++-Reglern in `src/openamber`.

## Dokumentation lokal ausführen

Diese Seite ist mit VuePress gebaut. Mit Node.js 18 oder neuer:

```bash
git clone https://github.com/Jordi1990/openamber-docs.git
cd openamber-docs
npm install
npm run docs:dev
```

Öffne danach `http://localhost:8080`. Die englischen Seiten liegen in `docs/en/`, die deutschen in `docs/de/`.

## Lizenz

OpenAmber ist Open Source unter der [GNU GPL v3](https://github.com/Jordi1990/openamber/blob/main/LICENSE).
