---
title: Thermostaat
---

# Thermostaat

De thermostaatinstellingen configureren de temperatuurregeling van het binnenklimaat. OpenAmber kan als zelfstandige thermostaat functioneren (via de ingebouwde ruimtetemperatuursensor van het touchscreen) of worden aangestuurd door een externe thermostaat of domoticasysteem.

::: tip Synchronisatie met Home Assistant
De meeste instellingen hieronder zijn via het touchscreen en via Home Assistant aanpasbaar. De standaard setpoints, deadbands en overruns en de BLE-koppelslots staan alleen op het display. Wijzigingen worden direct doorgevoerd en opgeslagen.
:::

## Categorie: Algemeen

![Thermostaat algemeen](/images/instellingen-thermostaat-algemeen.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Thermostaat bron** | Intern / Extern | Extern | `Thermostaat keuze` | Bepaalt welke thermostaat leidend is voor de warmte- en koelvraag. Kies `Intern` als het touchscreen van OpenAmber als kamerthermostaat in de woonkamer hangt. Kies `Extern` wanneer een bestaande kamerthermostaat (potentiaalvrij contact) of Home Assistant de warmtevraag stuurt. |
| **Standaard setpoint verwarmen** | 10.0 t/m 30.0 °C (stap 0.1) | 20.5 °C | – (alleen op het display) | Gewenste kamertemperatuur voor verwarmen na een herstart van het systeem of bij terugkeer naar de standaardinstellingen. |
| **Standaard setpoint koelen** | 18.0 t/m 30.0 °C (stap 0.1) | 24.0 °C | – (alleen op het display) | Gewenste kamertemperatuur voor koelen na een herstart van het systeem. |

---

## Categorie: Externe thermostaat

Staat **Thermostaat bron** op `Extern`, dan komt de warmte- of koelvraag van buiten OpenAmber: van een bedrade kamerthermostaat op de ingangen van de binnenunit, of van Home Assistant via de schakelaars hieronder. Een vraag van het contact óf van de schakelaar is genoeg.

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Uitschakelvertraging (extern signaal)** | 0 t/m 60 min (stap 5) | 0 min | `Uitschakelvertraging externe thermostaat` | Vertraging waarmee de warmte-/koelvraag van een bedrade thermostaat wordt gereset nadat het signaal wegvalt. Voorkomt schakelingen bij een thermostaat die het contact kort laat vallen. Staat op het subtabblad **Externe thermostaat**. |
| **Externe warmtevraag** | Aan / Uit | Uit | `Externe warmtevraag` | Warmtevraag vanuit Home Assistant of een andere externe regeling, voor zone 1. Alleen in Home Assistant, niet op het display. Blijft na een herstart in dezelfde stand staan. |
| **Externe warmtevraag Zone 2** | Aan / Uit | Uit | `Externe warmtevraag Zone 2` | Hetzelfde voor zone 2. |
| **Externe koudevraag** | Aan / Uit | Uit | `Externe koudevraag` | Koelvraag vanuit Home Assistant. Koelen gebeurt alleen als [Koelen toegestaan](./configuratie-koelen.html#categorie-algemeen) aan staat. |

---

## Categorie: Verwarmen

Deze parameters bepalen de hysterese en schakelgrenzen van de interne thermostaat bij verwarmen.

![Thermostaat verwarmen](/images/instellingen-thermostaat-verwarmen.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Deadband verwarmen** | 0.1 t/m 5.0 °C (stap 0.1) | 0.3 °C | – (alleen op het display) | Aantal graden dat de kamertemperatuur onder het setpoint moet zakken voordat de verwarmingsvraag inschakelt (Inschakeltemperatuur = `Setpoint - Deadband`). |
| **Overrun verwarmen** | 0.1 t/m 5.0 °C (stap 0.1) | 0.2 °C | – (alleen op het display) | Aantal graden dat de kamertemperatuur boven het setpoint mag oplopen voordat de verwarmingsvraag stopt (Uitschakeltemperatuur = `Setpoint + Overrun`). Voorkomt dat de verwarming direct bij het bereiken van het setpoint stopt en daarna snel weer start. |

---

## Categorie: Koelen

Deze parameters bepalen de hysterese en schakelgrenzen van de interne thermostaat bij koelen.

![Thermostaat koelen](/images/instellingen-thermostaat-koelen.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Deadband koelen** | 0.1 t/m 5.0 °C (stap 0.1) | 0.5 °C | – (alleen op het display) | Aantal graden dat de kamertemperatuur boven het koelsetpoint moet stijgen voordat de koelvraag inschakelt (Inschakeltemperatuur = `Setpoint + Deadband`). |
| **Overrun koelen** | 0.1 t/m 10.0 °C (stap 0.1) | 3.0 °C | – (alleen op het display) | Aantal graden dat de kamertemperatuur onder het koelsetpoint mag zakken voordat de koeling stopt (Uitschakeltemperatuur = `Setpoint - Overrun`). |

---

## Categorie: Ruimtetemperatuur bron (BLE-sensoren of Home Assistant)

Op display-builds kan OpenAmber temperatuur- en vochtigheidssensoren met Bluetooth LE gebruiken (uitzendingen van ATC, BTHome en SwitchBot). Koppel sensoren via **Connectiviteit > Bluetooth** (schakel Bluetooth in en maak de sensoren zichtbaar met zoeken); ze verschijnen daarna als bron bij de ruimtetemperatuur.

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Bluetooth** | Aan / Uit | Uit | `Bluetooth` | Zet de Bluetooth-ontvanger aan op Connectiviteit > Bluetooth. Sensorkoppeling en gevonden sensoren beheer je op dezelfde pagina. |
| **Ruimtetemperatuur bron** | Tr / BLE 1 / BLE 2 / BLE 3 / Extern | Tr | `Ruimtetemperatuur bron` | Kiest welke sensor de ruimtetemperatuur voor de interne thermostaat levert: de bedrade Tr-sensor van het display, een van de drie gekoppelde BLE-sensoren, of `Extern`: een waarde die Home Assistant aanlevert (zie hieronder). `Extern` is beschikbaar in de bètaversie. |
| **Ruimtetemperatuur extern** | -40 t/m 80 °C (stap 0.1) | leeg | `Ruimtetemperatuur extern` | De waarde voor de bron `Extern`. Vul deze vanuit Home Assistant met een automatisering. Wordt niet opgeslagen: na een herstart is hij leeg tot Home Assistant een nieuwe waarde stuurt. |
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

---

## Categorie: Draadloze thermostaat (ESP-NOW)

Naast de bedrade aansluiting kan OpenAmber via ESP-NOW draadloos met een OpenAmber-thermostaat communiceren: temperaturen, setpoints en modus worden gedeeld en setpoint-/moduscommando's van de thermostaat worden uitgevoerd. Verkeer is versleuteld en voorzien van rollende codes tegen herhaling (replay).

::: warning Standaard gedeactiveerd in Home Assistant
De onderstaande entiteiten zijn standaard gedeactiveerd in Home Assistant (`disabled_by_default`). Zet ze aan via **Instellingen → Entiteiten** (toon uitgeschakelde entiteiten), of gebruik de schakelaar op het display bij **Thermostaat > Externe thermostaat**.
:::

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Draadloze thermostaat** | Aan / Uit | Uit | `Draadloze thermostaat` | Zet de ESP-NOW-thermostaatlink aan (subtabblad Externe thermostaat). Bij de eerste inschakeling genereert OpenAmber een 6-cijferige koppelcode die op de thermostaat moet worden ingevoerd. Werkt alleen wanneer **Thermostaat bron** op `Intern` staat. |
| **Koppelcode** | - | - | `Thermostaat koppelcode` | De gegenereerde koppelcode, zichtbaar onder de schakelaar op het display en als tekstsensor. |
| **Nieuwe koppelcode** | Knop | - | `Thermostaat nieuwe koppelcode` | Genereert een nieuwe koppelcode; de thermostaat moet daarna opnieuw gekoppeld worden. |
