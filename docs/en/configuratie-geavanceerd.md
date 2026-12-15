---
title: Advanced
---

# Advanced

The advanced settings page has parameters for fine-tuning the PID controllers (compressor, pump and mixing valves), the base plate heater, the defrost cycle, the compressor, the outdoor unit fan and flow monitoring.

::: tip Visibility
This page and its tabs appear once **Advanced settings** is on, on the [General page](./configuratie-algemeen.html).
:::

::: warning Be careful with PID and defrost changes
The factory settings were chosen with care for typical Dutch homes with underfloor heating. Only change PID parameters and defrost registers if you know control engineering. Always change values in very small steps.
:::

## Category: PID control heating

The heating PID controller drives the compressor power and speed based on the difference between the actual water temperature and the calculated supply setpoint.

![Heating PID](/images/instellingen-geavanceerd-pid-1.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Heating PID P (Kp)** | 0.00 to 3.00 (step 0.01) | 0.60 | `PID verwarmen Kp` | Proportional gain: how hard the compressor ramps up on a temperature error. A higher value reacts faster to cooling down, but increases the chance of overshoot and cycling; a lower value is calmer but slower. |
| **Heating PID I (Ki)** | 0.0000 to 0.0500 (step 0.0001) | 0.0020 | `PID verwarmen Ki` | Integral term: removes lasting small differences between actual temperature and setpoint. A low value suits the slow response of underfloor heating best. |
| **Heating PID D (Kd)** | 0.00 to 25.00 (step 0.01) | 0.70 | `PID verwarmen Kd` | Derivative term: dampens fast temperature swings and prevents overshoot when the target temperature is approached quickly. |
| **Heating PID deadband (+/-)** | 0.0 to 5.0 °C (step 0.1) | 1.0 °C | `PID verwarmen deadband` | Neutral zone around the setpoint in which the PID output stays constant. Keeps the compressor from changing frequency all the time on minimal fluctuations. |

---

## Category: PID control cooling

The cooling PID controller drives the compressor when the system is in cooling mode.

![Cooling PID](/images/instellingen-geavanceerd-pid-2.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Cooling PID P (Kp)** | 0.00 to 3.00 (step 0.01) | 0.60 | `PID koelen Kp` | Proportional action for cooling control. Sets how hard the control reacts to a rising water temperature. |
| **Cooling PID I (Ki)** | 0.0000 to 0.0500 (step 0.0001) | 0.0020 | `PID koelen Ki` | Integral term to compensate for lasting cooling temperature errors. |
| **Cooling PID D (Kd)** | 0.00 to 25.00 (step 0.01) | 0.70 | `PID koelen Kd` | Derivative action for stability around the cooling setpoint. |
| **Cooling PID deadband (+/-)** | 0.0 to 5.0 °C (step 0.1) | 1.0 °C | `PID koelen deadband` | Dead band around the cooling setpoint in which the compressor keeps running at a stable capacity. |

---

## Category: PID deadband

Overview and quick setting of the neutral zones around the setpoint for both heating and cooling.

![PID deadband](/images/instellingen-geavanceerd-pid-3.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Heating PID deadband (+/-)** | 0.0 to 5.0 °C (step 0.1) | 1.0 °C | `PID verwarmen deadband` | Neutral band around the heating setpoint. |
| **Cooling PID deadband (+/-)** | 0.0 to 5.0 °C (step 0.1) | 1.0 °C | `PID koelen deadband` | Neutral band around the cooling setpoint. |

---

## Category: PID control pump P0

Controls the automatic speed modulation of the primary circulation pump (P0) based on the delta-T across the heat pump.

![Pump P0 PID](/images/instellingen-geavanceerd-pid-4.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Pump P0 PID P (Kp)** | 0.00 to 1.00 (step 0.01) | 0.12 | `Pomp P0 PID Kp` | Proportional gain: quickly raises the pump flow when the delta-T (Tuo - Tui) rises above the target. |
| **Pump P0 PID I (Ki)** | 0.0000 to 0.0100 (step 0.0001) | 0.0015 | `Pomp P0 PID Ki` | Integral factor: gives a very calm adjustment to the slowness of the pipe network without the pump hunting. |
| **Pump P0 PID D (Kd)** | 0.00 to 2.00 (step 0.01) | 0.00 | `Pomp P0 PID Kd` | Derivative damping on sudden pressure or flow changes. |

---

## Category: PID mixing valves

Sets the PID controllers of the mixing valves of zone 1 and zone 2 (only visible if the [mixing valve is present](./configuratie-algemeen.html#category-mixing-valves)). The controller drives the valve to that zone's heating curve.

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Mixing valve zone 1 PID Kp** | 0.00 to 5.00 (step 0.01) | 1.00 | `Mengventiel zone 1 PID Kp` | Proportional gain: how strongly the valve reacts to a deviation of the zone supply temperature. |
| **Mixing valve zone 1 PID Ki** | 0.0000 to 0.0500 (step 0.0001) | 0.0050 | `Mengventiel zone 1 PID Ki` | Integral term: removes a lasting small deviation. |
| **Mixing valve zone 1 PID Kd** | 0.00 to 25.00 (step 0.01) | 0.00 | `Mengventiel zone 1 PID Kd` | Derivative term: dampens fast changes. |
| **Mixing valve zone 1 PID deadband** | 0.0 to 5.0 °C (step 0.1) | 1.0 °C | `Mengventiel zone 1 PID deadband` | Within this distance from the setpoint the valve stays where it is. |

Zone 2 has the same four settings, with zone 2 in the name (*Mengventiel zone 2 PID Kp* and so on).

---

## Category: Base plate

These settings control the electric heating element in the drip tray of the outdoor unit, to prevent ice build-up in freezing weather and keep condensate draining.

::: note Direct Modbus link
These settings are sent directly to the EEPROM holding registers of the outdoor unit (registers 3236, 3237 and 3238).
:::

![Base plate](/images/instellingen-geavanceerd-bodemplaat.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Base plate** | Unknown / Outside temperature / During defrost | During defrost | `Bodemplaat verwarmingsmodus` | When the drip tray element switches on (register 3236). With `During defrost` the element switches on when the defrost cycle starts and stops 2 minutes after it ends. With `Outside temperature` it switches on below the set outside temperature. |
| **Base plate start temperature** | -10 to 10 °C (step 1) | 4 °C *(34 raw)* | – (display only) | Outside temperature below which the base plate element switches on in outside temperature mode (register 3237, raw value = T + 30). |
| **Base plate stop hysteresis** | 1 to 10 °C (step 1) | 3 °C | – (display only) | Hysteresis for switching off the base plate heater (register 3238). It switches off at `Start temperature + Hysteresis`. |

---

## Category: Defrost

On the display the defrost settings are under **Advanced > Defrost**, split over five subtabs. Which ones you see depends on **Defrost control**:

| Subtab | Contents | Visible |
| :-- | :-- | :-- |
| **General** | Defrost control; with OpenAmber also the minimum interval and the source of the outdoor humidity | always |
| **Humidity** | Threshold and Tp limit of the ice counter, current humidity and ice counter | with OpenAmber |
| **Unit start temperatures** | The start temperatures of the outdoor unit itself | with Outdoor unit |
| **End of defrost** | Stop temperature and maximum defrost time of the outdoor unit | with Outdoor unit |
| **Status** | Run time and interval since the last defrost, ice counter, last trigger and defrost duration, plus a button to force a defrost cycle | with OpenAmber |

How OpenAmber defrost works and when a humidity sensor helps is explained on [Defrost](./defrost.html).

### OpenAmber defrost (subtabs General and Humidity)

::: tip Availability
OpenAmber defrost and the Humidity and Status subtabs are in the **beta** firmware, via the [beta channel](./installatie/firmware-flashen.html#updating-and-update-channel). They are not yet in the stable release 0.9.3.
:::

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Defrost control** | Outdoor unit / OpenAmber | Outdoor unit | `Defrost controle` | Who decides when to defrost. With `Outdoor unit` (factory default) the outdoor unit does this with its own logic, as before. With `OpenAmber` OpenAmber decides itself and asks the outdoor unit to defrost. Changing it asks for confirmation on the display. OpenAmber sets register 3274 again on every change and after every restart. In Home Assistant the options are called `Buitenunit` and `OpenAmber`. |
| **Minimum interval** | 30 to 120 min (step 5) | 35 min | `Defrost minimaal interval` | Only with OpenAmber: the compressor run time the adaptive interval starts with, and the minimum run time between two defrost cycles. |
| **Outdoor humidity source** | None / BLE 1 / BLE 2 / BLE 3 / External | None | `Luchtvochtigheid buiten bron` | Only with OpenAmber: source of the outdoor humidity for the ice counter. A paired Bluetooth sensor, or `External` for a value from Home Assistant (option `Extern` in Home Assistant). It is on the **General** subtab. Only on the screen boards. |
| **Outdoor humidity external** | 0 to 100 % (step 1) | empty | `Luchtvochtigheid buiten extern` | The value for the `External` source. Fill it from Home Assistant with an automation, see [Sensor from Home Assistant](./defrost.html#sensor-from-home-assistant). It is not saved: after a restart it is empty until Home Assistant sends a new value. |
| **Ice counter threshold** | 0 to 300 Pa·h (step 5) | 90 Pa·h | `Defrost drempel ijsteller` | Only with a valid humidity: a defrost cycle starts at this summed ice growth; 0 turns the ice counter off. OpenAmber adjusts the threshold itself after short or long defrost cycles (between −30 and +60 Pa·h around this value); the sensor *Defrost drempel ijsteller actueel* shows the threshold that applies now. |
| **Ice counter Tp limit** | -3.0 to 0.0 °C (step 0.5) | -1.0 °C | `Defrost ijsteller grens Tp` | The ice counter only counts while the evaporator temperature Tp is below this limit. Tp is measured at the coldest point of the evaporator; just below 0 °C a large part of the fins is still above freezing and condensate drains off as water. Lower = only colder evaporators count. |

On the **Status** subtab you can force a defrost cycle. That only works while heating with the compressor running, and not within 30 minutes of run time after the previous defrost. If the outdoor unit does not respond to a requested defrost, control stops with the error **TO10 - Defrost start timeout**; it stays until you reset the error.

### Outdoor unit defrost (subtabs Unit start temperatures and End of defrost)

The outdoor unit uses these values when it decides on its own when to defrost (Defrost control = `Outdoor unit`). They are written directly to the holding registers of the outdoor unit.

::: warning Experimental and not permanent
Changes are not saved in the outdoor unit: after a power cut of the outdoor unit they are back at the default. The entities are disabled by default in Home Assistant (`disabled_by_default`). Enable them under **Settings → Entities** (show disabled entities) to use them.
:::

![Defrost](/images/instellingen-geavanceerd-defrost-1.jpg)
![Defrost](/images/instellingen-geavanceerd-defrost-2.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Defrost start temperature 1** | -15 to 5 °C (step 1) | -3 °C *(27 raw)* | `EEPROM defrost starttemperatuur` | Evaporator temperature below which the outdoor unit defrosts at an outside temperature of 3 °C and up (register 3276, raw value = T + 30). |
| **Defrost start temperature 2** | -15 to 0 °C (step 1) | -3 °C *(27 raw)* | `EEPROM defrost starttemperatuur 2` | The same at an outside temperature of -3 to 3 °C (register 3336). |
| **Defrost start temperature 3** | -15 to 0 °C (step 1) | -5 °C *(25 raw)* | `EEPROM defrost starttemperatuur 3` | The same at an outside temperature of -10 to -3 °C (register 3337). |
| **Defrost start temperature 4** | -15 to 0 °C (step 1) | -12 °C *(18 raw)* | `EEPROM defrost starttemperatuur 4` | The same at an outside temperature below -10 °C (register 3338). |
| **Defrost exit temperature** | 0 to 25 °C (step 1) | 17 °C *(47 raw)* | `EEPROM defrost stoptemperatuur` | Temperature of the outdoor heat exchanger at which the defrost cycle counts as complete and the four-way valve switches back to heating (register 3277, raw value = T + 30). |
| **Maximum defrost time** | 1 to 30 min (step 1) | 8 min | `EEPROM maximale ontdooitijd` | Maximum duration of a defrost cycle (register 3278). |

---

## Category: Compressor

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Compressor hysteresis** | 0.1 to 2.0 °C (step 0.1) | 1.0 °C | `Compressor hysterese` | While the control temperature stays within this distance of the setpoint, the current compressor level is held. Prevents the PID output inside the deadband from switching the compressor between two neighbouring power levels. |
| **Outdoor unit optimisations** | On / Off | On | `Buitenunit optimalisaties` | At startup, writes the OpenAmber frequency table to the RAM of the outdoor unit (levels 1 to 10: heating 20/28/36/43/55/63/72/79/85/90 Hz, cooling 20/26/30/36/43/48/55/69/74/82 Hz) and turns off the unit's own limit per outside temperature; OpenAmber then applies that limit itself. The lower frequencies in the low levels give more control range on lightly loaded systems. What that means for the minimum power per model is on [Power and efficiency](./vermogen-en-rendement.html). Skipped for HPS outdoor units. |

::: tip Default frequency table
If **Outdoor unit optimisations** is off, the outdoor unit's default frequency table stays active; the Hz per power level then depend on the outdoor unit firmware. The power levels only ever limit the maximum; the PID controls within it.
:::

---

## Category: Fan

These settings change the fan speed of the outdoor unit. The outdoor unit picks the lowest of two ceilings: one based on the outside temperature and one based on the compressor level (F1 to F10). On the display they are under **Advanced > Fan**, split over four subtabs (heating and cooling, each by outside temperature and by compressor level).

::: warning Experimental and not permanent
The values are written directly to the outdoor unit (registers 3301 to 3328), but not saved: after a power cut of the outdoor unit they are back at the default. In Home Assistant these entities are disabled by default.
:::

| Setting | Range | Register | Home Assistant entity |
| :-- | :-- | :-- | :-- |
| **Heating: Ta from 17 °C** | 300 to 900 rpm (step 10) | 3301 | `EEPROM fan verwarmen Ta vanaf 17°C` |
| **Heating: Ta 11-17 °C** | 300 to 900 rpm (step 10) | 3304 | `EEPROM fan verwarmen Ta 11-17°C` |
| **Heating: Ta below 11 °C, or compressor from F7** | 300 to 900 rpm (step 10) | 3306 | `EEPROM fan verwarmen Ta onder 11°C of compressor vanaf F7` |
| **Heating: compressor below F4** | 300 to 900 rpm (step 10) | 3303 | `EEPROM fan verwarmen compressor onder F4` |
| **Heating: compressor F4 to F7** | 300 to 900 rpm (step 10) | 3305 | `EEPROM fan verwarmen compressor F4-F7` |
| **Cooling: Ta below 14 °C** | 300 to 900 rpm (step 10) | 3323 | `EEPROM fan koelen Ta onder 14°C` |
| **Cooling: Ta 14-25 °C** | 300 to 900 rpm (step 10) | 3326 | `EEPROM fan koelen Ta 14-25°C` |
| **Cooling: Ta from 25 °C, or compressor from F7** | 300 to 900 rpm (step 10) | 3328 | `EEPROM fan koelen Ta vanaf 25°C of compressor vanaf F7` |
| **Cooling: compressor below F4** | 300 to 900 rpm (step 10) | 3325 | `EEPROM fan koelen compressor onder F4` |
| **Cooling: compressor F4 to F7** | 300 to 900 rpm (step 10) | 3327 | `EEPROM fan koelen compressor F4-F7` |

---

## Category: Pump

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Flow switch dropout delay (min)** | 0 to 10 min (step 1) | 0 min | `Flow switch uitvalvertraging (minuten)` | How long the flow switch may report no flow while the compressor runs, before control stops with error **TO09 - No flow while the compressor runs**. |
