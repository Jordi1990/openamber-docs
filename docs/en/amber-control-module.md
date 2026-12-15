---
title: Amber Control Module
---

# Amber Control Module (Electropaultje / leejoow)

This page describes the hardware connection for the Itho Daalderop Amber Control Module, known from Electropaultje and leejoow.

## Overview

- Product page: [Itho Daalderop Amber Control Module](https://electropaultje.nl/product/itho-daalderop-amber-control-module/)
- Use case: suitable as OpenAmber controller without an integrated touchscreen
- Firmware variant: `openamber-esp32`

## What you need

- Amber Control Module (Electropaultje / leejoow)
- Access to the control module
- Basic tools to disconnect and fasten cabling

## Impression

<img src="/images/itho-module-install.png" alt="Amber Control Module installed in the control cabinet" width="520">

## Connecting the Amber Control Module (RS485 and power)

1. Switch off the power to the installation before you disconnect any cabling.
2. Remove the Modbus wires A and B from the original WinCE controller.
3. Connect these wires to the RS485 terminals of the Amber Control Module with the same polarity (A to A, B to B).
4. Make sure there is a shared GND reference between the heat pump interface and the controller.
5. Connect power according to the module's pin labels and check the polarity before switching on.
6. Power up and verify in the logs that Modbus communication comes in stably.

## Installation steps

1. Place the module in the available space in the control cabinet.
2. Make sure cables run to the terminals without tension or kinks.
3. Fix the module mechanically so it cannot vibrate or move.
4. After mounting, check all terminal connections once more.

## Wiring checklist

- RS485 A/B not swapped
- GND reference present
- Supply polarity checked
- Cables mechanically secured and away from moving parts
- Communication tested after startup

## Mods

No standard hardware mods are needed for the Amber Control Module.
