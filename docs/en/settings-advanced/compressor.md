---
title: Compressor
---

# Compressor

On the display: **Settings › Advanced › Compressor**

![Settings › Advanced › Compressor](/images/instellingen/en/advanced_compressor.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Compressor hysteresis** | 0.1 to 2.0 °C (step 0.1) | 1.0 °C | `Compressor hysterese` | While the control temperature stays within this distance of the setpoint, the current compressor level is held. Prevents the PID output inside the deadband from switching the compressor between two neighbouring power levels. |
| **Outdoor unit optimisations** | On / Off | On | `Buitenunit optimalisaties` | At startup, writes the OpenAmber frequency table to the RAM of the outdoor unit (levels 1 to 10: heating 20/28/36/43/55/63/72/79/85/90 Hz, cooling 20/26/30/36/43/48/55/69/74/82 Hz) and turns off the unit's own limit per outside temperature; OpenAmber then applies that limit itself. The lower frequencies in the low levels give more control range on lightly loaded systems. What that means for the minimum power per model is on [Power and efficiency](../power-and-efficiency.html). Skipped for HPS outdoor units. |

::: tip Default frequency table
If **Outdoor unit optimisations** is off, the outdoor unit's default frequency table stays active; the Hz per power level then depend on the outdoor unit firmware. The power levels only ever limit the maximum; the PID controls within it.
:::
