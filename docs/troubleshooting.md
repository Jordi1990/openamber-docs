---
title: Problemen & FAQ
---

# Problemen & FAQ

## Storingscodes

Actieve meldingen staan op het display onder **Service > Foutmeldingen** en **Service > Waarschuwingen**. Elke melding toont de code met een korte uitleg. In Home Assistant staan dezelfde meldingen als losse binaire sensoren in de groep **Foutcodes**. De verzamelsensoren `Error actief` en `Waarschuwing actief` gaan aan zodra er één fout of waarschuwing actief is.

De P-, F- en E-codes komen van de warmtepomp zelf, van de buitenunit of van de binnenunit. OpenAmber leest ze via Modbus en laat ze zien, maar bedenkt ze niet. Alleen de TO- en B-meldingen komen van OpenAmber zelf.

OpenAmber deelt de meldingen in drie soorten in:

| Soort | Betekenis |
|---|---|
| **Fout** | De warmtepomp of OpenAmber stopt. Staat onder Foutmeldingen en zet `Error actief` aan. |
| **Waarschuwing** | De warmtepomp past zich aan of wacht, maar blijft in principe werken. Staat onder Waarschuwingen en zet `Waarschuwing actief` aan. |
| **Status** | Hoort bij normaal bedrijf. Alleen zichtbaar als diagnostische sensor in Home Assistant. |

De namen hieronder zijn de namen die de OpenAmber-firmware gebruikt: eerst de tekst op het display en daarna de naam van de sensor in Home Assistant. De uitleg is gebaseerd op het storingshoofdstuk van de Itho Daalderop-installatiehandleiding van de Amber, aangevuld met hoe OpenAmber ermee omgaat. Klik op een code voor de uitleg.

::: warning Veiligheid
Werk aan het koudemiddelcircuit, de inverter of de 230V-bedrading laat je over aan een erkend installateur. Bij een vermoeden van een koudemiddellek (F05 en F06 tegelijk) houd je afstand tot de buitenunit en neem je contact op met de leverancier.
:::

### OpenAmber-meldingen (TO en B)

Deze meldingen bedenkt OpenAmber zelf. Bij een TO-fout stopt de regeling. Er komt pas weer iets in beweging na een reset, met de knop **Reset timeout-fouten** op **Service > Foutmeldingen** of met de schakelaar `Reset systeem timeout fouten` in Home Assistant. TO03 is de uitzondering: dat is een waarschuwing die vanzelf verdwijnt.

::: details TO01 – Pomp start timeout
**Soort:** fout · **HA:** `Pomp start timeout`

De pomp kwam niet binnen de verwachte tijd op gang. OpenAmber bepaalt dat aan de hand van de flowdetectie.

- Controleer de pompaansturing, het relais en de flowschakelaar of flowsensor.
- Controleer of er flow kan zijn: kranen open, filter schoon, systeem ontlucht.
:::

::: details TO02 – Compressor start timeout
**Soort:** fout · **HA:** `Compressor start timeout`

De compressor startte niet binnen de verwachte tijd.

- Kijk of de buitenunit zelf een P-, F- of E-code meldt.
- Controleer de startcondities, zoals de buitentemperatuur (P11) en de voorverwarming (P07).
:::

::: details TO03 – Flow switch valt traag af
**Soort:** waarschuwing · **HA:** `Pomp stop timeout`

De flowschakelaar meldde 2 minuten na het stoppen van de pomp nog flow. De pomp is wel gestopt, dus de regeling gaat gewoon door en de warmtepomp kan weer starten. De melding verdwijnt vanzelf zodra de flowschakelaar afvalt; resetten is niet nodig.

- Komt dit vaak voor, controleer dan de flowschakelaar op vuil of magnetiet.
:::

::: details TO04 – 3-weg klep status fout
**Soort:** fout · **HA:** `3-weg klep status fout`

De 3-wegklep staat niet in de verwachte stand. Ofwel ontbreekt de terugmelding van het relais, ofwel wijkt de temperatuur te veel af.

- Controleer de aansturing, de bedrading en de klepmotor.
:::

