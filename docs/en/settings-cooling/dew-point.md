---
title: Dew point
---

# Dew point

On the display: **Settings › Cooling › Dew point**

![Settings › Cooling › Dew point](/images/instellingen/en/cooling_dauwpunt.jpg)

Water colder than the dew point of the room makes moisture condense on floors, pipes and radiators. The dew point protection calculates the dew point from the room temperature and humidity, and keeps the cooling water above it.

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Dew point protection** | On / Off | Off | `Koelen dauwpuntbeveiliging` | Keeps the cooling water above the room dew point. Without a humidity reading there is no cooling while it is on. |
| **Margin above dew point** | 1 to 5 °C (step 0.5) | 2 °C | `Koelen dauwpuntmarge` | The cooling setpoint stays at least this far above the dew point. A larger margin is safer but cools less. |

::: tip
The entity names in Home Assistant are Dutch.
:::

## Setting up the humidity

The humidity comes from the same source as the room temperature, see [Thermostat › General](../settings-thermostat/general.html). That source must therefore also measure humidity:

- **BLE 1 to 3**: a paired Bluetooth sensor measures temperature and humidity.
- **External**: Home Assistant sends both values, see [Room temperature from Home Assistant](../settings-thermostat/general.html#room-temperature-from-home-assistant).
- **Tr**: the wired sensor does not measure humidity. The dew point protection does not work with this source.

## How it works

- **Setpoint**: the cooling setpoint is never lower than dew point + margin, with an internal and an external setpoint. If your own setpoint is higher, that one applies. To cool as cold as is safe, choose a low setpoint.
- **Compressor stops**: if the supply stays below dew point + half the margin for 60 seconds, the compressor stops, also within its minimum run time. This is not an error: cooling starts again once the water is above setpoint + start delta.
- **No humidity reading**: the dew point is then unknown and there is no cooling. The display shows *No humidity reading: cooling blocked*.

::: warning Measure in the right place
The dew point applies to the room where the sensor is. Condensation can still form in a more humid room, such as a bathroom. The protection stops the compressor, not the circulation, and does not replace a certified dew point monitor.
:::

## Values in Home Assistant

| Entity | Meaning |
| :-- | :-- |
| `Effectieve luchtvochtigheid` | Humidity from the chosen source |
| `Dauwpunt ruimte` | Calculated dew point |
| `Koelen minimale aanvoertemperatuur` | Dew point + margin, the lower limit of the cooling setpoint |
| `Koelen geblokkeerd (geen dauwpunt)` | On when the protection is on but there is no humidity reading |
