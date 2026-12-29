---
title: Power curve
---

# Power curve

On the display: **Settings › Heating › Power curve**

![Settings › Heating › Power curve](/images/instellingen/en/heating_vermogenscurve.jpg)

The power curve limits the compressor per outdoor temperature. You enter five points, each with an outdoor temperature and a maximum compressor frequency (Hz). That lets the heat pump run at full power when it freezes and quietly, with a higher COP, on mild days. Between two points the limit runs in a straight line from one point to the next; below the first and above the last point the limit stays the same.

The curve replaces the former *Heating power* setting. On the first start after the update OpenAmber fills the curve with the frequency of your former choice (a flat line), so nothing changes until you adjust the curve.

At the top you see the limit that applies at the current outdoor temperature: the lowest of your curve and the fixed limit (the orange line, see [Fixed limit](#fixed-limit)). Tap a point (P1 to P5) to change it:

![Settings › Heating › Power curve › Curve point](/images/instellingen/en/vermogenscurve_punt.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Outside temperature** (point 1 to 5) | -25 to 50 °C (step 1) | -10 / 0 / 7 / 12 / 18 °C | `Vermogenscurve verwarmen punt 1 buitentemperatuur` to `punt 5` | Outdoor temperature of the point. The order does not matter: OpenAmber sorts the points by temperature. |
| **Max frequency** (point 1 to 5) | 20 to 90 Hz (step 1) | 90 Hz | `Vermogenscurve verwarmen punt 1 max frequentie` to `punt 5` | Highest compressor frequency at that outdoor temperature. |

::: tip Home Assistant entity names
The entities keep their Dutch names in Home Assistant: *buitentemperatuur* is outdoor temperature, *max frequentie* is max frequency, *verwarmen* / *koelen* / *tapwater* is heating / cooling / hot water.
:::

## How the limit works

- **From Hz to compressor level:** the compressor runs in 10 levels with fixed frequencies: 20, 28, 36, 43, 55, 63, 72, 79, 85 and 90 Hz (the table OpenAmber writes to the outdoor unit). The limit becomes the highest level that stays within the curve. A curve value of 50 Hz therefore gives level 4 (43 Hz).
- **PID range:** the PID controller spreads its demand over level 1 up to the limit, so the compressor still modulates finely with a low limit.
- **Hysteresis:** the curve only follows the outdoor temperature after a change of 1 °C, so the limit does not jump back and forth.
- **Other limits come first:** the [fixed limit](#fixed-limit) per outdoor temperature, [silent mode](../settings-general/silent-mode.html) and the discharge limiter can limit the compressor further.
- **Defrost and EEBUS:** the recovery after a defrost and the power estimate for EEBUS use the same limit.

::: tip Example
For a well insulated house with underfloor heating: -10 °C 90 Hz, 0 °C 79 Hz, 7 °C 63 Hz, 12 °C 43 Hz, 18 °C 36 Hz (the curve in the screenshot). At 3.5 °C the limit is then 71 Hz, so level 6 (63 Hz).
:::

Hz is not kW: at the same frequency the compressor draws more power the higher the supply temperature. See [Power and efficiency](../power-and-efficiency.html) for the power per model.

## Fixed limit

The curve cannot make the compressor run faster than the fixed limit per outdoor temperature. That limit is the same as in the original software and cannot be changed. If you enter a higher value, the fixed limit applies. Hot water uses the same table as heating.

| Outdoor temperature | Fixed limit |
| :-- | :-- |
| -25 to 12 °C | 90 Hz |
| 12 to 20 °C | 74 Hz |
| 20 to 24 °C | 55 Hz |
| 24 to 28 °C | 43 Hz |
| 28 to 46 °C | 36 Hz |

Outside this range the compressor runs at its lowest level. Around each transition there is a margin of 1 to 2 °C, so the limit does not jump back and forth.
