---
title: Dynamic PWM P0
---

# Dynamic PWM P0

On the display: **Settings › Pump › Dynamic PWM P0**

<div class="screen-grid">

![Settings › Pump › Dynamic PWM P0](/images/instellingen/en/pump_p0_pid.jpg)
![Settings › Pump › Dynamic PWM P0 › Control](/images/instellingen/en/pump_p0_pid_limieten.jpg)
![Settings › Pump › Dynamic PWM P0 › PID parameters](/images/instellingen/en/pump_p0_pid_params.jpg)

</div>

Dynamic PWM modulation continuously adjusts the speed of circulation pump P0 with a PID controller to keep a constant temperature difference (delta-T) between supply and return.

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
