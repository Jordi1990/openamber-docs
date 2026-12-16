---
title: Winter
---

# Winter

Op het display: **Instellingen › Tapwater › Winter**

![Instellingen › Tapwater › Winter](/images/instellingen/nl/dhw_winter.jpg)

Bij lage buitentemperaturen duurt het opwarmen van tapwater langer. De wintermodus schakelt automatisch over naar een hoger compressorvermogen onder een instelbare buitentemperatuurdrempel.

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Wintervermogen** | Gemiddeld / Verhoogd / Hoog / Maximaal | Gemiddeld | `Tapwater wintervermogen` | Verhoogde compressorvermogenslimiet tijdens de wintermodus om de opwarmtijd bij vriesweer binnen de perken te houden. |
| **Wintertemperatuurdrempel** | -20 t/m 10 °C (stap 1) | 5 °C | `Buitentemperatuur Tapwater winter vermogen` | Buitentemperatuur waaronder de wintermodus voor tapwater actief wordt. Pas in kleine stappen aan en monitor de opwarmduur. |
