---
title: General
---

# General

On the display: **Settings › Cooling › General**

![Settings › Cooling › General](/images/instellingen/en/cooling_algemeen.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Cooling allowed** | On / Off | On | `Koelen toegestaan` | Main switch for the cooling function. While it is off, any cooling demand (internal or external signal) is ignored. It is on by default; turn it off if your installation must not cool, for example without dew point protection. Cooling is also only active when there are no errors, SG Ready is not blocking and there is no heating demand. |
| **Cooling power** | Limited / Very low / Low / Medium / Raised / High / Maximum | Maximum | `Koelen vermogen` | Limits the maximum compressor power while cooling. Too high can quickly undershoot the condensation limit and cause short cycles; too low gives slow cooling. |
| **Start delta (°C)** | 0.1 to 10.0 °C (step 0.1) | 3.0 °C | `Compressor start delta koelen` | How far the water temperature must rise above the active cooling setpoint before the compressor starts. |
| **Stop delta (°C)** | 0.1 to 10.0 °C (step 0.1) | 5.0 °C | `Compressor stop delta koelen` | How far the water temperature may drop below the cooling setpoint before the compressor stops. |
