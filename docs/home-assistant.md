---
title: Integratie met Home Assistant
---

# Integratie met Home Assistant

Deze pagina focust op geavanceerde aansturing van OpenAmber vanuit Home Assistant.

Doelen:

1. Betrouwbare koppeling en veilige basis.
2. Dynamische regeling voor verwarmen en koelen, zoals een eigen stooklijn, nachtverlaging en warmte bufferen.
3. Slimme energie-aansturing op dynamische tarieven zonder fysieke SG-relais.

## Basisprincipes

::: tip Entity-id's in de voorbeelden
De voorbeelden gebruiken de entity-id's die Home Assistant aanmaakt bij de standaard apparaatnaam *OpenAmber*, zoals `select.openamber_verwarmingsmodus`. Heeft jouw apparaat een andere naam, pas de id's dan aan. Je vindt ze in Home Assistant bij de entiteit.
:::

Belangrijke OpenAmber-entiteitstypen:

1. Schakelaars: `switch.*`
2. Numerieke instellingen: `number.*`
3. Keuzes: `select.*`
4. Tijdwaarden (schema): `datetime.*`

### Essentiële randvoorwaarden

Controleer voor geavanceerde automatiseringen:

1. *Verwarmingsmodus* staat op de juiste modus.
2. *Koelmodus* staat op de juiste modus.
3. Thermostaatbron (*Thermostaat keuze*) past bij je strategie.

Voorbeeld:

1. Wil je *Handmatig setpoint Cv-aanvoertemperatuur* dynamisch sturen voor verwarmen: zet *Verwarmingsmodus* op `Extern setpoint`.
2. Wil je extern koelsetpoint sturen via *Handmatig setpoint Cv-aanvoertemperatuur*: zet *Koelmodus* op `Extern setpoint`.

### Aanvoertemperatuur sturen: extern setpoint of stooklijnverschuiving

Voor verwarmen kun je de aanvoertemperatuur op twee manieren vanuit Home Assistant sturen:

| | Extern setpoint | Stooklijnverschuiving |
| :-- | :-- | :-- |
| **Wat je stuurt** | De volledige aanvoertemperatuur van zone 1, via *Handmatig setpoint Cv-aanvoertemperatuur*. | Een correctie in °C bovenop de stooklijn van het display, via *Stooklijn verschuiving zone 1* en *Stooklijn verschuiving zone 2*. |
| **Verwarmingsmodus** | `Extern setpoint` | `Stooklijn` |
| **Geschikt voor** | Een eigen stooklijn of regeling in Home Assistant. | Nachtverlaging, of warmte bufferen bij goedkope stroom of zonne-overschot. |
| **Voorbeeld** | Voorbeeld 1 | Voorbeeld 2 en 3 |

::: tip De stooklijnverschuiving is geen instelling
*Stooklijn verschuiving zone 1* en *Stooklijn verschuiving zone 2* staan niet op het display. Ze zijn bedoeld om vanuit Home Assistant te schrijven en worden niet opgeslagen: na een herstart van OpenAmber staan ze weer op 0. Laat je automatisering de waarde daarom opnieuw schrijven zodra OpenAmber weer bereikbaar is, zoals in de voorbeelden hieronder.
:::

Zo werkt de verschuiving:

1. Bereik -10 t/m +10 °C in stappen van 0,5 °C. Negatief is kouder, positief is warmer.
2. De verschuiving komt bovenop de stooklijn van die zone. Het resultaat blijft binnen 15–45 °C, en de [maximale aanvoertemperatuur](./configuratie-verwarmen/beveiliging.html) blijft de harde grens.
3. Met *Verwarmingsmodus* op `Extern setpoint` doet de verschuiving voor zone 1 niets. Verwerk de correctie dan in je eigen berekening. Zone 2 volgt altijd zijn stooklijn, dus daar werkt de verschuiving altijd.
4. De verschuiving verandert alleen de watertemperatuur. Of er warmtevraag is, bepaalt nog steeds de thermostaat.

## Voorbeeld 1: Dynamische stooklijn via extern setpoint

Doel:

1. Op basis van buitentemperatuur een dynamisch aanvoersetpoint bepalen.
2. Dat setpoint wegschrijven naar *Handmatig setpoint Cv-aanvoertemperatuur*.

Vereiste OpenAmber-instelling:

1. *Verwarmingsmodus* = `Extern setpoint`.

### Input helper

Maak een helper voor de minimale en maximale aanvoertemperatuur:

```yaml
input_number:
  oa_min_aanvoer:
    name: OA minimum aanvoer
    min: 20
    max: 45
    step: 1
    unit_of_measurement: "degC"
    initial: 25
  oa_max_aanvoer:
    name: OA maximum aanvoer
    min: 20
    max: 55
    step: 1
    unit_of_measurement: "degC"
    initial: 40
```

### Templatesensor voor dynamisch setpoint

Pas de buitentemperatuursensor naar jouw situatie aan.

