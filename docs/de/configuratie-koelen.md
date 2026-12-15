---
title: Kühlen
---

# Kühlen

Mit der Kühlfunktion kann die Wärmepumpe mit OpenAmber das Abgabesystem (z. B. Fußbodenheizung oder Gebläsekonvektoren) mit kaltem Wasser versorgen, um im Sommer das Haus zu kühlen.

::: danger Kondensationsgefahr bei Fußbodenkühlung
Beim Kühlen über die Fußbodenheizung darf die Vorlauftemperatur nie unter den Taupunkt fallen. Stelle bei Fußbodenkühlung die Zieltemperatur **nie unter 18 °C** ein, es sei denn, ein zertifizierter Taupunktwächter ist installiert, der die Umwälzung rechtzeitig unterbricht!
:::

## So regelst du sicher ein

Halte beim Einregeln der Kühlfunktion diese Reihenfolge ein:

1. Wähle den passenden Kühlmodus (*Kühlmodus*): interner Sollwert oder extern und taupunktgeführt.
2. Stelle den Kühlsollwert sicher ein (mindestens 18 °C bei Fußbodenheizung).
3. Stimme Start- und Stoppdelta aufeinander ab, um Takten zu vermeiden.
4. Begrenze die Kompressorleistung, um schnelle Temperaturschwankungen zu dämpfen.
5. Passe bei starken Schwankungen den Kühl-PID im erweiterten Menü an.

---

## Kategorie: Allgemein

![Kühlen allgemein](/images/instellingen-koelen-algemeen.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Kühlen erlaubt** | Ein / Aus | Ein | `Koelen toegestaan` | Hauptschalter der Kühlfunktion. Solange er aus ist, wird jede Kühlanforderung (internes oder externes Signal) ignoriert. Standardmäßig ein; schalte ihn aus, wenn deine Anlage nicht kühlen darf, etwa ohne Taupunktschutz. Gekühlt wird außerdem nur ohne Störungen, ohne SG-Ready-Sperre und ohne Heizanforderung. |
| **Kühlleistung** | Begrenzt / Sehr niedrig / Niedrig / Mittel / Erhöht / Hoch / Maximal | Maximal | `Koelen vermogen` | Begrenzt die maximale Kompressorleistung beim Kühlen. Zu hoch kann die Kondensationsgrenze schnell unterschreiten und kurze Zyklen verursachen; zu niedrig kühlt langsam. |
| **Start-Delta (°C)** | 0,1 bis 10,0 °C (Schritt 0,1) | 3,0 °C | `Compressor start delta koelen` | Um wie viel die Wassertemperatur über den aktiven Kühlsollwert steigen muss, bevor der Kompressor startet. |
| **Stopp-Delta (°C)** | 0,1 bis 10,0 °C (Schritt 0,1) | 5,0 °C | `Compressor stop delta koelen` | Um wie viel die Wassertemperatur unter den Kühlsollwert fallen darf, bevor der Kompressor stoppt. |

---

## Kategorie: Sollwert

![Kühlen Sollwert](/images/instellingen-koelen-setpoint.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Kühlmodus** | Interner Sollwert / Externer Sollwert | Interner Sollwert | `Koelmodus` | Wahl zwischen interner fester Temperaturregelung und externer Steuerung über Home Assistant. Nutze `Interner Sollwert` für eine einfache, eigenständige Anlage und `Externer Sollwert` für fortgeschrittene Regelungen (z. B. dynamisch knapp über dem aktuellen Taupunkt). In Home Assistant heißen die Optionen `Intern setpoint` und `Extern setpoint`. |
| **Sollwert (°C)** | 5 bis 25 °C (Schritt 1) | 7 °C | `Koelen setpoint` | Zieltemperatur des Kühlwassers im internen Kühlmodus. **Warnung:** Der Werkswert von 7 °C ist nur für Gebläsekonvektoren gedacht. Erhöhe ihn bei Fußbodenkühlung sofort auf mindestens 18 °C! |
| **Externer Sollwert (°C)** | 15 bis 45 °C (Schritt 1) | 30 °C | `Handmatig setpoint Cv-aanvoertemperatuur` | Aktive Vorlauftemperatur, wenn der Kühlmodus auf *Externer Sollwert* steht. Wird typischerweise über Home-Assistant-Automatisierungen anhand der Außentemperatur oder der relativen Luftfeuchte im Haus gesteuert. |
