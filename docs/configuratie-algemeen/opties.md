---
title: Opties
---

# Opties

Op het display: **Instellingen › Algemeen › Opties**

![Instellingen › Algemeen › Opties](/images/instellingen/nl/general_hardware.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Debietbron** | Geen / Externe flowsensor (GPIO) / Pompcurve (flowkalibratie) / Pompfeedback | Geen | `Debietbron` | Waar OpenAmber het debiet vandaan haalt. Daarmee berekent het het actuele debiet (l/min), het afgegeven thermisch vermogen (kW) en de realtime COP. Zie [Debietbron kiezen](./opties.html#debietbron-kiezen) hieronder. Vervangt de oude schakelaar *Flow sensor aanwezig*: stond die aan, dan zet de firmware de bron bij de eerste start eenmalig op `Externe flowsensor (GPIO)`. |
| **Kalibratie externe flowsensor** | 1 t/m 1000 p/l (stap 1) | 476 p/l | `Flow sensor calibration` | Alleen voor de bron `Externe flowsensor (GPIO)`: aantal pulsen per liter van de gemonteerde debietmeter. De standaardwaarde van 476 p/l hoort bij de Grundfos VFS- en Sika-vortexsensoren. Voor de YF-sensoren staat de waarde in de tabel [Pulsen per liter van YF-flowsensoren](./opties.html#pulsen-per-liter-van-yf-flowsensoren); raadpleeg bij een ander type het datablad van je sensor. Aansluiten: zie [Flowsensor aansluiten](../waveshare-5-inch.html#flowsensor-aansluiten-optioneel). |
| **Vermogensbron** | Geschat / *gekoppelde energiemeter* / Extern | Geschat | `Vermogensbron` | Waar het **Stroomverbruik** vandaan komt dat OpenAmber gebruikt voor de COP, de energietellers, analytics en EEBUS. Zie [Vermogensbron kiezen](./opties.html#vermogensbron-kiezen) hieronder. |
| **Kanaal energiemeter** | Totaal / L1 / kanaal 1 / L2 / kanaal 2 / L3 / kanaal 3 | Totaal | `Energiemeter kanaal` | Alleen zichtbaar met een gekoppelde [energiemeter](../configuratie-connectiviteit/energiemeter.html). Welke waarde van de meter de warmtepomp is. `Totaal` telt alle fasen of kanalen op. Kies een fase of kanaal als de meter ook andere groepen meet. |

## Debietbron kiezen


| Bron | Wat je nodig hebt | Hoe het werkt |
| :-- | :-- | :-- |
| **Geen** | Niets | Er wordt geen debiet, thermisch vermogen of COP berekend. |
| **Externe flowsensor (GPIO)** | Een flowsensor met pulsuitgang op de flowsensoringang van het board | OpenAmber telt de pulsen en rekent ze met *Kalibratie externe flowsensor* om naar liters per minuut. Dit is de nauwkeurigste bron. |
| **Pompcurve (flowkalibratie)** | Eén keer een geslaagde [flowkalibratie](../onderhoud.html#flowkalibratie) | Tijdens de kalibratie meet OpenAmber het debiet bij vijf pompstanden (100, 85, 70, 55 en 40 %). Daarna leidt het het debiet af uit de actuele pomp-PWM. Zolang er nog geen geslaagde kalibratie is, gedraagt deze bron zich als `Geen`. |
| **Pompfeedback** | Geen extra hardware | Een schatting op basis van de PWM-terugmelding van pomp P0. Experimenteel en grof; gebruik deze bron alleen als je geen flowsensor hebt en geen kalibratie wilt draaien. |

Het debiet van de gekozen bron staat in de sensor **Debiet** (*Debiet*). Met de pomp uit geven de pompbronnen 0 l/min.

## Vermogensbron kiezen

| Bron | Wat je nodig hebt | Hoe het werkt |
| :-- | :-- | :-- |
| **Geschat** | Niets | OpenAmber schat het verbruik uit de spanning en stroom van de buitenunit, plus de pomp, het verwarmingselement, de carterverwarming en de bodemplaatverwarming. Goed genoeg voor een indruk; de schatting mist onder meer het verbruik van de binnenunit zelf. |
| ***Gekoppelde energiemeter*** | Een Shelly- of HomeWizard-meter op de groep van de warmtepomp, gekoppeld onder [Connectiviteit › Energiemeter](../configuratie-connectiviteit/energiemeter.html) | De meter wordt elke 5 seconden uitgelezen. In de lijst staat hij met zijn naam. Zonder gekoppelde meter staat deze keuze er niet. |
| **Extern** | Een meter in Home Assistant en een automatisering | De waarde van het number `Stroomverbruik extern`, gevuld vanuit Home Assistant. Zie [Vermogen uit Home Assistant](./opties.html#vermogen-uit-home-assistant). |

Krijgt OpenAmber van de gekozen bron geen waarde (de meter antwoordt een minuut niet, of na een herstart heeft Home Assistant nog niets gestuurd), dan gebruikt het de schatting tot er weer een waarde is.

In Home Assistant volgt de sensor `Stroomverbruik` de gekozen bron. De schatting staat altijd in de sensor `Stroomverbruik geschat`.

### Vermogen uit Home Assistant

Heb je een meter die alleen in Home Assistant bekend is (bijvoorbeeld via een andere integratie), zet **Vermogensbron** dan op `Extern` en stuur het vermogen in watt met een automatisering naar OpenAmber:

```yaml
automation:
  - alias: "OpenAmber: vermogen warmtepomp doorsturen"
    trigger:
      - platform: state
        entity_id: sensor.warmtepomp_vermogen
      - platform: homeassistant
        event: start
    condition:
      - condition: template
        value_template: "{{ states('sensor.warmtepomp_vermogen') | is_number }}"
    action:
      - service: number.set_value
        target:
          entity_id: number.openamber_stroomverbruik_extern
        data:
          value: "{{ states('sensor.warmtepomp_vermogen') | float | abs | round(0) }}"
```

Vervang `sensor.warmtepomp_vermogen` door je eigen sensor, in W. Geeft je sensor kW, vermenigvuldig dan met 1000. Na een herstart van OpenAmber gebruikt het de schatting tot de sensor weer verandert.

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
