---
title: Algemeen
---

# Algemeen

Op het display: **Instellingen › Tapwater › Algemeen**

![Instellingen › Tapwater › Algemeen](/images/instellingen/nl/dhw_algemeen.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Setpoint (°C)** | 25 t/m 75 °C (stap 1) | 55 °C | `Tapwater temperatuur setpoint` | Doeltemperatuur voor het tapwatervat. Richtwaarde: 50 tot 55 °C biedt een uitstekend compromis tussen warmwatercomfort en hoog warmtepomprendement (COP). |
| **Herstart delta (°C)** | 5 t/m 25 °C (stap 1) | 15 °C | `∆T herstart tapwater verwarmen` | Aantal graden dat de boilertemperatuur onder het setpoint moet zakken voordat de warmtepomp opnieuw start met tapwaterproductie. Bij een setpoint van 55 °C en delta 15 °C herstart de boiler pas bij 40 °C. Dit voorkomt onnodig pendelen. |
| **Basisvermogen** | Beperkt / Zeer laag / Laag / Gemiddeld / Verhoogd / Hoog / Maximaal | Beperkt | `Tapwater basisvermogen` | Begrenzing van het compressorvermogen tijdens normale tapwaterlading. 'Beperkt' zorgt voor rustige opwarming met lagere persgastemperaturen en maximaal rendement. |
| **Tapwaterpomp startmodus** | Aanvoer warmer dan vat (ΔT) / Samen met compressor | Aanvoer warmer dan vat (ΔT) | `Tapwater pomp startmodus` | Bepaalt wanneer de tapwaterlaadpomp begint te draaien. In de delta-T-modus start de pomp pas zodra de aanvoer warmer is dan het vat, waardoor afkoeling van de boiler tijdens het optoeren van de compressor wordt voorkomen. |
