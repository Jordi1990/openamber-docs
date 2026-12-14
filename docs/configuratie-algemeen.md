---
title: Algemeen
---

# Algemeen

De algemene instellingen beheren de systeemopzet van de warmtepomp, zoals de aanwezigheid van een tapwatervat, sensorkalibraties, mengventielen voor meerdere groepen en optionele hardware zoals de debietmeting (flowsensor of pompcurve).

::: tip Home Assistant synchronisatie
Alle onderstaande instellingen zijn via het touchscreen en via Home Assistant aanpasbaar. Wijzigingen worden direct doorgevoerd en opgeslagen.
:::

## Categorie: Systeem

![Systeem](/images/instellingen-algemeen-systeem.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Tapwater aanwezig** | Aan / Uit | Uit | `switch.dhw_enabled_switch` | Geeft aan of er een tapwatervat (boiler) op het systeem is aangesloten. Schakelt de tapwaterlogica, sensoren en gerelateerde UI-tabs in of uit. Schakel dit alleen uit bij installaties die uitsluitend voor ruimteverwarming/koeling worden gebruikt. |
| **Regeltemperatuur bron** | CV-aanvoer (Tc) / CV-aanvoer zone 1 (Tv1) | CV-aanvoer (Tc) | `select.heat_cool_control_temperature_source_select` | Bepaalt welke temperatuursensor de regelaar gebruikt als actuele proceswaarde voor de PID-sturing naar het gewenste setpoint. Kies `CV-aanvoer (Tc)` voor standaardsystemen en `CV-aanvoer zone 1 (Tv1)` bij menggroepen met naregeling. |
| **Geavanceerde instellingen** | Aan / Uit | Uit | `switch.advanced_settings_enabled` | Schakelt de weergave van geavanceerde instellingentabbladen in de UI in (zoals compressor-PID, defrost-parameters en bodemplaatverwarming). |
| **Analytics versturen** | Aan / Uit | Uit | `switch.analytics_enabled_switch` | Deel anonieme prestatie- en diagnostische telemetry met het centrale communitydashboard op [openamber.nl/devices](https://openamber.nl/devices). Gegevens worden elke 5 minuten veilig verzonden. |

---

## Categorie: Mengventielen

![Mengventielen](/images/instellingen-algemeen-mengventielen-1.jpg)
![Mengventielen](/images/instellingen-algemeen-mengventielen-2.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Mengventiel zone 1 aanwezig** | Aan / Uit | Uit | `switch.mixing_valve_zone1_enabled` | Geeft aan of een gemengde afgiftegroep (Zone 1) met motorgestuurd mengventiel aanwezig is. Activeert de automatische klepsturing en bijbehorende regellogica. |
| **Minimum positie** | 0 t/m 100% (stap 1) | 0% | `number.mixing_valve_zone1_min_position` | Minimale openingsstand van mengventiel zone 1. Voorkomt dat het ventiel volledig dichtloopt en zorgt voor een gegarandeerde minimale doorstroming. |
| **Maximum positie** | 0 t/m 100% (stap 1) | 100% | `number.mixing_valve_zone1_max_position` | Maximale toelaatbare openingsstand van mengventiel zone 1. |
| **Mengventiel zone 2 aanwezig** | Aan / Uit | Uit | `switch.mixing_valve_zone2_enabled` | Geeft aan of een tweede gemengde afgiftegroep (Zone 2) aanwezig is. Activeert mengventielsturing voor zone 2. |
| **Minimum positie** | 0 t/m 100% (stap 1) | 0% | `number.mixing_valve_zone2_min_position` | Minimale openingsstand van mengventiel zone 2. |
| **Maximum positie** | 0 t/m 100% (stap 1) | 100% | `number.mixing_valve_zone2_max_position` | Maximale toelaatbare openingsstand van mengventiel zone 2. |

---

## Categorie: Sensor kalibratie

Via sensorkalibratie kun je afwijkingen tussen NTC-temperatuursensoren en externe gekalibreerde thermometers compenseren.

::: tip Kalibratie-advies
Voer kalibratiewijzigingen altijd uit met kleine stappen van 0.1°C en evalueer de metingen pas na een stabiele meetperiode van minimaal 24 uur bij continu draaiende installatie.
:::

![Sensor kalibratie](/images/instellingen-algemeen-sensor-kalibratie-1.jpg)
![Sensor kalibratie](/images/instellingen-algemeen-sensor-kalibratie-2.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Ruimtetemperatuur offset** | -5.0 t/m +5.0 °C (stap 0.1) | 0.0 °C | `number.tr_offset` | Offset-correctie voor de interne ruimtetemperatuursensor van het touchscreen display of de aangesloten kamerthermostaat. |
| **Tapwatertemperatuur offset** | -5.0 t/m +5.0 °C (stap 0.1) | 0.0 °C | `number.tw_offset` | Offset-correctie voor de dompelsensor van het tapwatervat (Tw). Controleer na een volledige opwarmcyclus. |
| **CV-aanvoertemperatuur offset** | -5.0 t/m +5.0 °C (stap 0.1) | 0.0 °C | `number.tc_offset` | Offset-correctie voor de interne CV-aanvoertemperatuurmeting (Tc). |
| **CV-retourtemperatuur (Tui) offset** | -5.0 t/m +5.0 °C (stap 0.1) | 0.0 °C | `number.tui_offset` | Offset-correctie voor de retourtemperatuursensor naar de buitenunit (Tui). Essentieel voor een accurate delta-T berekening over de verdamper. |
| **CV-aanvoertemperatuur (Tuo) offset** | -5.0 t/m +5.0 °C (stap 0.1) | 0.0 °C | `number.tuo_offset` | Offset-correctie voor de aanvoertemperatuursensor vanaf de buitenunit (Tuo). |

---

## Categorie: Stille modus

Met de stille modus beperk je het maximale compressorvermogen gedurende een ingesteld tijdvenster, bijvoorbeeld 's nachts als de buitenunit geluidsoverlast veroorzaakt.

| Instelling | Opties / Bereik | Standaard | Home Assistant entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Stille modus actief** | Aan / Uit | Uit | `switch.silent_mode_enabled_switch` | Zet de stille modus aan. De beperking geldt alleen binnen het onderstaande tijdvenster; daarbuiten draait de warmtepomp zonder extra begrenzing. |
| **Starttijd / Eindtijd** | Tijd | - | `datetime.silent_mode_start_time` / `datetime.silent_mode_end_time` | Tijdvenster van de stille modus. Het venster mag over middernacht lopen (bijv. 22:00 - 06:00). |
| **Stille modus vermogen** | Beperkt / Zeer laag / Laag / Gemiddeld / Verhoogd / Hoog / Maximaal | Gemiddeld | `select.silent_mode_compressor_mode` | Maximale compressorstand zolang de stille modus actief is. Werkende regelfuncties (verwarmen, tapwater, koelen) blijven binnen deze begrenzing; een lagere stand maakt de unit stiller ten koste van het leverbare vermogen. |

---

## Categorie: Beeldscherm

| Instelling | Opties / Bereik | Standaard | Home Assistant entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Display taal** | Nederlands / Deutsch / English | Nederlands | `select.display_language_select` | Taal van het display en de web-UI. Onvertaalde teksten vallen terug op het Nederlands. Instelbaar via het dropdown-menu op het tabblad Algemeen → Beeldscherm. Beschikbaar vanaf 1.0.0-beta.1 ([bètakanaal](./installatie/firmware-flashen.html#updaten-en-updatekanaal)). |

---

## Categorie: Opties

![Opties](/images/instellingen-algemeen-opties.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Debietbron** | Geen / Externe flowsensor (GPIO) / Pompcurve (flowkalibratie) / Pompfeedback | Geen | `select.flow_source_select` | Waar OpenAmber het debiet vandaan haalt. Daarmee berekent het het actuele debiet (l/min), het afgegeven thermisch vermogen (kW) en de realtime COP. Zie [Debietbron kiezen](#debietbron-kiezen) hieronder. Vervangt de oude schakelaar *Flow sensor aanwezig*: stond die aan, dan zet de firmware de bron bij de eerste start eenmalig op `Externe flowsensor (GPIO)`. |
| **Flow sensor kalibratie** | 1 t/m 1000 p/l (stap 1) | 476 p/l | `number.flow_sensor_calibration` | Alleen voor de bron `Externe flowsensor (GPIO)`: aantal pulsen per liter van de gemonteerde debietmeter. De standaardwaarde van 476 p/l hoort bij de Grundfos VFS / Sika vortex sensoren. Raadpleeg het datablad van je sensor bij een afwijkend type; voor de YF-DN50-S is dit 12 p/l. Aansluiten: zie [Flowsensor aansluiten](./waveshare-5-inch.html#flowsensor-aansluiten-optioneel). |

### Debietbron kiezen

::: tip Beschikbaarheid
De keuze *Debietbron* en de flowkalibratie zitten in firmware vanaf **1.0.0-beta.5**, via het [bètakanaal](./installatie/firmware-flashen.html#updaten-en-updatekanaal). In de stabiele release 0.9.3 heet deze instelling nog *Flow sensor aanwezig* (aan/uit).
:::

| Bron | Wat je nodig hebt | Hoe het werkt |
| :-- | :-- | :-- |
| **Geen** | Niets | Er wordt geen debiet, thermisch vermogen of COP berekend. |
| **Externe flowsensor (GPIO)** | Een flowsensor met pulsuitgang op de flowsensoringang van het board | OpenAmber telt de pulsen en rekent ze met *Flow sensor kalibratie* om naar liters per minuut. Dit is de nauwkeurigste bron. |
| **Pompcurve (flowkalibratie)** | Eén keer een geslaagde [flowkalibratie](./onderhoud.html#flowkalibratie) | Tijdens de kalibratie meet OpenAmber het debiet bij vijf pompstanden (100, 85, 70, 55 en 40 %). Daarna leidt het het debiet af uit de actuele pomp-PWM. Zolang er nog geen geslaagde kalibratie is, gedraagt deze bron zich als `Geen`. |
| **Pompfeedback** | Niets extra | Een schatting op basis van de PWM-terugmelding van pomp P0. Experimenteel en grof; gebruik deze bron alleen als je geen flowsensor hebt en geen kalibratie wilt draaien. |

Het debiet van de gekozen bron staat in de sensor **Debiet** (`sensor.active_water_flow`). Met de pomp uit geven de pompbronnen 0 l/min.
