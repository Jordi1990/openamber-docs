---
title: Heizen
---

# Heizen

Am Display: **Einstellungen › Zusatzheizung › Heizen**

![Einstellungen › Zusatzheizung › Heizen](/images/instellingen/de/bijverwarmen_verwarmen.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Gradminuten-Schwelle Heizstab** | 0 bis 600 °C·min (Schritt 5) | 40 °C·min | `Backup element graadminuten` | Gradminuten-Schwelle für das Zuschalten der Zusatzheizung im Heizbetrieb. Sobald das aufsummierte Defizit zwischen Sollwert und Ist-Wassertemperatur diese Schwelle überschreitet, schaltet die Zusatzheizung zu. Ein höherer Wert spart Strom; ein niedrigerer bringt schneller Komfort. |
| **Stopp-Delta Heizstab** | 0,0 bis 10,0 °C (Schritt 0,1) | 2,0 °C | `Backup element stop delta` | Temperaturmarge, bei der der Heizstab wieder abschaltet: Sowohl die gemessene als auch die aus der Aufheizrate vorhergesagte Vorlauftemperatur müssen `Sollwert + Delta` erreichen. Bei 0,0 schaltet der Heizstab ab, sobald der Sollwert (voraussichtlich) erreicht ist. Eine größere Marge gibt mehr Wärmepuffer und weniger Schaltzyklen, verbraucht aber mehr Strom. Verfügbar in der Beta ([Beta-Kanal](../installation/firmware-flashen.html#updates-und-update-kanal)). |
| **Heizstab sperren über Außentemperatur** | -10 bis 30 °C (Schritt 1) | 30 °C | `Backup element blokkeren boven buitentemperatuur` | Über dieser Außentemperatur (mittlere Ta der letzten Stunde) schalten die Gradminuten den Heizstab im Heizbetrieb nicht zu. So springt der Heizstab bei mildem Wetter nicht ein, etwa nach einer Nachtabsenkung. Der Standard (30 °C, das Maximum) sperrt praktisch nie; es ändert sich also erst etwas, wenn du ihn senkst. Ohne gültigen Mittelwert wird nicht gesperrt. |