```yaml
template:
  - sensor:
      - name: oa_dynamisch_verwarmen_setpoint
        unit_of_measurement: "degC"
        state: >-
          {% set ta = states('sensor.buitentemperatuur') | float(10) %}
          {% set t_min = states('input_number.oa_min_aanvoer') | float(25) %}
          {% set t_max = states('input_number.oa_max_aanvoer') | float(40) %}
          {% set raw = t_max - ((ta + 10) * (t_max - t_min) / 25) %}
          {% set clipped = [t_max, [raw, t_min] | max] | min %}
          {{ clipped | round(0) }}
```

### Automatisering naar OpenAmber

```yaml
automation:
  - id: oa_dynamische_stooklijn_naar_manual_setpoint
    alias: OpenAmber dynamische stooklijn naar manual_setpoint
    mode: restart
    trigger:
      - platform: state
        entity_id:
          - sensor.oa_dynamisch_verwarmen_setpoint
      - platform: time_pattern
        minutes: "/10"
    condition:
      - condition: state
        entity_id: select.openamber_verwarmingsmodus
        state: Extern setpoint
    action:
      - service: number.set_value
        target:
          entity_id: number.openamber_handmatig_setpoint_cv_aanvoertemperatuur
        data:
          value: "{{ states('sensor.oa_dynamisch_verwarmen_setpoint') | float(30) }}"
```

## Voorbeeld 2: Nachtverlaging met de stooklijnverschuiving

Doel:

1. 's Nachts de stooklijn een paar graden omlaag zetten.
2. 's Ochtends op tijd weer terug naar 0, zodat de woning warm is als je opstaat.

Vereiste OpenAmber-instelling:

1. *Verwarmingsmodus* = `Stooklijn`.

```yaml
automation:
  - id: oa_nachtverlaging
    alias: OpenAmber nachtverlaging
    mode: restart
    trigger:
      - platform: time
        at:
          - "22:00:00"
          - "05:00:00"
      - platform: homeassistant
        event: start
      # OpenAmber is herstart, de verschuiving staat weer op 0
      - platform: state
        entity_id: number.openamber_stooklijn_verschuiving_zone_1
        from: unavailable
    variables:
      nacht: "{{ now() >= today_at('22:00') or now() < today_at('05:00') }}"
    action:
      - service: number.set_value
        target:
          entity_id:
            - number.openamber_stooklijn_verschuiving_zone_1
            # Alleen als je een zone 2 hebt
            - number.openamber_stooklijn_verschuiving_zone_2
        data:
          value: "{{ -3 if nacht else 0 }}"
```

Tips:

1. Vloerverwarming is traag. Zet de verschuiving daarom 1 tot 2 uur voor het opstaan terug naar 0.
2. Houd de verlaging bescheiden, bijvoorbeeld 2 tot 4 °C aanvoertemperatuur. Wat de woning 's nachts afkoelt, moet 's ochtends met een hogere aanvoertemperatuur worden ingehaald, en dat kost rendement. In een goed geïsoleerde woning met vloerverwarming levert nachtverlaging met een warmtepomp vaak weinig op.

## Voorbeeld 3: Warmte bufferen met de stooklijnverschuiving

Doel:

1. Bij goedkope stroom of zonne-overschot iets warmer stoken, zodat de vloer en de woning warmte opslaan.
2. Bij dure stroom iets lager stoken en die opgeslagen warmte gebruiken.

Vereiste OpenAmber-instelling:

1. *Verwarmingsmodus* = `Stooklijn`.

Pas de prijssensor en de vermogenssensor (in W, negatief bij teruglevering) aan naar jouw situatie.

```yaml
automation:
  - id: oa_warmte_bufferen
    alias: OpenAmber warmte bufferen
    mode: restart
    trigger:
      - platform: state
        entity_id: sensor.energieprijs_actueel
      - platform: time_pattern
        minutes: "/15"
      # OpenAmber is herstart, de verschuiving staat weer op 0
      - platform: state
        entity_id: number.openamber_stooklijn_verschuiving_zone_1
        from: unavailable
    variables:
      prijs: "{{ states('sensor.energieprijs_actueel') | float(0.25) }}"
      netvermogen: "{{ states('sensor.netvermogen') | float(0) }}"
      shift: >-
        {% if prijs <= 0.10 or netvermogen < -1500 %}
          3
        {% elif prijs >= 0.35 %}
          -2
        {% else %}
          0
        {% endif %}
    action:
      - service: number.set_value
        target:
          entity_id: number.openamber_stooklijn_verschuiving_zone_1
        data:
          value: "{{ shift | float }}"
```

Tips:

1. Bufferen werkt alleen als er warmtevraag is. Stuur je met een externe aan/uit-thermostaat, verhoog dan in de goedkope uren ook het kamersetpoint een halve tot hele graad.
2. Een hogere aanvoertemperatuur geeft een lagere COP. Bufferen loont dus alleen bij een duidelijk prijsverschil of gratis zonnestroom.
3. Gebruik je *Verwarmingsmodus* `Extern setpoint` (voorbeeld 1), tel de correctie dan op in je templatesensor in plaats van de verschuiving te schrijven.

