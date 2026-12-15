---
title: What you need
---

# What you need

This page lists what to buy before you start. First the board, then what else you need, and finally the optional extras.

## 1. Choose your board

**Recommended: Waveshare ESP32-S3 Touch LCD 5 inch (1024x600)**. This board mounts with a bracket where the original screen was, takes its power from the same 24 V as the old controller and has RS485 on board.

| Board | When to choose | Firmware variant | Details | Impression |
| --- | --- | --- | --- | --- |
| Waveshare ESP32-S3 Touch LCD 5 inch (recommended) | Complete replacement of the original screen, with touchscreen. Only the **1024x600** variant (ESP32-S3-Touch-LCD-5-1024X600) works; the older 800x480 model does not. | `openamber-esp32s3` | [Waveshare 5 inch](../waveshare-5-inch.html) (Dutch) | <img src="/images/Bracket-Assembly-Front.jpeg" alt="Waveshare 5 inch bracket front" width="180"> |
| Waveshare ESP32-P4 WIFI6 Touch LCD 7 inch | Larger 7-inch touchscreen with wired Ethernet (W5500). There is no bracket and no separate mounting guide for this board yet. | `openamber-esp32p4` | - | - |
| Amber Control Module (Electropaultje / leejoow) | If you already have this module, or don't want a screen and do everything through Home Assistant. | `openamber-esp32` | [Amber Control Module](../leejoow.html) (Dutch) | <img src="/images/itho-module-install.png" alt="Amber Control Module installation" width="180"> |

More about the boards is on [Hardware](./hardware.html).

## 2. What else you need

For the Waveshare 5 inch:

- **Bracket**: two 3D-printed parts. The STL files are on [GitHub](https://github.com/Jordi1990/openamber/tree/main/docs). If you can't print them yourself, you can order the bracket from [Laser & Layers](https://www.laserandlayers.nl/product/openamber-waveshare-bracket/).
- **The 4 original screen clamps** of the Amber (you take them off the old screen).
- Optional: 4x M2.5x10 mm screws.

For every board:

- A **USB-C cable** and a computer with Chrome or Edge, to flash the firmware the first time.
- Small tools (screwdriver) to open the control module and move the wires.

A network (WiFi, or Ethernet on the P4 board) is not needed for the control itself, but it is for updates, Home Assistant and the clock.

## 3. Optional

| Extra | What for | More information |
| :-- | :-- | :-- |
| **Home Assistant** | History, graphs and automations. Not needed for basic operation, but strongly recommended. | [Home Assistant integration](../home-assistant.html) (Dutch) |
| **Bluetooth sensor outdoors** (temperature and humidity) | Gives the [OpenAmber defrost](../defrost.html) the outdoor humidity, so it can calculate how much ice grows. Works with sensors that broadcast ATC, BTHome or SwitchBot messages. An outdoor sensor you already have in Home Assistant works too. Both only on the screen boards, not on the Amber Control Module. | [Defrost](../defrost.html#vochtigheidssensor-toevoegen) (Dutch) |
| **Bluetooth sensor indoors** | Room temperature for the internal thermostat, if the display doesn't hang in the living room. A sensor from Home Assistant works too (only on the screen boards). | [Thermostat](../configuratie-thermostaat.html) (Dutch) |
| **Flow sensor** | Accurate flow, thermal power and COP. Without a flow sensor the flow calibration can make a pump curve. | [Flow source](../configuratie-algemeen.html#debietbron-kiezen) (Dutch) |
| **Energy management system** (EEBUS) | For example let evcc make the heat pump buffer heat on surplus solar, or throttle it. | [Energy management](../configuratie-smartgrid.html) (Dutch) |

## Next step

Got everything? Continue with the [installation](../installatie.html) (Dutch).
