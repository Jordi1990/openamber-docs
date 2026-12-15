---
title: Zusatzheizung
---

# Zusatzheizung

Die Einstellungen der Zusatzheizung steuern, wann eine elektrische oder externe Zusatzheizung zugeschaltet wird, wenn die Wärmepumpe bei niedrigen Außentemperaturen oder während Abtauzyklen zusätzliche Leistung braucht.

::: tip Synchronisation mit Home Assistant
Alle folgenden Einstellungen lassen sich am Touchscreen und in Home Assistant ändern. Änderungen wirken sofort und werden gespeichert.
:::

## Kategorie: Allgemein

![Allgemein](/images/instellingen-bijverwarmen-algemeen.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Heizstab** | Interner Heizstab / Externe Zusatzheizung | Interner Heizstab | `Backup verwarmingsmodus` | Wahl zwischen dem eingebauten elektrischen Heizstab der Amber und einer extern angesteuerten Zusatzheizung (z. B. ein Gaskessel in einer Hybridanlage). |
| **Boost-Temperatur beim Abtauen** | -15 bis 15 °C (Schritt 1) | -3 °C | `Defrost boost buitentemperatuur` | Außentemperatur, unter der die Zusatzheizung direkt nach einem Abtauzyklus zuschalten darf, um die Abkühlung der Heizungsanlage schnell auszugleichen. |

::: info Verdrahtung der Zusatzheizungsrelais (aktuelle Software)
Den internen Heizstab schaltet OpenAmber über das Holding-Register **1109**, das Heizsignal (Klemme 1, Com/CV) für eine externe Zusatzheizung über Register **1110**. Register **1108** wird nicht mehr genutzt: Ältere Softwareversionen gaben dort das Heizsignal aus; es wird jetzt nur noch beim Start ausgeschaltet. Im Wartungsmodus kannst du die Relais von Hand schalten, mit den in Home Assistant standardmäßig deaktivierten Schaltern „Backup verwarmingselement (Onderhoud)“ und „CV Hybride backup relais (Onderhoud)“.
:::

---

## Kategorie: Heizen

![Heizen](/images/instellingen-bijverwarmen-verwarmen.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Gradminuten-Schwelle Heizstab** | 0 bis 600 °C·min (Schritt 5) | 40 °C·min | `Backup element graadminuten` | Gradminuten-Schwelle für das Zuschalten der Zusatzheizung im Heizbetrieb. Sobald das aufsummierte Defizit zwischen Sollwert und Ist-Wassertemperatur diese Schwelle überschreitet, schaltet die Zusatzheizung zu. Ein höherer Wert spart Strom; ein niedrigerer bringt schneller Komfort. |
| **Stopp-Delta Heizstab** | 0,0 bis 10,0 °C (Schritt 0,1) | 2,0 °C | `Backup element stop delta` | Temperaturmarge, bei der der Heizstab wieder abschaltet: Sowohl die gemessene als auch die aus der Aufheizrate vorhergesagte Vorlauftemperatur müssen `Sollwert + Delta` erreichen. Bei 0,0 schaltet der Heizstab ab, sobald der Sollwert (voraussichtlich) erreicht ist. Eine größere Marge gibt mehr Wärmepuffer und weniger Schaltzyklen, verbraucht aber mehr Strom. Verfügbar in der Beta ([Beta-Kanal](./installation/firmware-flashen.html#updates-und-update-kanal)). |
| **Heizstab sperren über Außentemperatur** | -10 bis 30 °C (Schritt 1) | 30 °C | `Backup element blokkeren boven buitentemperatuur` | Über dieser Außentemperatur (mittlere Ta der letzten Stunde) schalten die Gradminuten den Heizstab im Heizbetrieb nicht zu. So springt der Heizstab bei mildem Wetter nicht ein, etwa nach einer Nachtabsenkung. Der Standard (30 °C, das Maximum) sperrt praktisch nie; es ändert sich also erst etwas, wenn du ihn senkst. Ohne gültigen Mittelwert wird nicht gesperrt. |

---

## Kategorie: Warmwasser

![Warmwasser](/images/instellingen-bijverwarmen-tapwater.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Min. Aufheizrate** | 0,00 bis 5,00 °C/min (Schritt 0,01) | 0,12 °C/min | `Tapwater backup heater min verwarmsnelheid` | Minimaler durchschnittlicher Anstieg der Speichertemperatur pro Minute. Heizt der Speicher langsamer auf (z. B. bei starkem Frost), darf die Zusatzheizung helfen. |
| **Heizstab-Verzögerung** | 0 bis 60 min (Schritt 1) | 5 min | `Tapwater backup heater vertraging` | Zeit, die die Aufheizrate ununterbrochen unter dem Minimum bleiben muss, bevor die Zusatzheizung tatsächlich zuschaltet. Verhindert zu frühes Einschalten. |
