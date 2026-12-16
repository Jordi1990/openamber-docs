---
title: Heating
---

# Heating

On the display: **Settings › Thermostat › Heating**

![Settings › Thermostat › Heating](/images/instellingen/en/thermostat_verwarmen.jpg)

These parameters set the hysteresis and switching limits of the internal thermostat when heating.

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Heating deadband** | 0.1 to 5.0 °C (step 0.1) | 0.3 °C | – (display only) | How far the room temperature must drop below the setpoint before the heating demand starts (switch-on temperature = `Setpoint - Deadband`). |
| **Heating overrun** | 0.1 to 5.0 °C (step 0.1) | 0.2 °C | – (display only) | How far the room temperature may rise above the setpoint before the heating demand stops (switch-off temperature = `Setpoint + Overrun`). Keeps the heating from stopping the moment the setpoint is reached and then starting again quickly. |
