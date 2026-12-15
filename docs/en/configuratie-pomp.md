---
title: Pump
---

# Pump

The pump settings control the primary circulation pump (P0) and the optional pumps P1 and P2. You can set fixed speeds, fine-tune periodic flush cycles, enable dynamic PWM modulation based on delta-T and configure two-stage frost protection.

::: tip Sync with Home Assistant
All settings below can be changed on the touchscreen and in Home Assistant. Changes take effect immediately and are saved.
:::

## Category: General

![Pump general](/images/instellingen-pomp-algemeen.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Pump P1 present** | On / Off | Off | `Pomp P1 aanwezig` | Enables control of a secondary circulation pump (P1). Only enable it if the pump is physically connected to the terminal strip meant for it. |
| **Pump P2 present** | On / Off | Off | `Pomp P2 aanwezig` | Enables control of a circulation pump for zone 2 (P2). P2 only runs when zone 2 asks for heat, and during frost protection when the main pump runs. P2 stays off when cooling and while [deaerating](./onderhoud.html#deaeration) the hot water circuit. If you turn the switch off, the relay turns off too. Available in the beta ([beta channel](./installatie/firmware-flashen.html#updating-and-update-channel)). |
| **Pump interval (min)** | 5 to 60 min (step 1) | 15 min | `Pomp interval (minuten)` | Waiting time between periodic flushes during heating or cooling demand, to move standing water for a reliable temperature reading. |
| **Pump duration (min)** | 2 to 10 min (step 1) | 2 min | `Pomp duur (minuten)` | Run time of the pump during each periodic flush. As short as possible to save power, but long enough for a stable temperature reading. |

The flow monitoring delay (*Flow switch uitvalvertraging*) is under [Advanced > Pump](./configuratie-geavanceerd.html#category-pump).

---

## Category: Speed

Fixed speeds of the circulation pump for each operating mode (when dynamic PWM control is off).

![Pump speed](/images/instellingen-pomp-snelheid.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Pump speed heating** | 0 to 100% (step 1) | 100% | `Pomp snelheid verwarmen` | Fixed pump speed during space heating. Look for a balance between enough flow across the heat exchanger and low power use and flow noise. |
| **Pump speed cooling** | 0 to 100% (step 1) | 100% | `Pomp snelheid koelen` | Fixed pump speed during active cooling. |
| **Pump speed hot water** | 0 to 100% (step 1) | 100% | `Pomp snelheid tapwater` | Pump speed during the hot water charging cycle. A high speed helps fast heat transfer in the tank coil. |

---

## Category: Dynamic PWM P0

Dynamic PWM modulation continuously adjusts the speed of circulation pump P0 with a PID controller to keep a constant temperature difference (delta-T) between supply and return.

![Pump dynamic PWM P0](/images/instellingen-pomp-dynamisch-1.jpg)
![Pump dynamic PWM P0](/images/instellingen-pomp-dynamisch-2.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Pump P0 dynamic PWM (heating)** | On / Off | Off | `Pomp P0 PID regeling` | Turns on automatic PID speed control of pump P0 during heating. |
| **Desired delta-T** | 2.0 to 10.0 °C (step 0.1) | 3.0 °C | `Pomp P0 PID gewenste delta-T` | Desired temperature difference between supply and return (Tuo - Tui) during heating (typically 3.0 to 5.0 °C for underfloor heating). |
| **Minimum pump speed** | 20 to 100% (step 1) | 70% | `Pomp P0 PID minimum PWM` | Lower limit of the PWM signal to the pump, so the minimum flow of the outdoor unit is always met. |
| **Maximum pump speed** | 20 to 100% (step 1) | 100% | `Pomp P0 PID maximum PWM` | Upper limit of the pump during dynamic modulation. |
| **Pump speed defrost** | 20 to 100% (step 1) | 100% | `Pomp P0 PID defrost PWM` | Pump speed during an active defrost cycle. **Important:** always leave it at 100% to bring as much heat as possible from the heating system to the evaporator. |
| **PID P (Kp)** | 0.00 to 1.00 (step 0.01) | 0.12 | `Pomp P0 PID Kp` | Proportional gain: quickly adds pump flow when delta-T rises. |
| **PID I (Ki)** | 0.0000 to 0.0100 (step 0.0001) | 0.0015 | `Pomp P0 PID Ki` | Integral factor: removes lasting small delta-T errors without the pump hunting. |
| **PID D (Kd)** | 0.00 to 2.00 (step 0.01) | 0.00 | `Pomp P0 PID Kd` | Derivative damping: stabilises sudden changes in flow or temperature. |

---

## Category: Frost protection

Two-stage frost protection keeps the outdoor pipes and heat exchanger from freezing in cold weather.

![Frost protection](/images/instellingen-pomp-vorstbescherming.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Outside temperature stage 1** | 0.0 to 10.0 °C (step 0.1) | 5.0 °C | `Vorstbescherming 1e trap buiten temperatuur(Ta)` | Outside temperature (Ta) below which the circulation pump starts periodically to keep standing water in the outdoor pipework moving. |
| **Outside temperature stage 2** | 0.0 to 10.0 °C (step 0.1) | 4.0 °C | `Vorstbescherming 2e trap buiten temperatuur(Ta)` | Outside temperature for stage 2 of frost protection (a more intensive pump cycle or electric support). |
| **Water temperature stage 2** | 0.0 to 10.0 °C (step 0.1) | 7.0 °C | `Vorstbescherming 2e trap water temperatuur (Tui)` | Return water temperature (Tui) below which stage 2 steps in immediately to keep the plate heat exchanger from freezing. |
