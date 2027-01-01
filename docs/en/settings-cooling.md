---
title: Cooling
---

# Cooling

With the cooling function, the heat pump with OpenAmber can feed the emitters (e.g. underfloor heating or fan coils) with cold water to cool the house in summer.

::: danger Condensation risk with floor cooling
When cooling through underfloor heating, the supply temperature must never drop below the dew point. For floor cooling, **never set the target temperature below 18 °C**, unless a certified dew point monitor is installed that interrupts circulation in time!
:::

![Settings › Cooling](/images/instellingen/en/cooling.jpg)

## Sections

Tap a tile on the display to open its settings. Each tile has its own page:

- [General](./settings-cooling/general.html)
- [Setpoint](./settings-cooling/setpoint.html)
- [Dew point](./settings-cooling/dew-point.html)

---

## How to tune safely

Follow this order when tuning the cooling function:

1. Choose the right cooling mode (*Cooling mode*): internal setpoint, or external and dew point controlled.
2. Set the cooling setpoint safely (at least 18 °C with underfloor heating) and, with a humidity sensor, turn on the [dew point protection](./settings-cooling/dew-point.html).
3. Match the start and stop delta to prevent short cycling.
4. Limit the compressor power to dampen fast temperature swings.
5. If there are large swings, adjust the cooling PID in the advanced menu.
