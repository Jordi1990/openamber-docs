---
title: Base plate heater
---

# Base plate heater

On the display: **Settings › Advanced › Base plate heater**

![Settings › Advanced › Base plate heater](/images/instellingen/en/advanced_bodemplaat.jpg)

These settings control the electric heating element in the drip tray of the outdoor unit, to prevent ice build-up in freezing weather and keep condensate draining.

::: note Direct Modbus link
These settings are sent directly to the EEPROM holding registers of the outdoor unit (registers 3236, 3237 and 3238).
:::

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Base plate** | Unknown / Outside temperature / During defrost | During defrost | `Bodemplaat verwarmingsmodus` | When the drip tray element switches on (register 3236). With `During defrost` the element switches on when the defrost cycle starts and stops 2 minutes after it ends. With `Outside temperature` it switches on below the set outside temperature. |
| **Base plate start temperature** | -10 to 10 °C (step 1) | 4 °C *(34 raw)* | – (display only) | Outside temperature below which the base plate element switches on in outside temperature mode (register 3237, raw value = T + 30). |
| **Base plate stop hysteresis** | 1 to 10 °C (step 1) | 3 °C | – (display only) | Hysteresis for switching off the base plate heater (register 3238). It switches off at `Start temperature + Hysteresis`. |
