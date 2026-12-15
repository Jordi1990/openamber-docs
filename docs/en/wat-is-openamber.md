---
title: What is OpenAmber?
---

# What is OpenAmber?

OpenAmber is a replacement controller for the Itho Daalderop Amber heat pump. It replaces the original WinCE controller (the screen in the control module of the indoor unit) with an ESP32 board running firmware based on [ESPHome](https://esphome.io). The indoor and outdoor units stay as they are: OpenAmber talks to both units over Modbus (RS485) and only takes over the control.

![OpenAmber home screen](/images/home.jpg)

::: tip Language
The start pages are available in English. The detailed installation and settings pages are in Dutch for now; your browser can translate them.
:::

## Which heat pumps?

OpenAmber is made for the **Itho Daalderop Amber 65, 95 and 120**. The firmware detects the model itself through the outdoor unit.

## What do you get?

| Topic | What OpenAmber does |
| :-- | :-- |
| **Operation** | A responsive 5-inch touchscreen in the original control module, in Dutch, German or English. Or a board without a screen, if you do everything through Home Assistant. |
| **Efficiency and comfort** | The compressor modulates with a PID controller on the supply temperature and can modulate further down (to 20 Hz) than the original software. In spring and autumn the heat pump therefore runs longer instead of cycling on and off. See [Power and efficiency](../vermogen-en-rendement.html) (Dutch). |
| **Heating** | Weather-compensated heating curve or an external setpoint, two zones with their own heating curve and optional mixing valves, and a maximum supply temperature per zone as protection. |
| **Hot water** | Weekly schedule (for example charging on solar power), winter power and legionella prevention. |
| **Cooling** | Cooling on an internal or external setpoint, with dew point control from Home Assistant. |
| **Defrost** | Its own defrost algorithm that decides when the outdoor unit defrosts. With an optional outdoor humidity sensor it calculates how much ice grows on the coil. See [Defrost](../defrost.html) (Dutch). |
| **Energy management** | SG Ready (contacts or software) and EEBUS, so an energy management system can let the heat pump buffer heat on surplus solar or cheap power and throttle it when the grid is full. See [Energy management](../configuratie-smartgrid.html) (Dutch). |
| **Home Assistant** | All settings and measurements are directly available through the ESPHome integration. You can monitor and automate everything. Home Assistant is optional. |
| **Insight** | Flow, thermal power and COP (with a flow sensor or a pump curve from the flow calibration), and optionally anonymous statistics on the [community dashboard](https://openamber.nl/devices). |
| **Updates** | You install new versions from the display. You choose between the stable and the beta channel. |

## What stays the same?

- The indoor and outdoor units, the piping and the electrical installation.
- The outdoor unit's own protections. OpenAmber asks the outdoor unit to heat, cool or defrost; the outdoor unit still monitors pressure, temperature and current itself.
- You no longer need the original controller. Keep it, though: if you move the Modbus wires back, the heat pump works as before.

## Stable and beta

OpenAmber has a stable and a beta version. New features come to the beta first. If this documentation says a feature is in the beta, you need the [beta channel](../installatie/firmware-flashen.html#updaten-en-updatekanaal) (Dutch) to use it.

## Is it for me?

OpenAmber is a community project and not a product of Itho Daalderop. You install it at your own risk. You need to be able to open the control module of the indoor unit and move a few wires (24 V power and the Modbus wires A and B). You also need a computer to put the firmware on the board the first time.

The source code is on [GitHub](https://github.com/Jordi1990/openamber) under the GNU GPL v3 licence. Questions, bug reports and ideas are welcome there.

## Next step

Go to [Getting started](./aan-de-slag.html) for the step-by-step plan, or straight to [What you need](./benodigdheden.html).
