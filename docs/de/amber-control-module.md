---
title: Amber Control Module
---

# Amber Control Module (Electropaultje / leejoow)

Diese Seite beschreibt den Hardwareanschluss des Itho Daalderop Amber Control Module, bekannt von Electropaultje und leejoow.

## Überblick

- Produktseite: [Itho Daalderop Amber Control Module](https://electropaultje.nl/product/itho-daalderop-amber-control-module/)
- Einsatz: geeignet als OpenAmber-Regler ohne integrierten Touchscreen
- Firmware-Variante: `openamber-esp32`

## Was du brauchst

- Amber Control Module (Electropaultje / leejoow)
- Zugang zum Regelmodul
- Grundwerkzeug zum Lösen und Befestigen der Verkabelung

## Eindruck

<img src="/images/itho-module-install.png" alt="Amber Control Module im Schaltkasten installiert" width="520">

## Amber Control Module anschließen (RS485 und Versorgung)

1. Schalte die Anlage spannungsfrei, bevor du Leitungen abklemmst.
2. Entferne die Modbus-Leitungen A und B vom originalen WinCE-Regler.
3. Schließe diese Leitungen mit derselben Polarität an die RS485-Anschlüsse des Amber Control Module an (A an A, B an B).
4. Sorge für eine gemeinsame GND-Referenz zwischen Wärmepumpen-Schnittstelle und Regler.
5. Schließe die Versorgung gemäß der Pinbeschriftung des Moduls an und prüfe die Polarität vor dem Einschalten.
6. Starte und prüfe in den Logs, ob die Modbus-Kommunikation stabil ankommt.

## Installationsschritte

1. Setze das Modul in den freien Platz im Schaltkasten.
2. Achte darauf, dass die Kabel zugentlastet und ohne Knicke zu den Klemmen laufen.
3. Befestige das Modul mechanisch, damit es nicht vibrieren oder verrutschen kann.
4. Prüfe nach der Montage nochmals alle Klemmverbindungen.

## Checkliste Verkabelung

- RS485 A/B nicht vertauscht
- GND-Referenz vorhanden
- Polarität der Versorgung geprüft
- Kabel mechanisch gesichert und fern von beweglichen Teilen
- Kommunikation nach dem Start getestet

## Mods

Für das Amber Control Module sind keine Standard-Hardwaremods nötig.
