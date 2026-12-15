---
title: General
---

# General

The general settings control the system setup of the heat pump, such as whether a hot water tank is present, sensor calibration, mixing valves for multiple zones and optional hardware such as flow measurement (flow sensor or pump curve).

::: tip Sync with Home Assistant
All settings below can be changed on the touchscreen and in Home Assistant. Changes take effect immediately and are saved.
:::

On the display these settings are under **Settings > General**, split over the tiles System, Display, Analytics, Mixing valves, Sensor calibration, Silent mode and Options.

## Category: System

![System](/images/instellingen-algemeen-systeem.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Hot water present** | On / Off | Off | `Tapwater aanwezig` | Tells OpenAmber whether a hot water tank (boiler) is connected. Turns the hot water logic, sensors and related UI tabs on or off. Only turn it off for installations used purely for space heating/cooling. |
| **Control temperature source** | Supply (Tc) / Supply zone 1 (Tv1) | Supply (Tc) | `Regeltemperatuur bron` | Which temperature sensor the controller uses as the actual process value for PID control to the setpoint. Choose `Supply (Tc)` for standard systems and `Supply zone 1 (Tv1)` for mixed zones with secondary control. |
| **Advanced settings** | On / Off | Off | `Geavanceerde instellingen` | Shows the advanced settings tabs in the UI (such as compressor PID, defrost parameters and base plate heater). |

---

## Category: Analytics

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Send analytics** | On / Off | Off | `Analytics versturen` | Shares anonymous performance and diagnostic telemetry with the community dashboard at [openamber.nl/devices](https://openamber.nl/devices). Data is sent securely every 5 minutes. Below the switch you find the **Analytics ID** to look up your own device on the dashboard. |

---

## Category: Mixing valves

![Mixing valves](/images/instellingen-algemeen-mengventielen-1.jpg)
![Mixing valves](/images/instellingen-algemeen-mengventielen-2.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Mixing valve zone 1 present** | On / Off | Off | `Mengventiel zone 1 aanwezig` | Tells OpenAmber that a mixed heating zone (zone 1) with a motorised mixing valve is present. Enables automatic valve control and its control logic. |
| **Minimum position** | 0 to 100% (step 1) | 0% | `Mengventiel zone 1 minimum positie` | Minimum opening of mixing valve zone 1. Keeps the valve from closing fully and guarantees a minimum flow. |
| **Maximum position** | 0 to 100% (step 1) | 100% | `Mengventiel zone 1 maximum positie` | Maximum allowed opening of mixing valve zone 1. |
| **Mixing valve zone 2 present** | On / Off | Off | `Mengventiel zone 2 aanwezig` | Tells OpenAmber that a second mixed zone (zone 2) is present. Enables mixing valve control for zone 2. |
| **Minimum position** | 0 to 100% (step 1) | 0% | `Mengventiel zone 2 minimum positie` | Minimum opening of mixing valve zone 2. |
| **Maximum position** | 0 to 100% (step 1) | 100% | `Mengventiel zone 2 maximum positie` | Maximum allowed opening of mixing valve zone 2. |

You set the PID controllers of the mixing valves under [Advanced > PID control](./configuratie-geavanceerd.html#category-pid-mixing-valves).

---

## Category: Sensor calibration

Sensor calibration compensates for differences between the NTC temperature sensors and an external calibrated thermometer.

::: tip Calibration advice
Always change calibration in small steps of 0.1 °C, and only judge the readings after a stable period of at least 24 hours with the system running continuously.
:::

![Sensor calibration](/images/instellingen-algemeen-sensor-kalibratie-1.jpg)
![Sensor calibration](/images/instellingen-algemeen-sensor-kalibratie-2.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Room temperature offset** | -5.0 to +5.0 °C (step 0.1) | 0.0 °C | `Ruimte temperatuur offset` | Offset for the internal room temperature sensor of the touchscreen or the connected room thermostat. |
| **Hot water temperature offset** | -5.0 to +5.0 °C (step 0.1) | 0.0 °C | `Tapwater temperatuur offset` | Offset for the immersion sensor of the hot water tank (Tw). Check after a full heating cycle. |
| **Supply temperature offset** | -5.0 to +5.0 °C (step 0.1) | 0.0 °C | `CV-aanvoertemperatuur offset` | Offset for the internal supply temperature reading (Tc). |
| **Return temperature (Tui) offset** | -5.0 to +5.0 °C (step 0.1) | 0.0 °C | `CV-retourtemperatuur (Tui) offset` | Offset for the return temperature sensor into the outdoor unit (Tui). Essential for an accurate delta-T across the heat exchanger. |
| **Supply temperature (Tuo) offset** | -5.0 to +5.0 °C (step 0.1) | 0.0 °C | `CV-aanvoertemperatuur (Tuo) offset` | Offset for the supply temperature sensor leaving the outdoor unit (Tuo). |

---

## Category: Silent mode

Silent mode limits the maximum compressor power during a set time window, for example at night when the outdoor unit would disturb you or your neighbours.

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Silent mode active** | On / Off | Off | `Stille modus` | Turns silent mode on. The limit only applies inside the time window below; outside it the heat pump runs without an extra limit. |
| **Start time / End time** | Time | 23:00 / 07:00 | `Stille modus starttijd` / `Stille modus eindtijd` | Time window of silent mode. The window may run past midnight (e.g. 22:00 - 06:00). |
| **Silent mode power** | Limited / Very low / Low / Medium / Raised / High / Maximum | Medium | `Stille modus vermogen` | Maximum compressor level while silent mode is active. Heating, hot water and cooling stay within this limit; a lower level makes the unit quieter at the cost of available power. |

---

## Category: Display

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Display language** | Nederlands / Deutsch / English | Nederlands | `Display taal` | Language of the display and the web UI. Untranslated texts fall back to Dutch. Set it with the drop-down on the General > Display tab. |
| **Screen off after** | Never / 30 seconds / 1 minute / 2 minutes / 5 minutes | 1 minute | `Scherm uit na` | The screen turns off after this time without a touch. Tap the screen to turn it back on. |

---

## Category: Options

![Options](/images/instellingen-algemeen-opties.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Flow source** | None / External flow sensor (GPIO) / Pump curve (flow calibration) / Pump feedback | None | `Debietbron` | Where OpenAmber gets the flow rate from. It uses it to calculate the actual flow (l/min), the delivered thermal power (kW) and the real-time COP. See [Choosing the flow source](#choosing-the-flow-source) below. Replaces the old switch *Flow sensor aanwezig*: if that was on, the firmware sets the source once to `External flow sensor (GPIO)` on first boot. |
| **External flow sensor calibration** | 1 to 1000 p/l (step 1) | 476 p/l | `Flow sensor calibration` | Only for the source `External flow sensor (GPIO)`: the number of pulses per litre of the fitted flow meter. The default of 476 p/l belongs to the Grundfos VFS and Sika vortex sensors. For the YF sensors see the table [Pulses per litre of YF flow sensors](#pulses-per-litre-of-yf-flow-sensors); for another type check your sensor's data sheet. Wiring: see [Connecting a flow sensor](./waveshare-5-inch.html#connecting-a-flow-sensor-optional). |

### Choosing the flow source

::: tip Availability
The *Flow source* choice and flow calibration are in the **beta** firmware, via the [beta channel](./installatie/firmware-flashen.html#updating-and-update-channel). In the stable release 0.9.3 this setting is still called *Flow sensor aanwezig* (on/off), and the calibration *Flow sensor kalibratie*.
:::

| Source | What you need | How it works |
| :-- | :-- | :-- |
| **None** | Nothing | No flow, thermal power or COP is calculated. |
| **External flow sensor (GPIO)** | A flow sensor with pulse output on the board's flow sensor input | OpenAmber counts the pulses and converts them to litres per minute with *External flow sensor calibration*. This is the most accurate source. |
| **Pump curve (flow calibration)** | One successful [flow calibration](./onderhoud.html#flow-calibration) | During calibration OpenAmber measures the flow at five pump levels (100, 85, 70, 55 and 40 %). After that it derives the flow from the current pump PWM. Until a calibration has succeeded, this source behaves like `None`. |
| **Pump feedback** | No extra hardware | An estimate based on the PWM feedback of pump P0. Experimental and rough; only use this source if you have no flow sensor and don't want to run a calibration. |

The flow of the selected source is in the sensor **Flow** (*Debiet*). With the pump off, the pump-based sources report 0 l/min.

### Pulses per litre of YF flow sensors

If you use a flow sensor from the YF series, enter the value for your sensor's pipe size under **External flow sensor calibration**. Pick a sensor whose measuring range suits the flow of your installation.

| Pipe size | Type | Pulses per litre | Pulse formula (F in Hz, Q in l/min) | Range |
| :-- | :-- | --: | :-- | :-- |
| 2" (DN50) | YF-DN50-S | 12 | F = 0.2 × Q | 10–200 l/min |
| 1 1/2" (DN40) | YF-DN40-S | 27 | F = 0.45 × Q | 5–150 l/min |
| 1 1/4" (DN32) | YF-DN32-S | 108 | F = 1.8 × Q | 3–60 l/min |
| 1" (DN25) | YF-B10-S | 595 | F = 10 × Q − 5 | 2–50 l/min |
| 3/4" (DN20) | YF-B5 / YF-B5-S | 897 | F = 15 × Q − 3 | 1–30 l/min |
| 1/2" (DN15) | YF-B1 / YF-B1-S | 1077 | F = 18 × Q − 3 | 1–25 l/min |

According to the manufacturer the sensor is accurate to 3 to 5 % within its range, depending on the type. The pulses per litre follow from the pulse formula: `F × 60 / Q`.

::: tip Small sensors under-read at low flow
The 1", 3/4" and 1/2" sensors are not fully linear: their pulse formula has an offset term (−3 or −5 Hz). OpenAmber uses a fixed number of pulses per litre, so at low flow it reads too low. According to the table in the YF-B5-S (3/4") data sheet, that sensor gives 27 Hz at 2 l/min. That is 810 pulses per litre instead of 897, so about 10 % too low. At 10 l/min it gives 149 Hz (894 pulses per litre) and the error is negligible. The 2", 1 1/2" and 1 1/4" sensors are linear, so this does not apply to them.
:::

**Other specifications from the product data:**

- **Supply:** 3.5–24 V DC (YF-DN32-S: 5–24 V DC), at most 15 mA. The 5 V of `DI_COM` is enough.
- **Wiring:** red = supply (IN), yellow = pulse output (OUT), black = GND. How to connect the sensor to the Waveshare, including the 4.7 kΩ resistor, is described under [Connecting a flow sensor](./waveshare-5-inch.html#connecting-a-flow-sensor-optional).
