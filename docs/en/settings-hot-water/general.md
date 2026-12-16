---
title: General
---

# General

On the display: **Settings › Hot water › General**

![Settings › Hot water › General](/images/instellingen/en/dhw_algemeen.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Setpoint (°C)** | 25 to 75 °C (step 1) | 55 °C | `Tapwater temperatuur setpoint` | Target temperature of the hot water tank. Guideline: 50 to 55 °C is a good compromise between hot water comfort and high heat pump efficiency (COP). |
| **Restart delta (°C)** | 5 to 25 °C (step 1) | 15 °C | `∆T herstart tapwater verwarmen` | How far the tank temperature must drop below the setpoint before the heat pump heats hot water again. With a setpoint of 55 °C and a delta of 15 °C, the tank only restarts at 40 °C. This prevents needless cycling. |
| **Base power** | Limited / Very low / Low / Medium / Raised / High / Maximum | Limited | `Tapwater basisvermogen` | Limits the compressor power during normal hot water charging. 'Limited' gives calm heating with lower discharge temperatures and maximum efficiency. |
| **Hot water pump start mode** | Supply warmer than tank (ΔT) / Together with compressor | Supply warmer than tank (ΔT) | `Tapwater pomp startmodus` | When the hot water charging pump starts. In delta-T mode the pump only starts once the supply is warmer than the tank, so the tank does not cool down while the compressor ramps up. |
