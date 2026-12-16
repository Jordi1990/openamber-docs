---
title: Flüstermodus
---

# Flüstermodus

Am Display: **Einstellungen › Allgemein › Flüstermodus**

![Einstellungen › Allgemein › Flüstermodus](/images/instellingen/de/general_stiltemodus.jpg)

Der Flüstermodus begrenzt die maximale Kompressorleistung in einem festgelegten Zeitfenster, zum Beispiel nachts, wenn die Außeneinheit stören würde.

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Flüstermodus aktiv** | Ein / Aus | Aus | `Stille modus` | Schaltet den Flüstermodus ein. Die Begrenzung gilt nur im Zeitfenster unten; außerhalb läuft die Wärmepumpe ohne zusätzliche Begrenzung. |
| **Startzeit / Endzeit** | Uhrzeit | 23:00 / 07:00 | `Stille modus starttijd` / `Stille modus eindtijd` | Zeitfenster des Flüstermodus. Das Fenster darf über Mitternacht gehen (z. B. 22:00 - 06:00). |
| **Leistung Flüstermodus** | Begrenzt / Sehr niedrig / Niedrig / Mittel / Erhöht / Hoch / Maximal | Mittel | `Stille modus vermogen` | Maximale Kompressorstufe, solange der Flüstermodus aktiv ist. Heizen, Warmwasser und Kühlen bleiben innerhalb dieser Grenze; eine niedrigere Stufe macht die Einheit leiser, kostet aber verfügbare Leistung. |
