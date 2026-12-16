---
title: Heating curve zone 1
---

# Heating curve zone 1

On the display: **Settings › Heating › Heating curve zone 1**

![Settings › Heating › Heating curve zone 1](/images/instellingen/en/heating_stooklijn.jpg)

The heating curve sets the desired supply temperature at five outside temperatures. OpenAmber interpolates smoothly between these points.

::: tip Tuning the heating curve
Lower the curve step by step in mild weather (+10 °C / +15 °C) if it gets too warm inside. Raise it in cold weather (-10 °C / 0 °C) if the house does not reach temperature. Wait at least 24 to 48 hours after each change, because underfloor heating reacts slowly.
:::

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **-10°C** | 15 to 45 °C (step 1) | 35 °C | `Stooklijn Tc @ -10°C` | Desired supply temperature at an outside temperature of -10 °C or lower. |
| **0°C** | 15 to 45 °C (step 1) | 30 °C | `Stooklijn Tc @ 0°C` | Desired supply temperature at 0 °C outside. |
| **+5°C** | 15 to 45 °C (step 1) | 28 °C | `Stooklijn Tc @ +5°C` | Desired supply temperature at +5 °C outside. |
| **+10°C** | 15 to 45 °C (step 1) | 27 °C | `Stooklijn @ +10°C` | Desired supply temperature at +10 °C outside. |
| **+15°C** | 15 to 45 °C (step 1) | 25 °C | `Stooklijn @ +15°C` | Desired supply temperature at +15 °C outside. |
| **Heating curve shift zone 1** | -10.0 to +10.0 °C (step 0.5) | 0.0 °C | `Stooklijn verschuiving zone 1` | Temporary upward or downward adjustment of the zone 1 setpoint, on top of the value from the heating curve or the manual setpoint; the result stays within 15–45 °C. |
| **Heating curve shift zone 2** | -10.0 to +10.0 °C (step 0.5) | 0.0 °C | `Stooklijn verschuiving zone 2` | The same adjustment for zone 2. |
