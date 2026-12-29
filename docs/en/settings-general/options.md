---
title: Options
---

# Options

On the display: **Settings › General › Options**

![Settings › General › Options](/images/instellingen/en/general_hardware.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Flow source** | None / External flow sensor (GPIO) / Pump curve (flow calibration) / Pump feedback / External | None | `Debietbron` | Where OpenAmber gets the flow rate from. It uses it to calculate the actual flow (l/min), the delivered thermal power (kW) and the real-time COP. See [Choosing the flow source](./options.html#choosing-the-flow-source) below. Replaces the old switch *Flow sensor aanwezig*: if that was on, the firmware sets the source once to `External flow sensor (GPIO)` on first boot. |
| **External flow sensor calibration** | 1 to 1000 p/l (step 1) | 476 p/l | `Flow sensor calibration` | Only for the source `External flow sensor (GPIO)`: the number of pulses per litre of the fitted flow meter. The default of 476 p/l belongs to the Grundfos VFS and Sika vortex sensors. For the YF sensors see the table [Pulses per litre of YF flow sensors](./options.html#pulses-per-litre-of-yf-flow-sensors); for another type check your sensor's data sheet. Wiring: see [Connecting a flow sensor](../waveshare-5-inch.html#connecting-a-flow-sensor-optional). |
| **Thermal power source** | Internal (Tui-Tuo) / External | Internal (Tui-Tuo) | `Thermisch vermogen bron` | How OpenAmber determines the thermal power. `Internal (Tui-Tuo)` calculates it from the flow of the **Flow source** and Tuo − Tui. `External` uses the value Home Assistant puts in *Thermisch vermogen extern*, falling back to the internal calculation while there is no value. See [Flow and thermal power from Home Assistant](./options.html#flow-and-thermal-power-from-home-assistant). |
| *(Home Assistant only)* | 0 to 200 l/min | empty | `Debiet extern` | Flow for the **Flow source** `External`. Not kept across a reboot. |
| *(Home Assistant only)* | −30000 to 30000 W | empty | `Thermisch vermogen extern` | Thermal power for **Thermal power source** `External`: positive while heating and making hot water, negative while cooling and defrosting. Not kept across a reboot. |

## Choosing the flow source


| Source | What you need | How it works |
| :-- | :-- | :-- |
| **None** | Nothing | No flow, thermal power or COP is calculated. |
| **External flow sensor (GPIO)** | A flow sensor with pulse output on the board's flow sensor input | OpenAmber counts the pulses and converts them to litres per minute with *External flow sensor calibration*. This is the most accurate source. |
| **Pump curve (flow calibration)** | One successful [flow calibration](../maintenance.html#flow-calibration) | During calibration OpenAmber measures the flow at five pump levels (100, 85, 70, 55 and 40 %). After that it derives the flow from the current pump PWM. Until a calibration has succeeded, this source behaves like `None`. |
| **Pump feedback** | No extra hardware | An estimate based on the PWM feedback of pump P0. Experimental and rough; only use this source if you have no flow sensor and don't want to run a calibration. |
| **External** | A flow meter in Home Assistant | Home Assistant sends the flow to the number *Debiet extern*. See [Flow and thermal power from Home Assistant](./options.html#flow-and-thermal-power-from-home-assistant). |

The flow of the selected source is in the sensor **Flow** (*Debiet*). With the pump off, the pump-based sources report 0 l/min.

## Flow and thermal power from Home Assistant

If you already have a flow meter or heat meter in Home Assistant (for example through Modbus, M-Bus or a heat meter integration), OpenAmber can use its value instead of its own sensor.

**Flow:** choose `External` at **Flow source** and send the flow in l/min to the number *Debiet extern*. OpenAmber uses it to calculate the thermal power (flow × Tuo − Tui) and the COP. Until Home Assistant has sent a value, the flow is unknown and the row on the display shows *No value from Home Assistant yet*.

**Thermal power:** choose `External` at **Thermal power source** and send the power in W to the number *Thermisch vermogen extern*: positive while heating and making hot water, negative while cooling and defrosting. OpenAmber then uses that value directly for the thermal power, the COP and the heat counters; no flow source is needed for that. If Home Assistant has not sent a value (yet), for example right after a reboot, OpenAmber falls back to the internal calculation from the flow of the **Flow source** and Tuo − Tui. The display shows this as *No value from HA: using Tui-Tuo*.

OpenAmber does not keep either value across a reboot. So let your automation send them on every change, and also every few minutes.

```yaml
automation:
  - alias: "OpenAmber: send flow"
    trigger:
      - platform: state
        entity_id: sensor.heat_meter_flow
      - platform: time_pattern
        minutes: "/5"
    condition:
      - condition: template
        value_template: "{{ states('sensor.heat_meter_flow') | is_number }}"
    action:
      - service: number.set_value
        target:
          entity_id: number.openamber_debiet_extern
        data:
          value: "{{ states('sensor.heat_meter_flow') | float * 1000 / 60 }}"
```

This example converts a flow in m³/h to l/min (× 1000 / 60). For the thermal power use the same pattern with `number.openamber_thermisch_vermogen_extern`; if your meter reports kW, multiply by 1000. Replace the sensors with your own, and check OpenAmber's entity ids in Home Assistant.

::: tip Entity names are Dutch
The Home Assistant entities have Dutch names. You can also choose the source from Home Assistant with the selects *Debietbron* (option `Extern`) and *Thermisch vermogen bron* (options `Intern (Tui-Tuo)` and `Extern`). The result is in the sensors *Debiet* and *Thermisch vermogen*.
:::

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
