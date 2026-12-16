---
title: Start/stop
---

# Start/stop

On the display: **Settings › Heating › Start/stop**

![Settings › Heating › Start/stop](/images/instellingen/en/heating_start_stop.jpg)

The start and stop delta set the hysteresis around the active heating curve or manual setpoint. These values are key to preventing short cycling.

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Start delta (°C)** | 0.1 to 10.0 °C (step 0.1) | 3.0 °C | `Compressor start delta` | How far the water temperature must drop below the calculated setpoint before the compressor may start. A smaller value starts sooner; a larger value gives longer pauses and fewer starts. |
| **Stop delta (°C)** | 0.1 to 10.0 °C (step 0.1) | 5.0 °C | `Compressor stop delta` | How far the water temperature may rise above the setpoint before the compressor stops. Prevents early switch-off while heating up. Too low causes short cycles; too high can overheat. |
