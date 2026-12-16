---
title: SG-Ready
---

# SG-Ready

On the display: **Settings › Energy management › SG-Ready**

![Settings › Energy management › SG-Ready](/images/instellingen/en/energie_sgready.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Heating boost (°C)** | 0 to 10 °C (step 1) | 5 °C | `SG-Ready verwarmingsboost setpoint` | Extra increase of the supply temperature on top of the heating curve or manual setpoint in Boost and Max boost. This charges the floor as a heat buffer. Limit the boost to keep the house from overheating. |
| **Hot water boost (°C)** | 0 to 25 °C (step 1) | 5 °C | `SG-Ready tapwaterboost setpoint` | Extra increase of the tank temperature on top of the normal hot water setpoint in Boost and Max boost. The tank charges further with cheap electricity, so no expensive electricity is needed later in the day. |
| **SG Ready mode** | Normal / Block / Boost / Max boost | Normal | `SG-Ready modus` | Selects the mode from software, next to the contacts. Not on the touchscreen: you set it from Home Assistant, the web interface or EEBUS. It is not saved: after a restart it is back at `Normaal`. |
