---
title: Home Assistant integration
---

# Home Assistant integration

This page focuses on advanced control of OpenAmber from Home Assistant.

Goals:

1. A reliable connection and a safe base.
2. Dynamic control for heating and cooling, such as your own heating curve, night setback and buffering heat.
3. Smart energy control on dynamic tariffs without physical SG relays.

## Basics

::: tip Entity ids in the examples
The examples use the entity ids Home Assistant creates with the default device name *OpenAmber*, such as `select.openamber_verwarmingsmodus`. If your device has another name, adjust the ids. You find them in Home Assistant at the entity.
:::

::: tip Entity names and options are Dutch
OpenAmber's entities have Dutch names in Home Assistant, whatever the display language. Options of select entities are Dutch too, for example `Extern setpoint` for *Verwarmingsmodus* and `Boost` or `Blokkeren` for *SG-Ready modus*. Use them exactly like that in your automations.
:::

Important OpenAmber entity types:

1. Switches: `switch.*`
2. Numeric settings: `number.*`
3. Choices: `select.*`
4. Time values (schedule): `datetime.*`

### Essential preconditions

For advanced automations, check that:

1. *Verwarmingsmodus* (heating mode) is set to the right mode.
2. *Koelmodus* (cooling mode) is set to the right mode.
3. The thermostat source (*Thermostaat keuze*) fits your strategy.

Example:

1. To drive *Handmatig setpoint Cv-aanvoertemperatuur* dynamically for heating: set *Verwarmingsmodus* to `Extern setpoint`.
2. To drive an external cooling setpoint through *Handmatig setpoint Cv-aanvoertemperatuur*: set *Koelmodus* to `Extern setpoint`.

### Controlling the supply temperature: external setpoint or heating curve shift

For heating you can control the supply temperature from Home Assistant in two ways:

| | External setpoint | Heating curve shift |
| :-- | :-- | :-- |
| **What you control** | The full supply temperature of zone 1, through *Handmatig setpoint Cv-aanvoertemperatuur*. | A correction in °C on top of the display's heating curve, through *Stooklijn verschuiving zone 1* and *Stooklijn verschuiving zone 2*. |
| **Verwarmingsmodus** | `Extern setpoint` | `Stooklijn` |
| **Suited for** | Your own heating curve or control in Home Assistant. | Night setback, or buffering heat when power is cheap or there is a solar surplus. |
| **Example** | Example 1 | Examples 2 and 3 |

::: tip The heating curve shift is not a setting
*Stooklijn verschuiving zone 1* and *Stooklijn verschuiving zone 2* are not on the display. They are meant to be written from Home Assistant and are not stored: after a restart of OpenAmber they are back at 0. So let your automation write the value again as soon as OpenAmber is reachable again, as in the examples below.
:::

How the shift works:

1. Range -10 to +10 °C in steps of 0.5 °C. Negative is colder, positive is warmer.
2. The shift is added to the heating curve of that zone. The result stays within 15–45 °C, and the [maximum supply temperature](./settings-heating/protection.html) remains the hard limit.
3. With *Verwarmingsmodus* set to `Extern setpoint` the zone 1 shift does nothing. Include the correction in your own calculation instead. Zone 2 always follows its heating curve, so the shift always works there.
4. The shift only changes the water temperature. Whether there is heat demand is still decided by the thermostat.

## Example 1: Dynamic heating curve with the external setpoint

Goal:

1. Determine a dynamic supply setpoint based on the outside temperature.
2. Write that setpoint to *Handmatig setpoint Cv-aanvoertemperatuur*.

Required OpenAmber setting:

1. *Verwarmingsmodus* = `Extern setpoint`.

### Input helper

Create a helper for the minimum and maximum supply temperature:

```yaml
input_number:
  oa_min_supply:
    name: OA minimum supply
    min: 20
    max: 45
    step: 1
    unit_of_measurement: "degC"
    initial: 25
  oa_max_supply:
    name: OA maximum supply
    min: 20
    max: 55
    step: 1
    unit_of_measurement: "degC"
    initial: 40
```

### Template sensor for a dynamic setpoint

Change the outside temperature sensor to match your setup.

