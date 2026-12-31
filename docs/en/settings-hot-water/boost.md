---
title: Boost
---

# Boost

On the display: **Settings › Hot water › Boost**

![Settings › Hot water › Boost](/images/instellingen/en/dhw_boost.jpg)

A hot water boost heats the tank right away, for example before a long shower. Start a boost with the **Boost** button on the hot water card of the home screen, with the switch on this page or from Home Assistant (`Tapwaterboost`). The button is orange while the boost runs; tap it again to stop the boost.

![Home screen with an active boost](/images/instellingen/en/home_dhw_boost.jpg)

During a boost:

- heating starts right away, also outside the [hot water schedule](./schedule.html) and also when the tank is still above setpoint − restart delta;
- the target is the hot water setpoint plus the **setpoint increase** (a legionella run keeps its own target when that is higher);
- the compressor runs at the **boost power**, but never below the normal power or the [winter power](./winter.html);
- [silent mode](../settings-general/silent-mode.html) does not limit the power.

The boost ends by itself once the tank reaches the boost setpoint, when hot water is switched off, or after 3 hours at most. After that the normal setpoint applies again. After a restart of OpenAmber the boost is off.

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Hot water boost** | On / Off | Off | `Tapwaterboost` | Starts or stops a boost. Turns off by itself when the boost is done. |
| **Setpoint increase** | 0 to 20 °C (step 1) | 5 °C | `Tapwaterboost setpointverhoging` | Degrees above the hot water setpoint during a boost. With 0 °C the boost only heats up to the normal setpoint. |
| **Boost power** | Limited / Very low / Low / Medium / Raised / High / Maximum | Maximum | `Tapwaterboost vermogen` | Compressor power during a boost. When the normal or winter power is higher, that one applies. |
| **Backup heater during boost** | On / Off | Off | `Tapwaterboost met bijverwarming` | Switches the backup heater on as soon as the hot water pump runs, instead of only when heating is too slow. Not when the tank is about to reach the setpoint anyway. |
