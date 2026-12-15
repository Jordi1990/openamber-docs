---
title: Auxiliary heating
---

# Auxiliary heating

The auxiliary heating settings control when an electric or external backup heater switches on, when the heat pump needs extra capacity at low outside temperatures or during defrost cycles.

::: tip Sync with Home Assistant
All settings below can be changed on the touchscreen and in Home Assistant. Changes take effect immediately and are saved.
:::

## Category: General

![General](/images/instellingen-bijverwarmen-algemeen.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Backup element** | Internal heating element / External backup heating | Internal heating element | `Backup verwarmingsmodus` | Choose between the Amber's built-in electric element or an externally controlled backup heater (e.g. a gas boiler in a hybrid installation). |
| **Boost temperature during defrost** | -15 to 15 °C (step 1) | -3 °C | `Defrost boost buitentemperatuur` | Outside temperature below which the backup heater may switch on right after a defrost cycle, to quickly make up for the cooling of the heating system. |

::: info Backup relay wiring (current software)
OpenAmber switches the internal element through holding register **1109**, and the heating signal (terminal 1, Com/CV) for an external backup through register **1110**. Register **1108** is no longer used: older software versions sent the heating signal there; it is now only switched off at startup. In maintenance mode you can switch the relays by hand with the switches "Backup verwarmingselement (Onderhoud)" and "CV Hybride backup relais (Onderhoud)", which are disabled by default in Home Assistant.
:::

---

## Category: Heating

![Heating](/images/instellingen-bijverwarmen-verwarmen.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Backup degree-minute threshold** | 0 to 600 °C·min (step 5) | 40 °C·min | `Backup element graadminuten` | Degree-minute threshold for switching on the backup heater during space heating. As soon as the cumulative shortfall between setpoint and actual water temperature exceeds this threshold, the backup switches on. A higher value saves electricity; a lower value gives comfort sooner. |
| **Backup element stop delta** | 0.0 to 10.0 °C (step 0.1) | 2.0 °C | `Backup element stop delta` | Temperature margin at which the backup heater switches off again: both the measured supply temperature and the one predicted from the heating rate must reach `setpoint + delta`. At 0.0 the element switches off as soon as the setpoint is (predicted to be) reached. A larger margin gives more heat buffer and fewer switching cycles, but uses more electricity. Available in the beta ([beta channel](./installatie/firmware-flashen.html#updating-and-update-channel)). |
| **Block backup element above outside temperature** | -10 to 30 °C (step 1) | 30 °C | `Backup element blokkeren boven buitentemperatuur` | Above this outside temperature (average Ta over the last hour) the degree minutes do not switch on the backup heater during heating. This keeps the element from stepping in during mild weather, for example after a night setback. The default (30 °C, the maximum) never blocks in practice, so nothing changes until you lower it. Without a valid average, nothing is blocked. |

---

## Category: Hot water

![Hot water](/images/instellingen-bijverwarmen-tapwater.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Min. heating rate** | 0.00 to 5.00 °C/min (step 0.01) | 0.12 °C/min | `Tapwater backup heater min verwarmsnelheid` | Minimum average rise of the tank temperature per minute. If heating is slower than this (e.g. in severe frost), the backup heater may help. |
| **Backup delay** | 0 to 60 min (step 1) | 5 min | `Tapwater backup heater vertraging` | Time the heating rate must stay below the minimum before the backup actually switches on. Prevents switching on too early. |
