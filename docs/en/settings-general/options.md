---
title: Options
---

# Options

On the display: **Settings › General › Options**

![Settings › General › Options](/images/instellingen/en/general_hardware.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Flow source** | None / External flow sensor (GPIO) / Pump curve (flow calibration) / Pump feedback | None | `Debietbron` | Where OpenAmber gets the flow rate from. It uses it to calculate the actual flow (l/min), the delivered thermal power (kW) and the real-time COP. See [Choosing the flow source](./options.html#choosing-the-flow-source) below. Replaces the old switch *Flow sensor aanwezig*: if that was on, the firmware sets the source once to `External flow sensor (GPIO)` on first boot. |
| **External flow sensor calibration** | 1 to 1000 p/l (step 1) | 476 p/l | `Flow sensor calibration` | Only for the source `External flow sensor (GPIO)`: the number of pulses per litre of the fitted flow meter. The default of 476 p/l belongs to the Grundfos VFS and Sika vortex sensors. For the YF sensors see the table [Pulses per litre of YF flow sensors](./options.html#pulses-per-litre-of-yf-flow-sensors); for another type check your sensor's data sheet. Wiring: see [Connecting a flow sensor](../waveshare-5-inch.html#connecting-a-flow-sensor-optional). |
| **Power source** | Estimated / *paired energy meter* / External | Estimated | `Vermogensbron` | Where the power use (**Stroomverbruik**) comes from that OpenAmber uses for the COP, the energy totals, analytics and EEBUS. See [Choosing the power source](./options.html#choosing-the-power-source) below. |
| **Energy meter channel** | Total / L1 / channel 1 / L2 / channel 2 / L3 / channel 3 | Total | `Energiemeter kanaal` | Only shown with a paired [energy meter](../settings-connectivity/energy-meter.html). Which value of the meter is the heat pump. `Total` adds up all phases or channels. Choose a phase or channel if the meter also measures other circuits. |

## Choosing the flow source


| Source | What you need | How it works |
| :-- | :-- | :-- |
| **None** | Nothing | No flow, thermal power or COP is calculated. |
| **External flow sensor (GPIO)** | A flow sensor with pulse output on the board's flow sensor input | OpenAmber counts the pulses and converts them to litres per minute with *External flow sensor calibration*. This is the most accurate source. |
| **Pump curve (flow calibration)** | One successful [flow calibration](../maintenance.html#flow-calibration) | During calibration OpenAmber measures the flow at five pump levels (100, 85, 70, 55 and 40 %). After that it derives the flow from the current pump PWM. Until a calibration has succeeded, this source behaves like `None`. |
| **Pump feedback** | No extra hardware | An estimate based on the PWM feedback of pump P0. Experimental and rough; only use this source if you have no flow sensor and don't want to run a calibration. |

The flow of the selected source is in the sensor **Flow** (*Debiet*). With the pump off, the pump-based sources report 0 l/min.

## Choosing the power source

| Source | What you need | How it works |
| :-- | :-- | :-- |
| **Estimated** | Nothing | OpenAmber estimates the power use from the voltage and current of the outdoor unit, plus the pump, the heating element, the crankcase heater and the base plate heater. Good enough for an impression; among other things the estimate misses the power of the indoor unit itself. |
| ***Paired energy meter*** | A Shelly or HomeWizard meter on the heat pump's circuit, paired under [Connectivity › Energy meter](../settings-connectivity/energy-meter.html) | The meter is read every 5 seconds. The list shows it by its name. Without a paired meter this choice is not there. |
| **External** | A meter in Home Assistant and an automation | The value of the number `Stroomverbruik extern`, filled from Home Assistant. See [Power from Home Assistant](./options.html#power-from-home-assistant). |

If OpenAmber gets no value from the chosen source (the meter has not answered for a minute, or Home Assistant has sent nothing yet after a restart), it uses the estimate until there is a value again.

In Home Assistant the sensor `Stroomverbruik` follows the chosen source. The estimate is always in the sensor `Stroomverbruik geschat`.

### Power from Home Assistant

If you have a meter that only Home Assistant knows (for example through another integration), set **Power source** to `External` and send the power in watts to OpenAmber with an automation:

```yaml
automation:
  - alias: "OpenAmber: forward heat pump power"
    trigger:
      - platform: state
        entity_id: sensor.heat_pump_power
      - platform: homeassistant
        event: start
    condition:
      - condition: template
        value_template: "{{ states('sensor.heat_pump_power') | is_number }}"
    action:
      - service: number.set_value
        target:
          entity_id: number.openamber_stroomverbruik_extern
        data:
          value: "{{ states('sensor.heat_pump_power') | float | abs | round(0) }}"
```

Replace `sensor.heat_pump_power` with your own sensor, in W. If your sensor gives kW, multiply by 1000. After a restart of OpenAmber it uses the estimate until the sensor changes again.

## Pulses per litre of YF flow sensors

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
- **Wiring:** red = supply (IN), yellow = pulse output (OUT), black = GND. How to connect the sensor to the Waveshare, including the 4.7 kΩ resistor, is described under [Connecting a flow sensor](../waveshare-5-inch.html#connecting-a-flow-sensor-optional).
