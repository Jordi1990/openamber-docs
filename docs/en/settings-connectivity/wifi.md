---
title: WiFi
---

# WiFi

On the display: **Settings › Connectivity › WiFi**

<div class="screen-grid">

![Settings › Connectivity › WiFi (connected)](/images/instellingen/en/wifi_wifi.jpg)
![Settings › Connectivity › WiFi (not connected)](/images/instellingen/en/wifi_wifi_disconnected.jpg)

</div>

This page shows whether the display is connected to your WiFi network, and lets you choose another network. These settings are only on the display, not in Home Assistant.

## Connected

| Item | Description |
| :-- | :-- |
| **WiFi connection** | Connection status: `Connected` or `Not connected`. |
| **Network (SSID), IP address, MAC address, Signal strength** | Details of the current connection. You need the IP address to open the web interface or to add OpenAmber to Home Assistant. |
| **Disconnect** | Drops the connection and clears the stored network. The display then stays offline until you choose a new network. |

## Not connected

Without a connection the page shows a notice and the fields to choose a network. You can also connect through the display's own network: join the WiFi network **OpenAmber** (password `openamber`) and open `http://192.168.4.1`.

| Item | Description |
| :-- | :-- |
| **Network** | Choose a network from the list. **Search** scans for networks again. If your network is not listed, choose **Manual...**. |
| **Hidden network (SSID)** | Appears with **Manual...**: type the name of a hidden network here. |
| **Password** | The network password. The eye icon shows it. |
| **Connect** | Saves the network and connects. |

See also [First start](../installation/first-start.html) for connecting during installation.
