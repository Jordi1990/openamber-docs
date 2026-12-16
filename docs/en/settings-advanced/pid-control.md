---
title: PID control
---

# PID control

On the display: **Settings › Advanced › PID control**

![Settings › Advanced › PID control](/images/instellingen/en/advanced_pid.jpg)

## Heating

![Settings › Advanced › PID control › Heating](/images/instellingen/en/advanced_pid_heat.jpg)

The heating PID controller drives the compressor power and speed based on the difference between the actual water temperature and the calculated supply setpoint.

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Heating PID P (Kp)** | 0.00 to 3.00 (step 0.01) | 0.60 | `PID verwarmen Kp` | Proportional gain: how hard the compressor ramps up on a temperature error. A higher value reacts faster to cooling down, but increases the chance of overshoot and cycling; a lower value is calmer but slower. |
| **Heating PID I (Ki)** | 0.0000 to 0.0500 (step 0.0001) | 0.0020 | `PID verwarmen Ki` | Integral term: removes lasting small differences between actual temperature and setpoint. A low value suits the slow response of underfloor heating best. |
| **Heating PID D (Kd)** | 0.00 to 25.00 (step 0.01) | 0.70 | `PID verwarmen Kd` | Derivative term: dampens fast temperature swings and prevents overshoot when the target temperature is approached quickly. |
| **Heating PID deadband (+/-)** | 0.0 to 5.0 °C (step 0.1) | 1.0 °C | `PID verwarmen deadband` | Neutral zone around the setpoint in which the PID output stays constant. Keeps the compressor from changing frequency all the time on minimal fluctuations. |

## Cooling

![Settings › Advanced › PID control › Cooling](/images/instellingen/en/advanced_pid_cool.jpg)

The cooling PID controller drives the compressor when the system is in cooling mode.

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Cooling PID P (Kp)** | 0.00 to 3.00 (step 0.01) | 0.60 | `PID koelen Kp` | Proportional action for cooling control. Sets how hard the control reacts to a rising water temperature. |
| **Cooling PID I (Ki)** | 0.0000 to 0.0500 (step 0.0001) | 0.0020 | `PID koelen Ki` | Integral term to compensate for lasting cooling temperature errors. |
| **Cooling PID D (Kd)** | 0.00 to 25.00 (step 0.01) | 0.70 | `PID koelen Kd` | Derivative action for stability around the cooling setpoint. |
| **Cooling PID deadband (+/-)** | 0.0 to 5.0 °C (step 0.1) | 1.0 °C | `PID koelen deadband` | Dead band around the cooling setpoint in which the compressor keeps running at a stable capacity. |

## Pump P0

![Settings › Advanced › PID control › Pump P0](/images/instellingen/en/advanced_pid_pump.jpg)

Controls the automatic speed modulation of the primary circulation pump (P0) based on the delta-T across the heat pump.

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Pump P0 PID P (Kp)** | 0.00 to 1.00 (step 0.01) | 0.12 | `Pomp P0 PID Kp` | Proportional gain: quickly raises the pump flow when the delta-T (Tuo - Tui) rises above the target. |
| **Pump P0 PID I (Ki)** | 0.0000 to 0.0100 (step 0.0001) | 0.0015 | `Pomp P0 PID Ki` | Integral factor: gives a very calm adjustment to the slowness of the pipe network without the pump hunting. |
| **Pump P0 PID D (Kd)** | 0.00 to 2.00 (step 0.01) | 0.00 | `Pomp P0 PID Kd` | Derivative damping on sudden pressure or flow changes. |

## Mixing valves zone 1 and 2

<div class="screen-grid">

![Settings › Advanced › PID control › Mixing valve zone 1](/images/instellingen/en/advanced_pid_mv1.jpg)
![Settings › Advanced › PID control › Mixing valve zone 2](/images/instellingen/en/advanced_pid_mv2.jpg)

</div>

Sets the PID controllers of the mixing valves of zone 1 and zone 2 (only visible if the [mixing valve is present](../settings-general/mixing-valves.html)). The controller drives the valve to that zone's heating curve.

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Mixing valve zone 1 PID Kp** | 0.00 to 5.00 (step 0.01) | 1.00 | `Mengventiel zone 1 PID Kp` | Proportional gain: how strongly the valve reacts to a deviation of the zone supply temperature. |
| **Mixing valve zone 1 PID Ki** | 0.0000 to 0.0500 (step 0.0001) | 0.0050 | `Mengventiel zone 1 PID Ki` | Integral term: removes a lasting small deviation. |
| **Mixing valve zone 1 PID Kd** | 0.00 to 25.00 (step 0.01) | 0.00 | `Mengventiel zone 1 PID Kd` | Derivative term: dampens fast changes. |
| **Mixing valve zone 1 PID deadband** | 0.0 to 5.0 °C (step 0.1) | 1.0 °C | `Mengventiel zone 1 PID deadband` | Within this distance from the setpoint the valve stays where it is. |

Zone 2 has the same four settings, with zone 2 in the name (*Mengventiel zone 2 PID Kp* and so on).
