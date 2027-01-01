---
title: Energy meter
---

# Energy meter

On the display: **Settings › Connectivity › Energy meter**

![Settings › Connectivity › Energy meter](/images/instellingen/en/wifi_power_meter.jpg)

By default OpenAmber estimates the heat pump's power use from the voltage and current of the outdoor unit, plus the pump and the heating elements. If you have an energy meter on the heat pump's circuit, OpenAmber can read it over your network. The power use (**Stroomverbruik**), the COP and the energy totals are then exact. After pairing, choose the meter as **Power source** under [General › Measurement sources](../settings-general/measurement-sources.html#choosing-the-power-source).

OpenAmber reads the meter locally every 5 seconds, without a cloud. These meters are supported:

| Type | Examples | Requirement |
| :-- | :-- | :-- |
| **Shelly Gen2+** | Shelly Pro 3EM, 3EM-63 Gen3, Pro EM, EM Gen3, PM Mini, Plus 1PM | No password set on the Shelly |
| **Shelly Gen1** | Shelly 3EM, EM, 1PM, Plug S | No password set on the Shelly |
| **HomeWizard** | kWh meter (1 and 3 phase), P1 meter, Energy Socket | **Local API** turned on in the HomeWizard Energy app |

For Shelly, the search on the display lists energy meters only: the EM models and the PM Mini. Dimmers, relays and plugs are left out. You can still use a relay or plug with power metering (such as Plus 1PM or Plug S) by entering its type and IP address in Home Assistant.

::: tip Measure the heat pump, not the whole house
A P1 meter or a meter on the main supply measures the whole house. Only use a meter that measures the heat pump's circuit as power source, otherwise the COP and energy totals are wrong.
:::

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Paired meter** | – | – | `Energiemeter type`, `Energiemeter adres` | The paired meter with its type, IP address and last reading. **Unpair** removes the meter; if it was the power source, that goes back to `Estimated`. You can also set a meter from Home Assistant: choose the type and enter the IP address (optionally with `:port`). |
| **Meters found** | – | – | – | When the page opens and with **Search**, OpenAmber looks for meters on your network for 10 seconds (mDNS) and shows up to three (two when a meter is already paired), so the page needs no scrolling. Tap **Pair** next to a meter found. A new meter replaces the previous one. |

OpenAmber always uses the total of all phases or channels of the meter, so do not connect other circuits to it. Only for the [flow calibration](../maintenance.html#power-of-the-element) do you choose a channel: that of the backup heater.

::: tip Without a display
On a board without a display (Leejow) the energy meter works too: set `Energiemeter type` and `Energiemeter adres` in Home Assistant and choose the meter with `Vermogensbron`. Searching only works on the display.
:::

Home Assistant shows the reading in the sensor `Energiemeter vermogen`.

::: tip Dutch entity names
The Home Assistant entities keep their Dutch names in every display language, so automations keep working when you change the language.
:::

## Meter status

| Message | Meaning |
| :-- | :-- |
| **… W · …s ago** | The meter gives a current reading. |
| **Waiting for first reading** | The meter was just paired or OpenAmber just started. |
| **Not reachable** | The meter has not answered for a minute. OpenAmber then uses the estimate until the meter answers again. If a meter paired on the display gets another IP address, OpenAmber finds it again by its name. |
| **Meter asks for a password** | A password is set on the Shelly. Turn it off in the Shelly app or on the Shelly's web page. |
| **No power in the answer** | The answer does not match the chosen type, or a phase or channel of the meter gives no value. |

::: tip Meter not found?
The meter must be on the same network as the display. If the search does not find it (some routers block mDNS), set it in Home Assistant with `Energiemeter type` and `Energiemeter adres`. A meter that only Home Assistant knows can be passed on with the source `External`, see [Power from Home Assistant](../settings-general/measurement-sources.html#power-from-home-assistant).
:::