## Voorbeeld 4: Koelen op basis van dauwpunt

::: tip Ingebouwd in OpenAmber
OpenAmber kan dit zelf, zie [Koelen › Dauwpunt](./configuratie-koelen/dauwpunt.html). Gebruik dit voorbeeld alleen als je het setpoint zelf in Home Assistant wilt berekenen.
:::

Doel:

1. Condensatierisico beperken.
2. Koelsetpoint adaptief maken op basis van dauwpunt + veiligheidsmarge.

Vereiste OpenAmber-instelling:

1. *Koelmodus* = `Extern setpoint`.

### Benodigde sensoren

1. Ruimtetemperatuur.
2. Relatieve luchtvochtigheid.

### Dauwpunt-template

```yaml
template:
  - sensor:
      - name: oa_dauwpunt
        unit_of_measurement: "degC"
        state: >-
          {% set t = states('sensor.kamer_temperatuur') | float(23) %}
          {% set rh = states('sensor.kamer_luchtvochtigheid') | float(55) %}
          {% set a = 17.27 %}
          {% set b = 237.7 %}
          {% set alpha = ((a * t) / (b + t)) + (rh / 100) | log %}
          {{ ((b * alpha) / (a - alpha)) | round(1) }}
      - name: oa_koel_setpoint_dauwpuntveilig
        unit_of_measurement: "degC"
        state: >-
          {% set dp = states('sensor.oa_dauwpunt') | float(15) %}
          {% set marge = 2.0 %}
          {% set target = dp + marge %}
          {% set min_allowed = 16 %}
          {% set max_allowed = 24 %}
          {{ [max_allowed, [target, min_allowed] | max] | min | round(1) }}
```

### Automatisering naar extern koelsetpoint

```yaml
automation:
  - id: oa_dauwpunt_koeling_naar_manual_setpoint
    alias: OpenAmber dauwpuntgestuurd koelen
    mode: restart
    trigger:
      - platform: state
        entity_id:
          - sensor.oa_koel_setpoint_dauwpuntveilig
      - platform: time_pattern
        minutes: "/10"
    condition:
      - condition: state
        entity_id: select.openamber_koelmodus
        state: Extern setpoint
    action:
      - service: number.set_value
        target:
          entity_id: number.openamber_handmatig_setpoint_cv_aanvoertemperatuur
        data:
          value: "{{ states('sensor.oa_koel_setpoint_dauwpuntveilig') | float(19) }}"
```

## Voorbeeld 5: Dynamische tarieven met SG-modus (zonder relais)

Doel:

1. Geen fysieke SG Ready-ingangen gebruiken.
2. Toch sturen op goedkope en dure uren via *SG-Ready modus*.

SG-modi in OpenAmber:

1. Normaal
2. Blokkeren
3. Boost
4. Max boost

### Input helper voor prijsdrempels

```yaml
input_number:
  oa_prijs_goedkoop:
    name: OA prijs goedkoop
    min: -1
    max: 1
    step: 0.01
    unit_of_measurement: "EUR/kWh"
    initial: 0.10
  oa_prijs_duur:
    name: OA prijs duur
    min: -1
    max: 2
    step: 0.01
    unit_of_measurement: "EUR/kWh"
    initial: 0.35
```

### Automatisering op basis van dynamische prijs

Vervang de prijsentiteit door die van jouw energieleverancier/integratie.

```yaml
automation:
  - id: oa_sg_mode_op_dynamische_prijs
    alias: OpenAmber SG modus op dynamische prijs
    mode: single
    trigger:
      - platform: state
        entity_id: sensor.energieprijs_actueel
      - platform: time_pattern
        minutes: "/15"
    variables:
      prijs: "{{ states('sensor.energieprijs_actueel') | float(0.25) }}"
      goedkoop: "{{ states('input_number.oa_prijs_goedkoop') | float(0.10) }}"
      duur: "{{ states('input_number.oa_prijs_duur') | float(0.35) }}"
    action:
      - choose:
          - conditions:
              - condition: template
                value_template: "{{ prijs <= goedkoop }}"
            sequence:
              - service: select.select_option
                target:
                  entity_id: select.openamber_sg_ready_modus
                data:
                  option: Boost
          - conditions:
              - condition: template
                value_template: "{{ prijs >= duur }}"
            sequence:
              - service: select.select_option
                target:
                  entity_id: select.openamber_sg_ready_modus
                data:
                  option: Blokkeren
        default:
          - service: select.select_option
            target:
              entity_id: select.openamber_sg_ready_modus
            data:
              option: Normaal
```

## Debuggen en veilig testen

Aanbevolen testvolgorde:

1. Eerst alleen waarden loggen in templatesensoren.
2. Daarna automatiseringen activeren met lage impact (kleine stapgrootte).
3. Pas daarna agressievere boosts of blokkeringen gebruiken.

Praktische checks:

1. Controleer of de juiste modus actief is voordat je setpoints schrijft.
2. Gebruik een tijdgebaseerde trigger als vangnet bij gemiste state-events.
3. Beperk updatefrequentie om onrustig gedrag te voorkomen.
