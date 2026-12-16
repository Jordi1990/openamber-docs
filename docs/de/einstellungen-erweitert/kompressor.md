---
title: Kompressor
---

# Kompressor

Am Display: **Einstellungen › Erweitert › Kompressor**

![Einstellungen › Erweitert › Kompressor](/images/instellingen/de/advanced_compressor.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Kompressor-Hysterese** | 0,1 bis 2,0 °C (Schritt 0,1) | 1,0 °C | `Compressor hysterese` | Solange die Regeltemperatur innerhalb dieses Abstands zum Sollwert bleibt, wird die aktuelle Kompressorstufe gehalten. Verhindert, dass der PID-Ausgang im Totband den Kompressor zwischen zwei benachbarten Leistungsstufen hin- und herschaltet. |
| **Optimierungen Außeneinheit** | Ein / Aus | Ein | `Buitenunit optimalisaties` | Schreibt beim Start die OpenAmber-Frequenztabelle in den RAM der Außeneinheit (Stufe 1 bis 10: Heizen 20/28/36/43/55/63/72/79/85/90 Hz, Kühlen 20/26/30/36/43/48/55/69/74/82 Hz) und schaltet die eigene Begrenzung der Einheit je Außentemperatur aus; OpenAmber wendet diese Begrenzung dann selbst an. Die niedrigeren Frequenzen in den unteren Stufen geben mehr Regelbereich bei schwach belasteten Anlagen. Was das für die Mindestleistung je Modell bedeutet, steht unter [Leistung und Effizienz](../leistung-und-effizienz.html). Wird bei HPS-Außeneinheiten übersprungen. |

::: tip Standard-Frequenztabelle
Ist **Optimierungen Außeneinheit** aus, bleibt die Standard-Frequenztabelle der Außeneinheit aktiv; die Hz-Werte je Leistungsstufe hängen dann von der Firmware der Außeneinheit ab. Die Leistungsstufen begrenzen immer nur das Maximum; der PID regelt darunter.
:::
