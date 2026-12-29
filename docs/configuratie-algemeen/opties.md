---
title: Opties
---

# Opties

Op het display: **Instellingen › Algemeen › Opties**

![Instellingen › Algemeen › Opties](/images/instellingen/nl/general_hardware.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Debietbron** | Geen / Externe flowsensor (GPIO) / Pompcurve (flowkalibratie) / Pompfeedback / Extern | Geen | `Debietbron` | Waar OpenAmber het debiet vandaan haalt. Daarmee berekent het het actuele debiet (l/min), het afgegeven thermisch vermogen (kW) en de realtime COP. Zie [Debietbron kiezen](./opties.html#debietbron-kiezen) hieronder. Vervangt de oude schakelaar *Flow sensor aanwezig*: stond die aan, dan zet de firmware de bron bij de eerste start eenmalig op `Externe flowsensor (GPIO)`. |
| **Kalibratie externe flowsensor** | 1 t/m 1000 p/l (stap 1) | 476 p/l | `Flow sensor calibration` | Alleen voor de bron `Externe flowsensor (GPIO)`: aantal pulsen per liter van de gemonteerde debietmeter. De standaardwaarde van 476 p/l hoort bij de Grundfos VFS- en Sika-vortexsensoren. Voor de YF-sensoren staat de waarde in de tabel [Pulsen per liter van YF-flowsensoren](./opties.html#pulsen-per-liter-van-yf-flowsensoren); raadpleeg bij een ander type het datablad van je sensor. Aansluiten: zie [Flowsensor aansluiten](../waveshare-5-inch.html#flowsensor-aansluiten-optioneel). |
| **Bron thermisch vermogen** | Intern (Tui-Tuo) / Extern | Intern (Tui-Tuo) | `Thermisch vermogen bron` | Hoe OpenAmber het thermisch vermogen bepaalt. `Intern (Tui-Tuo)` rekent het uit met het debiet van de **Debietbron** en Tuo − Tui. `Extern` gebruikt de waarde die Home Assistant in *Thermisch vermogen extern* zet, met terugval op de interne berekening zolang er geen waarde is. Zie [Debiet en thermisch vermogen uit Home Assistant](./opties.html#debiet-en-thermisch-vermogen-uit-home-assistant). |
| *(alleen Home Assistant)* | 0 t/m 200 l/min | leeg | `Debiet extern` | Debiet voor de **Debietbron** `Extern`. Wordt niet bewaard over een herstart. |
| *(alleen Home Assistant)* | −30000 t/m 30000 W | leeg | `Thermisch vermogen extern` | Thermisch vermogen voor **Bron thermisch vermogen** `Extern`: positief bij verwarmen en tapwater, negatief bij koelen en ontdooien. Wordt niet bewaard over een herstart. |

## Debietbron kiezen


| Bron | Wat je nodig hebt | Hoe het werkt |
| :-- | :-- | :-- |
| **Geen** | Niets | Er wordt geen debiet, thermisch vermogen of COP berekend. |
| **Externe flowsensor (GPIO)** | Een flowsensor met pulsuitgang op de flowsensoringang van het board | OpenAmber telt de pulsen en rekent ze met *Kalibratie externe flowsensor* om naar liters per minuut. Dit is de nauwkeurigste bron. |
| **Pompcurve (flowkalibratie)** | Eén keer een geslaagde [flowkalibratie](../onderhoud.html#flowkalibratie) | Tijdens de kalibratie meet OpenAmber het debiet bij vijf pompstanden (100, 85, 70, 55 en 40 %). Daarna leidt het het debiet af uit de actuele pomp-PWM. Zolang er nog geen geslaagde kalibratie is, gedraagt deze bron zich als `Geen`. |
| **Pompfeedback** | Geen extra hardware | Een schatting op basis van de PWM-terugmelding van pomp P0. Experimenteel en grof; gebruik deze bron alleen als je geen flowsensor hebt en geen kalibratie wilt draaien. |
| **Extern** | Een debietmeter in Home Assistant | Home Assistant stuurt het debiet naar het getal *Debiet extern*. Zie [Debiet en thermisch vermogen uit Home Assistant](./opties.html#debiet-en-thermisch-vermogen-uit-home-assistant). |

Het debiet van de gekozen bron staat in de sensor **Debiet** (*Debiet*). Met de pomp uit geven de pompbronnen 0 l/min.

## Debiet en thermisch vermogen uit Home Assistant

Heb je al een debietmeter of warmtemeter in Home Assistant (bijvoorbeeld via Modbus, M-Bus of een warmtemeter-integratie), dan kan OpenAmber die waarde gebruiken in plaats van een eigen sensor.

**Debiet:** kies `Extern` bij **Debietbron** en stuur het debiet in l/min naar het getal *Debiet extern*. OpenAmber rekent er het thermisch vermogen (debiet × Tuo − Tui) en de COP mee uit. Zolang Home Assistant geen waarde heeft gestuurd, is het debiet onbekend en meldt de regel op het display *Nog geen waarde uit Home Assistant*.

**Thermisch vermogen:** kies `Extern` bij **Bron thermisch vermogen** en stuur het vermogen in W naar het getal *Thermisch vermogen extern*: positief bij verwarmen en tapwater, negatief bij koelen en ontdooien. OpenAmber gebruikt die waarde dan direct voor het thermisch vermogen, de COP en de warmtetellers; een debietbron is daarvoor niet nodig. Heeft Home Assistant (nog) geen waarde gestuurd, bijvoorbeeld net na een herstart, dan valt OpenAmber terug op de interne berekening uit het debiet van de **Debietbron** en Tuo − Tui. Het display meldt dat met *Geen waarde uit HA: Tui-Tuo wordt gebruikt*.

OpenAmber bewaart beide waarden niet over een herstart. Laat je automatisering ze daarom bij elke verandering sturen, en ook elke paar minuten.

```yaml
automation:
  - alias: "OpenAmber: debiet doorsturen"
    trigger:
      - platform: state
        entity_id: sensor.warmtemeter_debiet
      - platform: time_pattern
        minutes: "/5"
    condition:
      - condition: template
        value_template: "{{ states('sensor.warmtemeter_debiet') | is_number }}"
    action:
      - service: number.set_value
        target:
          entity_id: number.openamber_debiet_extern
        data:
          value: "{{ states('sensor.warmtemeter_debiet') | float * 1000 / 60 }}"
```

Dit voorbeeld rekent een debiet in m³/h om naar l/min (× 1000 / 60). Voor het thermisch vermogen gebruik je hetzelfde patroon met `number.openamber_thermisch_vermogen_extern`; geeft je meter kW, vermenigvuldig dan met 1000. Vervang de sensoren door je eigen sensoren, en controleer de entity-id's van OpenAmber in Home Assistant.

::: tip Entiteiten in Home Assistant
De bron kies je ook vanuit Home Assistant met de selects *Debietbron* en *Thermisch vermogen bron*. Het resultaat staat in de sensoren *Debiet* en *Thermisch vermogen*.
:::

## Pulsen per liter van YF-flowsensoren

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
- **Aansluiting:** rood = voeding (IN), geel = pulsuitgang (OUT), zwart = GND. Hoe je de sensor op de Waveshare aansluit, inclusief de 4,7 kΩ-weerstand, staat bij [Flowsensor aansluiten](../waveshare-5-inch.html#flowsensor-aansluiten-optioneel).
