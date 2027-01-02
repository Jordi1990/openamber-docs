---
title: Flash the firmware
---

# Flash the firmware

The first time, you put the firmware on the board over USB. After that, updates go through the display or over WiFi.

## First installation over USB

You need a computer with Chrome, Edge or Firefox (version 151 or newer) and a USB-C cable that also carries data (some charging cables do not).

1. Connect the board to your computer with the USB-C cable.
2. Click **Connect your board**:

   <FirmwareInstaller />

3. The browser asks which device you want to use. Choose the board, usually something with **USB** in its name, and click **Connect**.
4. The page reads which chip is on the board and selects the matching firmware in the dropdown. Check that the right board is selected; if not, choose another one.
5. Click **Install OpenAmber**. A window opens: click **Install OpenAmber** in it and confirm with **Install**.
6. Wait until the installation is done and leave the cable connected. The window then briefly checks whether the board can ask for WiFi; this can take up to 10 seconds.
7. If the window asks for your WiFi network, choose it under **Network**, enter the **Password** and click **Connect**. After **Device connected to the network!** the board is online. You then have three buttons:
   - **Visit Device** opens the board's web interface, at its IP address.
   - **Add to Home Assistant** adds the board to Home Assistant.
   - **Logs & Console** shows what the board is doing, useful if something does not work.

   If the window does not ask for WiFi, or you click **Skip**, set up WiFi [on the display or through the OpenAmber network](./first-start.html#setting-up-wifi).

The WiFi details go to the board over the cable, not over the internet.

The installer installs the latest stable version. If you want to test a newer version, tick **Install the beta instead of the stable version**. A beta may still contain bugs. Afterwards set the [**Update channel**](#updating-and-update-channel) on the display to **Beta**, so you are also offered the next betas. If the channel is set to **Stable**, the display offers **Install stable** to go back to the latest stable release.

::: warning Is OpenAmber already running?
The installer erases the whole board, including your settings. For a new version, use [the update from the display](#updating-and-update-channel).
:::

::: warning Only for these boards
Only use the installer for the Waveshare ESP32-S3 Touch LCD 5 inch, the Waveshare ESP32-P4 Touch LCD 7 inch and the Amber Control Module. The page recognises the chip, not the type of board: if the same chip sits on another board, the suggested firmware does not work there.
:::

Tips:

- Choose a 2.4 GHz network; 5 GHz does not work.
- Does the board not connect? Check or change the network [on the display or through the OpenAmber network](./first-start.html#setting-up-wifi).
- Is your board not in the list? First try another cable or USB port. If that does not help, hold **BOOT**, briefly press **RESET** and release **BOOT**.
- If the screen stays black after the installation, press **RESET** or briefly unplug the cable.
- Preferably install before you mount the board in the control module.

## Flash manually

If the installer does not work, you can also download and flash the file yourself.

1. Download the latest release from [GitHub Releases](https://github.com/Jordi1990/openamber/releases). Choose the `*.factory.bin` file for your board:

   | Board | File |
   | :-- | :-- |
   | Waveshare ESP32-S3 Touch LCD 5 inch | `openamber-esp32s3.factory.bin` |
   | Waveshare ESP32-P4 Touch LCD 7 inch | `openamber-esp32p4.factory.bin` |
   | Amber Control Module | `openamber-esp32.factory.bin` |

2. Connect the board to your computer with a USB-C cable.
3. Open [ESPHome Web](https://web.esphome.io) in Chrome, Edge or Firefox (version 151 or newer), click **Connect** and choose the board's serial port.
4. Choose **Install**, select the `factory.bin` file and wait until flashing is done.
5. The board then starts with OpenAmber.

An `*.ota.bin` is only for updating a board that already runs OpenAmber. On an empty board always use the `factory.bin` file.

## Build it yourself with ESPHome

If you want to change the firmware, for example to add your own sensors, put the files from the `src` folder of the [OpenAmber repository](https://github.com/Jordi1990/openamber) in your ESPHome configuration folder and build and flash the firmware yourself with ESPHome Builder. Use your board's YAML file as the starting point (for example `openamber-waveshare-display.yaml`).

## Updating and update channel

Once OpenAmber is running, you update from the display: tap **System** in the navigation bar and then **Check for updates**. If there is a new version, you can read the release notes and install it with **Install update**. The board then restarts by itself.

The **Update channel** chooses which versions you are offered:

| Setting | Options | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Update channel** | Stable / Beta | Stable | `Updatekanaal` | `Stable` only offers final releases. `Beta` offers new versions earlier, with a higher chance of bugs; once the final release is out, you get it on the beta channel too. If you switch a beta back to `Stable`, the display offers **Install stable** to go back to the latest stable release. |

New features come to a beta first and only later to a stable release.

Next step: [Connect the hardware](./connect-hardware.html).
