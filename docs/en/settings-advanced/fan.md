---
title: Fan
---

# Fan

On the display: **Settings › Advanced › Fan**

<div class="screen-grid">

![Settings › Advanced › Fan](/images/instellingen/en/advanced_fan.jpg)
![Settings › Advanced › Fan › Heating: outside temp.](/images/instellingen/en/advanced_fan_heat_ta.jpg)
![Settings › Advanced › Fan › Heating: compressor](/images/instellingen/en/advanced_fan_heat_hz.jpg)
![Settings › Advanced › Fan › Cooling: outside temp.](/images/instellingen/en/advanced_fan_cool_ta.jpg)
![Settings › Advanced › Fan › Cooling: compressor](/images/instellingen/en/advanced_fan_cool_hz.jpg)

</div>

These settings change the fan speed of the outdoor unit. The outdoor unit picks the lowest of two ceilings: one based on the outside temperature and one based on the compressor level (F1 to F10). On the display they are under **Advanced > Fan**, split over four tiles (heating and cooling, each by outside temperature and by compressor level).

::: warning Experimental and not permanent
The values are written directly to the outdoor unit (registers 3301 to 3328), but not saved: after a power cut of the outdoor unit they are back at the default. In Home Assistant these entities are disabled by default.
:::

| Setting | Range | Register | Home Assistant entity |
| :-- | :-- | :-- | :-- |
| **Heating: Ta from 17 °C** | 300 to 900 rpm (step 10) | 3301 | `EEPROM fan verwarmen Ta vanaf 17°C` |
| **Heating: Ta 11-17 °C** | 300 to 900 rpm (step 10) | 3304 | `EEPROM fan verwarmen Ta 11-17°C` |
| **Heating: Ta below 11 °C, or compressor from F7** | 300 to 900 rpm (step 10) | 3306 | `EEPROM fan verwarmen Ta onder 11°C of compressor vanaf F7` |
| **Heating: compressor below F4** | 300 to 900 rpm (step 10) | 3303 | `EEPROM fan verwarmen compressor onder F4` |
| **Heating: compressor F4 to F7** | 300 to 900 rpm (step 10) | 3305 | `EEPROM fan verwarmen compressor F4-F7` |
| **Cooling: Ta below 14 °C** | 300 to 900 rpm (step 10) | 3323 | `EEPROM fan koelen Ta onder 14°C` |
| **Cooling: Ta 14-25 °C** | 300 to 900 rpm (step 10) | 3326 | `EEPROM fan koelen Ta 14-25°C` |
| **Cooling: Ta from 25 °C, or compressor from F7** | 300 to 900 rpm (step 10) | 3328 | `EEPROM fan koelen Ta vanaf 25°C of compressor vanaf F7` |
| **Cooling: compressor below F4** | 300 to 900 rpm (step 10) | 3325 | `EEPROM fan koelen compressor onder F4` |
| **Cooling: compressor F4 to F7** | 300 to 900 rpm (step 10) | 3327 | `EEPROM fan koelen compressor F4-F7` |
