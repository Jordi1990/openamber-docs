---
title: Configuration & settings
---

# Configuration and settings

This section describes all settings in the OpenAmber user interface (UI) and how they map to Home Assistant. OpenAmber gives you full control over the behaviour, efficiency and comfort of your Itho Daalderop Amber heat pump.

::: tip Real-time sync with Home Assistant
Every setting you see on the touchscreen is also available as an entity in Home Assistant. Changes sync both ways and are stored in the non-volatile flash memory (NVS) of the ESP32 or directly in the Modbus EEPROM registers of the outdoor unit.
:::

## Overview of the settings pages

![Settings](/images/instellingen/en/overview.jpg)

Each category has an overview page with the tiles on the display, and each tile has its own page with the settings, a screenshot, the defaults and the Home Assistant entities.

The pages follow the tiles under **Settings** on the display. Click a category for its settings with explanations, defaults and Home Assistant entities:

<div class="config-grid">
  <a class="config-card" href="./settings-general.html">
    <h3>⚙️ General</h3>
    <p>System setup, display, analytics, mixing valves zone 1 & 2, sensor calibration, silent mode and flow source (flow sensor or pump curve).</p>
  </a>
  <a class="config-card" href="./settings-thermostat.html">
    <h3>🌡️ Thermostat</h3>
    <p>Internal room thermostat or external demand (wired contact or Home Assistant), setpoints, deadbands, Bluetooth sensors and wireless thermostat.</p>
  </a>
  <a class="config-card" href="./settings-pump.html">
    <h3>🔄 Pump</h3>
    <p>Circulation pump P0, P1 & P2, flush intervals, fixed speeds, dynamic delta-T control with PID and two-stage frost protection.</p>
  </a>
  <a class="config-card" href="./settings-heating.html">
    <h3>🔥 Heating</h3>
    <p>Heating mode, heating curve per zone (5 points), power curve per outdoor temperature, start and stop delta, maximum supply temperature and emergency mode.</p>
  </a>
  <a class="config-card" href="./settings-cooling.html">
    <h3>❄️ Cooling</h3>
    <p>Cooling mode, internal or external cooling setpoint, power curve and start and stop delta.</p>
  </a>
  <a class="config-card" href="./settings-hot-water.html">
    <h3>🚿 Hot water</h3>
    <p>Tank temperature, restart delta, weekly schedule, power curve, defrosting from the hot water tank and legionella prevention.</p>
  </a>
  <a class="config-card" href="./settings-auxiliary-heating.html">
    <h3>🔌 Auxiliary heating</h3>
    <p>Backup heater (internal element or external source), boost after defrost, degree-minute threshold and hot water support.</p>
  </a>
  <a class="config-card" href="./settings-energy-management.html">
    <h3>⚡ Energy management</h3>
    <p>SG Ready (contacts or Home Assistant) and EEBUS for energy management systems: buffer heat on solar surplus, throttle when the grid is congested.</p>
  </a>
  <a class="config-card" href="./settings-connectivity.html">
    <h3>📶 Connectivity</h3>
    <p>WiFi connection of the display and Bluetooth sensors for room temperature and outdoor humidity.</p>
  </a>
  <a class="config-card" href="./settings-advanced.html">
    <h3>🔧 Advanced</h3>
    <p>PID controllers, base plate heater, defrost, compressor, fan and flow monitoring.</p>
  </a>
  <a class="config-card" href="./defrost.html">
    <h3>🧊 Defrost</h3>
    <p>How OpenAmber defrost works, with the adaptive interval and the ice counter with an optional humidity sensor.</p>
  </a>
  <a class="config-card" href="./maintenance.html">
    <h3>🛠️ Maintenance</h3>
    <p>Controlled stop, maintenance mode, deaeration routine and flow calibration with the backup heater.</p>
  </a>
</div>

---

## The table columns

Every settings page has tables with these columns:

| Column | Meaning |
| :-- | :-- |
| **Setting** | The name as it appears on the OpenAmber touchscreen (with the English display language). |
| **Options / range** | The allowed values, the choices, or the numeric range with unit and step size. |
| **Default** | The factory setting or recommended default at commissioning. |
| **Home Assistant entity** | The entity name as Home Assistant shows it (ESPHome integration). If it says *display only*, the setting is not available in Home Assistant. |
| **Description** | What the setting does, how it works and practical advice for tuning your installation. |

::: tip Entity names stay Dutch
The firmware gives its Home Assistant entities Dutch names, whatever display language you choose. That is why the Home Assistant column shows Dutch names, such as *Tapwater aanwezig* for **Hot water present**. Options of select entities in Home Assistant are Dutch as well.
:::

## Entity types in Home Assistant

Home Assistant builds the entity id from the device name and the entity name. With the default device name *OpenAmber*, *Tapwater aanwezig* becomes `switch.openamber_tapwater_aanwezig`. If you gave the device another name, the entity id starts with that name. You can find the exact id in Home Assistant at the entity under **Settings > Devices & services > Entities**.

OpenAmber's entities follow the Home Assistant conventions:

- **`switch.*`**: On/off switches for functions, schedules and components (e.g. *Tapwater aanwezig*).
- **`number.*`**: Numeric settings, offsets, temperatures and PID parameters (e.g. *Tapwater temperatuur setpoint*).
- **`select.*`**: Choice menus with predefined options (e.g. *Verwarmingsmodus*).
- **`datetime.*`**: Times for schedules and windows (e.g. *Tapwater starttijd*).
- **`sensor.*`**: Measurements and real-time states from sensors or calculations.

::: warning Be careful with extreme values
Always change advanced parameters (such as PID control, defrost thresholds and deltas) in small steps, and watch how the system behaves for at least 24 to 48 hours before you make further changes.
:::
