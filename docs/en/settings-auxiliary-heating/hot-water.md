---
title: Hot water
---

# Hot water

On the display: **Settings › Auxiliary heating › Hot water**

![Settings › Auxiliary heating › Hot water](/images/instellingen/en/bijverwarmen_tapwater.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Min. heating rate** | 0.00 to 5.00 °C/min (step 0.01) | 0.12 °C/min | `Tapwater backup heater min verwarmsnelheid` | Minimum average rise of the tank temperature per minute. If heating is slower than this (e.g. in severe frost), the backup heater may help. |
| **Backup delay** | 0 to 60 min (step 1) | 5 min | `Tapwater backup heater vertraging` | Time the heating rate must stay below the minimum before the backup actually switches on. Prevents switching on too early. |
