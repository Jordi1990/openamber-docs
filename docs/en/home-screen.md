---
title: Home screen
---

# Home screen

The home screen shows what the heat pump is doing now. The active mode is in the coloured bar and gets the large card. The other function is next to it, and the tiles at the bottom show which components are running.

![Home screen while heating](/images/instellingen/en/home_heating.jpg)

## Header

The header is on every screen. It shows the heat pump model, the Home Assistant connection (red when not connected), the WiFi strength and the time. With a demand for heating, cooling or hot water, a flame, snowflake or tap appears next to them.

Alerts are in the header too: **Fault**, **Warning**, **Emergency mode active** or **Heat pump stopped**. Tap **Fault** or **Warning** for the explanation. With more than one alert, the fault or warning shrinks to an icon.

![Home screen with a fault](/images/instellingen/en/home_error.jpg)

## Modes

<div class="screen-grid">

![Hot water with an active boost](/images/instellingen/en/home_boost.jpg)
![Cooling](/images/instellingen/en/home_cooling.jpg)
![No active mode](/images/instellingen/en/home_rest.jpg)
![Frost protection](/images/instellingen/en/home_frost.jpg)

</div>

| Mode | What you see |
|:---|:---|
| **Heating** | The floor loop from warm (red) to cold (blue), the supply temperature (Tc) with its target, and Supply (Tuo), Return (Tui) and the difference. |
| **Cooling** | The same in blue. |
| **Hot water** | The tank fills with the temperature, from 10 to 70 °C. The dark line is the setpoint. Heating shows **Paused** meanwhile. |
| **Defrosting** | The mode stays, with **Defrosting** in the bar. |
| **No active mode** | Heating and hot water have the same size, in muted colours. |
| **Frost protection** | As without an active mode, with **Frost protection** in the bar. The tiles show whether only the pump runs or the compressor too. |

Behind the mode is the efficiency of the past hour (COP, or EER while cooling). This needs a **Flow source**. The pump tile then shows the flow as well.

On the right of the bar is the outdoor temperature, followed by the humidity when a source for it is set.

## Heating curve compensation

To heat a little warmer or cooler for a while, tap the button at the top right of the heating card. Use − and + to choose how many degrees to add to or take off the heating curve (−10 to +10) and tap **Apply**. **Back to normal** sets the compensation back to 0. The heating curve itself does not change; you set it in the settings.

<div class="screen-grid">

![Heating curve 3 degrees higher](/images/instellingen/en/home_curve.jpg)
![Heating curve compensation dialog](/images/instellingen/en/home_curve_dialog.jpg)

</div>

While a compensation is active, it is shown in a badge next to the target, orange when higher and blue when lower. The compensation stays until you set it back or OpenAmber restarts. It does not start the heat pump: without a heat demand you only notice it at the next demand.

This is the same value as *Stooklijn verschuiving zone 1* in [Home Assistant](./home-assistant.html). An automation that writes this value therefore overwrites what you choose on the display, and the other way around. Zone 2 can only be adjusted in Home Assistant. The button is not there while cooling, or when the **Heating mode** is set to **External setpoint**.

## Boost

**Boost** on the hot water card heats the tank right away. While the boost runs you see how long it can still take, and you end it with **Stop boost**. In Home Assistant, use **Tapwaterboost**. You cannot start a boost during a fault or while the heat pump is stopped.

## Without hot water

When hot water is turned off, something else takes its place:

- **OpenAmber is the thermostat:** the room temperature and the target, which you change with − and +. In Home Assistant, use the thermostat.
- **External thermostat:** a graph of the supply temperature over the last 6 hours, with the setpoint as a dashed line. Tap it for the full graph.

<div class="screen-grid">

![Without hot water, internal thermostat](/images/instellingen/en/home_no_dhw_room.jpg)
![Without hot water, external thermostat](/images/instellingen/en/home_no_dhw_graph.jpg)

</div>

::: tip Entity names
The entity names in Home Assistant are Dutch.
:::
