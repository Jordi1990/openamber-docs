---
title: API-Referenz (Modbus)
---

# API-Referenz (Modbus)

OpenAmber spricht per Modbus RTU (RS485) mit der Inneneinheit (Adresse 11) und der Außeneinheit. Diese Seite richtet sich an Entwickler und alle, die selbst auf dem Bus mitlesen wollen; für den normalen Gebrauch brauchst du sie nicht.

## Wo findest du die Register?

- **Übersicht der Register** von Innen- und Außeneinheit (lesen und schreiben): in der [README der Firmware](https://github.com/Jordi1990/openamber#modbus-addresses-overview).
- **EEPROM-Parameter der Außeneinheit**: in [eeprom-parameters.md](https://github.com/Jordi1990/openamber/blob/dev/docs/eeprom-parameters.md).
- **Abtausteuerung** (Register 3274, Betriebsart 4 und 2118): in [custom-defrost.md](https://github.com/Jordi1990/openamber/blob/dev/docs/custom-defrost.md).

## Register, die in dieser Dokumentation vorkommen

| Register | Einheit | Bedeutung | Siehe |
| :-- | :-- | :-- | :-- |
| 1108, 1109, 1110 | Inneneinheit | Relais Speicherheizstab (nicht mehr genutzt), Heizstab und Heizsignal (Com/CV) | [Zusatzheizung](./einstellungen-zusatzheizung.html) |
| 1211, 1220 | Inneneinheit | SG-Ready-Kontakte A und B | [Energiemanagement](./einstellungen-energiemanagement.html) |
| 3236–3238 | Außeneinheit | Bodenwannenheizung | [Erweitert > Bodenwanne](./einstellungen-erweitert.html#kategorie-bodenwanne) |
| 3274 | Außeneinheit | Wer das Abtauen bestimmt (Außeneinheit oder OpenAmber) | [Abtauen](./abtauen.html) |
| 3276–3278, 3336–3338 | Außeneinheit | Start- und Stopptemperaturen und maximale Dauer des Abtauens | [Erweitert > Abtauen](./einstellungen-erweitert.html#abtauen-durch-die-ausseneinheit-unterreiter-starttemperaturen-einheit-und-abtauende) |
| 3301–3328 | Außeneinheit | Lüfterdrehzahlen | [Erweitert > Lüfter](./einstellungen-erweitert.html#kategorie-lufter) |

Am Display kannst du unter **Service > EEPROM** die EEPROM-Parameter der Außeneinheit auslesen und speichern (auch mit der Taste *Dump EEPROM parameters* in Home Assistant).
