---
title: Systeem
---

# Systeem

Op het display: **Instellingen › Algemeen › Systeem**

![Instellingen › Algemeen › Systeem](/images/instellingen/nl/general_systeem.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Tapwater aanwezig** | Aan / Uit | Uit | `Tapwater aanwezig` | Geeft aan of er een tapwatervat (boiler) op het systeem is aangesloten. Schakelt de tapwaterlogica, sensoren en de tegel Tapwater in of uit. Schakel dit alleen uit bij installaties die uitsluitend voor ruimteverwarming/-koeling worden gebruikt. |
| **Regeltemperatuur bron** | CV-aanvoer (Tc) / CV-aanvoer zone 1 (Tv1) | CV-aanvoer (Tc) | `Regeltemperatuur bron` | Bepaalt welke temperatuursensor de regelaar gebruikt als actuele proceswaarde voor de PID-sturing naar het gewenste setpoint. Kies `CV-aanvoer (Tc)` voor standaardsystemen en `CV-aanvoer zone 1 (Tv1)` bij menggroepen met naregeling. |
| **Geavanceerde instellingen** | Aan / Uit | Uit | `Geavanceerde instellingen` | Toont de tegel Geavanceerd onder Instellingen (zoals compressor-PID, defrost-parameters en bodemplaatverwarming). |
