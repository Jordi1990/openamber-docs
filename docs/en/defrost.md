---
title: Defrost
---

# Defrost

When heating below an outside temperature of about 7 °C, ice can grow on the evaporator of the outdoor unit. The outdoor unit then has to defrost now and then: it briefly reverses the refrigerant circuit and takes heat from the heating water to melt the ice. A defrost cycle costs energy and comfort, so you only want it when there really is ice, but not too late either.

OpenAmber has its own defrost algorithm for this. It decides itself when the outdoor unit defrosts, instead of the outdoor unit's fixed logic.

::: tip Availability
OpenAmber defrost is in the **beta** firmware, via the [beta channel](./installation/flash-firmware.html#updating-and-update-channel). It is not yet in the stable release 0.9.3; there the outdoor unit always defrosts on its own.
:::

## Who decides: outdoor unit or OpenAmber

With the setting **Defrost control** (Settings > Advanced > Defrost > General) you choose who decides when to defrost:

| Defrost control | What happens |
| :-- | :-- |
| **Outdoor unit** (default) | The outdoor unit defrosts on its own, as with the original controller. OpenAmber only keeps statistics. |
| **OpenAmber** | OpenAmber picks the moment and then asks the outdoor unit to defrost. |

You can switch at any time, also from Home Assistant. A defrost cycle that is already running finishes first.

## How OpenAmber defrost works

OpenAmber only defrosts while heating with the compressor running, at an outside temperature up to 7 °C. There are two ways a defrost cycle starts.

### Without a humidity sensor: the adaptive interval

After a certain compressor run time (the interval), a defrost cycle starts as soon as the evaporator (Tp) has been below −2 °C for 10 minutes. The interval adapts to the duration of the previous defrost cycle that OpenAmber started itself:

| Duration of the previous defrost | Next interval |
| :-- | :-- |
| up to 3 minutes (little ice) | 20 minutes longer, up to 120 minutes |
| 3 to 4.5 minutes | stays the same |
| longer than 4.5 minutes (a lot of ice) | back to the minimum interval |

The interval starts at the **minimum interval** (35 minutes by default). This way the heat pump defrosts more often in humid weather than in dry weather, and the interval grows as long as there turns out to be little ice each time.

### With a humidity sensor: the ice counter

With an outdoor humidity sensor, OpenAmber can calculate how much ice grows. The more humid the outside air and the colder the evaporator, the faster ice grows. OpenAmber adds up that ice growth over the compressor run time: the **ice counter** (in Pa·h). When the ice counter reaches the **threshold** (90 Pa·h by default), a defrost cycle starts, but not before the minimum interval has passed.

- The ice counter only counts when the evaporator (Tp) is below the **Tp limit** (−1 °C by default). Just below 0 °C, condensate still drains off as water instead of freezing.
- If the evaporator stays above +1 °C for 10 minutes, the ice has melted and the ice counter goes back to 0. That way a mild day does not count as ice growth.
- The threshold adapts. If the evaporator was still clean at a defrost (short defrost), the threshold goes up; if there was a lot of ice, it goes down. This way OpenAmber corrects a sensor that reads too high, for example a wet sensor stuck at 99 %. The sensor **Defrost drempel ijsteller actueel** shows the threshold that applies now.
- With a valid humidity, the interval is only an emergency limit after 4 hours of run time, in case the sensor gives a wrong value.
- If a Bluetooth sensor drops out, OpenAmber keeps using the last valid value for 6 hours. After that, control falls back to the adaptive interval.

### Safeguards

- After a defrost cycle, OpenAmber always waits at least 30 minutes of compressor run time before it asks for a new one. That is also the outdoor unit's own limit.
- If the outdoor unit does not start a defrost within 120 seconds after OpenAmber asked for it, control stops with the error **TO10 - Defrost start timeout**. See [Troubleshooting & FAQ](./troubleshooting.html#openamber-error-codes).
- On the **Status** tile you can force a defrost cycle by hand. That only works while heating with the compressor running and outside the 30-minute waiting time.

## Adding a humidity sensor

A humidity sensor is optional. Without a sensor, OpenAmber defrost works with the adaptive interval; with a sensor it defrosts more precisely. You choose the source under **Outdoor humidity source** on the **General** tile of Defrost. This is only possible on the screen boards (Waveshare), not on the Amber Control Module.

### Bluetooth sensor

1. Turn on Bluetooth under [Settings › Connectivity › Bluetooth](./settings-connectivity/bluetooth.html) and pair the sensor. OpenAmber supports sensors that send ATC (Xiaomi with ATC firmware), BTHome or SwitchBot advertisements. There are three pairing slots, shared with a room sensor if you use one.
2. Select the sensor under **Outdoor humidity source** (or in Home Assistant with the select *Luchtvochtigheid buiten bron*).

### Sensor from Home Assistant

1. Choose `External` under **Outdoor humidity source** (option `Extern` in Home Assistant).
2. In Home Assistant, send your sensor's value to OpenAmber's number *Luchtvochtigheid buiten extern* with an automation. Have it send on every change of the sensor, and also every few minutes: OpenAmber does not keep the value across a restart.

```yaml
automation:
  - alias: "OpenAmber: forward outdoor humidity"
    trigger:
      - platform: state
        entity_id: sensor.outdoor_humidity
      - platform: time_pattern
        minutes: "/5"
    condition:
      - condition: template
        value_template: "{{ states('sensor.outdoor_humidity') | is_number }}"
    action:
      - service: number.set_value
        target:
          entity_id: number.openamber_luchtvochtigheid_buiten_extern
        data:
          value: "{{ states('sensor.outdoor_humidity') | float }}"
```

Replace `sensor.outdoor_humidity` with your own sensor, and check OpenAmber's entity id in Home Assistant.

### Where to put the sensor

- In the air the outdoor unit draws in, not in the exhaust air: that has cooled down and is always close to 100 %.
- Sheltered from rain and sun, at about 1.5 m height on the shady side, preferably in a radiation shield or under an overhang.
- Not flat on an open surface: dew, rain and frost then make it read 99–100 % for hours.
- Within range of the display. A metal housing or a wall in between can reduce the range a lot.

## Settings

All defrost settings are in the table under [Advanced > Defrost](./settings-advanced/defrost.html). Only what decides the moment of defrosting can be set: defrost control, the minimum interval, the ice counter threshold and the Tp limit.

## Defrosting from the hot water tank

If the heating water is too cold to defrost well, OpenAmber can take the heat for the defrost from the hot water tank. That is separate from who picks the moment. See [Defrost from DHW tank](./settings-hot-water/defrosting.html).
