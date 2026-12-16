---
title: Winter
---

# Winter

On the display: **Settings › Hot water › Winter**

![Settings › Hot water › Winter](/images/instellingen/en/dhw_winter.jpg)

At low outside temperatures, heating hot water takes longer. Winter mode automatically switches to a higher compressor power below an adjustable outside temperature threshold.

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Winter power** | Medium / Raised / High / Maximum | Medium | `Tapwater wintervermogen` | Higher compressor power limit in winter mode, to keep the heating time reasonable in freezing weather. |
| **Winter temperature threshold** | -20 to 10 °C (step 1) | 5 °C | `Buitentemperatuur Tapwater winter vermogen` | Outside temperature below which winter mode for hot water becomes active. Change it in small steps and watch the heating time. |
