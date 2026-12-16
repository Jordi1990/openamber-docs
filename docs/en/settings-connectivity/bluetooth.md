---
title: Bluetooth
---

# Bluetooth

On the display: **Settings › Connectivity › Bluetooth**

![Settings › Connectivity › Bluetooth](/images/instellingen/en/wifi_bluetooth.jpg)

On the display boards OpenAmber can read temperature and humidity sensors over Bluetooth LE: SwitchBot sensors, BTHome sensors and Xiaomi sensors with ATC firmware. You can pair up to three sensors. You can then use a paired sensor as:

- **room temperature** for the internal thermostat, see [Thermostat › General](../settings-thermostat/general.html#room-temperature-source-ble-sensors-or-home-assistant);
- **outdoor humidity** for the OpenAmber defrost, see [Advanced › Defrost](../settings-advanced/defrost.html#openamber-defrost).

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Bluetooth** | On / Off | Off | `Bluetooth` | Turns the Bluetooth receiver on. Only then do the lists of paired and found sensors appear. |
| **Paired sensors** | – | – | `SwitchBot MAC Adres` to `SwitchBot MAC Adres 3` | The sensors in the three pairing slots (BLE 1 to 3), with their last reading. **Unpair** frees a slot again. Home Assistant shows the MAC address per slot. |
| **Sensors found** | – | – | – | Tap **Search** to find sensors nearby. Tap **Pair** next to a found sensor to put it in a free slot. |

::: tip Sensor drops out
If the selected room sensor has not sent a reading for 10 minutes, error **B01 - No reading from BLE room sensor** appears. Check the battery and the range of the sensor.
:::
