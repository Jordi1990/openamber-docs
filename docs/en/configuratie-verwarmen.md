---
title: Heating
---

# Heating

The heating settings decide how the heat pump responds to the heat demand in the house. You can choose between a weather-compensated heating curve or a fixed/external setpoint, limit the maximum compressor power and fine-tune the start/stop thresholds to minimise short cycling.

::: tip Sync with Home Assistant
All settings below can be changed on the touchscreen and in Home Assistant. Changes take effect immediately and are saved.
:::

## Category: General

![Heating general](/images/instellingen-verwarmen-algemeen.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Heating mode** | Heating curve / External setpoint | Heating curve | `Verwarmingsmodus` | How the target supply temperature is calculated. With `Heating curve` OpenAmber controls based on the outside temperature. With `External setpoint` the system controls to a fixed temperature or a setpoint calculated in Home Assistant. In Home Assistant the options are called `Stooklijn` and `Extern setpoint`. |
| **External setpoint (°C)** | 15 to 45 °C (step 1) | 30 °C | `Handmatig setpoint Cv-aanvoertemperatuur` | Desired supply temperature when the heating mode is *External setpoint*. Home Assistant automations can change it dynamically (for example based on a smart thermostat or energy prices). |
| **Heating power** | Limited / Very low / Low / Medium / Raised / High / Maximum | Maximum | `Verwarmen vermogen` | Limits the maximum compressor power while heating. A lower level lowers the maximum compressor frequency, so the heat pump runs quieter, keeps a higher COP and cycles less in spring and autumn. |

---

## Category: Heating curve

The heating curve sets the desired supply temperature at five outside temperatures. OpenAmber interpolates smoothly between these points.

::: tip Tuning the heating curve
Lower the curve step by step in mild weather (+10 °C / +15 °C) if it gets too warm inside. Raise it in cold weather (-10 °C / 0 °C) if the house does not reach temperature. Wait at least 24 to 48 hours after each change, because underfloor heating reacts slowly.
:::

![Heating curve](/images/instellingen-verwarmen-stooklijn.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **-10°C** | 15 to 45 °C (step 1) | 35 °C | `Stooklijn Tc @ -10°C` | Desired supply temperature at an outside temperature of -10 °C or lower. |
| **0°C** | 15 to 45 °C (step 1) | 30 °C | `Stooklijn Tc @ 0°C` | Desired supply temperature at 0 °C outside. |
| **+5°C** | 15 to 45 °C (step 1) | 28 °C | `Stooklijn Tc @ +5°C` | Desired supply temperature at +5 °C outside. |
| **+10°C** | 15 to 45 °C (step 1) | 27 °C | `Stooklijn @ +10°C` | Desired supply temperature at +10 °C outside. |
| **+15°C** | 15 to 45 °C (step 1) | 25 °C | `Stooklijn @ +15°C` | Desired supply temperature at +15 °C outside. |
| **Heating curve shift zone 1** | -10.0 to +10.0 °C (step 0.5) | 0.0 °C | `Stooklijn verschuiving zone 1` | Temporary upward or downward adjustment of the zone 1 setpoint, on top of the value from the heating curve or the manual setpoint; the result stays within 15–45 °C. |
| **Heating curve shift zone 2** | -10.0 to +10.0 °C (step 0.5) | 0.0 °C | `Stooklijn verschuiving zone 2` | The same adjustment for zone 2. |

### Heating curve zone 2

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
- If both zones ask for heat, the heat pump heats to the **higher** of the two. A zone with a [mixing valve](./configuratie-algemeen.html#category-mixing-valves) then mixes down to its own curve.
- With **Mixing valve zone 2 present** on, the zone 2 mixing valve always controls to the zone 2 curve.

The [maximum supply temperature](#category-protection) is a hard limit for zone 2 too.

---

## Category: Start/Stop

The start and stop delta set the hysteresis around the active heating curve or manual setpoint. These values are key to preventing short cycling.

![Heating start/stop](/images/instellingen-verwarmen-startstop.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Start delta (°C)** | 0.1 to 10.0 °C (step 0.1) | 3.0 °C | `Compressor start delta` | How far the water temperature must drop below the calculated setpoint before the compressor may start. A smaller value starts sooner; a larger value gives longer pauses and fewer starts. |
| **Stop delta (°C)** | 0.1 to 10.0 °C (step 0.1) | 5.0 °C | `Compressor stop delta` | How far the water temperature may rise above the setpoint before the compressor stops. Prevents early switch-off while heating up. Too low causes short cycles; too high can overheat. |

---

## Category: Protection

::: tip Availability
The maximum supply temperature limits and the heating curve shift are in the **beta** firmware, via the [beta channel](./installatie/firmware-flashen.html#updating-and-update-channel). They are not yet in the stable release 0.9.3.
:::

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Maximum supply temperature zone 1** | 30 to 75 °C (step 1) | 50 °C | `Maximale aanvoertemperatuur zone 1` | Safety limit for the water temperature in zone 1. If the supply temperature (with a mixing valve: Tv1) stays above this limit while heating, OpenAmber stops and shows the error "Zone supply temperature too high". Replaces the earlier 3-way valve check based on temperature. |
| **Maximum supply temperature zone 2** | 30 to 75 °C (step 1) | 50 °C | `Maximale aanvoertemperatuur zone 2` | The same limit for zone 2. |

---

## Category: Emergency mode

![Emergency mode](/images/instellingen-verwarmen-noodbedrijf.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Emergency mode** | On / Off | Off | `Noodbedrijf` | Switches off the outdoor unit's compressor completely and leaves all heating to the electric backup heater. Only meant for faults, maintenance or testing the backup heater. **Note:** high power consumption! |
