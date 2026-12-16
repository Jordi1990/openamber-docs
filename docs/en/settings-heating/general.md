---
title: General
---

# General

On the display: **Settings › Heating › General**

![Settings › Heating › General](/images/instellingen/en/heating_algemeen.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Heating mode** | Heating curve / External setpoint | Heating curve | `Verwarmingsmodus` | How the target supply temperature is calculated. With `Heating curve` OpenAmber controls based on the outside temperature. With `External setpoint` the system controls to a fixed temperature or a setpoint calculated in Home Assistant. In Home Assistant the options are called `Stooklijn` and `Extern setpoint`. |
| **External setpoint (°C)** | 15 to 45 °C (step 1) | 30 °C | `Handmatig setpoint Cv-aanvoertemperatuur` | Desired supply temperature when the heating mode is *External setpoint*. Home Assistant automations can change it dynamically (for example based on a smart thermostat or energy prices). |
| **Heating power** | Limited / Very low / Low / Medium / Raised / High / Maximum | Maximum | `Verwarmen vermogen` | Limits the maximum compressor power while heating. A lower level lowers the maximum compressor frequency, so the heat pump runs quieter, keeps a higher COP and cycles less in spring and autumn. |
