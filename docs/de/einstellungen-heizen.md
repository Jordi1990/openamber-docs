---
title: Heizen
---

# Heizen

Die Heizeinstellungen bestimmen, wie die Wärmepumpe auf die Wärmeanforderung im Haus reagiert. Du kannst zwischen einer witterungsgeführten Heizkurve und einem festen/externen Sollwert wählen, die maximale Kompressorleistung begrenzen und die Start/Stopp-Schwellen feinjustieren, um Takten zu minimieren.

::: tip Synchronisation mit Home Assistant
Alle folgenden Einstellungen lassen sich am Touchscreen und in Home Assistant ändern. Änderungen wirken sofort und werden gespeichert.
:::

## Kategorie: Allgemein

![Heizen allgemein](/images/instellingen-verwarmen-algemeen.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Heizmodus** | Heizkurve / Externer Sollwert | Heizkurve | `Verwarmingsmodus` | Wie die Ziel-Vorlauftemperatur berechnet wird. Mit `Heizkurve` regelt OpenAmber witterungsgeführt anhand der Außentemperatur. Mit `Externer Sollwert` regelt die Anlage auf eine feste Temperatur oder einen in Home Assistant berechneten Sollwert. In Home Assistant heißen die Optionen `Stooklijn` und `Extern setpoint`. |
| **Externer Sollwert (°C)** | 15 bis 45 °C (Schritt 1) | 30 °C | `Handmatig setpoint Cv-aanvoertemperatuur` | Gewünschte Vorlauftemperatur, wenn der Heizmodus auf *Externer Sollwert* steht. Kann von Home-Assistant-Automatisierungen dynamisch angepasst werden (z. B. anhand eines smarten Thermostats oder der Strompreise). |
| **Heizleistung** | Begrenzt / Sehr niedrig / Niedrig / Mittel / Erhöht / Hoch / Maximal | Maximal | `Verwarmen vermogen` | Begrenzt die maximale Kompressorleistung im Heizbetrieb. Eine niedrigere Stufe senkt die maximale Kompressorfrequenz; die Wärmepumpe läuft leiser, behält einen höheren COP und taktet in der Übergangszeit weniger. |

---

## Kategorie: Heizkurve

Die Heizkurve legt die gewünschte Vorlauftemperatur bei fünf Außentemperaturen fest. Dazwischen interpoliert OpenAmber gleichmäßig.

::: tip Heizkurve einregeln
Senke die Kurve bei mildem Wetter (+10 °C / +15 °C) schrittweise, wenn es drinnen zu warm wird. Erhöhe sie bei kaltem Wetter (-10 °C / 0 °C), wenn das Haus nicht warm wird. Warte nach jeder Änderung mindestens 24 bis 48 Stunden, weil eine Fußbodenheizung träge reagiert.
:::

![Heizkurve](/images/instellingen-verwarmen-stooklijn.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **-10°C** | 15 bis 45 °C (Schritt 1) | 35 °C | `Stooklijn Tc @ -10°C` | Gewünschte Vorlauftemperatur bei einer Außentemperatur von -10 °C oder darunter. |
| **0°C** | 15 bis 45 °C (Schritt 1) | 30 °C | `Stooklijn Tc @ 0°C` | Gewünschte Vorlauftemperatur bei 0 °C außen. |
| **+5°C** | 15 bis 45 °C (Schritt 1) | 28 °C | `Stooklijn Tc @ +5°C` | Gewünschte Vorlauftemperatur bei +5 °C außen. |
| **+10°C** | 15 bis 45 °C (Schritt 1) | 27 °C | `Stooklijn @ +10°C` | Gewünschte Vorlauftemperatur bei +10 °C außen. |
| **+15°C** | 15 bis 45 °C (Schritt 1) | 25 °C | `Stooklijn @ +15°C` | Gewünschte Vorlauftemperatur bei +15 °C außen. |
| **Heizkurven-Verschiebung Zone 1** | -10,0 bis +10,0 °C (Schritt 0,5) | 0,0 °C | `Stooklijn verschuiving zone 1` | Vorübergehende Anhebung oder Absenkung des Sollwerts für Zone 1, zusätzlich zum Wert aus Heizkurve oder manuellem Sollwert; das Ergebnis bleibt auf 15–45 °C begrenzt. |
| **Heizkurven-Verschiebung Zone 2** | -10,0 bis +10,0 °C (Schritt 0,5) | 0,0 °C | `Stooklijn verschuiving zone 2` | Dieselbe Verschiebung für Zone 2. |

### Heizkurve Zone 2

Hast du einen zweiten Heizkreis (Zone 2), hat dieser eine eigene Heizkurve. Am Display steht sie unter **Heizen > Heizkurve Zone 2**; die Tabelle oben gilt für **Heizkurve Zone 1**.

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **-10°C** | 15 bis 45 °C (Schritt 1) | 30 °C | `Stooklijn zone 2 @ -10°C` | Gewünschte Vorlauftemperatur für Zone 2 bei -10 °C außen oder darunter. |
| **0°C** | 15 bis 45 °C (Schritt 1) | 28 °C | `Stooklijn zone 2 @ 0°C` | Gewünschte Vorlauftemperatur für Zone 2 bei 0 °C. |
| **+5°C** | 15 bis 45 °C (Schritt 1) | 26 °C | `Stooklijn zone 2 @ +5°C` | Gewünschte Vorlauftemperatur für Zone 2 bei +5 °C. |
| **+10°C** | 15 bis 45 °C (Schritt 1) | 24 °C | `Stooklijn zone 2 @ +10°C` | Gewünschte Vorlauftemperatur für Zone 2 bei +10 °C. |
| **+15°C** | 15 bis 45 °C (Schritt 1) | 22 °C | `Stooklijn zone 2 @ +15°C` | Gewünschte Vorlauftemperatur für Zone 2 bei +15 °C. |

So nutzt OpenAmber die beiden Heizkurven:

- Hat nur Zone 1 oder nur Zone 2 eine Wärmeanforderung, heizt die Wärmepumpe nach der Kurve dieser Zone.
- Haben beide Zonen Bedarf, heizt die Wärmepumpe nach der **höheren** der beiden. Eine Zone mit [Mischer](./einstellungen-allgemein.html#kategorie-mischer) mischt dann auf ihre eigene Kurve herunter.
- Mit **Mischer Zone 2 vorhanden** eingeschaltet regelt der Mischer von Zone 2 immer auf die Kurve von Zone 2.

Auch für Zone 2 gilt die [maximale Vorlauftemperatur](#kategorie-schutz) als harte Grenze.

---

## Kategorie: Start/Stopp

Start- und Stoppdelta bestimmen die Hysterese um den aktiven Heizkurven- oder manuellen Sollwert. Diese Werte sind entscheidend, um Takten zu vermeiden.

![Heizen Start/Stopp](/images/instellingen-verwarmen-startstop.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Start-Delta (°C)** | 0,1 bis 10,0 °C (Schritt 0,1) | 3,0 °C | `Compressor start delta` | Um wie viel die Wassertemperatur unter den berechneten Sollwert fallen muss, bevor der Kompressor starten darf. Ein kleinerer Wert startet früher; ein größerer sorgt für längere Pausen und weniger Starts. |
| **Stopp-Delta (°C)** | 0,1 bis 10,0 °C (Schritt 0,1) | 5,0 °C | `Compressor stop delta` | Um wie viel die Wassertemperatur über den Sollwert steigen darf, bevor der Kompressor stoppt. Verhindert frühes Abschalten beim Aufheizen. Zu niedrig verursacht kurze Zyklen; zu hoch kann überhitzen. |

---

## Kategorie: Schutz

::: tip Verfügbarkeit
Die Grenzen für die maximale Vorlauftemperatur und die Heizkurven-Verschiebung sind in der **Beta**-Firmware enthalten, über den [Beta-Kanal](./installation/firmware-flashen.html#updates-und-update-kanal). In der stabilen Version 0.9.3 fehlen sie noch.
:::

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Maximale Vorlauftemperatur Zone 1** | 30 bis 75 °C (Schritt 1) | 50 °C | `Maximale aanvoertemperatuur zone 1` | Sicherheitsgrenze für die Wassertemperatur in Zone 1. Bleibt die Vorlauftemperatur (mit Mischer: Tv1) beim Heizen über dieser Grenze, stoppt OpenAmber und zeigt die Störung „Vorlauftemperatur Zone zu hoch“. Ersetzt die frühere temperaturbasierte Prüfung des 3-Wege-Ventils. |
| **Maximale Vorlauftemperatur Zone 2** | 30 bis 75 °C (Schritt 1) | 50 °C | `Maximale aanvoertemperatuur zone 2` | Dieselbe Grenze für Zone 2. |

---

## Kategorie: Notbetrieb

![Notbetrieb](/images/instellingen-verwarmen-noodbedrijf.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Notbetrieb** | Ein / Aus | Aus | `Noodbedrijf` | Schaltet den Kompressor der Außeneinheit komplett aus und überlässt das gesamte Heizen dem elektrischen Heizstab. Nur für Störungen, Wartung oder zum Testen des Heizstabs gedacht. **Achtung:** hoher Stromverbrauch! |
