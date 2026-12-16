---
title: Cooling
---

# Cooling

On the display: **Settings › Thermostat › Cooling**

![Settings › Thermostat › Cooling](/images/instellingen/en/thermostat_koelen.jpg)

These parameters set the hysteresis and switching limits of the internal thermostat when cooling.

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Cooling deadband** | 0.1 to 5.0 °C (step 0.1) | 0.5 °C | – (display only) | How far the room temperature must rise above the cooling setpoint before the cooling demand starts (switch-on temperature = `Setpoint + Deadband`). |
| **Cooling overrun** | 0.1 to 10.0 °C (step 0.1) | 3.0 °C | – (display only) | How far the room temperature may drop below the cooling setpoint before cooling stops (switch-off temperature = `Setpoint - Overrun`). |
