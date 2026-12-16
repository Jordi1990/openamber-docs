---
title: Protection
---

# Protection

On the display: **Settings › Heating › Protection**

![Settings › Heating › Protection](/images/instellingen/en/heating_beveiliging.jpg)

::: tip Availability
The maximum supply temperature limits and the heating curve shift are in the **beta** firmware, via the [beta channel](../installation/flash-firmware.html#updating-and-update-channel). They are not yet in the stable release 0.9.3.
:::

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Maximum supply temperature zone 1** | 30 to 75 °C (step 1) | 50 °C | `Maximale aanvoertemperatuur zone 1` | Safety limit for the water temperature in zone 1. If the supply temperature (with a mixing valve: Tv1) stays above this limit while heating, OpenAmber stops and shows the error "Zone supply temperature too high". Replaces the earlier 3-way valve check based on temperature. |
| **Maximum supply temperature zone 2** | 30 to 75 °C (step 1) | 50 °C | `Maximale aanvoertemperatuur zone 2` | The same limit for zone 2. |
