---
title: Silent mode
---

# Silent mode

On the display: **Settings › General › Silent mode**

![Settings › General › Silent mode](/images/instellingen/en/general_stiltemodus.jpg)

Silent mode limits the maximum compressor power during a set time window, for example at night when the outdoor unit would disturb you or your neighbours.

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Silent mode active** | On / Off | Off | `Stille modus` | Turns silent mode on. The limit only applies inside the time window below; outside it the heat pump runs without an extra limit. |
| **Start time / End time** | Time | 23:00 / 07:00 | `Stille modus starttijd` / `Stille modus eindtijd` | Time window of silent mode. The window may run past midnight (e.g. 22:00 - 06:00). |
| **Silent mode power** | Limited / Very low / Low / Medium / Raised / High / Maximum | Medium | `Stille modus vermogen` | Maximum compressor level while silent mode is active. Heating, hot water and cooling stay within this limit; a lower level makes the unit quieter at the cost of available power. |
