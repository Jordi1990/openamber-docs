---
title: Energy management (SG Ready and EEBUS)
---

# Energy management: SG Ready and EEBUS

OpenAmber can take part in smart energy control. When there is surplus solar power or cheap electricity, the heat pump can hold a higher target temperature and store heat in the floor and the hot water tank. When the grid is congested or electricity is expensive, it can be throttled or blocked. That makes your heat pump ready for dynamic tariffs, home batteries and energy management systems.

There are three ways to control it. All of them end up in the same four SG Ready modes:

| Control | How | For whom |
| :-- | :-- | :-- |
| **SG Ready contacts** | Two volt-free contacts (SGA and SGB) on the indoor unit, for example from an inverter or energy manager | If your equipment has an SG Ready output |
| **Home Assistant** | The select `SG-Ready modus`, for example from an automation on dynamic tariffs | If you automate yourself, without extra wiring. See [example 5](./home-assistant.html#example-5-dynamic-tariffs-with-sg-mode-without-relays) |
| **EEBUS** | An energy management system (CEM), such as [evcc](https://evcc.io) (supported), talks to OpenAmber over the network | If you have an EEBUS energy manager |

On the display these settings are under **Settings > Energy management**, with the tiles **SG Ready** and **EEBUS**.

::: tip Sync with Home Assistant
All settings below can be changed on the touchscreen and in Home Assistant. Changes take effect immediately and are saved.
:::

![Settings › Energy management](/images/instellingen/en/energie.jpg)

## Sections

Tap a tile on the display to open its settings. Each tile has its own page:

- [SG-Ready](./settings-energy-management/sg-ready.html)
- [EEBUS](./settings-energy-management/eebus.html)

---

## The four modes

| Mode | Contacts (SGA / SGB) | What OpenAmber does |
| :-- | :-- | :-- |
| **Normal** (`Normaal`) | open / open | Normal control. |
| **Block** (`Blokkeren`) | closed / open | No heating, cooling or hot water with the compressor. Frost protection keeps working. |
| **Boost** (`Boost`) | open / closed | The target temperature for heating and hot water goes up by the set boost. |
| **Max boost** (`Max boost`) | closed / closed | Like Boost, and the backup heater may also help to reach the raised target temperature. |

The name in brackets is the option of the select in Home Assistant. A mode is active if the contacts *or* the select ask for it.
