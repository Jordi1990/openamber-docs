---
title: Cooling
---

# Cooling

With the cooling function, the heat pump with OpenAmber can feed the emitters (e.g. underfloor heating or fan coils) with cold water to cool the house in summer.

::: danger Condensation risk with floor cooling
When cooling through underfloor heating, the supply temperature must never drop below the dew point. For floor cooling, **never set the target temperature below 18 °C**, unless a certified dew point monitor is installed that interrupts circulation in time!
:::

## How to tune safely

Follow this order when tuning the cooling function:

1. Choose the right cooling mode (*Cooling mode*): internal setpoint, or external and dew point controlled.
2. Set the cooling setpoint safely (at least 18 °C with underfloor heating).
3. Match the start and stop delta to prevent short cycling.
4. Limit the compressor power to dampen fast temperature swings.
5. If there are large swings, adjust the cooling PID in the advanced menu.

---

## Category: General

![Cooling general](/images/instellingen-koelen-algemeen.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Cooling allowed** | On / Off | On | `Koelen toegestaan` | Main switch for the cooling function. While it is off, any cooling demand (internal or external signal) is ignored. It is on by default; turn it off if your installation must not cool, for example without dew point protection. Cooling is also only active when there are no errors, SG Ready is not blocking and there is no heating demand. |
| **Cooling power** | Limited / Very low / Low / Medium / Raised / High / Maximum | Maximum | `Koelen vermogen` | Limits the maximum compressor power while cooling. Too high can quickly undershoot the condensation limit and cause short cycles; too low gives slow cooling. |
| **Start delta (°C)** | 0.1 to 10.0 °C (step 0.1) | 3.0 °C | `Compressor start delta koelen` | How far the water temperature must rise above the active cooling setpoint before the compressor starts. |
| **Stop delta (°C)** | 0.1 to 10.0 °C (step 0.1) | 5.0 °C | `Compressor stop delta koelen` | How far the water temperature may drop below the cooling setpoint before the compressor stops. |

---

## Category: Setpoint

![Cooling setpoint](/images/instellingen-koelen-setpoint.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Cooling mode** | Internal setpoint / External setpoint | Internal setpoint | `Koelmodus` | Choose between internal fixed temperature control or external control from Home Assistant. Use `Internal setpoint` for a simple, standalone setup and `External setpoint` for advanced control (for example dynamically just above the current dew point). In Home Assistant the options are called `Intern setpoint` and `Extern setpoint`. |
| **Setpoint (°C)** | 5 to 25 °C (step 1) | 7 °C | `Koelen setpoint` | Target temperature of the cooling water in internal cooling mode. **Warning:** the factory value of 7 °C is only meant for fan coils. For floor cooling, raise it to at least 18 °C right away! |
| **External setpoint (°C)** | 15 to 45 °C (step 1) | 30 °C | `Handmatig setpoint Cv-aanvoertemperatuur` | Active supply temperature when the cooling mode is *External setpoint*. Typically driven by Home Assistant automations based on the outside temperature or the relative humidity in the house. |
