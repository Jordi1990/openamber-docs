---
title: Was ist OpenAmber?
---

# Was ist OpenAmber?

OpenAmber ist eine Ersatzsteuerung für die Itho Daalderop Amber-Wärmepumpe. Sie ersetzt den originalen WinCE-Controller (den Bildschirm im Regelmodul der Inneneinheit) durch ein ESP32-Board mit Firmware auf Basis von [ESPHome](https://esphome.io). Innen- und Außeneinheit bleiben, wie sie sind: OpenAmber spricht über Modbus (RS485) mit beiden Einheiten und übernimmt nur die Regelung.

![OpenAmber-Startbildschirm](/images/instellingen/de/home_heating.jpg)

## Für welche Wärmepumpen?

OpenAmber ist für die **Itho Daalderop Amber 65, 95 und 120** gemacht. Auch die **HP-S**-Wärmepumpen werden unterstützt. Die Firmware erkennt das Modell selbst über die Außeneinheit. Bei einer HP-S-Außeneinheit behält OpenAmber die eigene Frequenztabelle der Einheit bei (siehe [Optimierungen Außeneinheit](./einstellungen-erweitert/kompressor.html)).

## Was bringt es dir?

| Thema | Was OpenAmber macht |
| :-- | :-- |
| **Bedienung** | Ein flotter 5-Zoll-Touchscreen im originalen Regelmodul, auf Niederländisch, Deutsch oder Englisch. Oder ein Board ohne Bildschirm, wenn du alles über Home Assistant machst. |
| **Effizienz und Komfort** | Der Verdichter moduliert mit einem PID-Regler auf die Vorlauftemperatur und kann weiter herunter modulieren (bis 20 Hz) als die originale Software. In Frühjahr und Herbst läuft die Wärmepumpe dadurch länger durch, statt ständig ein- und auszuschalten. Siehe [Leistung und Effizienz](./leistung-und-effizienz.html). |
| **Heizen** | Witterungsgeführte Heizkurve oder ein externer Sollwert, zwei Zonen mit eigener Heizkurve und optionalen Mischventilen sowie eine maximale Vorlauftemperatur pro Zone als Schutz. |
| **Warmwasser** | Wochenplan (zum Beispiel Laden mit Solarstrom), Winterleistung und Legionellenschutz. |
| **Kühlen** | Kühlen auf einen internen oder externen Sollwert, mit Taupunktregelung aus Home Assistant. |
| **Abtauen** | Ein eigener Abtau-Algorithmus, der entscheidet, wann die Außeneinheit abtaut. Mit einem optionalen Außen-Feuchtesensor berechnet er, wie viel Eis auf dem Verdampfer wächst. Siehe [Abtauen](./abtauen.html). |
| **Energiemanagement** | SG Ready (Kontakte oder Software) und EEBUS, sodass ein Energiemanagementsystem die Wärmepumpe bei Solarüberschuss oder günstigem Strom Wärme puffern lassen und sie drosseln kann, wenn das Netz voll ist. Siehe [Energiemanagement](./einstellungen-energiemanagement.html). |
| **Home Assistant** | Alle Einstellungen und Messwerte sind direkt über die ESPHome-Integration verfügbar. Du kannst alles verfolgen und automatisieren. Home Assistant ist optional. |
| **Einblick** | Durchfluss, thermische Leistung und COP (mit einem Durchflusssensor oder einer Pumpenkurve aus der Durchflusskalibrierung) und optional anonyme Statistiken auf dem [Community-Dashboard](https://openamber.nl/devices). |
| **Updates** | Neue Versionen installierst du über das Display. Du wählst zwischen dem stabilen und dem Beta-Kanal. |

## Was bleibt gleich?

- Innen- und Außeneinheit, die Leitungen und die Elektroinstallation.
- Die eigenen Schutzfunktionen der Außeneinheit. OpenAmber bittet die Außeneinheit zu heizen, zu kühlen oder abzutauen; Druck, Temperatur und Strom überwacht die Außeneinheit weiterhin selbst.
- Den originalen Controller brauchst du nicht mehr. Bewahre ihn trotzdem auf: Wenn du die Modbus-Drähte zurücksetzt, funktioniert die Wärmepumpe wieder wie vorher.

## Stabil und Beta

OpenAmber hat eine stabile und eine Beta-Version. Neue Funktionen kommen zuerst in die Beta.

## Ist das etwas für mich?

OpenAmber ist ein Community-Projekt und kein Produkt von Itho Daalderop. Die Installation erfolgt auf eigenes Risiko. Du musst das Regelmodul der Inneneinheit öffnen und ein paar Drähte umsetzen können (24-V-Versorgung und die Modbus-Drähte A und B). Außerdem brauchst du einen Computer, um die Firmware beim ersten Mal auf das Board zu bringen.

Der Quellcode steht auf [GitHub](https://github.com/Jordi1990/openamber) unter der GNU-GPL-v3-Lizenz. Fragen, Fehlermeldungen und Ideen sind dort willkommen.

## Nächster Schritt

Weiter zu [Erste Schritte](./erste-schritte.html) für den Schritt-für-Schritt-Plan, oder direkt zu [Was du brauchst](./was-du-brauchst.html).
