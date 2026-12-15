---
title: Geavanceerd
---

# Geavanceerd

De geavanceerde instellingenpagina bevat parameters voor het fijnslijpen van de PID-modulatielussen, de bodemplaatverwarming van de buitenunit en de ontdooicyclus (defrost).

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

De ontdooiparameters regelen het gedrag van de buitenunit bij rijpvorming op de verdamper. In de app is dit onderverdeeld in de subtabbladen **Algemeen**, **Temperaturen**, **Luchtvochtigheid** en **Status**. De temperatuurwaarden corresponderen direct met de holdingregisters van de buitenunit.

### Defrostregie (subtab Algemeen)

::: tip Beschikbaarheid
De OpenAmber-defrostregie en de status-/vochtigheidssubtabbladen zitten in de **bètaversie** van de firmware, via het [bètakanaal](./installatie/firmware-flashen.html#updaten-en-updatekanaal). In de stabiele release 0.9.3 zitten deze functies nog niet.
:::

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Defrost controle** | Buitenunit / OpenAmber | Buitenunit | `select.defrost_control_select` | Bepaalt wie het moment van ontdooien bepaalt. Bij `Buitenunit` (fabrieksstandaard) doet de buitenunit dit met haar eigen logica, zoals voorheen. Bij `OpenAmber` beslist OpenAmber zelf, op basis van de compressordraaitijd, de verdamper-/watersensorwaarden en optioneel de buitenluchtvochtigheid van een gekoppelde BLE-sensor, en verzoekt het de buitenunit te ontdooien. Wijzigen vereist bevestiging in een pop-up; register 3274 (indeling intern: `Buitenunit`=1, `Master/OpenAmber`=0) wordt na een herstart opnieuw weggeschreven. |
| **Defrost minimaal interval** | 30 t/m 120 min (stap 5) | 35 min | `number.custom_defrost_min_runtime` | Alleen in OpenAmber-regie: minimale compressordraaitijd tussen twee ontdooicycli in. |
| **Defrost drempel ijsteller** | 0 t/m 300 Pa·h (stap 5) | 90 Pa·h | `number.custom_defrost_ice_threshold` | Alleen in OpenAmber-regie: bij deze opgehoopte ijsaangroei wordt een ontdooicyclus gestart; 0 schakelt deze trigger uit. De ijsteller loopt op tijdens ijsgroei en wordt teruggezet naar 0 zodra de rijp smelt (platenwarmtewisselaar boven +1 °C buiten een ontdooicyclus). |
| **Defrost ijsteller grens Tp** | -3.0 t/m 0.0 °C (stap 0.5) | -1.0 °C | `number.custom_defrost_ice_max_tp` | Alleen in OpenAmber-regie: de ijsteller telt alleen zolang de verdampertemperatuur Tp onder deze grens ligt. Tp wordt op het koudste punt van de verdamper gemeten; net onder 0 °C is een groot deel van de lamellen nog boven het vriespunt en loopt condens als water weg. Zonder deze grens zou een verzadigde vochtsensor ijs tellen dat niet ontstaat. Lager = alleen koudere verdampers tellen mee. Staat op het subtablad **Luchtvochtigheid**. |
| **Luchtvochtigheid buiten bron** | Geen / BLE 1 / BLE 2 / BLE 3 / Extern | Geen | `select.outdoor_humidity_source_select` | Bron van de buitenluchtvochtigheid voor de OpenAmber-defrostlogica: een gekoppelde BLE-sensor, of `Extern` voor een waarde uit Home Assistant. Staat op het subtablad **Luchtvochtigheid**. |
| **Luchtvochtigheid buiten extern** | 0 t/m 100 % (stap 1) | leeg | `number.external_outdoor_humidity` | De waarde voor de bron `Extern`. Vul deze vanuit Home Assistant met een automatisering, op dezelfde manier als [Ruimtetemperatuur extern](./configuratie-thermostaat.html#ruimtetemperatuur-uit-home-assistant). Wordt niet opgeslagen: na een herstart leeg tot Home Assistant een nieuwe waarde stuurt. |

Op het subtablad **Luchtvochtigheid** kies je de vochtigheidsbron (een gekoppelde BLE-buitensensor of `Extern` uit Home Assistant); de actuele buitenluchtvochtigheid wordt daar getoond en naar de OpenAmber-defrostlogica doorgegeven. Op het subtablad **Status** zijn draaitijd/interval sinds de laatste defrost, ijsteller, ijsgroei, laatste trigger en defrostduur te zien en kan een ontdooicyclus worden geforceerd (alleen tijdens verwarmen met draaiende compressor). Reageert de buitenunit niet op een verzochte defrost, dan verschijnt de foutmelding "Defrost start timeout"; deze blijft staan totdat de fout wordt gereset.

::: warning Standaard gedeactiveerd in Home Assistant
De entiteiten in de onderstaande temperatuurtabel zijn standaard gedeactiveerd in Home Assistant (`disabled_by_default`). Zet ze aan via **Instellingen → Entiteiten** (toon uitgeschakelde entiteiten) om ze te gebruiken.
:::

![Defrost](/images/instellingen-geavanceerd-defrost-1.jpg)
![Defrost](/images/instellingen-geavanceerd-defrost-2.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Exit defrost temperatuur** | 0 t/m 25 °C (stap 1) | 17 °C *(47 raw)* | `number.exit_defrost_temperature` | Temperatuur van de buitenwarmtewisselaar waarop de ontdooicyclus als voltooid wordt beschouwd en de vierwegklep terugschakelt naar verwarmen (register 3277, ruwe waarde = T + 30). |
| **Maximale ontdooitijd** | 1 t/m 30 min (stap 1) | 8 min | `number.max_defrost_time` | Maximale tijdsduur van een ontdooicyclus ter beveiliging tegen vastlopende defrostcycli (register 3278). |
| **Defrost starttemperatuur 1** | -15 t/m 5 °C (stap 1) | -3 °C *(27 raw)* | `number.enter_defrost_temperature` | Primaire temperatuurdrempel van de verdamper om de automatische ontdooiprocedure te starten (register 3276, ruwe waarde = T + 30). |
| **Defrost starttemperatuur 2** | -15 t/m 0 °C (stap 1) | -3 °C *(27 raw)* | `number.enter_defrost_temperature_2` | Secundaire ontdooitemperatuurdrempel van de verdamper, geldend bij buitentemperaturen tussen -3 en 3 °C (register 3336, ruwe waarde = T + 30). |
| **Defrost starttemperatuur 3** | -15 t/m 0 °C (stap 1) | -5 °C *(25 raw)* | `number.enter_defrost_temperature_3` | Derde ontdooitemperatuurdrempel, geldend bij buitentemperaturen tussen -10 en -3 °C (register 3337, ruwe waarde = T + 30). |
| **Defrost starttemperatuur 4** | -15 t/m 0 °C (stap 1) | -12 °C *(18 raw)* | `number.enter_defrost_temperature_4` | Vierde ontdooitemperatuurdrempel voor strenge vorst (Ta < -10 °C) (register 3338, ruwe waarde = T + 30). |

---

## Categorie: Compressor

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Compressor hysterese** | 0.1 t/m 2.0 °C (stap 0.1) | 1.0 °C | `number.compressor_hysteresis` | Zolang de regeltemperatuur binnen deze afstand van het setpoint blijft, wordt de huidige compressorstand vastgehouden. Voorkomt dat de PID-uitgang binnen de deadband de compressor tussen twee aangrenzende vermogensstanden laat schakelen. |
| **Buitenunit optimalisaties** | Aan / Uit | Uit | `switch.outdoor_unit_optimizations_enabled` | Schrijft bij het starten de OpenAmber-frequentietabel naar het RAM van de buitenunit (stand 1 t/m 10: verwarmen 20/28/36/43/55/63/72/79/85/90 Hz, koelen 20/26/30/36/43/48/55/69/74/82 Hz) en schakelt de eigen begrenzing van de unit per buitentemperatuur uit; OpenAmber past die begrenzing dan zelf toe. De lagere frequenties in de lage standen geven meer regelruimte bij licht belaste systemen. Wat dat betekent voor het minimumvermogen per model staat bij [Vermogen en rendement](./vermogen-en-rendement.html). Wordt overgeslagen bij HPS-buitenunits. |

::: tip Standaard frequentietabel
Staat **Buitenunit optimalisaties** uit (fabrieksstandaard), dan blijft de standaard frequentietabel van de buitenunit actief; de Hz-waarden per vermogensstand hangen dan af van de firmware van de buitenunit. De vermogensstanden begrenzen altijd alleen het maximum; de PID regelt daarbinnen.
:::
