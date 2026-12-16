---
title: General
---

# General

On the display: **Settings › Pump › General**

![Settings › Pump › General](/images/instellingen/en/pump_algemeen.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Pump P1 present** | On / Off | Off | `Pomp P1 aanwezig` | Enables control of a secondary circulation pump (P1). Only enable it if the pump is physically connected to the terminal strip meant for it. |
| **Pump P2 present** | On / Off | Off | `Pomp P2 aanwezig` | Enables control of a circulation pump for zone 2 (P2). P2 only runs when zone 2 asks for heat, and during frost protection when the main pump runs. P2 stays off when cooling and while [deaerating](../maintenance.html#deaeration) the hot water circuit. If you turn the switch off, the relay turns off too. Available in the beta ([beta channel](../installation/flash-firmware.html#updating-and-update-channel)). |
| **Pump interval (min)** | 5 to 60 min (step 1) | 15 min | `Pomp interval (minuten)` | Waiting time between periodic flushes during heating or cooling demand, to move standing water for a reliable temperature reading. |
| **Pump duration (min)** | 2 to 10 min (step 1) | 2 min | `Pomp duur (minuten)` | Run time of the pump during each periodic flush. As short as possible to save power, but long enough for a stable temperature reading. |

The flow monitoring delay (*Flow switch uitvalvertraging*) is under [Advanced > Pump](../settings-advanced/pump.html).
