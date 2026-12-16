---
title: Stille modus
---

# Stille modus

Op het display: **Instellingen › Algemeen › Stille modus**

![Instellingen › Algemeen › Stille modus](/images/instellingen/nl/general_stiltemodus.jpg)

Met de stille modus beperk je het maximale compressorvermogen gedurende een ingesteld tijdvenster, bijvoorbeeld 's nachts als de buitenunit geluidsoverlast veroorzaakt.

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Stille modus actief** | Aan / Uit | Uit | `Stille modus` | Zet de stille modus aan. De beperking geldt alleen binnen het onderstaande tijdvenster; daarbuiten draait de warmtepomp zonder extra begrenzing. |
| **Starttijd / Eindtijd** | Tijd | 23:00 / 07:00 | `Stille modus starttijd` / `Stille modus eindtijd` | Tijdvenster van de stille modus. Het venster mag over middernacht lopen (bijv. 22:00 - 06:00). |
| **Stille modus vermogen** | Beperkt / Zeer laag / Laag / Gemiddeld / Verhoogd / Hoog / Maximaal | Gemiddeld | `Stille modus vermogen` | Maximale compressorstand zolang de stille modus actief is. Werkende regelfuncties (verwarmen, tapwater, koelen) blijven binnen deze begrenzing; een lagere stand maakt de unit stiller ten koste van het leverbare vermogen. |
