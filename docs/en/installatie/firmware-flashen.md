---
title: Flash the firmware
---

# Flash the firmware

The first time, you put the firmware on the board over USB. After that, updates go through the display or over WiFi.

## First flash over USB

1. Download the latest release from [GitHub Releases](https://github.com/Jordi1990/openamber/releases). Choose the `*.factory.bin` file for your board:

   | Board | File |
   | :-- | :-- |
   | Waveshare ESP32-S3 Touch LCD 5 inch | `openamber-esp32s3.factory.bin` |
   | Waveshare ESP32-P4 Touch LCD 7 inch | `openamber-esp32p4.factory.bin` |
   | Amber Control Module | `openamber-esp32.factory.bin` |

2. Connect the board to your computer with a USB-C cable.
3. Open [ESPHome Web](https://web.esphome.io) in Chrome or Edge, click **Connect** and choose the board's serial port.
4. Choose **Install**, select the `factory.bin` file and wait until flashing is done.
5. The board then starts with OpenAmber.

Tips:

- Preferably flash before you mount the board in the control module.
- An `*.ota.bin` is only for updating a board that already runs OpenAmber. On an empty board always use the `factory.bin` file.

## Build it yourself with ESPHome

If you want to change the firmware, for example to add your own sensors, put the files from the `src` folder of the [OpenAmber repository](https://github.com/Jordi1990/openamber) in your ESPHome configuration folder and build and flash the firmware yourself with ESPHome Builder. Use your board's YAML file as the starting point (for example `openamber-waveshare-display.yaml`).

## Updating and update channel

Once OpenAmber is running, you update from the display: tap **System** in the navigation bar and then **Check for updates**. If there is a new version, you can read the release notes and install it with **Install update**. The board then restarts by itself.

The **Update channel** chooses which versions you are offered:

| Setting | Options | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Update channel** | Stable / Beta | Stable | `Updatekanaal` | `Stable` only offers final releases. `Beta` offers new versions earlier, with a higher chance of bugs; once the final release is out, you get it on the beta channel too. If you switch a beta back to `Stable`, the display offers **Install stable** to go back to the latest stable release. |

New features come to a beta first and only later to a stable release. If this documentation says a feature is in the beta, you need the beta channel to use it.

Next step: [Connect the hardware](./hardware-aansluiten.html).
