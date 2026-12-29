---
title: Power curve
---

# Power curve

On the display: **Settings › Hot water › Power curve**

![Settings › Hot water › Power curve](/images/instellingen/en/dhw_vermogenscurve.jpg)

At low outdoor temperatures, heating hot water takes longer. With the hot water power curve you set the maximum compressor frequency per outdoor temperature: gentle and efficient heating when it is mild, more power when it freezes. It works like the [heating power curve](../settings-heating/power-curve.html): five points, straight lines between them, 1 °C hysteresis. Tap a point to change it.

The curve replaces *Base power*, *Winter power* and the *Winter temperature threshold*. On the first start after the update OpenAmber converts your former settings: the winter power up to and including the threshold, the base power from 1 °C above the threshold. With the defaults that is 72 Hz up to and including 5 °C and 43 Hz from 6 °C (the screenshot).

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Outside temperature** (point 1 to 5) | -25 to 50 °C (step 1) | -10 / 0 / 5 / 6 / 15 °C | `Vermogenscurve tapwater punt 1 buitentemperatuur` to `punt 5` | Outdoor temperature of the point. |
| **Max frequency** (point 1 to 5) | 20 to 90 Hz (step 1) | 72 / 72 / 72 / 43 / 43 Hz | `Vermogenscurve tapwater punt 1 max frequentie` to `punt 5` | Highest compressor frequency at that outdoor temperature. |

[Silent mode](../settings-general/silent-mode.html) still limits hot water as well. The [fixed limit](../settings-heating/power-curve.html#fixed-limit) per outdoor temperature (the orange line) applies to hot water too.
