---
title: Getting started
next: /en/benodigdheden.md
---

# Getting started with OpenAmber

This page is the step-by-step plan from zero to a working heat pump with OpenAmber. Follow the steps in this order. If you don't know exactly what OpenAmber is yet, read [What is OpenAmber?](./wat-is-openamber.html) first.

::: tip Language
Steps 2 to 4 link to the detailed pages, which are in Dutch for now. Your browser can translate them.
:::

## Step 1: Buy the parts

Choose your board and collect the parts. For most people that is the **Waveshare ESP32-S3 Touch LCD 5 inch (1024x600)** with a 3D-printed bracket, so the screen sits where the original screen was.

See [What you need](./benodigdheden.html) for the shopping list, the choice between the boards and the optional sensors.

## Step 2: Install

1. [Flash the firmware](../installatie/firmware-flashen.html): put the OpenAmber firmware on the board, preferably before you mount it.
2. [Connect the hardware](../installatie/hardware-aansluiten.html): move the 24 V power and the Modbus wires from the original controller to the new board.
3. [First start and network](../installatie/eerste-opstart.html): connect to WiFi and optionally add it to Home Assistant.
4. [Basic check](../installatie/basiscontrole.html): check that communication with the heat pump works and the sensors are plausible.

## Step 3: Basic settings

Then set up what every installation needs:

1. [Heating](../installatie/verwarmen.html): thermostat, heating curve and start/stop delta.
2. [Hot water](../installatie/tapwater.html): only if you have a hot water tank.
3. [Cooling](../installatie/koelen.html): optional.
4. [Energy management](../installatie/smartgrid.html): optional, for SG Ready, EEBUS or dynamic tariffs.

## Step 4: After a week

After about a week, use the [checklist after the first week](../installatie/controle-na-eerste-week.html) to see whether comfort, number of starts and hot water are right, and adjust where needed.

## Going further

- [Configuration](../configuratie.html): all settings per tab on the display, with defaults and advice.
- [Defrost](../defrost.html): how the OpenAmber defrost works and when a humidity sensor helps.
- [Home Assistant integration](../home-assistant.html): examples for a dynamic heating curve, dew point cooling and dynamic tariffs.
- [Troubleshooting & FAQ](../troubleshooting.html): error codes and common problems.
