---
title: Algemeen
---

# Algemeen

Op het display: **Instellingen › Thermostaat › Algemeen**

![Instellingen › Thermostaat › Algemeen](/images/instellingen/nl/thermostat_setpoints.jpg)

## Algemeen

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Thermostaat bron** | Intern / Extern | Extern | `Thermostaat keuze` | Bepaalt welke thermostaat leidend is voor de warmte- en koelvraag. Kies `Intern` als het touchscreen van OpenAmber als kamerthermostaat in de woonkamer hangt. Kies `Extern` wanneer een bestaande kamerthermostaat (potentiaalvrij contact) of Home Assistant de warmtevraag stuurt. |
| **Standaard setpoint verwarmen** | 10.0 t/m 30.0 °C (stap 0.1) | 20.5 °C | – (alleen op het display) | Gewenste kamertemperatuur voor verwarmen na een herstart van het systeem of bij terugkeer naar de standaardinstellingen. |
| **Standaard setpoint koelen** | 18.0 t/m 30.0 °C (stap 0.1) | 24.0 °C | – (alleen op het display) | Gewenste kamertemperatuur voor koelen na een herstart van het systeem. |

## Ruimtetemperatuur bron (BLE-sensoren of Home Assistant)

Op display-builds kan OpenAmber temperatuur- en vochtigheidssensoren met Bluetooth LE gebruiken (uitzendingen van ATC, BTHome en SwitchBot). Koppel sensoren via **[Connectiviteit › Bluetooth](../configuratie-connectiviteit/bluetooth.html)** (schakel Bluetooth in en maak de sensoren zichtbaar met zoeken); ze verschijnen daarna als bron bij de ruimtetemperatuur.

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Bluetooth** | Aan / Uit | Uit | `Bluetooth` | Zet de Bluetooth-ontvanger aan op [Connectiviteit › Bluetooth](../configuratie-connectiviteit/bluetooth.html). Sensorkoppeling en gevonden sensoren beheer je op dezelfde pagina. |
| **Ruimtetemperatuur bron** | Tr / BLE 1 / BLE 2 / BLE 3 / Extern | Tr | `Ruimtetemperatuur bron` | Kiest welke sensor de ruimtetemperatuur voor de interne thermostaat levert: de bedrade Tr-sensor van het display, een van de drie gekoppelde BLE-sensoren, of `Extern`: een waarde die Home Assistant aanlevert (zie hieronder). |
| **Ruimtetemperatuur extern** | -40 t/m 80 °C (stap 0.1) | leeg | `Ruimtetemperatuur extern` | De waarde voor de bron `Extern`. Vul deze vanuit Home Assistant met een automatisering. Wordt niet opgeslagen: na een herstart is hij leeg tot Home Assistant een nieuwe waarde stuurt. |
| **Luchtvochtigheid ruimte extern** | 0 t/m 100 % (stap 1) | leeg | `Luchtvochtigheid ruimte extern` | De luchtvochtigheid bij de bron `Extern`, nodig voor de [dauwpuntbeveiliging bij koelen](../configuratie-koelen/dauwpunt.html). Wordt net als de temperatuur niet opgeslagen. |
| **BLE sensor MAC** | MAC-adres | leeg | – (alleen op het display) | Het MAC-adres van de sensor in koppelslot 1 t/m 3. Sensoren die langer dan de timeout niets hebben uitgezonden, worden als onbetrouwbaar gemarkeerd. |

### Ruimtetemperatuur uit Home Assistant

Heb je al een temperatuursensor in Home Assistant (bijvoorbeeld een Zigbee-sensor), dan kun je die als ruimtetemperatuur gebruiken. Zet **Ruimtetemperatuur bron** op `Extern` en stuur de waarde met een automatisering naar OpenAmber bij elke verandering:

```yaml
automation:
  - alias: "OpenAmber: ruimtetemperatuur doorsturen"
    trigger:
      - platform: state
        entity_id: sensor.woonkamer_temperatuur
      - platform: homeassistant
        event: start
    condition:
      - condition: template
        value_template: "{{ states('sensor.woonkamer_temperatuur') | is_number }}"
    action:
      - service: number.set_value
        target:
          entity_id: number.openamber_ruimtetemperatuur_extern
        data:
          value: "{{ states('sensor.woonkamer_temperatuur') | float }}"
```

Vervang `sensor.woonkamer_temperatuur` door je eigen sensor. Na een herstart van OpenAmber is de waarde leeg tot de sensor weer verandert; zonder waarde regelt de interne thermostaat niet.

### Luchtvochtigheid uit Home Assistant

Voor de [dauwpuntbeveiliging bij koelen](../configuratie-koelen/dauwpunt.html) stuur je bij de bron `Extern` ook de luchtvochtigheid van dezelfde ruimte, bij elke verandering en elke paar minuten. OpenAmber controleert niet hoe oud de waarde is: valt je sensor uit, dan blijft de laatste waarde gelden.

```yaml
automation:
  - alias: "OpenAmber: luchtvochtigheid ruimte doorsturen"
    trigger:
      - platform: state
        entity_id: sensor.woonkamer_luchtvochtigheid
      - platform: time_pattern
        minutes: "/5"
    condition:
      - condition: template
        value_template: "{{ states('sensor.woonkamer_luchtvochtigheid') | is_number }}"
    action:
      - service: number.set_value
        target:
          entity_id: number.openamber_luchtvochtigheid_ruimte_extern
        data:
          value: "{{ states('sensor.woonkamer_luchtvochtigheid') | float }}"
```
