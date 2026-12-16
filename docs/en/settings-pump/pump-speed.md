---
title: Pump speed
---

# Pump speed

On the display: **Settings › Pump › Pump speed**

![Settings › Pump › Pump speed](/images/instellingen/en/pump_pompsnelheid.jpg)

Fixed speeds of the circulation pump for each operating mode (when dynamic PWM control is off).

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Pump speed heating** | 0 to 100% (step 1) | 100% | `Pomp snelheid verwarmen` | Fixed pump speed during space heating. Look for a balance between enough flow across the heat exchanger and low power use and flow noise. |
| **Pump speed cooling** | 0 to 100% (step 1) | 100% | `Pomp snelheid koelen` | Fixed pump speed during active cooling. |
| **Pump speed hot water** | 0 to 100% (step 1) | 100% | `Pomp snelheid tapwater` | Pump speed during the hot water charging cycle. A high speed helps fast heat transfer in the tank coil. |
