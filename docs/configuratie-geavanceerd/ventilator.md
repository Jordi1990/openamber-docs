---
title: Ventilator
---

# Ventilator

Op het display: **Instellingen › Geavanceerd › Ventilator**

<div class="screen-grid">

![Instellingen › Geavanceerd › Ventilator](/images/instellingen/nl/advanced_fan.jpg)
![Instellingen › Geavanceerd › Ventilator › Verwarmen: buitentemp.](/images/instellingen/nl/advanced_fan_heat_ta.jpg)
![Instellingen › Geavanceerd › Ventilator › Verwarmen: compressor](/images/instellingen/nl/advanced_fan_heat_hz.jpg)
![Instellingen › Geavanceerd › Ventilator › Koelen: buitentemp.](/images/instellingen/nl/advanced_fan_cool_ta.jpg)
![Instellingen › Geavanceerd › Ventilator › Koelen: compressor](/images/instellingen/nl/advanced_fan_cool_hz.jpg)

</div>

Met deze instellingen pas je het toerental van de ventilator van de buitenunit aan. De buitenunit kiest het laagste van twee plafonds: een plafond op basis van de buitentemperatuur en een op basis van de compressorstand (F1 t/m F10). Op het display staan ze onder **Geavanceerd > Ventilator**, verdeeld over vier tegels (verwarmen en koelen, elk op buitentemperatuur en op compressorstand).

::: warning Experimenteel en niet blijvend
De waarden worden direct naar de buitenunit geschreven (registers 3301 t/m 3328), maar niet opgeslagen: na een stroomonderbreking van de buitenunit staan ze weer op de standaardwaarde. In Home Assistant zijn deze entiteiten standaard gedeactiveerd.
:::

| Instelling | Bereik | Register | Home Assistant-entiteit |
| :-- | :-- | :-- | :-- |
| **Verwarmen: Ta vanaf 17 °C** | 300 t/m 900 rpm (stap 10) | 3301 | `EEPROM fan verwarmen Ta vanaf 17°C` |
| **Verwarmen: Ta 11-17 °C** | 300 t/m 900 rpm (stap 10) | 3304 | `EEPROM fan verwarmen Ta 11-17°C` |
| **Verwarmen: Ta onder 11 °C, of compressor vanaf F7** | 300 t/m 900 rpm (stap 10) | 3306 | `EEPROM fan verwarmen Ta onder 11°C of compressor vanaf F7` |
| **Verwarmen: compressor onder F4** | 300 t/m 900 rpm (stap 10) | 3303 | `EEPROM fan verwarmen compressor onder F4` |
| **Verwarmen: compressor F4 tot F7** | 300 t/m 900 rpm (stap 10) | 3305 | `EEPROM fan verwarmen compressor F4-F7` |
| **Koelen: Ta onder 14 °C** | 300 t/m 900 rpm (stap 10) | 3323 | `EEPROM fan koelen Ta onder 14°C` |
| **Koelen: Ta 14-25 °C** | 300 t/m 900 rpm (stap 10) | 3326 | `EEPROM fan koelen Ta 14-25°C` |
| **Koelen: Ta vanaf 25 °C, of compressor vanaf F7** | 300 t/m 900 rpm (stap 10) | 3328 | `EEPROM fan koelen Ta vanaf 25°C of compressor vanaf F7` |
| **Koelen: compressor onder F4** | 300 t/m 900 rpm (stap 10) | 3325 | `EEPROM fan koelen compressor onder F4` |
| **Koelen: compressor F4 tot F7** | 300 t/m 900 rpm (stap 10) | 3327 | `EEPROM fan koelen compressor F4-F7` |
