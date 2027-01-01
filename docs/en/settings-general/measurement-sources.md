---
title: Measurement sources
---

# Measurement sources

On the display: **Settings › General › Measurement sources**

![Settings › General › Measurement sources](/images/instellingen/en/general_meetbronnen.jpg)

Under Measurement sources you choose where OpenAmber gets the heat pump's power use from. It uses it for the COP, the energy totals, analytics and EEBUS. You pair an energy meter under [Connectivity › Energy meter](../settings-connectivity/energy-meter.html).

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Power source** | Estimated / *paired energy meter* / External | Estimated | `Vermogensbron` | Where the power use (**Stroomverbruik**) comes from that OpenAmber uses for the COP, the energy totals, analytics and EEBUS. See [Choosing the power source](#choosing-the-power-source) below. |
| **Energy meter channel** | Total / L1 / channel 1 / L2 / channel 2 / L3 / channel 3 | Total | `Energiemeter kanaal` | Only shown on the display when a paired [energy meter](../settings-connectivity/energy-meter.html) is the power source. Which value of the meter is the heat pump. `Total` adds up all phases or channels. Choose a phase or channel if the meter also measures other circuits. |
| **Power use now** | – | – | `Stroomverbruik` | The current power from the chosen source, so you see right away what another source or channel does. The line below it says where the value comes from, also when OpenAmber uses the estimate because the source has no current value. |

## Choosing the power source

| Source | What you need | How it works |
| :-- | :-- | :-- |
| **Estimated** | Nothing | OpenAmber estimates the power use from the voltage and current of the outdoor unit, plus the pump, the heating element, the crankcase heater and the base plate heater. Good enough for an impression; among other things the estimate misses the power of the indoor unit itself. |
| ***Paired energy meter*** | A Shelly or HomeWizard meter on the heat pump's circuit, paired under [Connectivity › Energy meter](../settings-connectivity/energy-meter.html) | The meter is read every 5 seconds. The list shows it by its name. Without a paired meter this choice is not there. |
| **External** | A meter in Home Assistant and an automation | The value of the number `Stroomverbruik extern`, filled from Home Assistant. See [Power from Home Assistant](#power-from-home-assistant). |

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