```yaml
template:
  - sensor:
      - name: oa_dynamic_heating_setpoint
        unit_of_measurement: "degC"
        state: >-
          {% set ta = states('sensor.outside_temperature') | float(10) %}
          {% set t_min = states('input_number.oa_min_supply') | float(25) %}
          {% set t_max = states('input_number.oa_max_supply') | float(40) %}
          {% set raw = t_max - ((ta + 10) * (t_max - t_min) / 25) %}
          {% set clipped = [t_max, [raw, t_min] | max] | min %}
          {{ clipped | round(0) }}
```

### Automation to OpenAmber

```yaml
automation:
  - id: oa_dynamic_heating_curve_to_manual_setpoint
    alias: OpenAmber dynamic heating curve to manual setpoint
    mode: restart
    trigger:
      - platform: state
        entity_id:
          - sensor.oa_dynamic_heating_setpoint
      - platform: time_pattern
        minutes: "/10"
    condition:
      - condition: state
        entity_id: select.openamber_verwarmingsmodus
        state: Extern setpoint
    action:
      - service: number.set_value
        target:
          entity_id: number.openamber_handmatig_setpoint_cv_aanvoertemperatuur
        data:
          value: "{{ states('sensor.oa_dynamic_heating_setpoint') | float(30) }}"
```

## Example 2: Night setback with the heating curve shift

Goal:

1. Lower the heating curve by a few degrees at night.
2. Return to 0 in time in the morning, so the house is warm when you get up.

Required OpenAmber setting:

1. *Verwarmingsmodus* = `Stooklijn`.

```yaml
automation:
  - id: oa_night_setback
    alias: OpenAmber night setback
    mode: restart
    trigger:
      - platform: time
        at:
          - "22:00:00"
          - "05:00:00"
      - platform: homeassistant
        event: start
      # OpenAmber restarted, the shift is back at 0
      - platform: state
        entity_id: number.openamber_stooklijn_verschuiving_zone_1
        from: unavailable
    variables:
      night: "{{ now() >= today_at('22:00') or now() < today_at('05:00') }}"
    action:
      - service: number.set_value
        target:
          entity_id:
            - number.openamber_stooklijn_verschuiving_zone_1
            # Only if you have a zone 2
            - number.openamber_stooklijn_verschuiving_zone_2
        data:
          value: "{{ -3 if night else 0 }}"
```

Tips:

1. Underfloor heating reacts slowly. Set the shift back to 0 one to two hours before you get up.
2. Keep the setback modest, for example 2 to 4 °C of supply temperature. Whatever the house cools down at night has to be made up in the morning with a higher supply temperature, which costs efficiency. In a well insulated house with underfloor heating, night setback with a heat pump often gains little.

## Example 3: Buffering heat with the heating curve shift

Goal:

1. Heat a bit warmer when power is cheap or there is a solar surplus, so the floor and the house store heat.
2. Heat a bit lower when power is expensive and use that stored heat.

Required OpenAmber setting:

1. *Verwarmingsmodus* = `Stooklijn`.

Adjust the price sensor and the power sensor (in W, negative when exporting) to your setup.

```yaml
automation:
  - id: oa_buffer_heat
    alias: OpenAmber buffer heat
    mode: restart
    trigger:
      - platform: state
        entity_id: sensor.energy_price_current
      - platform: time_pattern
        minutes: "/15"
      # OpenAmber restarted, the shift is back at 0
      - platform: state
        entity_id: number.openamber_stooklijn_verschuiving_zone_1
        from: unavailable
    variables:
      price: "{{ states('sensor.energy_price_current') | float(0.25) }}"
      grid_power: "{{ states('sensor.grid_power') | float(0) }}"
      shift: >-
        {% if price <= 0.10 or grid_power < -1500 %}
          3
        {% elif price >= 0.35 %}
          -2
        {% else %}
          0
        {% endif %}
    action:
      - service: number.set_value
        target:
          entity_id: number.openamber_stooklijn_verschuiving_zone_1
        data:
          value: "{{ shift | float }}"
```

Tips:

1. Buffering only works while there is heat demand. If you use an external on/off thermostat, also raise the room setpoint by half a degree to a degree during cheap hours.
2. A higher supply temperature gives a lower COP. Buffering only pays off with a clear price difference or free solar power.
3. If you use *Verwarmingsmodus* `Extern setpoint` (example 1), add the correction in your template sensor instead of writing the shift.

## Example 4: Cooling based on the dew point

::: tip Built into OpenAmber
OpenAmber can do this itself, see [Cooling › Dew point](./settings-cooling/dew-point.html). Use this example only if you want to calculate the setpoint in Home Assistant yourself.
:::

