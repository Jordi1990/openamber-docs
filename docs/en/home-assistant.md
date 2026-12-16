---
title: Home Assistant integration
---

# Home Assistant integration

This page focuses on advanced control of OpenAmber from Home Assistant.

Goals:

1. A reliable connection and a safe base.
2. Dynamic control for heating and cooling.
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

## Example 1: Dynamic heating curve from Home Assistant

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

## Example 2: Cooling based on the dew point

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

## Example 3: Dynamic tariffs with SG mode (without relays)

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

## Example 4: Dynamic tariffs with a dynamic setpoint (without SG)

Alternative to SG mode:

1. A slightly higher heating setpoint during cheap hours.
2. Back to the nominal value during expensive hours.

```yaml
automation:
  - id: oa_setpoint_shift_on_price
    alias: OpenAmber setpoint shift on price
    mode: restart
    trigger:
      - platform: state
        entity_id: sensor.energy_price_current
      - platform: time_pattern
        minutes: "/15"
    condition:
      - condition: state
        entity_id: select.openamber_verwarmingsmodus
        state: Extern setpoint
    variables:
      price: "{{ states('sensor.energy_price_current') | float(0.25) }}"
      base: 30
      shift: >-
        {% if price <= 0.10 %}
          2
        {% elif price >= 0.35 %}
          -2
        {% else %}
          0
        {% endif %}
    action:
      - service: number.set_value
        target:
          entity_id: number.openamber_handmatig_setpoint_cv_aanvoertemperatuur
        data:
          value: "{{ (base + shift) | float }}"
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