::: details TO05 – Modbus verbinding timeout
**Soort:** fout · **HA:** `Modbus verbinding timeout`

De Modbus-verbinding met de binnenunit of de buitenunit bleef te lang weg.

- Controleer de bekabeling (A/B niet verwisseld, goede contacten) en de voeding.
- De sensoren `Modbus binnenunit` en `Modbus buitenunit` laten zien welke kant wegvalt.
:::

::: details TO06 – Binnenunit failsafe / herstart
**Soort:** fout · **HA:** `Binnenunit failsafe - herstart fout`

De binnenunit is herstart of in failsafe gegaan. Eén of meer uitgangen (registers 1099–1113) staan anders dan OpenAmber verwacht, daarom is de regeling gestopt.

- Zoek de oorzaak van de herstart (voeding, Modbus-communicatie) en reset de fout.
:::

::: details TO07 – Compressor onverwacht gestopt
**Soort:** fout · **HA:** `Compressor onverwacht gestopt`

De buitenunit zette de compressor zelf uit terwijl OpenAmber hem liet draaien.

- Kijk of de buitenunit tegelijk een P-, F- of E-code meldde: die geeft de reden.
- Controleer de voeding en de Modbus-verbinding met de buitenunit en reset daarna de fout.
:::

::: details TO08 – Temperatuurverschil Tuo-Tui te groot
**Soort:** fout · **HA:** `Temperatuurverschil Tuo-Tui te groot`

Het verschil tussen aanvoer (Tuo) en retour (Tui) over de platenwisselaar bleef 60 seconden te groot: boven 15 °C bij verwarmen en tapwater, boven 8 °C bij koelen. Dat wijst bijna altijd op te weinig flow.

- Controleer de pomp, het filter, lucht in het systeem en dichte kranen of groepen.
:::

::: details TO09 – Geen flow bij draaiende compressor
**Soort:** fout · **HA:** `Geen flow bij draaiende compressor`

De flowschakelaar zag geen flow terwijl de compressor draaide, langer dan de ingestelde vertraging. Deze fout vervangt in OpenAmber de Itho-codes S02 en S10.

- Controleer pomp P0, het filter, de ontluchting en de flowschakelaar.
:::

::: details TO10 – Defrost start timeout
**Soort:** fout · **HA:** `Defrost start timeout`

OpenAmber vroeg om een ontdooicyclus, maar de buitenunit begon daar niet binnen 120 seconden aan. Dit kan alleen gebeuren met de eigen defrostregeling van OpenAmber.

- Controleer de Modbus-verbinding met de buitenunit.
- Zet zo nodig **Defrost controle** terug op `Buitenunit` (zie [Defrost](./configuratie-geavanceerd/defrost.md)).
:::

::: details TO11 – Aanvoertemperatuur zone te hoog
**Soort:** fout · **HA:** `Aanvoertemperatuur zone te hoog`

De aanvoer van zone 1 of zone 2 bleef tijdens verwarmen 60 seconden boven de ingestelde maximale aanvoertemperatuur van die zone. OpenAmber stopt dan, bijvoorbeeld om vloerverwarming te beschermen.

- Controleer de stooklijn of het setpoint, de mengklep en **Maximale aanvoertemperatuur zone 1/2** (zie [Beveiliging](./configuratie-verwarmen/beveiliging.md)).
:::

::: details B01 – Geen meting BLE-ruimtesensor
**Soort:** fout · **HA:** `Geen meting BLE-ruimtesensor (B01)`

De gekozen Bluetooth-ruimtesensor heeft 10 minuten niets gestuurd.

- Controleer de batterij en de afstand tot het display.
:::

### P-codes (buitenunit)

De P-codes komen van de buitenunit. Een deel ervan zijn beveiligingen die de buitenunit zelf weer opheft.

::: details P01 – Bedrijfstroom warmtepomp
**Soort:** waarschuwing · **HA:** `Bedrijfstroom warmtepomp (P01)`

De buitenunit stopt omdat de stroom te hoog is: de netspanning wijkt af of het systeem is overbelast. Na 5 minuten probeert hij het zelf opnieuw.

