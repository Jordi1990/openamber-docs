---
title: Power curve
---

# Power curve

On the display: **Settings › Cooling › Power curve**

![Settings › Cooling › Power curve](/images/instellingen/en/cooling_vermogenscurve.jpg)

The cooling power curve limits the compressor per outdoor temperature, for example gentle cooling at 22 °C and more power in a heat wave. It works like the [heating power curve](../settings-heating/power-curve.html): five points, straight lines between them, 1 °C hysteresis. Tap a point to change it.

The curve replaces the former *Cooling power* setting; on the first start after the update the curve gets the frequency of your former choice.

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Outside temperature** (point 1 to 5) | -25 to 50 °C (step 1) | 20 / 25 / 30 / 35 / 40 °C | `Vermogenscurve koelen punt 1 buitentemperatuur` to `punt 5` | Outdoor temperature of the point. |
| **Max frequency** (point 1 to 5) | 20 to 82 Hz (step 1) | 55 Hz | `Vermogenscurve koelen punt 1 max frequentie` to `punt 5` | Highest compressor frequency at that outdoor temperature. |

Cooling uses the outdoor unit's cooling table: 20, 26, 30, 36, 43, 48, 55, 69, 74 and 82 Hz. The default of 55 Hz matches the former *Maximum* setting for cooling (level 7). A limit that is too high can quickly cool below the dew point and cause short cycles; a limit that is too low cools slowly.
