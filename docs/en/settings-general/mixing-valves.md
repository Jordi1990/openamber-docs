---
title: Mixing valves
---

# Mixing valves

On the display: **Settings › General › Mixing valves**

<div class="screen-grid">

![Settings › General › Mixing valves](/images/instellingen/en/general_mengventielen.jpg)
![Settings › General › Mixing valves › Mixing valve zone 1](/images/instellingen/en/general_mengventielen_z1.jpg)
![Settings › General › Mixing valves › Mixing valve zone 2](/images/instellingen/en/general_mengventielen_z2.jpg)

</div>

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Mixing valve zone 1 present** | On / Off | Off | `Mengventiel zone 1 aanwezig` | Tells OpenAmber that a mixed heating zone (zone 1) with a motorised mixing valve is present. Enables automatic valve control and its control logic. |
| **Minimum position** | 0 to 100% (step 1) | 0% | `Mengventiel zone 1 minimum positie` | Minimum opening of mixing valve zone 1. Keeps the valve from closing fully and guarantees a minimum flow. |
| **Maximum position** | 0 to 100% (step 1) | 100% | `Mengventiel zone 1 maximum positie` | Maximum allowed opening of mixing valve zone 1. |
| **Mixing valve zone 2 present** | On / Off | Off | `Mengventiel zone 2 aanwezig` | Tells OpenAmber that a second mixed zone (zone 2) is present. Enables mixing valve control for zone 2. |
| **Minimum position** | 0 to 100% (step 1) | 0% | `Mengventiel zone 2 minimum positie` | Minimum opening of mixing valve zone 2. |
| **Maximum position** | 0 to 100% (step 1) | 100% | `Mengventiel zone 2 maximum positie` | Maximum allowed opening of mixing valve zone 2. |

You set the PID controllers of the mixing valves under [Advanced > PID control](../settings-advanced/pid-control.html#mixing-valves-zone-1-and-2).
