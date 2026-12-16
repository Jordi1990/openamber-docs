---
title: Defrost
---

# Defrost

On the display: **Settings › Advanced › Defrost**

<div class="screen-grid">

![Settings › Advanced › Defrost (Defrost control: OpenAmber)](/images/instellingen/en/advanced_defrost_oa.jpg)
![Settings › Advanced › Defrost (Defrost control: Outdoor unit)](/images/instellingen/en/advanced_defrost.jpg)

</div>

On the display the defrost settings are under **Advanced > Defrost**, split over five tiles. Which ones you see depends on **Defrost control**:

| Tile | Contents | Visible |
| :-- | :-- | :-- |
| **General** | Defrost control; with OpenAmber also the minimum interval and the source of the outdoor humidity | always |
| **Humidity** | Threshold and Tp limit of the ice counter, current humidity and ice counter | with OpenAmber |
| **Unit start temperatures** | The start temperatures of the outdoor unit itself | with Outdoor unit |
| **End of defrost** | Stop temperature and maximum defrost time of the outdoor unit | with Outdoor unit |
| **Status** | Run time and interval since the last defrost, ice counter, last trigger and defrost duration, plus a button to force a defrost cycle | with OpenAmber |

How OpenAmber defrost works and when a humidity sensor helps is explained on [Defrost](../defrost.html).

## OpenAmber defrost

<div class="screen-grid">

![Settings › Advanced › Defrost › General (OpenAmber)](/images/instellingen/en/advanced_defrost_general_oa.jpg)
![Settings › Advanced › Defrost › Humidity](/images/instellingen/en/advanced_defrost_vocht.jpg)
![Settings › Advanced › Defrost › Status](/images/instellingen/en/advanced_defrost_status.jpg)

</div>

::: tip Availability
OpenAmber defrost and the Humidity and Status tiles are in the **beta** firmware, via the [beta channel](../installation/flash-firmware.html#updating-and-update-channel). They are not yet in the stable release 0.9.3.
:::

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Defrost control** | Outdoor unit / OpenAmber | Outdoor unit | `Defrost controle` | Who decides when to defrost. With `Outdoor unit` (factory default) the outdoor unit does this with its own logic, as before. With `OpenAmber` OpenAmber decides itself and asks the outdoor unit to defrost. Changing it asks for confirmation on the display. OpenAmber sets register 3274 again on every change and after every restart. In Home Assistant the options are called `Buitenunit` and `OpenAmber`. |
| **Minimum interval** | 30 to 120 min (step 5) | 35 min | `Defrost minimaal interval` | Only with OpenAmber: the compressor run time the adaptive interval starts with, and the minimum run time between two defrost cycles. |
| **Outdoor humidity source** | None / BLE 1 / BLE 2 / BLE 3 / External | None | `Luchtvochtigheid buiten bron` | Only with OpenAmber: source of the outdoor humidity for the ice counter. A paired Bluetooth sensor, or `External` for a value from Home Assistant (option `Extern` in Home Assistant). It is on the **General** tile. Only on the screen boards. |
| **Outdoor humidity external** | 0 to 100 % (step 1) | empty | `Luchtvochtigheid buiten extern` | The value for the `External` source. Fill it from Home Assistant with an automation, see [Sensor from Home Assistant](../defrost.html#sensor-from-home-assistant). It is not saved: after a restart it is empty until Home Assistant sends a new value. |
| **Ice counter threshold** | 0 to 300 Pa·h (step 5) | 90 Pa·h | `Defrost drempel ijsteller` | Only with a valid humidity: a defrost cycle starts at this summed ice growth; 0 turns the ice counter off. OpenAmber adjusts the threshold itself after short or long defrost cycles (between −30 and +60 Pa·h around this value); the sensor *Defrost drempel ijsteller actueel* shows the threshold that applies now. |
| **Ice counter Tp limit** | -3.0 to 0.0 °C (step 0.5) | -1.0 °C | `Defrost ijsteller grens Tp` | The ice counter only counts while the evaporator temperature Tp is below this limit. Tp is measured at the coldest point of the evaporator; just below 0 °C a large part of the fins is still above freezing and condensate drains off as water. Lower = only colder evaporators count. |

On the **Status** tile you can force a defrost cycle. That only works while heating with the compressor running, and not within 30 minutes of run time after the previous defrost. If the outdoor unit does not respond to a requested defrost, control stops with the error **TO10 - Defrost start timeout**; it stays until you reset the error.

## Outdoor unit defrost

<div class="screen-grid">

![Settings › Advanced › Defrost › General (outdoor unit)](/images/instellingen/en/advanced_defrost_general.jpg)
![Settings › Advanced › Defrost › Unit start temperatures](/images/instellingen/en/advanced_defrost_start_temps.jpg)
![Settings › Advanced › Defrost › End of defrost](/images/instellingen/en/advanced_defrost_end.jpg)

</div>

The outdoor unit uses these values when it decides on its own when to defrost (Defrost control = `Outdoor unit`). They are written directly to the holding registers of the outdoor unit.

::: warning Experimental and not permanent
Changes are not saved in the outdoor unit: after a power cut of the outdoor unit they are back at the default. The entities are disabled by default in Home Assistant (`disabled_by_default`). Enable them under **Settings → Entities** (show disabled entities) to use them.
:::

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Defrost start temperature 1** | -15 to 5 °C (step 1) | -3 °C *(27 raw)* | `EEPROM defrost starttemperatuur` | Evaporator temperature below which the outdoor unit defrosts at an outside temperature of 3 °C and up (register 3276, raw value = T + 30). |
| **Defrost start temperature 2** | -15 to 0 °C (step 1) | -3 °C *(27 raw)* | `EEPROM defrost starttemperatuur 2` | The same at an outside temperature of -3 to 3 °C (register 3336). |
| **Defrost start temperature 3** | -15 to 0 °C (step 1) | -5 °C *(25 raw)* | `EEPROM defrost starttemperatuur 3` | The same at an outside temperature of -10 to -3 °C (register 3337). |
| **Defrost start temperature 4** | -15 to 0 °C (step 1) | -12 °C *(18 raw)* | `EEPROM defrost starttemperatuur 4` | The same at an outside temperature below -10 °C (register 3338). |
| **Defrost exit temperature** | 0 to 25 °C (step 1) | 17 °C *(47 raw)* | `EEPROM defrost stoptemperatuur` | Temperature of the outdoor heat exchanger at which the defrost cycle counts as complete and the four-way valve switches back to heating (register 3277, raw value = T + 30). |
| **Maximum defrost time** | 1 to 30 min (step 1) | 8 min | `EEPROM maximale ontdooitijd` | Maximum duration of a defrost cycle (register 3278). |
