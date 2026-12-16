---
title: Lüfter
---

# Lüfter

Am Display: **Einstellungen › Erweitert › Lüfter**

<div class="screen-grid">

![Einstellungen › Erweitert › Lüfter](/images/instellingen/de/advanced_fan.jpg)
![Einstellungen › Erweitert › Lüfter › Heizen: Außentemp.](/images/instellingen/de/advanced_fan_heat_ta.jpg)
![Einstellungen › Erweitert › Lüfter › Heizen: Kompressor](/images/instellingen/de/advanced_fan_heat_hz.jpg)
![Einstellungen › Erweitert › Lüfter › Kühlen: Außentemp.](/images/instellingen/de/advanced_fan_cool_ta.jpg)
![Einstellungen › Erweitert › Lüfter › Kühlen: Kompressor](/images/instellingen/de/advanced_fan_cool_hz.jpg)

</div>

Mit diesen Einstellungen änderst du die Lüfterdrehzahl der Außeneinheit. Die Außeneinheit wählt die niedrigere von zwei Obergrenzen: eine nach Außentemperatur und eine nach Kompressorstufe (F1 bis F10). Am Display stehen sie unter **Erweitert > Lüfter**, verteilt auf vier Kacheln (Heizen und Kühlen, jeweils nach Außentemperatur und nach Kompressorstufe).

::: warning Experimentell und nicht dauerhaft
Die Werte werden direkt in die Außeneinheit geschrieben (Register 3301 bis 3328), aber nicht gespeichert: Nach einer Stromunterbrechung der Außeneinheit gelten wieder die Standardwerte. In Home Assistant sind diese Entitäten standardmäßig deaktiviert.
:::

| Einstellung | Bereich | Register | Home-Assistant-Entität |
| :-- | :-- | :-- | :-- |
| **Heizen: Ta ab 17 °C** | 300 bis 900 U/min (Schritt 10) | 3301 | `EEPROM fan verwarmen Ta vanaf 17°C` |
| **Heizen: Ta 11-17 °C** | 300 bis 900 U/min (Schritt 10) | 3304 | `EEPROM fan verwarmen Ta 11-17°C` |
| **Heizen: Ta unter 11 °C oder Kompressor ab F7** | 300 bis 900 U/min (Schritt 10) | 3306 | `EEPROM fan verwarmen Ta onder 11°C of compressor vanaf F7` |
| **Heizen: Kompressor unter F4** | 300 bis 900 U/min (Schritt 10) | 3303 | `EEPROM fan verwarmen compressor onder F4` |
| **Heizen: Kompressor F4 bis F7** | 300 bis 900 U/min (Schritt 10) | 3305 | `EEPROM fan verwarmen compressor F4-F7` |
| **Kühlen: Ta unter 14 °C** | 300 bis 900 U/min (Schritt 10) | 3323 | `EEPROM fan koelen Ta onder 14°C` |
| **Kühlen: Ta 14-25 °C** | 300 bis 900 U/min (Schritt 10) | 3326 | `EEPROM fan koelen Ta 14-25°C` |
| **Kühlen: Ta ab 25 °C oder Kompressor ab F7** | 300 bis 900 U/min (Schritt 10) | 3328 | `EEPROM fan koelen Ta vanaf 25°C of compressor vanaf F7` |
| **Kühlen: Kompressor unter F4** | 300 bis 900 U/min (Schritt 10) | 3325 | `EEPROM fan koelen compressor onder F4` |
| **Kühlen: Kompressor F4 bis F7** | 300 bis 900 U/min (Schritt 10) | 3327 | `EEPROM fan koelen compressor F4-F7` |
