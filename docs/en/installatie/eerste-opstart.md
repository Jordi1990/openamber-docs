---
title: First start and network connection
---

# First start and network connection

After switching on, OpenAmber starts and begins talking to the indoor and outdoor units.

## Setting up WiFi

On a board with a screen, choose the network on the display: **Settings > Connectivity > WiFi**, tap **Search**, choose your network and enter the password.

Without a screen, or if that is easier: connect your phone or laptop to the WiFi network **OpenAmber** (password `openamber`). A page opens where you choose your own WiFi network; otherwise go to `http://192.168.4.1`.

The P4 board with 7-inch screen can also use a network cable (Ethernet).

## Checking

1. Check that the board is connected to your network. The display shows the IP address under **Connectivity > WiFi**.
2. Optionally add the device to Home Assistant. Home Assistant usually finds it automatically through the ESPHome integration; otherwise add it with the IP address.
3. Check that the indoor and outdoor units are online and that the temperatures are plausible. On the display you see this on the home screen; in Home Assistant on the entities.
4. Look in the logs (ESPHome, or the web interface at the board's IP address) to see whether Modbus communication comes in without errors.

Only continue when this is right: without a stable connection to the heat pump, further setup makes no sense.

Next step: [Basic check](./basiscontrole.html).
