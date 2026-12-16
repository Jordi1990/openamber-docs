---
title: EEBUS
---

# EEBUS

On the display: **Settings › Energy management › EEBUS**

![Settings › Energy management › EEBUS](/images/instellingen/en/energie_eebus.jpg)

With EEBUS, OpenAmber talks directly to an energy management system (CEM) on your network, without wiring and without Home Assistant.

::: tip Supported: evcc
OpenAmber works with [evcc](https://evcc.io) as its energy manager. evcc can make the heat pump buffer heat on surplus solar and limit its consumption.
:::

OpenAmber supports these EEBUS use cases:

| Use case | What it does |
| :-- | :-- |
| **MPC** (monitoring of power consumption) | OpenAmber reports the current power and energy use to the CEM. |
| **MDT** (monitoring of DHW temperature) | OpenAmber reports the tank temperature. |
| **OHPCF** (optimization of heat pump compressor function) | The CEM can ask for extra consumption when there is solar surplus. OpenAmber then sets the mode **Boost**. |
| **LPC** (limitation of power consumption, §14a EnWG) | The CEM or grid operator can cut back consumption. OpenAmber then sets the mode **Block**. An intermediate power limit is not supported yet. |

If the connection to the CEM drops, OpenAmber lifts a block by itself after 2 hours.

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Enable EEBUS** | On / Off | Off | `EEBUS ingeschakeld` | Turns EEBUS on. OpenAmber then announces itself on your network with mDNS (`_ship._tcp`), so the CEM can find it. |

## Pairing with an energy manager

1. Turn on **Enable EEBUS**.
2. The **EEBUS** tile shows OpenAmber's **SKI** (Subject Key Identifier). It is also in Home Assistant as the sensor *EEBUS SKI*.
3. Add OpenAmber in your energy manager and enter this SKI there. How exactly is described in your energy manager's manual.
4. Once paired, the display shows the connected energy manager under **Connection with EMS**. **Disconnect** removes the pairing again.

In Home Assistant you can follow the status with the sensors *EEBUS Status*, *EEBUS Verbonden*, *EEBUS EMS*, *EEBUS Laatste actie* and *EEBUS Vermogenslimiet*.