- Meet de netspanning.
- Zorg voor genoeg open groepen en waterinhoud. Is Tuo − Tui groter dan 8 °C, dan is de flow vrijwel zeker te laag.
- Controleer of de ventilator en de lamellen van de buitenunit vrij en schoon zijn.
- Lopen Pd en Td bij het opstarten extreem op, dan zit er mogelijk lucht of een ander niet-condenseerbaar gas in het koudemiddel. Dat is werk voor een koeltechnicus.
- Een nieuwere EEPROM-versie van de buitenunit kan helpen.
:::

::: details P02 – Bedrijfstroom warmtepomp
**Soort:** waarschuwing · **HA:** `Bedrijfstroom warmtepomp (P02)`

Dit is dezelfde situatie als P01. Na 5 minuten volgt een herstart, maar na drie keer binnen korte tijd blokkeert de buitenunit tot een herstart. De controlepunten zijn dezelfde als bij P01.
:::

::: details P03 – Storing compressorstart
**Soort:** fout · **HA:** `Storing compressorstart (P03)`

De aandrijving van de compressor kreeg de compressor niet goed aan de praat. De buitenunit blokkeert.

- Loop eerst de punten van P01 na: spanning, flow, luchtzijde, koudemiddel en EEPROM.
- Blijft het terugkomen, dan is de warmtepomp-print of de inverterprint mogelijk defect.
:::

::: details P04 – Olieretourcyclus actief
**Soort:** status · **HA:** `Olieretourcyclus actief`

Heeft de compressor lang (ongeveer 2 uur) op een laag toerental gedraaid, dan voert de buitenunit even een hoger toerental uit om de olie terug in de compressor te krijgen. Dat is normaal en vraagt geen actie. Itho noemt dit "beveiliging oliedruk".
:::

::: details P05 – Storing compressor - hogedrukbeveiliging
**Soort:** fout · **HA:** `Hogedrukbeveiliging (P05)`

De persdruk liep boven ongeveer 32 bar, waarna de compressor uitging. Meestal kan de warmte niet snel genoeg weg.

- Zorg voor voldoende flow: open groepen, schoon filter, Tuo − Tui niet groter dan 8 °C.
- Controleer of de aanvoertemperatuur niet hoger staat dan nodig.
- Voor de overige punten, zie P01.
:::

::: details P06 – Storing compressor - laag drukverschil
**Soort:** waarschuwing · **HA:** `Laag drukverschil (P06)`

De buitenunit beperkt de compressorfrequentie om de druk in het koudemiddelcircuit terug te brengen, en werkt daarna normaal verder. Komt dit vaak voor, controleer dan dezelfde punten als bij P05.
:::

::: details P07 – Compressor voorverwarming
**Soort:** waarschuwing · **HA:** `Compressor voorverwarming (P07)`

De compressor is te koud om te starten en wordt eerst opgewarmd. Dat duurt hoogstens een half uur, daarna start hij vanzelf. Je hoeft niets te doen.
:::

::: details P08 – Storing sensor persgasdruk
**Soort:** fout · **HA:** `Storing sensor persgasdruk (P08)`

De persdruksensor (Pd) geeft een onlogische waarde.

- Kijk of de gevraagde aanvoertemperatuur niet te hoog is, vooral bij vorst.
- Controleer het debiet en het aantal open groepen.
- Laat de koudemiddelvulling (verdampingsdruk) en mogelijke lekkage controleren.
:::

::: details P09 – Storing sensor verdamper/condensor buitendeel
**Soort:** fout · **HA:** `Storing sensor verdamper⁄condensor (P09)`

De luchtstroom door de buitenunit is onvoldoende.

- Maak de ventilator en de lamellen vrij en schoon, en haal blad, sneeuw of ijs weg.
:::

::: details P10 – Voedingsspanning te hoog of te laag
**Soort:** fout · **HA:** `Voedingsspanning (P10)`

De voedingsspanning van de buitenunit valt buiten het toegestane bereik.

