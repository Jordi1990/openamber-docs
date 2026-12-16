---
title: General
---

# General

On the display: **Settings › Auxiliary heating › General**

![Settings › Auxiliary heating › General](/images/instellingen/en/bijverwarmen_algemeen.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Backup element** | Internal heating element / External backup heating | Internal heating element | `Backup verwarmingsmodus` | Choose between the Amber's built-in electric element or an externally controlled backup heater (e.g. a gas boiler in a hybrid installation). |
| **Boost temperature during defrost** | -15 to 15 °C (step 1) | -3 °C | `Defrost boost buitentemperatuur` | Outside temperature below which the backup heater may switch on right after a defrost cycle, to quickly make up for the cooling of the heating system. |

::: info Backup relay wiring (current software)
OpenAmber switches the internal element through holding register **1109**, and the heating signal (terminal 1, Com/CV) for an external backup through register **1110**. Register **1108** is no longer used: older software versions sent the heating signal there; it is now only switched off at startup. In maintenance mode you can switch the relays by hand with the switches "Backup verwarmingselement (Onderhoud)" and "CV Hybride backup relais (Onderhoud)", which are disabled by default in Home Assistant.
:::
