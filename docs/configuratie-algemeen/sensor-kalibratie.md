---
title: Sensor kalibratie
---

# Sensor kalibratie

Op het display: **Instellingen › Algemeen › Sensor kalibratie**

<div class="screen-grid">

![Instellingen › Algemeen › Sensor kalibratie](/images/instellingen/nl/general_sensor_kalibratie.jpg)
![Instellingen › Algemeen › Sensor kalibratie › Ruimte en tapwater](/images/instellingen/nl/general_sensor_kalibratie_ruimte.jpg)
![Instellingen › Algemeen › Sensor kalibratie › CV-systeem](/images/instellingen/nl/general_sensor_kalibratie_cv.jpg)

</div>

Via sensorkalibratie kun je afwijkingen tussen NTC-temperatuursensoren en externe gekalibreerde thermometers compenseren.

::: tip Kalibratie-advies
Voer kalibratiewijzigingen altijd uit met kleine stappen van 0.1 °C en evalueer de metingen pas na een stabiele meetperiode van minimaal 24 uur bij continu draaiende installatie.
:::

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Ruimtetemperatuur offset** | -5.0 t/m +5.0 °C (stap 0.1) | 0.0 °C | `Ruimte temperatuur offset` | Offset-correctie voor de interne ruimtetemperatuursensor van het touchscreen of de aangesloten kamerthermostaat. |
| **Tapwatertemperatuur offset** | -5.0 t/m +5.0 °C (stap 0.1) | 0.0 °C | `Tapwater temperatuur offset` | Offset-correctie voor de dompelsensor van het tapwatervat (Tw). Controleer na een volledige opwarmcyclus. |
| **CV-aanvoertemperatuur offset** | -5.0 t/m +5.0 °C (stap 0.1) | 0.0 °C | `CV-aanvoertemperatuur offset` | Offset-correctie voor de interne CV-aanvoertemperatuurmeting (Tc). |
| **CV-retourtemperatuur (Tui) offset** | -5.0 t/m +5.0 °C (stap 0.1) | 0.0 °C | `CV-retourtemperatuur (Tui) offset` | Offset-correctie voor de retourtemperatuursensor naar de buitenunit (Tui). Essentieel voor een accurate delta-T-berekening over de verdamper. |
| **CV-aanvoertemperatuur (Tuo) offset** | -5.0 t/m +5.0 °C (stap 0.1) | 0.0 °C | `CV-aanvoertemperatuur (Tuo) offset` | Offset-correctie voor de aanvoertemperatuursensor vanaf de buitenunit (Tuo). |