Goal:

1. Limit the risk of condensation.
2. Make the cooling setpoint adaptive based on dew point + safety margin.

Required OpenAmber setting:

1. *Koelmodus* = `Extern setpoint`.

### Required sensors

1. Room temperature.
2. Relative humidity.

### Dew point template

```yaml
template:
  - sensor:
      - name: oa_dew_point
        unit_of_measurement: "degC"
        state: >-
          {% set t = states('sensor.room_temperature') | float(23) %}
          {% set rh = states('sensor.room_humidity') | float(55) %}
          {% set a = 17.27 %}
          {% set b = 237.7 %}
          {% set alpha = ((a * t) / (b + t)) + (rh / 100) | log %}
          {{ ((b * alpha) / (a - alpha)) | round(1) }}
      - name: oa_cooling_setpoint_dew_point_safe
        unit_of_measurement: "degC"
        state: >-
          {% set dp = states('sensor.oa_dew_point') | float(15) %}
          {% set margin = 2.0 %}
          {% set target = dp + margin %}
          {% set min_allowed = 16 %}
          {% set max_allowed = 24 %}
          {{ [max_allowed, [target, min_allowed] | max] | min | round(1) }}
```

### Automation to the external cooling setpoint

```yaml
automation:
  - id: oa_dew_point_cooling_to_manual_setpoint
    alias: OpenAmber dew point controlled cooling
    mode: restart
    trigger:
      - platform: state
        entity_id:
          - sensor.oa_cooling_setpoint_dew_point_safe
      - platform: time_pattern
        minutes: "/10"
    condition:
      - condition: state
        entity_id: select.openamber_koelmodus
        state: Extern setpoint
    action:
      - service: number.set_value
        target:
          entity_id: number.openamber_handmatig_setpoint_cv_aanvoertemperatuur
        data:
          value: "{{ states('sensor.oa_cooling_setpoint_dew_point_safe') | float(19) }}"
```

## Example 5: Dynamic tariffs with SG mode (without relays)

Goal:

1. No physical SG Ready inputs.
2. Still respond to cheap and expensive hours through *SG-Ready modus*.

SG modes in OpenAmber (option names in Home Assistant):

1. `Normaal` (normal)
2. `Blokkeren` (block)
3. `Boost`
4. `Max boost`

### Input helper for price thresholds

```yaml
input_number:
  oa_price_cheap:
    name: OA price cheap
    min: -1
    max: 1
    step: 0.01
    unit_of_measurement: "EUR/kWh"
    initial: 0.10
  oa_price_expensive:
    name: OA price expensive
    min: -1
    max: 2
    step: 0.01
    unit_of_measurement: "EUR/kWh"
    initial: 0.35
```

### Automation based on the dynamic price

Replace the price entity with the one from your energy supplier/integration.

```yaml
automation:
  - id: oa_sg_mode_on_dynamic_price
    alias: OpenAmber SG mode on dynamic price
    mode: single
    trigger:
      - platform: state
        entity_id: sensor.energy_price_current
      - platform: time_pattern
        minutes: "/15"
    variables:
      price: "{{ states('sensor.energy_price_current') | float(0.25) }}"
      cheap: "{{ states('input_number.oa_price_cheap') | float(0.10) }}"
      expensive: "{{ states('input_number.oa_price_expensive') | float(0.35) }}"
    action:
      - choose:
          - conditions:
              - condition: template
                value_template: "{{ price <= cheap }}"
            sequence:
              - service: select.select_option
                target:
                  entity_id: select.openamber_sg_ready_modus
                data:
                  option: Boost
          - conditions:
              - condition: template
                value_template: "{{ price >= expensive }}"
            sequence:
              - service: select.select_option
                target:
                  entity_id: select.openamber_sg_ready_modus
                data:
                  option: Blokkeren
        default:
          - service: select.select_option
            target:
              entity_id: select.openamber_sg_ready_modus
            data:
              option: Normaal
```

## Debugging and testing safely

Recommended test order:

1. First only log values in template sensors.
2. Then enable automations with low impact (small steps).
3. Only after that use more aggressive boosts or blocks.

Practical checks:

1. Check that the right mode is active before you write setpoints.
2. Use a time-based trigger as a safety net for missed state events.
3. Limit the update rate to avoid restless behaviour.
