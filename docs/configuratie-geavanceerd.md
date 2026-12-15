---
title: Geavanceerd
---

# Geavanceerd

De geavanceerde instellingenpagina bevat parameters voor het fijnslijpen van de PID-regelaars (compressor, pomp en mengventielen), de bodemplaatverwarming, de ontdooicyclus (defrost), de compressor, de ventilator van de buitenunit en de flowbewaking.

::: tip Zichtbaarheid
Deze pagina en bijbehorende tabbladen worden zichtbaar zodra **Geavanceerde instellingen** is ingeschakeld op de [pagina Algemeen](./configuratie-algemeen.html).
:::

::: warning Let op bij PID- en defrostwijzigingen
De fabrieksinstellingen zijn met zorg gekozen voor typische Nederlandse woningen met vloerverwarming. Verander PID-parameters en defrost-registers alleen als je bekend bent met regeltechniek. Pas waarden altijd in zeer kleine stappen aan.
:::

## Categorie: PID Control Verwarmen

De PID-regelaar voor verwarmen stuurt het vermogen en toerental van de compressor aan op basis van het verschil tussen de actuele watertemperatuur en het berekende cv-aanvoersetpoint.

![Verwarmen PID](/images/instellingen-geavanceerd-pid-1.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Verwarmen PID P (Kp)** | 0.00 t/m 3.00 (stap 0.01) | 0.60 | `number.pid_heat_kp` | Proportionele versterking: bepaalt hoe fel de compressor optoert bij een temperatuurafwijking. Een hogere waarde reageert sneller op afkoeling, maar vergroot de kans op overshoot en pendelen; een lagere waarde geeft een rustiger maar trager verloop. |
| **Verwarmen PID I (Ki)** | 0.0000 t/m 0.0500 (stap 0.0001) | 0.0020 | `number.pid_heat_ki` | Integrale term: elimineert aanhoudende kleine afwijkingen tussen actuele temperatuur en het setpoint. Een lage waarde past het beste bij de trage respons van vloerverwarming. |
| **Verwarmen PID D (Kd)** | 0.00 t/m 25.00 (stap 0.01) | 0.70 | `number.pid_heat_kd` | Derivatieve term: dempt snelle temperatuurschommelingen en voorkomt overshoot wanneer de doeltemperatuur snel nadert. |
| **Verwarmen PID deadband (+/-)** | 0.0 t/m 5.0 °C (stap 0.1) | 1.0 °C | `number.pid_heat_deadband` | Neutrale zone rond het setpoint waarin het PID-uitgangssignaal constant blijft. Voorkomt dat de compressor onrustig continu van frequentie wisselt bij minimale fluctuaties. |

---

## Categorie: PID Control Koelen

De PID-regelaar voor koelen stuurt de compressor aan wanneer het systeem in koelmodus actief is.

![Koelen PID](/images/instellingen-geavanceerd-pid-2.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Koelen PID P (Kp)** | 0.00 t/m 3.00 (stap 0.01) | 0.60 | `number.pid_cool_kp` | Proportionele actie voor de koelregeling. Bepaalt hoe fel de regeling reageert op een oplopende watertemperatuur. |
| **Koelen PID I (Ki)** | 0.0000 t/m 0.0500 (stap 0.0001) | 0.0020 | `number.pid_cool_ki` | Integrale term voor het compenseren van blijvende koeltemperatuurafwijkingen. |
| **Koelen PID D (Kd)** | 0.00 t/m 25.00 (stap 0.01) | 0.70 | `number.pid_cool_kd` | Derivatieve actie voor stabiliteit rond het koelsetpoint. |
| **Koelen PID deadband (+/-)** | 0.0 t/m 5.0 °C (stap 0.1) | 1.0 °C | `number.pid_cool_deadband` | Dode band rond het koelsetpoint waarin de compressor op een stabiele capaciteit blijft draaien. |

---

## Categorie: PID Deadband

Overzicht en snelle instelling van de neutrale zones rond het setpoint voor zowel verwarmen als koelen.

![Pomp deadband](/images/instellingen-geavanceerd-pid-3.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Verwarmen PID deadband (+/-)** | 0.0 t/m 5.0 °C (stap 0.1) | 1.0 °C | `number.pid_heat_deadband` | Neutrale band rond het verwarmingssetpoint. |
| **Koelen PID deadband (+/-)** | 0.0 t/m 5.0 °C (stap 0.1) | 1.0 °C | `number.pid_cool_deadband` | Neutrale band rond het koelsetpoint. |

---

## Categorie: PID Control Pomp P0

Regelt de automatische toerentalmodulatie van de primaire circulatiepomp (P0) op basis van de delta-T over de warmtepomp.

![Pomp P0 PID](/images/instellingen-geavanceerd-pid-4.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Pomp P0 PID P (Kp)** | 0.00 t/m 1.00 (stap 0.01) | 0.12 | `number.pump_p0_pid_kp` | Proportionele versterking: verhoogt het pompdebiet snel wanneer de delta-T (Tuo - Tui) boven het streefniveau oploopt. |
| **Pomp P0 PID I (Ki)** | 0.0000 t/m 0.0100 (stap 0.0001) | 0.0015 | `number.pump_p0_pid_ki` | Integrale factor: zorgt voor een uiterst rustige aanpassing aan de traagheid van het leidingnetwerk zonder dat de pomp gaat jagen. |
| **Pomp P0 PID D (Kd)** | 0.00 t/m 2.00 (stap 0.01) | 0.00 | `number.pump_p0_pid_kd` | Differentiële demping bij abrupte druk- of debietwisselingen. |

---

## Categorie: PID mengventielen

Regelt de PID-regelaars van de mengventielen van zone 1 en zone 2 (alleen zichtbaar als het [mengventiel aanwezig](./configuratie-algemeen.html#categorie-mengventielen) is). De regelaar stuurt het ventiel naar de stooklijn van die zone.

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Mengventiel zone 1 PID Kp** | 0.00 t/m 5.00 (stap 0.01) | 1.00 | `number.pid_mixing_valve_zone1_kp` | Proportionele versterking: hoe sterk het ventiel reageert op een afwijking van de zone-aanvoertemperatuur. |
| **Mengventiel zone 1 PID Ki** | 0.0000 t/m 0.0500 (stap 0.0001) | 0.0050 | `number.pid_mixing_valve_zone1_ki` | Integrale term: haalt een blijvende kleine afwijking weg. |
| **Mengventiel zone 1 PID Kd** | 0.00 t/m 25.00 (stap 0.01) | 0.00 | `number.pid_mixing_valve_zone1_kd` | Derivatieve term: dempt snelle veranderingen. |
| **Mengventiel zone 1 PID deadband** | 0.0 t/m 5.0 °C (stap 0.1) | 1.0 °C | `number.pid_mixing_valve_zone1_deadband` | Binnen deze afstand van het setpoint blijft het ventiel staan. |

Voor zone 2 zijn er dezelfde vier instellingen, met `zone2` in de naam (`number.pid_mixing_valve_zone2_kp` enzovoort).

---

## Categorie: Bodemplaat

Deze instellingen sturen het elektrische verwarmingselement in de lekbak van de buitenunit aan om ijsafzetting bij vrieskou en condensafvoer te voorkomen.

::: note Directe Modbus-koppeling
Deze instellingen worden direct gecommuniceerd met de EEPROM-holdingregisters van de buitenunit (registers 3236, 3237 en 3238).
:::

![Bodemplaat](/images/instellingen-geavanceerd-bodemplaat.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Bodemplaat** | Onbekend / Buitentemperatuur / Tijdens defrost | Tijdens defrost | `select.bottomplate_heater_mode` | Bepaalt wanneer het lekbakelement inschakelt (register 3236). Bij `Tijdens defrost` schakelt het element in zodra de ontdooicyclus start en stopt het 2 minuten na afloop. Bij `Buitentemperatuur` schakelt het in onder de ingestelde buitentemperatuur. |
| **Starttemperatuur bodemplaat** | -10 t/m 10 °C (stap 1) | 4 °C *(34 raw)* | `number.bottomplate_heater_ambient_temperature_start` | Buitentemperatuurdrempel waaronder het bodemplaatelement inschakelt in buitentemperatuurmodus (register 3237, ruwe waarde = T + 30). |
| **Stop-hysterese bodemplaat** | 1 t/m 10 °C (stap 1) | 3 °C | `number.bottomplate_heater_ambient_hysteresis_stop` | Hysterese voor het uitschakelen van de bodemplaatverwarming (register 3238). Uitschakeling vindt plaats bij `Starttemperatuur + Hysterese`. Deze entiteit is standaard gedeactiveerd in Home Assistant. |

---

## Categorie: Defrost

De ontdooiinstellingen staan op het display onder **Geavanceerd > Defrost**, verdeeld over vijf subtabbladen. Welke je ziet, hangt af van de **Defrost controle**:

| Subtabblad | Inhoud | Zichtbaar |
| :-- | :-- | :-- |
| **Algemeen** | Defrost controle; bij OpenAmber ook het minimale interval en de bron van de buitenluchtvochtigheid | altijd |
| **Luchtvochtigheid** | Drempel en grens Tp van de ijsteller, actuele vochtigheid en ijsteller | bij OpenAmber |
| **Starttemperaturen unit** | De starttemperaturen van de buitenunit zelf | bij Buitenunit |
| **Einde defrost** | Stoptemperatuur en maximale ontdooitijd van de buitenunit | bij Buitenunit |
| **Status** | Draaitijd en interval sinds de laatste defrost, ijsteller, laatste trigger en defrostduur, plus een knop om een ontdooicyclus te forceren | bij OpenAmber |

Hoe de OpenAmber-defrost werkt en wanneer een vochtigheidssensor helpt, staat op [Ontdooien (defrost)](./defrost.html).

### OpenAmber-defrost (subtabbladen Algemeen en Luchtvochtigheid)

::: tip Beschikbaarheid
De OpenAmber-defrost en de subtabbladen Luchtvochtigheid en Status zitten in de **bètaversie** van de firmware, via het [bètakanaal](./installatie/firmware-flashen.html#updaten-en-updatekanaal). In de stabiele release 0.9.3 zitten ze nog niet.
:::

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Defrost controle** | Buitenunit / OpenAmber | Buitenunit | `select.defrost_control_select` | Wie het moment van ontdooien bepaalt. Bij `Buitenunit` (fabrieksstandaard) doet de buitenunit dit met haar eigen logica, zoals voorheen. Bij `OpenAmber` beslist OpenAmber zelf en vraagt het de buitenunit te ontdooien. Wijzigen vraagt op het display om bevestiging. OpenAmber zet register 3274 bij elke wijziging en na elke herstart opnieuw. |
| **Minimaal interval** | 30 t/m 120 min (stap 5) | 35 min | `number.custom_defrost_min_runtime` | Alleen bij OpenAmber: compressordraaitijd waarmee het adaptieve interval begint, en de minimale draaitijd tussen twee ontdooicycli. |
| **Bron buitenvochtigheid** | Geen / BLE 1 / BLE 2 / BLE 3 / Extern | Geen | `select.outdoor_humidity_source_select` | Alleen bij OpenAmber: bron van de buitenluchtvochtigheid voor de ijsteller. Een gekoppelde Bluetooth-sensor, of `Extern` voor een waarde uit Home Assistant. Staat op het subtabblad **Algemeen**. Alleen op de schermboards. |
| **Luchtvochtigheid buiten extern** | 0 t/m 100 % (stap 1) | leeg | `number.external_outdoor_humidity` | De waarde voor de bron `Extern`. Vul deze vanuit Home Assistant met een automatisering, zie [Sensor uit Home Assistant](./defrost.html#sensor-uit-home-assistant). Wordt niet opgeslagen: na een herstart leeg tot Home Assistant een nieuwe waarde stuurt. |
| **Drempel ijsteller** | 0 t/m 300 Pa·h (stap 5) | 90 Pa·h | `number.custom_defrost_ice_threshold` | Alleen met een geldige vochtigheid: bij deze opgetelde ijsgroei start een ontdooicyclus; 0 schakelt de ijsteller uit. OpenAmber past de drempel zelf aan na korte of lange ontdooicycli (tussen −30 en +60 Pa·h rond deze waarde); de sensor *Defrost drempel ijsteller actueel* toont de drempel die nu geldt. |
| **Grens Tp ijsteller** | -3.0 t/m 0.0 °C (stap 0.5) | -1.0 °C | `number.custom_defrost_ice_max_tp` | De ijsteller telt alleen zolang de verdampertemperatuur Tp onder deze grens ligt. Tp wordt op het koudste punt van de verdamper gemeten; net onder 0 °C is een groot deel van de lamellen nog boven het vriespunt en loopt condens als water weg. Lager = alleen koudere verdampers tellen mee. |

Op het subtabblad **Status** kun je een ontdooicyclus forceren. Dat werkt alleen tijdens verwarmen met draaiende compressor en niet binnen 30 minuten draaitijd na de vorige ontdooicyclus. Reageert de buitenunit niet op een verzochte defrost, dan stopt de regeling met de fout **TO10 - Defrost start timeout**; die blijft staan totdat je de fout reset.

### Defrost van de buitenunit (subtabbladen Starttemperaturen unit en Einde defrost)

Deze waarden gebruikt de buitenunit als die zelf het moment van ontdooien bepaalt (Defrost controle = `Buitenunit`). Ze worden direct naar de holdingregisters van de buitenunit geschreven.

::: warning Experimenteel en niet blijvend
Wijzigingen worden niet in de buitenunit opgeslagen: na een stroomonderbreking van de buitenunit staan ze weer op de standaardwaarde. De entiteiten zijn standaard gedeactiveerd in Home Assistant (`disabled_by_default`). Zet ze aan via **Instellingen → Entiteiten** (toon uitgeschakelde entiteiten) om ze te gebruiken.
:::

![Defrost](/images/instellingen-geavanceerd-defrost-1.jpg)
![Defrost](/images/instellingen-geavanceerd-defrost-2.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Defrost starttemperatuur 1** | -15 t/m 5 °C (stap 1) | -3 °C *(27 raw)* | `number.enter_defrost_temperature` | Verdampertemperatuur waaronder de buitenunit gaat ontdooien bij een buitentemperatuur vanaf 3 °C (register 3276, ruwe waarde = T + 30). |
| **Defrost starttemperatuur 2** | -15 t/m 0 °C (stap 1) | -3 °C *(27 raw)* | `number.enter_defrost_temperature_2` | Idem bij een buitentemperatuur van -3 tot 3 °C (register 3336). |
| **Defrost starttemperatuur 3** | -15 t/m 0 °C (stap 1) | -5 °C *(25 raw)* | `number.enter_defrost_temperature_3` | Idem bij een buitentemperatuur van -10 tot -3 °C (register 3337). |
| **Defrost starttemperatuur 4** | -15 t/m 0 °C (stap 1) | -12 °C *(18 raw)* | `number.enter_defrost_temperature_4` | Idem bij een buitentemperatuur onder -10 °C (register 3338). |
| **Exit defrost temperatuur** | 0 t/m 25 °C (stap 1) | 17 °C *(47 raw)* | `number.exit_defrost_temperature` | Temperatuur van de buitenwarmtewisselaar waarop de ontdooicyclus als voltooid wordt beschouwd en de vierwegklep terugschakelt naar verwarmen (register 3277, ruwe waarde = T + 30). |
| **Maximale ontdooitijd** | 1 t/m 30 min (stap 1) | 8 min | `number.max_defrost_time` | Maximale duur van een ontdooicyclus (register 3278). |

---

## Categorie: Compressor

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Compressor hysterese** | 0.1 t/m 2.0 °C (stap 0.1) | 1.0 °C | `number.compressor_hysteresis` | Zolang de regeltemperatuur binnen deze afstand van het setpoint blijft, wordt de huidige compressorstand vastgehouden. Voorkomt dat de PID-uitgang binnen de deadband de compressor tussen twee aangrenzende vermogensstanden laat schakelen. |
| **Buitenunit optimalisaties** | Aan / Uit | Aan | `switch.outdoor_unit_optimizations_enabled` | Schrijft bij het starten de OpenAmber-frequentietabel naar het RAM van de buitenunit (stand 1 t/m 10: verwarmen 20/28/36/43/55/63/72/79/85/90 Hz, koelen 20/26/30/36/43/48/55/69/74/82 Hz) en schakelt de eigen begrenzing van de unit per buitentemperatuur uit; OpenAmber past die begrenzing dan zelf toe. De lagere frequenties in de lage standen geven meer regelruimte bij licht belaste systemen. Wat dat betekent voor het minimumvermogen per model staat bij [Vermogen en rendement](./vermogen-en-rendement.html). Wordt overgeslagen bij HPS-buitenunits. |

::: tip Standaard frequentietabel
Staat **Buitenunit optimalisaties** uit, dan blijft de standaard frequentietabel van de buitenunit actief; de Hz-waarden per vermogensstand hangen dan af van de firmware van de buitenunit. De vermogensstanden begrenzen altijd alleen het maximum; de PID regelt daarbinnen.
:::

---

## Categorie: Ventilator

Met deze instellingen pas je het toerental van de ventilator van de buitenunit aan. De buitenunit kiest het laagste van twee plafonds: een plafond op basis van de buitentemperatuur en een op basis van de compressorstand (F1 t/m F10). Op het display staan ze onder **Geavanceerd > Ventilator**, verdeeld over vier subtabbladen (verwarmen en koelen, elk op buitentemperatuur en op compressorstand).

::: warning Experimenteel en niet blijvend
De waarden worden direct naar de buitenunit geschreven (registers 3301 t/m 3328), maar niet opgeslagen: na een stroomonderbreking van de buitenunit staan ze weer op de standaardwaarde. In Home Assistant zijn deze entiteiten standaard gedeactiveerd.
:::

| Instelling | Bereik | Register | Home Assistant-entiteit |
| :-- | :-- | :-- | :-- |
| **Verwarmen: Ta vanaf 17 °C** | 300 t/m 900 rpm (stap 10) | 3301 | `number.outdoor_unit_fan_param_3301` |
| **Verwarmen: Ta 11-17 °C** | 300 t/m 900 rpm (stap 10) | 3304 | `number.outdoor_unit_fan_param_3304` |
| **Verwarmen: Ta onder 11 °C, of compressor vanaf F7** | 300 t/m 900 rpm (stap 10) | 3306 | `number.outdoor_unit_fan_param_3306` |
| **Verwarmen: compressor onder F4** | 300 t/m 900 rpm (stap 10) | 3303 | `number.outdoor_unit_fan_param_3303` |
| **Verwarmen: compressor F4 tot F7** | 300 t/m 900 rpm (stap 10) | 3305 | `number.outdoor_unit_fan_param_3305` |
| **Koelen: Ta onder 14 °C** | 300 t/m 900 rpm (stap 10) | 3323 | `number.outdoor_unit_fan_param_3323` |
| **Koelen: Ta 14-25 °C** | 300 t/m 900 rpm (stap 10) | 3326 | `number.outdoor_unit_fan_param_3326` |
| **Koelen: Ta vanaf 25 °C, of compressor vanaf F7** | 300 t/m 900 rpm (stap 10) | 3328 | `number.outdoor_unit_fan_param_3328` |
| **Koelen: compressor onder F4** | 300 t/m 900 rpm (stap 10) | 3325 | `number.outdoor_unit_fan_param_3325` |
| **Koelen: compressor F4 tot F7** | 300 t/m 900 rpm (stap 10) | 3327 | `number.outdoor_unit_fan_param_3327` |

---

## Categorie: Pomp

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Flow switch uitvalvertraging (min)** | 0 t/m 10 min (stap 1) | 0 min | `number.flow_switch_safety_delay_minutes` | Hoe lang de flowschakelaar geen doorstroming mag melden terwijl de compressor draait, voordat de regeling stopt met fout **TO09 - Geen flow bij draaiende compressor**. |
