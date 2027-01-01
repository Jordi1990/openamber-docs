---
title: General
---

# General

On the display: **Settings › Thermostat › General**

![Settings › Thermostat › General](/images/instellingen/en/thermostat_setpoints.jpg)

## General

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Thermostat source** | Internal / External | External | `Thermostaat keuze` | Which thermostat leads the heating and cooling demand. Choose `Internal` if the OpenAmber touchscreen hangs in the living room as room thermostat. Choose `External` if an existing room thermostat (volt-free contact) or Home Assistant sends the heat demand. |
| **Default heating setpoint** | 10.0 to 30.0 °C (step 0.1) | 20.5 °C | – (display only) | Desired room temperature for heating after a system restart or when returning to the defaults. |
| **Default cooling setpoint** | 18.0 to 30.0 °C (step 0.1) | 24.0 °C | – (display only) | Desired room temperature for cooling after a system restart. |

## Room temperature source (BLE sensors or Home Assistant)

On display builds OpenAmber can use Bluetooth LE temperature and humidity sensors (ATC, BTHome and SwitchBot advertisements). Pair sensors under **[Connectivity › Bluetooth](../settings-connectivity/bluetooth.html)** (turn on Bluetooth and find the sensors with search); they then show up as a source for the room temperature.

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Bluetooth** | On / Off | Off | `Bluetooth` | Turns on the Bluetooth receiver under [Connectivity › Bluetooth](../settings-connectivity/bluetooth.html). You manage pairing and found sensors on the same page. |
| **Room temperature source** | Tr / BLE 1 / BLE 2 / BLE 3 / External | Tr | `Ruimtetemperatuur bron` | Which sensor supplies the room temperature for the internal thermostat: the display's wired Tr sensor, one of the three paired BLE sensors, or `External`: a value that Home Assistant provides (see below). In Home Assistant the option is called `Extern`. |
| **Room temperature external** | -40 to 80 °C (step 0.1) | empty | `Ruimtetemperatuur extern` | The value for the `External` source. Fill it from Home Assistant with an automation. It is not saved: after a restart it is empty until Home Assistant sends a new value. |
| **Room humidity external** | 0 to 100 % (step 1) | empty | `Luchtvochtigheid ruimte extern` | The humidity for the `External` source, needed for the [dew point protection while cooling](../settings-cooling/dew-point.html). Like the temperature it is not saved. |
| **BLE sensor MAC** | MAC address | empty | – (display only) | The MAC address of the sensor in pairing slot 1 to 3. Sensors that have not sent anything for longer than the timeout are marked unreliable. |

### Room temperature from Home Assistant

If you already have a temperature sensor in Home Assistant (for example a Zigbee sensor), you can use it as room temperature. Set **Room temperature source** to `External` and send the value to OpenAmber with an automation on every change:

```yaml
automation:
  - alias: "OpenAmber: forward room temperature"
    trigger:
      - platform: state
        entity_id: sensor.living_room_temperature
      - platform: homeassistant
        event: start
    condition:
      - condition: template
        value_template: "{{ states('sensor.living_room_temperature') | is_number }}"
    action:
      - service: number.set_value
        target:
          entity_id: number.openamber_ruimtetemperatuur_extern
        data:
          value: "{{ states('sensor.living_room_temperature') | float }}"
```

Replace `sensor.living_room_temperature` with your own sensor. After a restart of OpenAmber the value is empty until the sensor changes again; without a value the internal thermostat does not control.

### Humidity from Home Assistant

For the [dew point protection while cooling](../settings-cooling/dew-point.html), also send the humidity of the same room with the `External` source, on every change and every few minutes. OpenAmber does not check how old the value is: if your sensor fails, the last value stays in use.

```yaml
automation:
  - alias: "OpenAmber: forward room humidity"
    trigger:
      - platform: state
        entity_id: sensor.living_room_humidity
      - platform: time_pattern
        minutes: "/5"
    condition:
      - condition: template
        value_template: "{{ states('sensor.living_room_humidity') | is_number }}"
    action:
      - service: number.set_value
        target:
          entity_id: number.openamber_luchtvochtigheid_ruimte_extern
        data:
          value: "{{ states('sensor.living_room_humidity') | float }}"
```
