---
title: Setpoint
---

# Setpoint

On the display: **Settings › Cooling › Setpoint**

![Settings › Cooling › Setpoint](/images/instellingen/en/cooling_setpoint.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Cooling mode** | Internal setpoint / External setpoint | Internal setpoint | `Koelmodus` | Choose between internal fixed temperature control or external control from Home Assistant. Use `Internal setpoint` for a simple, standalone setup and `External setpoint` for advanced control (for example dynamically just above the current dew point). In Home Assistant the options are called `Intern setpoint` and `Extern setpoint`. |
| **Setpoint (°C)** | 5 to 25 °C (step 1) | 7 °C | `Koelen setpoint` | Target temperature of the cooling water in internal cooling mode. **Warning:** the factory value of 7 °C is only meant for fan coils. For floor cooling, raise it to at least 18 °C right away! |
| **External setpoint (°C)** | 15 to 45 °C (step 1) | 30 °C | `Handmatig setpoint Cv-aanvoertemperatuur` | Active supply temperature when the cooling mode is *External setpoint*. Typically driven by Home Assistant automations based on the outside temperature or the relative humidity in the house. |
