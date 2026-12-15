---
title: Power and efficiency
---

# Power and efficiency

This page shows the minimum and maximum power and the efficiency (COP and EER) of the Amber 65, 95 and 120 for heating and cooling. The same charts are in the appendix of the Itho manual. The lower minimum power you get with OpenAmber has been added here.

## Lower minimum power with OpenAmber

The compressor of the outdoor unit runs in ten levels, each with its own frequency. In the original frequency table the lowest level is 36 Hz for heating and 30 Hz for cooling. OpenAmber sets the lowest level to 20 Hz in both cases. The heat pump can therefore modulate down further. In spring and autumn, when the house needs little heat, it can keep running longer instead of switching on and off all the time (short cycling).

::: warning Only with outdoor unit optimisations
OpenAmber only writes its own frequency table to the outdoor unit if **Outdoor unit optimisations** is on (see [Advanced > Compressor](./configuratie-geavanceerd.html#category-compressor)). This setting is on by default. If you turn it off, the original frequencies and the original minimum power apply. For HP-S outdoor units OpenAmber always skips the table.
:::

### How to read the charts

- **Solid blue line:** power or efficiency at the maximum compressor frequency.
- **Dotted blue line:** power or efficiency at the minimum frequency of the original software.
- **Dotted orange line:** estimated minimum power with OpenAmber (20 Hz).
- The blue area is the modulation range of the original software. The orange area is what OpenAmber adds at the bottom.

Move the mouse over a chart to see the values. Below each chart you can expand the table with the values.

### Where the data comes from

- **Original (blue):** taken from the appendix *Vermogen en rendement* (power and efficiency) of the Itho manual for the Amber. The values were read exactly from the lines of the charts in the PDF, for heating at a supply temperature of 35 and 55 °C and for cooling at 18 °C.
- **OpenAmber (orange):** an estimate. The power of a compressor is roughly proportional to its frequency. The minimum of the original software was therefore multiplied by 20/36 for heating (about 45 % lower) and by 20/30 for cooling (about 33 % lower). At a low frequency a compressor often delivers a bit less than proportional in practice, so the real minimum may differ slightly.
- **COP and EER:** only the Itho data is shown here. There are no measurements for 20 Hz, so there is no estimate of the efficiency.

::: tip Why 36 Hz?
36 Hz is the lowest level in the default EEPROM table of the outdoor unit (register 3012). With newer outdoor unit firmware the original table may also start at 30 Hz. The difference with OpenAmber is then smaller.
:::

## Charts per model

Expand the model of your heat pump.

::: details Amber 65

<TabelGrafiek titel="Amber 65: heating power at 35 °C supply" xlabel="Outside temperature (°C)" ylabel="Power (kW)" kleuren="1,1,2" streep="2,3" vlak="1-2,2-3">

| Outside temperature (°C) | Maximum (90 Hz) | Minimum original (36 Hz) | Minimum OpenAmber (20 Hz, estimate) |
| --: | --: | --: | --: |
| -10 | 3.3 | 1.3 | 0.7 |
| -8 | 3.6 | 1.4 | 0.8 |
| -6 | 3.9 | 1.5 | 0.8 |
| -4 | 4.2 | 1.6 | 0.9 |
| -2 | 4.5 | 1.7 | 1.0 |
| 0 | 4.8 | 1.9 | 1.0 |
| 2 | 5.1 | 2.0 | 1.1 |
| 4 | 5.7 | 2.1 | 1.1 |
| 6 | 6.3 | 2.1 | 1.2 |
| 8 | 6.8 | 2.2 | 1.2 |
| 10 | 7.0 | 2.4 | 1.3 |
| 12 | 7.2 | 2.6 | 1.4 |

</TabelGrafiek>

<TabelGrafiek titel="Amber 65: heating power at 55 °C supply" xlabel="Outside temperature (°C)" ylabel="Power (kW)" kleuren="1,1,2" streep="2,3" vlak="1-2,2-3">

| Outside temperature (°C) | Maximum (90 Hz) | Minimum original (36 Hz) | Minimum OpenAmber (20 Hz, estimate) |
| --: | --: | --: | --: |
| -10 | 2.7 | 1.1 | 0.6 |
| -8 | 3.1 | 1.1 | 0.6 |
| -6 | 3.6 | 1.3 | 0.7 |
| -4 | 4.0 | 1.5 | 0.8 |
| -2 | 4.4 | 1.6 | 0.9 |
| 0 | 4.8 | 1.7 | 0.9 |
| 2 | 5.2 | 1.8 | 1.0 |
| 4 | 5.6 | 1.9 | 1.0 |
| 6 | 6.0 | 2.0 | 1.1 |
| 8 | 6.3 | 2.1 | 1.2 |
| 10 | 6.4 | 2.2 | 1.2 |
| 12 | 6.6 | 2.3 | 1.3 |

</TabelGrafiek>

<TabelGrafiek titel="Amber 65: cooling power at 18 °C supply" xlabel="Outside temperature (°C)" ylabel="Power (kW)" kleuren="1,1,2" streep="2,3" vlak="1-2,2-3">

| Outside temperature (°C) | Maximum | Minimum original (30 Hz) | Minimum OpenAmber (20 Hz, estimate) |
| --: | --: | --: | --: |
| 20 | 7.0 | 2.4 | 1.6 |
| 22 | 6.9 | 2.4 | 1.6 |
| 24 | 6.8 | 2.3 | 1.5 |
| 26 | 6.6 | 2.3 | 1.5 |
| 28 | 6.5 | 2.2 | 1.5 |
| 30 | 6.4 | 2.2 | 1.4 |
| 32 | 6.3 | 2.1 | 1.4 |
| 34 | 6.2 | 2.0 | 1.4 |

</TabelGrafiek>

<TabelGrafiek titel="Amber 65: heating COP at 35 °C supply" xlabel="Outside temperature (°C)" ylabel="COP" kleuren="1,1" streep="2">

| Outside temperature (°C) | COP at maximum frequency (original) | COP at minimum frequency (original) |
| --: | --: | --: |
| -10 | 2.36 | 2.77 |
| -8 | 2.54 | 2.97 |
| -6 | 2.73 | 3.16 |
| -4 | 2.93 | 3.34 |
| -2 | 3.13 | 3.51 |
| 0 | 3.33 | 3.69 |
| 2 | 3.53 | 3.87 |
| 4 | 3.98 | 4.28 |
| 6 | 4.43 | 4.68 |
| 8 | 4.78 | 5.03 |
| 10 | 5.03 | 5.31 |
| 12 | 5.29 | 5.60 |

</TabelGrafiek>

<TabelGrafiek titel="Amber 65: heating COP at 55 °C supply" xlabel="Outside temperature (°C)" ylabel="COP" kleuren="1,1" streep="2">

| Outside temperature (°C) | COP at maximum frequency (original) | COP at minimum frequency (original) |
| --: | --: | --: |
| -10 | 1.59 | 1.95 |
| -8 | 1.82 | 1.98 |
| -6 | 2.02 | 2.09 |
| -4 | 2.21 | 2.28 |
| -2 | 2.39 | 2.46 |
| 0 | 2.57 | 2.65 |
| 2 | 2.75 | 2.83 |
| 4 | 2.93 | 3.02 |
| 6 | 3.11 | 3.21 |
| 8 | 3.22 | 3.32 |
| 10 | 3.26 | 3.36 |
| 12 | 3.30 | 3.40 |

</TabelGrafiek>

<TabelGrafiek titel="Amber 65: cooling EER at 18 °C supply" xlabel="Outside temperature (°C)" ylabel="EER" kleuren="1,1" streep="2">

| Outside temperature (°C) | EER at maximum frequency (original) | EER at minimum frequency (original) |
| --: | --: | --: |
| 20 | 9.54 | 5.13 |
| 22 | 9.32 | 5.06 |
| 24 | 9.11 | 4.99 |
| 26 | 8.90 | 4.92 |
| 28 | 8.69 | 4.84 |
| 30 | 8.48 | 4.78 |
| 32 | 8.27 | 4.71 |
| 34 | 8.06 | 4.64 |

</TabelGrafiek>

:::

::: details Amber 95

<TabelGrafiek titel="Amber 95: heating power at 35 °C supply" xlabel="Outside temperature (°C)" ylabel="Power (kW)" kleuren="1,1,2" streep="2,3" vlak="1-2,2-3">

| Outside temperature (°C) | Maximum (90 Hz) | Minimum original (36 Hz) | Minimum OpenAmber (20 Hz, estimate) |
| --: | --: | --: | --: |
| -10 | 5.4 | 1.9 | 1.1 |
| -8 | 5.5 | 2.1 | 1.1 |
| -6 | 5.6 | 2.2 | 1.2 |
| -4 | 5.9 | 2.3 | 1.3 |
| -2 | 6.3 | 2.5 | 1.4 |
| 0 | 6.6 | 2.6 | 1.5 |
| 2 | 6.9 | 2.8 | 1.5 |
| 4 | 8.0 | 2.9 | 1.6 |
| 6 | 9.1 | 3.1 | 1.7 |
| 8 | 9.7 | 3.2 | 1.8 |
| 10 | 9.9 | 3.3 | 1.8 |
| 12 | 10.1 | 3.4 | 1.9 |

</TabelGrafiek>

<TabelGrafiek titel="Amber 95: heating power at 55 °C supply" xlabel="Outside temperature (°C)" ylabel="Power (kW)" kleuren="1,1,2" streep="2,3" vlak="1-2,2-3">

| Outside temperature (°C) | Maximum (90 Hz) | Minimum original (36 Hz) | Minimum OpenAmber (20 Hz, estimate) |
| --: | --: | --: | --: |
| -10 | 4.9 | 1.8 | 1.0 |
| -8 | 5.4 | 1.9 | 1.0 |
| -6 | 5.9 | 2.0 | 1.1 |
| -4 | 6.3 | 2.1 | 1.2 |
| -2 | 6.8 | 2.2 | 1.2 |
| 0 | 7.3 | 2.4 | 1.3 |
| 2 | 7.7 | 2.5 | 1.4 |
| 4 | 8.2 | 2.6 | 1.5 |
| 6 | 8.7 | 2.8 | 1.5 |
| 8 | 9.1 | 2.9 | 1.6 |
| 10 | 9.4 | 3.1 | 1.7 |
| 12 | 9.8 | 3.3 | 1.8 |

</TabelGrafiek>

<TabelGrafiek titel="Amber 95: cooling power at 18 °C supply" xlabel="Outside temperature (°C)" ylabel="Power (kW)" kleuren="1,1,2" streep="2,3" vlak="1-2,2-3">

| Outside temperature (°C) | Maximum | Minimum original (30 Hz) | Minimum OpenAmber (20 Hz, estimate) |
| --: | --: | --: | --: |
| 20 | 8.7 | 4.0 | 2.7 |
| 22 | 8.5 | 3.9 | 2.6 |
| 24 | 8.4 | 3.8 | 2.6 |
| 26 | 8.2 | 3.7 | 2.5 |
| 28 | 8.1 | 3.6 | 2.4 |
| 30 | 8.0 | 3.6 | 2.4 |
| 32 | 7.8 | 3.5 | 2.3 |
| 34 | 7.7 | 3.4 | 2.3 |

</TabelGrafiek>

<TabelGrafiek titel="Amber 95: heating COP at 35 °C supply" xlabel="Outside temperature (°C)" ylabel="COP" kleuren="1,1" streep="2">

| Outside temperature (°C) | COP at maximum frequency (original) | COP at minimum frequency (original) |
| --: | --: | --: |
| -10 | 2.63 | 3.10 |
| -8 | 2.76 | 3.29 |
| -6 | 2.90 | 3.49 |
| -4 | 3.04 | 3.72 |
| -2 | 3.17 | 3.95 |
| 0 | 3.31 | 4.17 |
| 2 | 3.45 | 4.39 |
| 4 | 3.89 | 4.62 |
| 6 | 4.33 | 4.85 |
| 8 | 4.68 | 5.09 |
| 10 | 4.94 | 5.34 |
| 12 | 5.20 | 5.60 |

</TabelGrafiek>

<TabelGrafiek titel="Amber 95: heating COP at 55 °C supply" xlabel="Outside temperature (°C)" ylabel="COP" kleuren="1,1" streep="2">

| Outside temperature (°C) | COP at maximum frequency (original) | COP at minimum frequency (original) |
| --: | --: | --: |
| -10 | 1.96 | 2.17 |
| -8 | 2.09 | 2.25 |
| -6 | 2.23 | 2.37 |
| -4 | 2.37 | 2.49 |
| -2 | 2.52 | 2.62 |
| 0 | 2.66 | 2.75 |
| 2 | 2.81 | 2.88 |
| 4 | 2.95 | 3.00 |
| 6 | 3.10 | 3.13 |
| 8 | 3.26 | 3.20 |
| 10 | 3.43 | 3.20 |
| 12 | 3.60 | 3.20 |

</TabelGrafiek>

<TabelGrafiek titel="Amber 95: cooling EER at 18 °C supply" xlabel="Outside temperature (°C)" ylabel="EER" kleuren="1,1" streep="2">

| Outside temperature (°C) | EER at maximum frequency (original) | EER at minimum frequency (original) |
| --: | --: | --: |
| 20 | 9.53 | 5.13 |
| 22 | 9.32 | 5.05 |
| 24 | 9.11 | 4.98 |
| 26 | 8.89 | 4.91 |
| 28 | 8.68 | 4.84 |
| 30 | 8.47 | 4.78 |
| 32 | 8.26 | 4.71 |
| 34 | 8.05 | 4.64 |

</TabelGrafiek>

:::

::: details Amber 120

<TabelGrafiek titel="Amber 120: heating power at 35 °C supply" xlabel="Outside temperature (°C)" ylabel="Power (kW)" kleuren="1,1,2" streep="2,3" vlak="1-2,2-3">

| Outside temperature (°C) | Maximum (90 Hz) | Minimum original (36 Hz) | Minimum OpenAmber (20 Hz, estimate) |
| --: | --: | --: | --: |
| -10 | 7.2 | 2.4 | 1.3 |
| -8 | 7.5 | 2.6 | 1.4 |
| -6 | 7.7 | 2.7 | 1.5 |
| -4 | 8.0 | 2.9 | 1.6 |
| -2 | 8.2 | 3.1 | 1.7 |
| 0 | 8.5 | 3.3 | 1.8 |
| 2 | 8.7 | 3.5 | 2.0 |
| 4 | 10.0 | 3.7 | 2.1 |
| 6 | 11.2 | 3.9 | 2.2 |
| 8 | 11.9 | 4.2 | 2.3 |
| 10 | 12.0 | 4.4 | 2.4 |
| 12 | 12.1 | 4.6 | 2.6 |

</TabelGrafiek>

<TabelGrafiek titel="Amber 120: heating power at 55 °C supply" xlabel="Outside temperature (°C)" ylabel="Power (kW)" kleuren="1,1,2" streep="2,3" vlak="1-2,2-3">

| Outside temperature (°C) | Maximum (90 Hz) | Minimum original (36 Hz) | Minimum OpenAmber (20 Hz, estimate) |
| --: | --: | --: | --: |
| -10 | 6.8 | 2.2 | 1.2 |
| -8 | 7.2 | 2.4 | 1.3 |
| -6 | 7.7 | 2.5 | 1.4 |
| -4 | 8.2 | 2.7 | 1.5 |
| -2 | 8.7 | 2.9 | 1.6 |
| 0 | 9.2 | 3.1 | 1.7 |
| 2 | 9.7 | 3.2 | 1.8 |
| 4 | 10.2 | 3.4 | 1.9 |
| 6 | 10.7 | 3.6 | 2.0 |
| 8 | 11.0 | 3.8 | 2.1 |
| 10 | 11.1 | 4.0 | 2.2 |
| 12 | 11.1 | 4.2 | 2.4 |

</TabelGrafiek>

<TabelGrafiek titel="Amber 120: cooling power at 18 °C supply" xlabel="Outside temperature (°C)" ylabel="Power (kW)" kleuren="1,1,2" streep="2,3" vlak="1-2,2-3">

| Outside temperature (°C) | Maximum | Minimum original (30 Hz) | Minimum OpenAmber (20 Hz, estimate) |
| --: | --: | --: | --: |
| 20 | 11.8 | 5.0 | 3.3 |
| 22 | 11.6 | 4.9 | 3.3 |
| 24 | 11.4 | 4.8 | 3.2 |
| 26 | 11.2 | 4.7 | 3.1 |
| 28 | 11.1 | 4.6 | 3.0 |
| 30 | 10.9 | 4.5 | 3.0 |
| 32 | 10.7 | 4.3 | 2.9 |
| 34 | 10.5 | 4.2 | 2.8 |

</TabelGrafiek>

<TabelGrafiek titel="Amber 120: heating COP at 35 °C supply" xlabel="Outside temperature (°C)" ylabel="COP" kleuren="1,1" streep="2">

| Outside temperature (°C) | COP at maximum frequency (original) | COP at minimum frequency (original) |
| --: | --: | --: |
| -10 | 2.64 | 2.62 |
| -8 | 2.73 | 2.71 |
| -6 | 2.82 | 2.87 |
| -4 | 2.91 | 3.08 |
| -2 | 3.00 | 3.30 |
| 0 | 3.09 | 3.51 |
| 2 | 3.17 | 3.73 |
| 4 | 3.52 | 4.14 |
| 6 | 3.87 | 4.56 |
| 8 | 4.27 | 4.75 |
| 10 | 4.72 | 4.72 |
| 12 | 5.17 | 4.68 |

</TabelGrafiek>

<TabelGrafiek titel="Amber 120: heating COP at 55 °C supply" xlabel="Outside temperature (°C)" ylabel="COP" kleuren="1,1" streep="2">

| Outside temperature (°C) | COP at maximum frequency (original) | COP at minimum frequency (original) |
| --: | --: | --: |
| -10 | 2.03 | 1.91 |
| -8 | 2.14 | 1.98 |
| -6 | 2.29 | 2.09 |
| -4 | 2.44 | 2.23 |
| -2 | 2.58 | 2.37 |
| 0 | 2.74 | 2.51 |
| 2 | 2.90 | 2.65 |
| 4 | 3.05 | 2.79 |
| 6 | 3.20 | 2.93 |
| 8 | 3.25 | 3.03 |
| 10 | 3.20 | 3.09 |
| 12 | 3.15 | 3.15 |

</TabelGrafiek>

<TabelGrafiek titel="Amber 120: cooling EER at 18 °C supply" xlabel="Outside temperature (°C)" ylabel="EER" kleuren="1,1" streep="2">

| Outside temperature (°C) | EER at maximum frequency (original) | EER at minimum frequency (original) |
| --: | --: | --: |
| 20 | 9.29 | 3.85 |
| 22 | 9.08 | 3.80 |
| 24 | 8.88 | 3.74 |
| 26 | 8.67 | 3.69 |
| 28 | 8.46 | 3.63 |
| 30 | 8.26 | 3.59 |
| 32 | 8.05 | 3.53 |
| 34 | 7.85 | 3.48 |

</TabelGrafiek>

:::

