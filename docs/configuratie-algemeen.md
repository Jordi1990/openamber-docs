---
title: Algemeen
---

# Algemeen

De algemene instellingen beheren de systeemopzet van de warmtepomp, zoals de aanwezigheid van een tapwatervat, sensorkalibraties, mengventielen voor meerdere groepen en optionele hardware zoals de debietmeting (flowsensor of pompcurve).

::: tip Synchronisatie met Home Assistant
Alle onderstaande instellingen zijn via het touchscreen en via Home Assistant aanpasbaar. Wijzigingen worden direct doorgevoerd en opgeslagen.
:::

Op het display staan deze instellingen onder **Instellingen > Algemeen**, verdeeld over de tegels Systeem, Display, Analytics, Mengventielen, Sensor kalibratie, Stille modus en Opties.

## Categorie: Systeem

![Systeem](/images/instellingen-algemeen-systeem.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Tapwater aanwezig** | Aan / Uit | Uit | `switch.dhw_enabled_switch` | Geeft aan of er een tapwatervat (boiler) op het systeem is aangesloten. Schakelt de tapwaterlogica, sensoren en gerelateerde UI-tabs in of uit. Schakel dit alleen uit bij installaties die uitsluitend voor ruimteverwarming/-koeling worden gebruikt. |
| **Regeltemperatuur bron** | CV-aanvoer (Tc) / CV-aanvoer zone 1 (Tv1) | CV-aanvoer (Tc) | `select.heat_cool_control_temperature_source_select` | Bepaalt welke temperatuursensor de regelaar gebruikt als actuele proceswaarde voor de PID-sturing naar het gewenste setpoint. Kies `CV-aanvoer (Tc)` voor standaardsystemen en `CV-aanvoer zone 1 (Tv1)` bij menggroepen met naregeling. |
| **Geavanceerde instellingen** | Aan / Uit | Uit | `switch.advanced_settings_enabled` | Schakelt de weergave van geavanceerde instellingentabbladen in de UI in (zoals compressor-PID, defrost-parameters en bodemplaatverwarming). |

---

## Categorie: Analytics

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Analytics versturen** | Aan / Uit | Uit | `switch.analytics_enabled_switch` | Deel anonieme prestatie- en diagnostische telemetrie met het centrale communitydashboard op [openamber.nl/devices](https://openamber.nl/devices). Gegevens worden elke 5 minuten veilig verzonden. Onder de schakelaar staat het **Analytics ID** waarmee je je eigen apparaat op het dashboard terugvindt. |

---

## Categorie: Mengventielen

![Mengventielen](/images/instellingen-algemeen-mengventielen-1.jpg)
![Mengventielen](/images/instellingen-algemeen-mengventielen-2.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Mengventiel zone 1 aanwezig** | Aan / Uit | Uit | `switch.mixing_valve_zone1_enabled` | Geeft aan of een gemengde afgiftegroep (Zone 1) met motorgestuurd mengventiel aanwezig is. Activeert de automatische klepsturing en bijbehorende regellogica. |
| **Minimum positie** | 0 t/m 100% (stap 1) | 0% | `number.mixing_valve_zone1_min_position` | Minimale openingsstand van mengventiel zone 1. Voorkomt dat het ventiel volledig dichtloopt en zorgt voor een gegarandeerde minimale doorstroming. |
| **Maximum positie** | 0 t/m 100% (stap 1) | 100% | `number.mixing_valve_zone1_max_position` | Maximale toelaatbare openingsstand van mengventiel zone 1. |
| **Mengventiel zone 2 aanwezig** | Aan / Uit | Uit | `switch.mixing_valve_zone2_enabled` | Geeft aan of een tweede gemengde afgiftegroep (Zone 2) aanwezig is. Activeert mengventielsturing voor zone 2. |
| **Minimum positie** | 0 t/m 100% (stap 1) | 0% | `number.mixing_valve_zone2_min_position` | Minimale openingsstand van mengventiel zone 2. |
| **Maximum positie** | 0 t/m 100% (stap 1) | 100% | `number.mixing_valve_zone2_max_position` | Maximale toelaatbare openingsstand van mengventiel zone 2. |

De PID-regelaars van de mengventielen stel je in bij [Geavanceerd > PID-regeling](./configuratie-geavanceerd.html#categorie-pid-mengventielen).

---

## Categorie: Sensor kalibratie

Via sensorkalibratie kun je afwijkingen tussen NTC-temperatuursensoren en externe gekalibreerde thermometers compenseren.

::: tip Kalibratie-advies
Voer kalibratiewijzigingen altijd uit met kleine stappen van 0.1 °C en evalueer de metingen pas na een stabiele meetperiode van minimaal 24 uur bij continu draaiende installatie.
:::

![Sensorkalibratie](/images/instellingen-algemeen-sensor-kalibratie-1.jpg)
![Sensorkalibratie](/images/instellingen-algemeen-sensor-kalibratie-2.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Ruimtetemperatuur offset** | -5.0 t/m +5.0 °C (stap 0.1) | 0.0 °C | `number.tr_offset` | Offset-correctie voor de interne ruimtetemperatuursensor van het touchscreen of de aangesloten kamerthermostaat. |
| **Tapwatertemperatuur offset** | -5.0 t/m +5.0 °C (stap 0.1) | 0.0 °C | `number.tw_offset` | Offset-correctie voor de dompelsensor van het tapwatervat (Tw). Controleer na een volledige opwarmcyclus. |
| **CV-aanvoertemperatuur offset** | -5.0 t/m +5.0 °C (stap 0.1) | 0.0 °C | `number.tc_offset` | Offset-correctie voor de interne CV-aanvoertemperatuurmeting (Tc). |
| **CV-retourtemperatuur (Tui) offset** | -5.0 t/m +5.0 °C (stap 0.1) | 0.0 °C | `number.tui_offset` | Offset-correctie voor de retourtemperatuursensor naar de buitenunit (Tui). Essentieel voor een accurate delta-T-berekening over de verdamper. |
| **CV-aanvoertemperatuur (Tuo) offset** | -5.0 t/m +5.0 °C (stap 0.1) | 0.0 °C | `number.tuo_offset` | Offset-correctie voor de aanvoertemperatuursensor vanaf de buitenunit (Tuo). |

---

## Categorie: Stille modus

Met de stille modus beperk je het maximale compressorvermogen gedurende een ingesteld tijdvenster, bijvoorbeeld 's nachts als de buitenunit geluidsoverlast veroorzaakt.

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Stille modus actief** | Aan / Uit | Uit | `switch.silent_mode_enabled_switch` | Zet de stille modus aan. De beperking geldt alleen binnen het onderstaande tijdvenster; daarbuiten draait de warmtepomp zonder extra begrenzing. |
| **Starttijd / Eindtijd** | Tijd | 23:00 / 07:00 | `datetime.silent_mode_start_time` / `datetime.silent_mode_end_time` | Tijdvenster van de stille modus. Het venster mag over middernacht lopen (bijv. 22:00 - 06:00). |
| **Stille modus vermogen** | Beperkt / Zeer laag / Laag / Gemiddeld / Verhoogd / Hoog / Maximaal | Gemiddeld | `select.silent_mode_compressor_mode` | Maximale compressorstand zolang de stille modus actief is. Werkende regelfuncties (verwarmen, tapwater, koelen) blijven binnen deze begrenzing; een lagere stand maakt de unit stiller ten koste van het leverbare vermogen. |

---

## Categorie: Display

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Display taal** | Nederlands / Deutsch / English | Nederlands | `select.display_language_select` | Taal van het display en de web-UI. Onvertaalde teksten vallen terug op het Nederlands. Instelbaar via het dropdown-menu op het tabblad Algemeen > Display. |
| **Scherm uit na** | Nooit / 30 seconden / 1 minuut / 2 minuten / 5 minuten | 1 minuut | `select.display_screen_timeout_select` | Na deze tijd zonder aanraking gaat het scherm uit. Tik op het scherm om het weer aan te zetten. |

---

## Categorie: Opties

![Opties](/images/instellingen-algemeen-opties.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Debietbron** | Geen / Externe flowsensor (GPIO) / Pompcurve (flowkalibratie) / Pompfeedback | Geen | `select.flow_source_select` | Waar OpenAmber het debiet vandaan haalt. Daarmee berekent het het actuele debiet (l/min), het afgegeven thermisch vermogen (kW) en de realtime COP. Zie [Debietbron kiezen](#debietbron-kiezen) hieronder. Vervangt de oude schakelaar *Flow sensor aanwezig*: stond die aan, dan zet de firmware de bron bij de eerste start eenmalig op `Externe flowsensor (GPIO)`. |
| **Kalibratie externe flowsensor** | 1 t/m 1000 p/l (stap 1) | 476 p/l | `number.flow_sensor_calibration` | Alleen voor de bron `Externe flowsensor (GPIO)`: aantal pulsen per liter van de gemonteerde debietmeter. De standaardwaarde van 476 p/l hoort bij de Grundfos VFS- en Sika-vortexsensoren. Voor de YF-sensoren staat de waarde in de tabel [Pulsen per liter van YF-flowsensoren](#pulsen-per-liter-van-yf-flowsensoren); raadpleeg bij een ander type het datablad van je sensor. Aansluiten: zie [Flowsensor aansluiten](./waveshare-5-inch.html#flowsensor-aansluiten-optioneel). |

### Debietbron kiezen

::: tip Beschikbaarheid
De keuze *Debietbron* en de flowkalibratie zitten in de **bètaversie** van de firmware, via het [bètakanaal](./installatie/firmware-flashen.html#updaten-en-updatekanaal). In de stabiele release 0.9.3 heet deze instelling nog *Flow sensor aanwezig* (aan/uit), en de kalibratie *Flow sensor kalibratie*.
:::

| Bron | Wat je nodig hebt | Hoe het werkt |
| :-- | :-- | :-- |
| **Geen** | Niets | Er wordt geen debiet, thermisch vermogen of COP berekend. |
| **Externe flowsensor (GPIO)** | Een flowsensor met pulsuitgang op de flowsensoringang van het board | OpenAmber telt de pulsen en rekent ze met *Kalibratie externe flowsensor* om naar liters per minuut. Dit is de nauwkeurigste bron. |
| **Pompcurve (flowkalibratie)** | Eén keer een geslaagde [flowkalibratie](./onderhoud.html#flowkalibratie) | Tijdens de kalibratie meet OpenAmber het debiet bij vijf pompstanden (100, 85, 70, 55 en 40 %). Daarna leidt het het debiet af uit de actuele pomp-PWM. Zolang er nog geen geslaagde kalibratie is, gedraagt deze bron zich als `Geen`. |
| **Pompfeedback** | Geen extra hardware | Een schatting op basis van de PWM-terugmelding van pomp P0. Experimenteel en grof; gebruik deze bron alleen als je geen flowsensor hebt en geen kalibratie wilt draaien. |

Het debiet van de gekozen bron staat in de sensor **Debiet** (`sensor.active_water_flow`). Met de pomp uit geven de pompbronnen 0 l/min.

### Pulsen per liter van YF-flowsensoren

Gebruik je een flowsensor uit de YF-serie, vul dan bij **Kalibratie externe flowsensor** de waarde in die bij de leidingdiameter van je sensor hoort. Kies een sensor waarvan het meetbereik past bij het debiet van je installatie.

| Leidingdiameter | Type | Pulsen per liter | Pulsformule (F in Hz, Q in l/min) | Meetbereik |
| :-- | :-- | --: | :-- | :-- |
| 2" (DN50) | YF-DN50-S | 12 | F = 0,2 × Q | 10–200 l/min |
| 1 1/2" (DN40) | YF-DN40-S | 27 | F = 0,45 × Q | 5–150 l/min |
| 1 1/4" (DN32) | YF-DN32-S | 108 | F = 1,8 × Q | 3–60 l/min |
| 1" (DN25) | YF-B10-S | 595 | F = 10 × Q − 5 | 2–50 l/min |
| 3/4" (DN20) | YF-B5 / YF-B5-S | 897 | F = 15 × Q − 3 | 1–30 l/min |
| 1/2" (DN15) | YF-B1 / YF-B1-S | 1077 | F = 18 × Q − 3 | 1–25 l/min |

Volgens de fabrikant is de sensor binnen het meetbereik nauwkeurig tot op 3 à 5 %, afhankelijk van het type. Uit de pulsformule volgt het aantal pulsen per liter: `F × 60 / Q`.

::: tip Kleine sensoren meten bij laag debiet te weinig
De sensoren van 1", 3/4" en 1/2" zijn niet helemaal lineair: hun pulsformule heeft een aftrekterm (−3 of −5 Hz). OpenAmber rekent met een vast aantal pulsen per liter, dus bij een laag debiet meet het te weinig. Volgens de tabel in het datablad van de YF-B5-S (3/4") geeft die sensor bij 2 l/min 27 Hz. Dat is 810 pulsen per liter in plaats van 897, dus ongeveer 10 % te laag. Bij 10 l/min geeft hij 149 Hz (894 pulsen per liter) en is de afwijking verwaarloosbaar. De sensoren van 2", 1 1/2" en 1 1/4" zijn lineair; daar speelt dit niet.
:::

**Overige specificaties uit de productgegevens:**

- **Voeding:** 3,5–24 V DC (de YF-DN32-S: 5–24 V DC), maximaal 15 mA. De 5 V van `DI_COM` is dus genoeg.
- **Aansluiting:** rood = voeding (IN), geel = pulsuitgang (OUT), zwart = GND. Hoe je de sensor op de Waveshare aansluit, inclusief de 4,7 kΩ-weerstand, staat bij [Flowsensor aansluiten](./waveshare-5-inch.html#flowsensor-aansluiten-optioneel).
