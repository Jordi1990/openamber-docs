---
title: Set up heating
---

# Set up heating

Open [Settings - Heating](../configuratie-verwarmen.html).

## Choose the thermostat strategy

Go to [Settings - Thermostat](../configuratie-thermostaat.html) and choose:

1. **Thermostat source** = `Internal` if OpenAmber determines the demand.
2. **Thermostat source** = `External` if an external demand should lead.

## Choose the heating mode

1. **Heating mode** = `Heating curve` for classic weather-compensated control.
2. **Heating mode** = `External setpoint` for control driven by Home Assistant.

## Start and stop delta

Set on [Settings - Heating](../configuratie-verwarmen.html):

1. **Start delta**.
2. **Stop delta**.

Guideline:

1. Too many starts: raise the start delta a little.
2. Too slow a response: lower the start delta a little.
3. Too much overshoot: lower the stop delta a little.

## Heating curve or external setpoint

With a heating curve:

1. Set all points: -10 °C, 0 °C, +5 °C, +10 °C and +15 °C.
2. Keep the line smooth and descending.

With an external setpoint:

1. Set a safe starting value for **External setpoint**.
2. Then let Home Assistant control it dynamically if you like.

Next step: [Set up hot water](./tapwater.html).
