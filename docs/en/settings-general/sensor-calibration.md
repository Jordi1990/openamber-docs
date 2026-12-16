---
title: Sensor calibration
---

# Sensor calibration

On the display: **Settings › General › Sensor calibration**

<div class="screen-grid">

![Settings › General › Sensor calibration](/images/instellingen/en/general_sensor_kalibratie.jpg)
![Settings › General › Sensor calibration › Room and hot water](/images/instellingen/en/general_sensor_kalibratie_ruimte.jpg)
![Settings › General › Sensor calibration › Heating system](/images/instellingen/en/general_sensor_kalibratie_cv.jpg)

</div>

Sensor calibration compensates for differences between the NTC temperature sensors and an external calibrated thermometer.

::: tip Calibration advice
Always change calibration in small steps of 0.1 °C, and only judge the readings after a stable period of at least 24 hours with the system running continuously.
:::

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Room temperature offset** | -5.0 to +5.0 °C (step 0.1) | 0.0 °C | `Ruimte temperatuur offset` | Offset for the internal room temperature sensor of the touchscreen or the connected room thermostat. |
| **Hot water temperature offset** | -5.0 to +5.0 °C (step 0.1) | 0.0 °C | `Tapwater temperatuur offset` | Offset for the immersion sensor of the hot water tank (Tw). Check after a full heating cycle. |
| **Supply temperature offset** | -5.0 to +5.0 °C (step 0.1) | 0.0 °C | `CV-aanvoertemperatuur offset` | Offset for the internal supply temperature reading (Tc). |
| **Return temperature (Tui) offset** | -5.0 to +5.0 °C (step 0.1) | 0.0 °C | `CV-retourtemperatuur (Tui) offset` | Offset for the return temperature sensor into the outdoor unit (Tui). Essential for an accurate delta-T across the heat exchanger. |
| **Supply temperature (Tuo) offset** | -5.0 to +5.0 °C (step 0.1) | 0.0 °C | `CV-aanvoertemperatuur (Tuo) offset` | Offset for the supply temperature sensor leaving the outdoor unit (Tuo). |
