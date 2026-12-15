---
title: Thermostat
---

# Thermostat

The thermostat settings configure the indoor temperature control. OpenAmber can work as a standalone thermostat (with the built-in room temperature sensor of the touchscreen) or be controlled by an external thermostat or home automation system.

::: tip Sync with Home Assistant
Most settings below can be changed on the touchscreen and in Home Assistant. The default setpoints, deadbands and overruns and the BLE pairing slots are only on the display. Changes take effect immediately and are saved.
:::

## Category: General

![Thermostat general](/images/instellingen-thermostaat-algemeen.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Thermostat source** | Internal / External | External | `Thermostaat keuze` | Which thermostat leads the heating and cooling demand. Choose `Internal` if the OpenAmber touchscreen hangs in the living room as room thermostat. Choose `External` if an existing room thermostat (volt-free contact) or Home Assistant sends the heat demand. |
| **Default heating setpoint** | 10.0 to 30.0 °C (step 0.1) | 20.5 °C | – (display only) | Desired room temperature for heating after a system restart or when returning to the defaults. |
| **Default cooling setpoint** | 18.0 to 30.0 °C (step 0.1) | 24.0 °C | – (display only) | Desired room temperature for cooling after a system restart. |

---

## Category: External thermostat

If **Thermostat source** is `External`, the heating or cooling demand comes from outside OpenAmber: from a wired room thermostat on the inputs of the indoor unit, or from Home Assistant through the switches below. A demand from the contact *or* from the switch is enough.

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Switch-off delay (external signal)** | 0 to 60 min (step 5) | 0 min | `Uitschakelvertraging externe thermostaat` | Delay before the heating/cooling demand of a wired thermostat is reset after the signal drops. Prevents switching with a thermostat that briefly drops the contact. It is on the **External thermostat** subtab. |
| **External heat demand** | On / Off | Off | `Externe warmtevraag` | Heat demand from Home Assistant or another external control, for zone 1. Only in Home Assistant, not on the display. Keeps its state after a restart. |
| **External heat demand zone 2** | On / Off | Off | `Externe warmtevraag Zone 2` | The same for zone 2. |
| **External cool demand** | On / Off | Off | `Externe koudevraag` | Cooling demand from Home Assistant. Cooling only happens if [Cooling allowed](./configuratie-koelen.html#category-general) is on. |

---

## Category: Heating

These parameters set the hysteresis and switching limits of the internal thermostat when heating.

![Thermostat heating](/images/instellingen-thermostaat-verwarmen.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Heating deadband** | 0.1 to 5.0 °C (step 0.1) | 0.3 °C | – (display only) | How far the room temperature must drop below the setpoint before the heating demand starts (switch-on temperature = `Setpoint - Deadband`). |
| **Heating overrun** | 0.1 to 5.0 °C (step 0.1) | 0.2 °C | – (display only) | How far the room temperature may rise above the setpoint before the heating demand stops (switch-off temperature = `Setpoint + Overrun`). Keeps the heating from stopping the moment the setpoint is reached and then starting again quickly. |

---

## Category: Cooling

These parameters set the hysteresis and switching limits of the internal thermostat when cooling.

![Thermostat cooling](/images/instellingen-thermostaat-koelen.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Cooling deadband** | 0.1 to 5.0 °C (step 0.1) | 0.5 °C | – (display only) | How far the room temperature must rise above the cooling setpoint before the cooling demand starts (switch-on temperature = `Setpoint + Deadband`). |
| **Cooling overrun** | 0.1 to 10.0 °C (step 0.1) | 3.0 °C | – (display only) | How far the room temperature may drop below the cooling setpoint before cooling stops (switch-off temperature = `Setpoint - Overrun`). |

---

## Category: Room temperature source (BLE sensors or Home Assistant)

On display builds OpenAmber can use Bluetooth LE temperature and humidity sensors (ATC, BTHome and SwitchBot advertisements). Pair sensors under **Connectivity > Bluetooth** (turn on Bluetooth and find the sensors with search); they then show up as a source for the room temperature.

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Bluetooth** | On / Off | Off | `Bluetooth` | Turns on the Bluetooth receiver under Connectivity > Bluetooth. You manage pairing and found sensors on the same page. |
| **Room temperature source** | Tr / BLE 1 / BLE 2 / BLE 3 / External | Tr | `Ruimtetemperatuur bron` | Which sensor supplies the room temperature for the internal thermostat: the display's wired Tr sensor, one of the three paired BLE sensors, or `External`: a value that Home Assistant provides (see below). `External` is available in the beta. In Home Assistant the option is called `Extern`. |
| **Room temperature external** | -40 to 80 °C (step 0.1) | empty | `Ruimtetemperatuur extern` | The value for the `External` source. Fill it from Home Assistant with an automation. It is not saved: after a restart it is empty until Home Assistant sends a new value. |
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

---

## Category: Wireless thermostat (ESP-NOW)

Besides the wired connection, OpenAmber can talk wirelessly to an OpenAmber thermostat over ESP-NOW: temperatures, setpoints and mode are shared, and setpoint and mode commands from the thermostat are carried out. Traffic is encrypted and uses rolling codes against replay.

::: warning Disabled by default in Home Assistant
The entities below are disabled by default in Home Assistant (`disabled_by_default`). Enable them under **Settings → Entities** (show disabled entities), or use the switch on the display under **Thermostat > External thermostat**.
:::

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Wireless thermostat** | On / Off | Off | `Draadloze thermostaat` | Turns on the ESP-NOW thermostat link (External thermostat subtab). The first time, OpenAmber generates a 6-digit pairing code that you enter on the thermostat. Only works when **Thermostat source** is `Internal`. |
| **Pairing code** | - | - | `Thermostaat koppelcode` | The generated pairing code, shown below the switch on the display and as a text sensor. |
| **New pairing code** | Button | - | `Thermostaat nieuwe koppelcode` | Generates a new pairing code; the thermostat then has to be paired again. |
