---
title: Waveshare ESP32-S3 Touch LCD 5''
---

# Waveshare ESP32-S3 Touch LCD 5'' installation and mods

This guide covers the wiring, mechanical mounting and extensions for the Waveshare ESP32-S3 Touch LCD 5'' in the control module of the Itho Daalderop Amber.

## Overview

- Product page: [Waveshare ESP32-S3 Touch LCD 5'' 1024X600 Wiki](https://www.waveshare.com/wiki/ESP32-S3-Touch-LCD-5-1024X600)
- Use case: recommended solution with integrated touchscreen
- Firmware variant: `openamber-esp32s3`

::: warning Only the 1024x600 version
The firmware uses the MIPI-RGB panel model `WAVESHARE-5-1024X600` and only works on the ESP32-S3-Touch-LCD-5 with a **1024x600** screen (product page above). The older ESP32-S3-Touch-LCD-5 model with an 800x480 panel is not supported.
:::

## What you need

- Waveshare ESP32-S3 Touch LCD 5'' 1024X600
- 3D-printed bracket parts:
  - [OpenAmber Screen Bracket Part 1 v2.0 (STL)](https://github.com/Jordi1990/openamber/blob/main/docs/OpenAmber_Screen_Bracket_Part1-v2.0.stl)
  - [OpenAmber Screen Bracket Part 2 v2.0 (STL)](https://github.com/Jordi1990/openamber/blob/main/docs/OpenAmber_Screen_Bracket_Part2-v2.0.stl)
- 4x original Amber screen clamps (tighteners)
- Optional: 4x M2.5x10 mm screws
- Optional: flow sensor (e.g. YF-DN50-S) and a 4.7 kΩ resistor, see [Connecting a flow sensor](#connecting-a-flow-sensor-optional)

Tip: the STL models are designed to print without supports and optimised for a 0.2 mm layer height. If you can't print yourself, you can order the bracket from [Laser & Layers](https://www.laserandlayers.nl/product/openamber-waveshare-bracket/).

## Impression

<img src="/images/Bracket-Assembly-Front.jpeg" alt="Waveshare 5 inch mounted in the control module" width="520">

## Connecting the Waveshare (RS485 and power)

The Waveshare module replaces the original screen and takes over the wires that were connected there: the 24V supply and the Modbus line (RS485) from the indoor unit. Everything connects to the green 16-pin screw terminal at the bottom of the board. You can optionally connect a flow sensor to the same terminal.

::: warning Disconnect power first
Switch off the power to the heat pump before you disconnect or connect any wires.
:::

### Wiring overview

The drawing below shows the board from the front. You see the wires from the indoor unit (bottom left), the flow sensor (bottom right) and the backlight mod (purple wire).

![Wiring of the Waveshare ESP32-S3 Touch LCD 5'' with power, Modbus and flow sensor YF-DN50-S](/images/Waveshare-bedrading-voeding-modbus-flowsensor.svg)

### Screw terminal pinout

Pin 1 is the leftmost terminal (`VIN`) when you look at the board from the front. Also check the print on the board above the terminal.

![Screw terminal pinout Waveshare ESP32-S3 Touch LCD 5''](/images/Waveshare-pinbezetting-schroefklem.svg)

| Pin | Label | Connect to | Needed for |
| --- | --- | --- | --- |
| 1 | `VIN` | +24V from the indoor unit | Power (required) |
| 2 | `GND` | GND from the indoor unit | Power (required) |
| 7 | `CAN_L` | Data from the flow sensor + 4.7 kΩ to `DI_COM` | Flow sensor (optional) |
| 8 | `CAN_H` | Wire from the PWM solder pad | [Backlight mod](#optional-backlight-mod-via-the-pwm-solder-pad) (optional) |
| 9 | `485_B` | Modbus B from the indoor unit | Communication (required) |
| 10 | `485_A` | Modbus A from the indoor unit | Communication (required) |
| 13 | `DI_COM` | 5V of the flow sensor + 4.7 kΩ to `CAN_L` | Flow sensor (optional) |
| 14 | `GND` | GND of the flow sensor | Flow sensor (optional) |

The other terminals (`VOUT`, `GND` on pin 4, `SDA`, `SCL`, `DO0`, `DO1`, `DI0`, `DI1`) stay free.

### Power and Modbus (required)

The indoor unit has two terminal strips: one for power (`+24V`, `GND`, `FG`) and one for Modbus RS485 (`B`, `A`). The original screen was connected here.

1. **Power:** connect `+24V` to `VIN` (pin 1) and `GND` to `GND` (pin 2). The Waveshare can run directly on 24V DC, so you don't need a separate power supply or converter. Check the polarity carefully before you switch on.
2. **Modbus:** connect `A` to `485_A` (pin 10) and `B` to `485_B` (pin 9). If you swap A and B nothing breaks, but there is no communication.
3. **FG wire (yellow):** you don't use it. Insulate the end, for example with a piece of heat-shrink tubing or a capped ferrule, so it can't touch anything.

The GND of the supply is also the reference for the RS485 line. A separate ground wire for Modbus is not needed.

### Connecting a flow sensor (optional)

With a flow sensor, OpenAmber measures the flow. From that it also calculates the delivered thermal power and the current COP. The drawing uses a YF-DN50-S, a hall sensor with three wires: red (5V), black (GND) and yellow (data/pulse).

| Flow sensor wire | Terminal | Pin |
| --- | --- | --- |
| Red (5V) | `DI_COM` | 13 |
| Black (GND) | `GND` | 14 |
| Yellow (data) | `CAN_L` | 7 |

Also fit a **4.7 kΩ resistor between `CAN_L` (pin 7) and `DI_COM` (pin 13)**. Clamp the resistor legs into the same terminals together with the sensor wires. No soldering needed.

**Why that resistor?** The data wire of a hall flow sensor does not output a voltage itself. On each pulse the sensor only pulls the line to GND (open collector). Without a pull-up resistor the line "floats" between pulses and the input does not count reliable pulses. The 4.7 kΩ pulls the line back to 5V as soon as the sensor lets go. That gives a clean square wave: one pulse per amount of water flowing through the sensor.

After connecting, set the **Flow source** in the settings to `External flow sensor (GPIO)` (in the stable release 0.9.3: turn on *Flow sensor aanwezig*). Also set the right number of pulses per litre under **External flow sensor calibration** (in 0.9.3: *Flow sensor kalibratie*). The default of 476 p/l belongs to another sensor type. For the YF-DN50-S in the drawing it is **12 pulses per litre**. The values for the other YF sensors are in the table [Pulses per litre of YF flow sensors](./settings-general/options.html#pulses-per-litre-of-yf-flow-sensors).

### Backlight wire (optional)

The purple wire in the drawing is the backlight mod: a wire from the PWM solder pad to the back of the `CAN_H` terminal (pin 8). With it, the firmware can really turn the backlight off. The steps are under [Backlight mod via the PWM solder pad](#optional-backlight-mod-via-the-pwm-solder-pad) below.

### Testing

Power up and check in the logs that Modbus communication works before you close the module for good. If you connected a flow sensor, check that the flow rises as soon as the circulation pump runs. Route the cables so they don't touch the fan or other moving parts.

## Installing the screen

Below is the mechanical mounting of the Waveshare ESP32-S3 Touch LCD 5'' in the Amber control module.

### Step 1: Mount the rear bracket

First remove the protective film from the 3M tape on the Waveshare module. Then place bracket part 2 on the back of the screen and line up the cut-out with the terminal connector.

![Step 1 assembly](/images/Bracket-Assembly-Step1.jpeg)

### Step 2: Fit the front bracket part

Line up bracket part 1 from the back with the screen and the rear bracket. Mind the cut-outs for the USB port and switch. Slide part 1 over the rear bracket and press it onto the exposed 3M tape.

The glass of the Waveshare screen must sit neatly in this part. If it doesn't fit well, the bracket sticks less well too. This step locks the rear bracket mechanically.

![Step 2 assembly](/images/Bracket-Assembly-Step2.jpeg)

### Step 3: Fit it in the control module

Mount the Waveshare module with bracket in the Amber control module. Use the original screen clamps to hold the module. Don't overtighten, the bracket is 3D printed.

Optionally you can add 4 screws for extra security, in case the 3M tape sticks less well after a long time.

![Step 3 assembly](/images/Bracket-Assembly-Step3.jpeg)

### End result

![Bracket end result](/images/Bracket-Assembly-Front.jpeg)

## Wiring checklist

- +24V on `VIN` (pin 1) and GND on `GND` (pin 2), polarity checked
- Modbus A on `485_A` (pin 10) and B on `485_B` (pin 9), not swapped
- Yellow FG wire insulated
- Flow sensor (optional): 4.7 kΩ between `CAN_L` and `DI_COM`, pulses per litre set
- Bracket parts fit tightly on the module
- Screen and cabling are mechanically secured
- Communication tested after startup

## Mods

### Optional: backlight mod via the PWM solder pad

Without this change the firmware cannot properly turn off the screen backlight. With this mod the backlight really goes off when the screen turns off.

How to do the mod (the purple wire in the [wiring drawing](#wiring-overview)):

1. On the board, find the print **PWM GND**, just above the left side of the white 40-pin screen connector. The round solder pad on the left is PWM. The pad to the right of it is GND, which you don't use.
2. Solder a thin wire to the PWM solder pad.
3. Route the wire to the screw terminal and solder the other end to the back of the `CAN_H` terminal (pin 8). Nothing else goes on the front of that terminal.
4. Lay the wire flat and secure it if needed with a drop of glue or a piece of Kapton tape, so it can't tear off while mounting the bracket.

This is supported in firmware from release 0.1.2. Without the mod, the rest of OpenAmber works fine.

![Backlight PWM mod](/images/Backlight-solder-mod-PWM.jpeg)
