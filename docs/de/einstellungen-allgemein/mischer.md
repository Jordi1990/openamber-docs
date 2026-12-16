---
title: Mischer
---

# Mischer

Am Display: **Einstellungen › Allgemein › Mischer**

<div class="screen-grid">

![Einstellungen › Allgemein › Mischer](/images/instellingen/de/general_mengventielen.jpg)
![Einstellungen › Allgemein › Mischer › Mischer Zone 1](/images/instellingen/de/general_mengventielen_z1.jpg)
![Einstellungen › Allgemein › Mischer › Mischer Zone 2](/images/instellingen/de/general_mengventielen_z2.jpg)

</div>

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Mischer Zone 1 vorhanden** | Ein / Aus | Aus | `Mengventiel zone 1 aanwezig` | Gibt an, ob ein gemischter Heizkreis (Zone 1) mit motorischem Mischer vorhanden ist. Aktiviert die automatische Mischersteuerung und die zugehörige Regellogik. |
| **Minimale Stellung** | 0 bis 100 % (Schritt 1) | 0 % | `Mengventiel zone 1 minimum positie` | Minimale Öffnung des Mischers Zone 1. Verhindert, dass der Mischer ganz schließt, und sichert einen Mindestdurchfluss. |
| **Maximale Stellung** | 0 bis 100 % (Schritt 1) | 100 % | `Mengventiel zone 1 maximum positie` | Maximal zulässige Öffnung des Mischers Zone 1. |
| **Mischer Zone 2 vorhanden** | Ein / Aus | Aus | `Mengventiel zone 2 aanwezig` | Gibt an, ob ein zweiter gemischter Heizkreis (Zone 2) vorhanden ist. Aktiviert die Mischersteuerung für Zone 2. |
| **Minimale Stellung** | 0 bis 100 % (Schritt 1) | 0 % | `Mengventiel zone 2 minimum positie` | Minimale Öffnung des Mischers Zone 2. |
| **Maximale Stellung** | 0 bis 100 % (Schritt 1) | 100 % | `Mengventiel zone 2 maximum positie` | Maximal zulässige Öffnung des Mischers Zone 2. |

Die PID-Regler der Mischer stellst du unter [Erweitert > PID-Regelung](../einstellungen-erweitert/pid-regelung.html#mischer-zone-1-und-2) ein.
