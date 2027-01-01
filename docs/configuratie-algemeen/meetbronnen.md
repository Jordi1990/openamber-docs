---
title: Meetbronnen
---

# Meetbronnen

Op het display: **Instellingen › Algemeen › Meetbronnen**

![Instellingen › Algemeen › Meetbronnen](/images/instellingen/nl/general_meetbronnen.jpg)

Onder Meetbronnen kies je waar OpenAmber het stroomverbruik van de warmtepomp vandaan haalt. Daarmee rekent het de COP, de energietellers, analytics en EEBUS. Een energiemeter koppel je onder [Connectiviteit › Energiemeter](../configuratie-connectiviteit/energiemeter.html).

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Vermogensbron** | Geschat / *gekoppelde energiemeter* / Extern | Geschat | `Vermogensbron` | Waar het **Stroomverbruik** vandaan komt dat OpenAmber gebruikt voor de COP, de energietellers, analytics en EEBUS. Zie [Vermogensbron kiezen](#vermogensbron-kiezen) hieronder. |
| **Kanaal energiemeter** | Totaal / L1 / kanaal 1 / L2 / kanaal 2 / L3 / kanaal 3 | Totaal | `Energiemeter kanaal` | Op het display alleen zichtbaar als een gekoppelde [energiemeter](../configuratie-connectiviteit/energiemeter.html) de vermogensbron is. Welke waarde van de meter de warmtepomp is. `Totaal` telt alle fasen of kanalen op. Kies een fase of kanaal als de meter ook andere groepen meet. |
| **Stroomverbruik nu** | – | – | `Stroomverbruik` | Het actuele vermogen van de gekozen bron. Zo zie je direct wat een andere bron of een ander kanaal doet. Eronder staat waar de waarde vandaan komt, ook als OpenAmber de schatting gebruikt omdat de bron geen actuele waarde heeft. |

## Vermogensbron kiezen

| Bron | Wat je nodig hebt | Hoe het werkt |
| :-- | :-- | :-- |
| **Geschat** | Niets | OpenAmber schat het verbruik uit de spanning en stroom van de buitenunit, plus de pomp, het verwarmingselement, de carterverwarming en de bodemplaatverwarming. Goed genoeg voor een indruk; de schatting mist onder meer het verbruik van de binnenunit zelf. |
| ***Gekoppelde energiemeter*** | Een Shelly- of HomeWizard-meter op de groep van de warmtepomp, gekoppeld onder [Connectiviteit › Energiemeter](../configuratie-connectiviteit/energiemeter.html) | De meter wordt elke 5 seconden uitgelezen. In de lijst staat hij met zijn naam. Zonder gekoppelde meter staat deze keuze er niet. |
| **Extern** | Een meter in Home Assistant en een automatisering | De waarde van het number `Stroomverbruik extern`, gevuld vanuit Home Assistant. Zie [Vermogen uit Home Assistant](#vermogen-uit-home-assistant). |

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
