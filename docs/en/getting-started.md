---
title: Getting started
next: /en/what-you-need.md
---

# Getting started with OpenAmber

This page is the step-by-step plan from zero to a working heat pump with OpenAmber. Follow the steps in this order. If you don't know exactly what OpenAmber is yet, read [What is OpenAmber?](./what-is-openamber.html) first.

## Step 1: Buy the parts

Choose your board and collect the parts. For most people that is the **Waveshare ESP32-S3 Touch LCD 5 inch (1024x600)** with a 3D-printed bracket, so the screen sits where the original screen was.

See [What you need](./what-you-need.html) for the shopping list, the choice between the boards and the optional sensors.

## Step 2: Install

1. [Flash the firmware](./installation/flash-firmware.html): put the OpenAmber firmware on the board, preferably before you mount it.
2. [Connect the hardware](./installation/connect-hardware.html): move the 24 V power and the Modbus wires from the original controller to the new board.
3. [First start and network](./installation/first-start.html): connect to WiFi and optionally add it to Home Assistant.
4. [Basic check](./installation/basic-check.html): check that communication with the heat pump works and the sensors are plausible.

## Step 3: Basic settings

Then set up what every installation needs:

1. [Heating](./installation/heating.html): thermostat, heating curve and start/stop delta.
2. [Hot water](./installation/hot-water.html): only if you have a hot water tank.
3. [Cooling](./installation/cooling.html): optional.
4. [Energy management](./installation/energy-management.html): optional, for SG Ready, EEBUS or dynamic tariffs.

## Step 4: After a week

After about a week, use the [checklist after the first week](./installation/check-after-first-week.html) to see whether comfort, number of starts and hot water are right, and adjust where needed.

## Going further

- [Configuration](./configuration.html): all settings per tab on the display, with defaults and advice.
- [Defrost](./defrost.html): how the OpenAmber defrost works and when a humidity sensor helps.
- [Home Assistant integration](./home-assistant.html): examples for a dynamic heating curve, night setback, buffering heat, dew point cooling and dynamic tariffs.
- [Troubleshooting & FAQ](./troubleshooting.html): error codes and common problems.