- Meet de netspanning.
- Maak de buitenunit spanningsloos, koppel de ventilatormotor los van de print en zet de spanning terug. Is de melding dan weg, dan is de ventilatormotor de oorzaak.
- Anders is de warmtepomp-print de verdachte.
:::

::: details P11 – Compressor geblokkeerd door buitentemperatuur
**Soort:** waarschuwing · **HA:** `Compressor geblokkeerd door buitentemperatuur (P11)`

Bij de huidige buitentemperatuur (Ta) laat de buitenunit de compressor niet draaien. Bij verwarmen gebeurt dat onder ongeveer −25 °C en boven 46 °C. Zodra Ta weer binnen het werkgebied valt, start hij vanzelf.

- Lijkt Ta niet te kloppen, kijk dan of de sensor in de zon hangt of niet goed in de luchtstroom zit.
- Controleer ook de bekabeling en de weerstand van de sensor.
:::

::: details P12 – Begrenzing op buitentemperatuur actief
**Soort:** status · **HA:** `Begrenzing op buitentemperatuur actief (P12)`

De buitenunit begrenst de maximale compressorfrequentie op basis van de buitentemperatuur. Bij mild weer is dat normaal bedrijf. De melding verdwijnt vanzelf.
:::

::: details P13 – Storing compressor - laag drukverschil
**Soort:** waarschuwing · **HA:** `Laag drukverschil (P13)`

De druk in het koudemiddelcircuit is te hoog of te laag, dus het toerental gaat omlaag. Gebeurt dat drie keer binnen korte tijd, dan blokkeert de buitenunit tot een herstart.

- Controleer de ventilator, de circulatiepomp en de platenwisselaar (verstopping).
- Is Tuo − Tui groter dan 8 °C, dan is de flow te laag.
- Laat de koudemiddelvulling controleren.
:::

### F-codes (buitenunit)

Bij de sensorstoringen is de aanpak steeds dezelfde. Controleer of de sensor is aangesloten, kijk de kabel en de stekker na en meet de weerstand. Vervang de sensor als de waarde niet klopt. Bij alle F-codes van de buitenunit blokkeert de warmtepomp.

::: details F01 – Storing buitentemperatuursensor
**Soort:** fout · **HA:** `Storing buitentemperatuursensor (F01)`

De sensor voor de buitentemperatuur (Ta) is los, onderbroken of kortgesloten, of meet iets buiten het normale bereik. Voer de standaard sensorcontrole uit.
:::

::: details F02 – Storing sensor verdamper/condensor buitendeel
**Soort:** fout · **HA:** `Storing sensor verdamper⁄condensor (F02)`

Dit is de sensor op de lamellenwisselaar van de buitenunit (Tp). Voer de standaard sensorcontrole uit.
:::

::: details F03 – Storing persgas temp sensor
**Soort:** fout · **HA:** `Storing persgas temperatuursensor (F03)`

Dit is de temperatuursensor op de persleiding (Td). Voer de standaard sensorcontrole uit.
:::

::: details F04 – Storing zuiggas temp sensor
**Soort:** fout · **HA:** `Storing zuigas temperatuursensor (F04)`

Dit is de temperatuursensor op de zuigleiding (Ts). Voer de standaard sensorcontrole uit.
:::

::: details F05 – Storing zuiggas druk sensor
**Soort:** fout · **HA:** `Storing zuiggas druk sensor (F05)`

Dit is de druksensor aan de zuigzijde (Ps).

- **Staat F06 tegelijk aan, dan is er waarschijnlijk een koudemiddellek.** Blijf uit de buurt van de buitenunit en schakel de leverancier in.
- Anders: voer de standaard sensorcontrole uit.
:::

::: details F06 – Storing sensor persgasdruk
**Soort:** fout · **HA:** `Storing persgas druk sensor (F06)`

Dit is de druksensor aan de perszijde (Pd).

- **Staat F05 tegelijk aan, dan is er waarschijnlijk een koudemiddellek.** Blijf uit de buurt van de buitenunit en schakel de leverancier in.
- Anders: voer de standaard sensorcontrole uit.
:::

::: details F07 – Storing hogedrukbeveiliging
**Soort:** fout · **HA:** `Storing hogedrukbeveiliging (F07)`

