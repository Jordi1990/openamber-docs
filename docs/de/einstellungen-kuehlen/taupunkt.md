---
title: Taupunkt
---

# Taupunkt

Am Display: **Einstellungen › Kühlen › Taupunkt**

![Einstellungen › Kühlen › Taupunkt](/images/instellingen/de/cooling_dauwpunt.jpg)

Wasser, das kälter ist als der Taupunkt des Raums, lässt Feuchtigkeit an Boden, Rohren und Heizkörpern kondensieren. Der Taupunktschutz berechnet den Taupunkt aus Raumtemperatur und Luftfeuchtigkeit und hält das Kühlwasser darüber.

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Taupunktschutz** | Ein / Aus | Aus | `Koelen dauwpuntbeveiliging` | Hält das Kühlwasser über dem Taupunkt des Raums. Ohne Feuchtemessung wird nicht gekühlt, solange er eingeschaltet ist. |
| **Abstand zum Taupunkt** | 1 bis 5 °C (Schritt 0,5) | 2 °C | `Koelen dauwpuntmarge` | So weit bleibt der Kühlsollwert mindestens über dem Taupunkt. Ein größerer Abstand ist sicherer, kühlt aber weniger. |

::: tip
Die Entitätsnamen in Home Assistant sind niederländisch.
:::

## Luftfeuchtigkeit einrichten

Die Luftfeuchtigkeit kommt aus derselben Quelle wie die Raumtemperatur, siehe [Thermostat › Allgemein](../einstellungen-thermostat/allgemein.html). Die Quelle muss also auch Feuchte messen:

- **BLE 1 bis 3**: Ein gekoppelter Bluetooth-Sensor misst Temperatur und Feuchte.
- **Extern**: Home Assistant sendet beide Werte, siehe [Raumtemperatur aus Home Assistant](../einstellungen-thermostat/allgemein.html#raumtemperatur-aus-home-assistant).
- **Tr**: Der verdrahtete Fühler misst keine Feuchte. Mit dieser Quelle funktioniert der Taupunktschutz nicht.

## So funktioniert es

- **Sollwert**: Der Kühlsollwert ist nie niedriger als Taupunkt + Abstand, beim internen und beim externen Sollwert. Ist dein eigener Sollwert höher, gilt dieser. Willst du so kalt kühlen wie sicher möglich, stelle den Sollwert niedrig ein.
- **Kompressor stoppt**: Liegt der Vorlauf 60 Sekunden lang unter Taupunkt + halbem Abstand, stoppt der Kompressor, auch innerhalb der Mindestlaufzeit. Das ist keine Störung: Das Kühlen startet wieder, sobald das Wasser über Sollwert + Start-Delta liegt.
- **Keine Feuchtemessung**: Dann ist der Taupunkt unbekannt und es wird nicht gekühlt. Das Display zeigt *Keine Feuchtemessung: Kühlen gesperrt*.

::: warning An der richtigen Stelle messen
Der Taupunkt gilt für den Raum, in dem der Sensor hängt. In einem feuchteren Raum, etwa einem Bad, kann weiterhin Kondenswasser entstehen. Der Schutz stoppt den Kompressor, nicht die Umwälzung, und ersetzt keinen zertifizierten Taupunktwächter.
:::

## Werte in Home Assistant

| Entität | Bedeutung |
| :-- | :-- |
| `Effectieve luchtvochtigheid` | Luftfeuchtigkeit der gewählten Quelle |
| `Dauwpunt ruimte` | Berechneter Taupunkt |
| `Koelen minimale aanvoertemperatuur` | Taupunkt + Abstand, die Untergrenze des Kühlsollwerts |
| `Koelen geblokkeerd (geen dauwpunt)` | Ein, wenn der Schutz eingeschaltet ist, aber keine Feuchtemessung vorliegt |
