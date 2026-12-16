---
title: External thermostat
---

# External thermostat

On the display: **Settings › Thermostat › External thermostat**

![Settings › Thermostat › External thermostat](/images/instellingen/en/thermostat_extern.jpg)

## External thermostat

If **Thermostat source** is `External`, the heating or cooling demand comes from outside OpenAmber: from a wired room thermostat on the inputs of the indoor unit, or from Home Assistant through the switches below. A demand from the contact *or* from the switch is enough.

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Switch-off delay (external signal)** | 0 to 60 min (step 5) | 0 min | `Uitschakelvertraging externe thermostaat` | Delay before the heating/cooling demand of a wired thermostat is reset after the signal drops. Prevents switching with a thermostat that briefly drops the contact. It is on the **External thermostat** tile. |
| **External heat demand** | On / Off | Off | `Externe warmtevraag` | Heat demand from Home Assistant or another external control, for zone 1. Only in Home Assistant, not on the display. Keeps its state after a restart. |
| **External heat demand zone 2** | On / Off | Off | `Externe warmtevraag Zone 2` | The same for zone 2. |
| **External cool demand** | On / Off | Off | `Externe koudevraag` | Cooling demand from Home Assistant. Cooling only happens if [Cooling allowed](../settings-cooling/general.html) is on. |

## Wireless thermostat (ESP-NOW)

Besides the wired connection, OpenAmber can talk wirelessly to an OpenAmber thermostat over ESP-NOW: temperatures, setpoints and mode are shared, and setpoint and mode commands from the thermostat are carried out. Traffic is encrypted and uses rolling codes against replay.

::: warning Disabled by default in Home Assistant
The entities below are disabled by default in Home Assistant (`disabled_by_default`). Enable them under **Settings → Entities** (show disabled entities), or use the switch on the display under **Thermostat > External thermostat**.
:::

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Wireless thermostat** | On / Off | Off | `Draadloze thermostaat` | Turns on the ESP-NOW thermostat link (External thermostat tile). The first time, OpenAmber generates a 6-digit pairing code that you enter on the thermostat. Only works when **Thermostat source** is `Internal`. |
| **Pairing code** | - | - | `Thermostaat koppelcode` | The generated pairing code, shown below the switch on the display and as a text sensor. |
| **New pairing code** | Button | - | `Thermostaat nieuwe koppelcode` | Generates a new pairing code; the thermostat then has to be paired again. |