De hogedrukbeveiliging sprong drie keer binnen een half uur aan.

- Komt F07 direct terug na een herstart in verwarmen, dan is de hogedrukschakelaar zelf waarschijnlijk stuk.
- Loopt Pd bij het starten binnen enkele minuten boven 30 bar, controleer dan de flow en de warmteafgifte zoals bij P05.
:::

::: details F09 – Storing ventilatormotor DC
**Soort:** fout · **HA:** `Storing ventilatormotor DC (F09)`

De ventilator haalt zijn toerental niet of geeft geen terugmelding.

- Kijk of de ventilator vrij kan draaien en maak hem zo nodig schoon.
- Staat er harde wind recht tegen de uitblaas in, scherm die dan af.
- Komt F09 direct terug na een herstart, controleer dan de motorkabel en de stekker.
:::

::: details F10 – Storing ventilatormotor DC
**Soort:** fout · **HA:** `Storing ventilatormotor DC (F10)`

De ventilatormotor of de aansturing ervan is defect. Vervang de motor. Helpt dat niet, vervang dan de warmtepomp-print.
:::

### E-codes (buitenunit)

Bij alle E-codes blokkeert de warmtepomp.

::: details E01 – Communicatiestoring
**Soort:** fout · **HA:** `Communicatiefout PCB (E01)`

De communicatie tussen de printen of met de bediening werkt niet.

- Controleer de kabelverbinding.
- Controleer of de vier DIP-schakelaars op de print van de binnenunit op 1-0-0-0 staan.
- Helpt dat niet, dan is een van de printen mogelijk defect.
:::

::: details E02 – Communicatiestoring
**Soort:** fout · **HA:** `Storing inverter communicatie (E02)`

De twee printen in de buitenunit praten niet met elkaar. Dit komt vooral voor bij de Amber 120.

- Controleer de kabel tussen de warmtepomp-print en de inverterprint.
- Op beide printen hoort een ledje te knipperen. Knippert er een niet, dan is die print verdacht.
- Koppel de ventilator, de compressor en de bodemplaatverwarming één voor één los om te zien welk onderdeel de storing veroorzaakt.
:::

::: details E03 – Voedingsspanning
**Soort:** fout · **HA:** `Bedrijfsstroom warmtepomp (E03)`

De stroom naar de compressor is niet in orde.

- Laat de compressorbedrading en de compressor zelf controleren op beschadiging of kortsluiting.
- Is daar niets mis mee, dan is de inverterprint de verdachte.
:::

::: details E04 – Overbelasting voedingsspanning
**Soort:** fout · **HA:** `Bedrijfsstroom warmtepomp (E04)`

De stroom naar de compressor is te hoog. De controle is dezelfde als bij E03. Een nieuwere EEPROM-versie van de buitenunit kan ook helpen.
:::

::: details E05 – Probleem inverter PCB
**Soort:** fout · **HA:** `Storing inverter (E05)`

De inverterprint meldt een probleem.

- Maak de buitenunit spanningsloos, **wacht minstens 2 minuten** en zet de spanning terug.
- Komt de fout terug, controleer dan de compressorbedrading en de compressor zoals bij E03.
:::

::: details E06 – VDC-module voedingsspanning
**Soort:** fout · **HA:** `Storing VCD-module (E06)`

De 24V-voeding in de buitenunit (VDC-module) is te hoog of te laag.

- Meet de netspanning.
- Koppel de ventilatormotor los van de print. Is de fout dan weg, dan is de motor de oorzaak.
:::

::: details E07 – Voedingsspanning te hoog of te laag
**Soort:** fout · **HA:** `Storing voedingsspanning (E07)`

De voedingsspanning valt buiten het bereik.

- Herstart de buitenunit. Zie je daarna een opvallend lage verdampingstemperatuur of een opvallend hoge perstemperatuur, denk dan aan een koudemiddellek.
- Meet de netspanning en test de ventilatormotor zoals bij E06.
- Helpt niets, dan is de warmtepomp-print de verdachte.
:::

