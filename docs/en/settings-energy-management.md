---
title: Energy management (SG Ready and EEBUS)
---

# Energy management: SG Ready and EEBUS

OpenAmber can take part in smart energy control. When there is surplus solar power or cheap electricity, the heat pump can hold a higher target temperature and store heat in the floor and the hot water tank. When the grid is congested or electricity is expensive, it can be throttled or blocked. That makes your heat pump ready for dynamic tariffs, home batteries and energy management systems.

There are three ways to control it. All of them end up in the same four SG Ready modes:

| Control | How | For whom |
| :-- | :-- | :-- |
| **SG Ready contacts** | Two volt-free contacts (SGA and SGB) on the indoor unit, for example from an inverter or energy manager | If your equipment has an SG Ready output |
| **Home Assistant** | The select `SG-Ready modus`, for example from an automation on dynamic tariffs | If you automate yourself, without extra wiring. See [example 3](./home-assistant.html#example-3-dynamic-tariffs-with-sg-mode-without-relays) |
| **EEBUS** | An energy management system (CEM), such as evcc, talks to OpenAmber over the network | If you have an EEBUS energy manager |

On the display these settings are under **Settings > Energy management**, with the subtabs **SG Ready** and **EEBUS**.

::: tip Sync with Home Assistant
All settings below can be changed on the touchscreen and in Home Assistant. Changes take effect immediately and are saved.
:::

## The four modes

| Mode | Contacts (SGA / SGB) | What OpenAmber does |
| :-- | :-- | :-- |
| **Normal** (`Normaal`) | open / open | Normal control. |
| **Block** (`Blokkeren`) | closed / open | No heating, cooling or hot water with the compressor. Frost protection keeps working. |
| **Boost** (`Boost`) | open / closed | The target temperature for heating and hot water goes up by the set boost. |
| **Max boost** (`Max boost`) | closed / closed | Like Boost, and the backup heater may also help to reach the raised target temperature. |

The name in brackets is the option of the select in Home Assistant. A mode is active if the contacts *or* the select ask for it.

## Category: SG Ready

![SmartGrid](/images/instellingen-smartgrid.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Heating boost (°C)** | 0 to 10 °C (step 1) | 5 °C | `SG-Ready verwarmingsboost setpoint` | Extra increase of the supply temperature on top of the heating curve or manual setpoint in Boost and Max boost. This charges the floor as a heat buffer. Limit the boost to keep the house from overheating. |
| **Hot water boost (°C)** | 0 to 25 °C (step 1) | 5 °C | `SG-Ready tapwaterboost setpoint` | Extra increase of the tank temperature on top of the normal hot water setpoint in Boost and Max boost. The tank charges further with cheap electricity, so no expensive electricity is needed later in the day. |
| **SG Ready mode** | Normal / Block / Boost / Max boost | Normal | `SG-Ready modus` | Selects the mode from software, next to the contacts. Not on the touchscreen: you set it from Home Assistant, the web interface or EEBUS. It is not saved: after a restart it is back at `Normaal`. |

---

## Category: EEBUS

With EEBUS, OpenAmber talks directly to an energy management system (CEM) on your network, without wiring and without Home Assistant. OpenAmber supports these EEBUS use cases:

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

### Pairing with an energy manager

1. Turn on **Enable EEBUS**.
2. The **EEBUS** subtab shows OpenAmber's **SKI** (Subject Key Identifier). It is also in Home Assistant as the sensor *EEBUS SKI*.
3. Add OpenAmber in your energy manager and enter this SKI there. How exactly is described in your energy manager's manual.
4. Once paired, the display shows the connected energy manager under **Connection with EMS**. **Disconnect** removes the pairing again.

In Home Assistant you can follow the status with the sensors *EEBUS Status*, *EEBUS Verbonden*, *EEBUS EMS*, *EEBUS Laatste actie* and *EEBUS Vermogenslimiet*.
