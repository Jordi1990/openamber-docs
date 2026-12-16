---
title: System
---

# System

On the display: **Settings › General › System**

![Settings › General › System](/images/instellingen/en/general_systeem.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Hot water present** | On / Off | Off | `Tapwater aanwezig` | Tells OpenAmber whether a hot water tank (boiler) is connected. Turns the hot water logic, sensors and the Hot water tile on or off. Only turn it off for installations used purely for space heating/cooling. |
| **Control temperature source** | Supply (Tc) / Supply zone 1 (Tv1) | Supply (Tc) | `Regeltemperatuur bron` | Which temperature sensor the controller uses as the actual process value for PID control to the setpoint. Choose `Supply (Tc)` for standard systems and `Supply zone 1 (Tv1)` for mixed zones with secondary control. |
| **Advanced settings** | On / Off | Off | `Geavanceerde instellingen` | Shows the Advanced tile under Settings (such as compressor PID, defrost parameters and base plate heater). |