::: details E08 – Storing EEPROM warmtepomp
**Soort:** fout · **HA:** `Storing EEPROM warmtepomp (E08)`

Het EEPROM-geheugen van de buitenunit werkt niet goed. Een update naar de nieuwste EEPROM-versie lost dit soms op. Anders moet de warmtepomp-print worden vervangen.
:::

### F-codes (binnenunit)

Deze sensoren zitten aan de binnenunit, en de binnenunit meldt de storing. OpenAmber laat de melding alleen zien als de sensor in jouw configuratie ook gebruikt wordt. Een niet-aangesloten sensor die je niet nodig hebt, geeft dus geen fout. Voor de aanpak, zie de standaard sensorcontrole bij de [F-codes van de buitenunit](#f-codes-buitenunit).

::: details F13 – Storing sensor ruimtetemperatuur
**Soort:** fout · **HA:** `Storing sensor ruimtetemperatuur (F13)`

Dit is de bedrade ruimtesensor (Tr). Je ziet deze fout alleen als **Thermostaat bron** op `Intern` staat en **Ruimtetemperatuur bron** op `Tr`. Heb je geen bedrade sensor, kies dan een andere bron (zie [Thermostaat](./configuratie-thermostaat/algemeen.md)).
:::

::: details F14 – Storing sensor tapwatertemperatuur
**Soort:** fout · **HA:** `Storing sensor tapwatertemperatuur (F14)`

Dit is de sensor in het tapwatervat (Tw). Je ziet deze fout alleen als **Tapwater aanwezig** aan staat. Heb je geen boiler, zet die instelling dan uit (zie [Systeem](./configuratie-algemeen/systeem.md)). Zit de sensor wel in de dompelbuis van het vat? Controleer dan of hij goed en ver genoeg is ingestoken.
:::

::: details F15 – Storing sensor cv-aanvoertemperatuur
**Soort:** fout · **HA:** `Storing sensor cv-aanvoertemperatuur (F15)`

Dit is de systeemaanvoersensor (Tc). Die hoort op de aanvoerleiding tussen de warmtepomp en het afgiftesysteem. Itho noemt dit de systeemwatertemperatuur.
:::

::: details F16 – Storing sensor aanvoertemperatuur Tuo
**Soort:** fout · **HA:** `Storing sensor aanvoertemperatuur Tuo (F16)`

Dit is de aanvoersensor direct na de platenwisselaar. Zowel de binnenunit als de buitenunit kan deze fout melden.
:::

::: details F17 – Storing sensor retourtemperatuur Tui
**Soort:** fout · **HA:** `Storing sensor retourtemperatuur Tui (F17)`

Dit is de retoursensor vóór de platenwisselaar. Zowel de binnenunit als de buitenunit kan deze fout melden.
:::

::: details F18 – Storing sensor condensortemperatuur Tup
**Soort:** fout · **HA:** `Storing sensor condensortemperatuur Tup (F18)`

Dit is de koudemiddelsensor op de platenwisselaar. Zowel de binnenunit als de buitenunit kan deze fout melden.
:::

::: details F21 – Storing sensor cv-aanvoertemperatuur zone 1
**Soort:** fout · **HA:** `Storing sensor cv-aanvoertemperatuur zone 1 (F21)`

Dit is de aanvoersensor van zone 1 (Tv1). Je ziet deze fout alleen als het mengventiel van zone 1 aan staat of Tv1 als regeltemperatuur is gekozen. Itho noemt dit de sensor van mengregelafsluiter 1.
:::

::: details F22 – Storing sensor cv-aanvoertemperatuur zone 2
**Soort:** fout · **HA:** `Storing sensor cv-aanvoertemperatuur zone 2 (F22)`

Dit is de aanvoersensor van zone 2 (Tv2). Je ziet deze fout alleen als het mengventiel van zone 2 aan staat. Itho noemt dit de sensor van mengregelafsluiter 2.
:::

### Status van de binnenunit

Deze meldingen hebben geen code op het display. Ze staan onder **Waarschuwingen**.

::: details Communicatie-failsafe binnenunit
**Soort:** waarschuwing · **HA:** `Communicatie-failsafe binnenunit`

De binnenunit is in zijn communicatie-failsafe gegaan. Dat gebeurt als hij te lang niets via Modbus heeft gehoord. Controleer de Modbus-verbinding. Zie ook TO05 en TO06.
:::

::: details EEPROM-fout binnenunit
**Soort:** waarschuwing · **HA:** `EEPROM-fout binnenunit`

Het geheugen van de binnenunit-print werkt niet goed. Itho noemt dit F27. De warmtepomp blijft werken.

- Controleer de voeding van de print.
- Blijft de melding staan, dan moet de print worden vervangen.
:::

::: details Pompterugmelding P0 alarm
**Soort:** waarschuwing · **HA:** `Pompterugmelding P0 alarm`

Het terugmeldsignaal van circulatiepomp P0 klopt niet. Itho noemt dit F28. De warmtepomp blijft werken.

- Controleer de signaalkabel en de stekker van de pomp.
- Vervang zo nodig de pomp.
:::

### Itho-codes die OpenAmber niet gebruikt

De Itho-handleiding noemt nog meer codes. Die geeft de binnen- of buitenunit niet als code door via Modbus, dus OpenAmber kan ze niet tonen. Voor een deel ervan heeft OpenAmber een eigen melding of een melding zonder code:

| Itho-code | In OpenAmber |
|---|---|
| F11, F12 (verdampingsdruk te laag, condensatiedruk te hoog) | Geen eigen melding. De buitenunit meldt drukproblemen met P05, P06 of P13. |
| F25 (communicatiefout PCB) | TO05 en `Communicatie-failsafe binnenunit` |
| F27 (EEPROM regelmodule) | `EEPROM-fout binnenunit` |
| F28 (terugkoppeling pomp P0) | `Pompterugmelding P0 alarm` |
| F29 (mengregelafsluiter) | Geen eigen melding. Een mengventiel dat niet goed regelt, kan wel TO11 geven. |
| S02, S03, S10 (debiet, flowschakelaar) | TO01, TO03 en TO09 |
| S04, S05 (communicatie) | TO05 |
| S01, S06, S11 (vorstbeveiliging bij koelen) | Geen eigen melding. Zie [Koelen](./configuratie-koelen/algemeen.md). |
| S07 (aanvoer boven 57 °C) | TO11 bewaakt de maximale aanvoertemperatuur per zone. |
| S08, S09 (aanvoer te laag bij ontdooien) | Geen eigen melding. |
| S13 (vierwegklep) | Geen eigen melding. |

## Veelgestelde vragen

### Het board maakt geen verbinding met WiFi

Kies het netwerk opnieuw op het display onder **Instellingen > Connectiviteit > WiFi**. Zonder scherm: maak verbinding met het netwerk **OpenAmber** (wachtwoord `openamber`) en kies daar je eigen netwerk, of ga naar `http://192.168.4.1`. Hangt het board ver van de router, controleer dan de signaalsterkte op dezelfde pagina; een zwak signaal kan ook een update via het display laten mislukken.

### TO05: geen verbinding met de binnen- of buitenunit

Controleer de Modbus-draden: A naar A en B naar B, niet omgewisseld, en goed vast in de klem. Bij de Waveshare 5 inch moet de RS485-afsluitweerstand (dipswitch) aan staan. Zie [Hardware aansluiten](./installatie/hardware-aansluiten.html).

### De compressor start niet en er staat P07

Dat is geen storing: de buitenunit verwarmt de compressor voor na een lange stilstand bij kou. Dat duurt maximaal 30 minuten; daarna start de compressor vanzelf.

### Ik wil terug naar de stabiele versie

Zet het **Updatekanaal** op `Stabiel`. Het display biedt dan **Stabiel installeren** aan. Zie [Updaten en updatekanaal](./installatie/firmware-flashen.html#updaten-en-updatekanaal).

### Mijn vraag staat er niet bij

Zoek of stel je vraag bij de [issues op GitHub](https://github.com/Jordi1990/openamber/issues). Zie ook [Bijdragen & Support](./contributing.html).
