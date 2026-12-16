---
title: Heating curve zone 2
---

# Heating curve zone 2

On the display: **Settings › Heating › Heating curve zone 2**

![Settings › Heating › Heating curve zone 2](/images/instellingen/en/heating_stooklijn_z2.jpg)

If you have a second heating zone (zone 2), it has its own heating curve. On the display it is under **Heating > Heating curve zone 2**; the table above is for **Heating curve zone 1**.

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **-10°C** | 15 to 45 °C (step 1) | 30 °C | `Stooklijn zone 2 @ -10°C` | Desired supply temperature for zone 2 at -10 °C outside or lower. |
| **0°C** | 15 to 45 °C (step 1) | 28 °C | `Stooklijn zone 2 @ 0°C` | Desired supply temperature for zone 2 at 0 °C. |
| **+5°C** | 15 to 45 °C (step 1) | 26 °C | `Stooklijn zone 2 @ +5°C` | Desired supply temperature for zone 2 at +5 °C. |
| **+10°C** | 15 to 45 °C (step 1) | 24 °C | `Stooklijn zone 2 @ +10°C` | Desired supply temperature for zone 2 at +10 °C. |
| **+15°C** | 15 to 45 °C (step 1) | 22 °C | `Stooklijn zone 2 @ +15°C` | Desired supply temperature for zone 2 at +15 °C. |

This is how OpenAmber uses the two curves:

- If only zone 1 or only zone 2 asks for heat, the heat pump heats to that zone's curve.
- If both zones ask for heat, the heat pump heats to the **higher** of the two. A zone with a [mixing valve](../settings-general/mixing-valves.html) then mixes down to its own curve.
- With **Mixing valve zone 2 present** on, the zone 2 mixing valve always controls to the zone 2 curve.

The [maximum supply temperature](./protection.html) is a hard limit for zone 2 too.
