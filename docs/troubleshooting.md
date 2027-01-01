---
title: Problemen & FAQ
---

# Problemen & FAQ

## Foutcodes en waarschuwingen

Actieve fouten en waarschuwingen staan op het display onder **Service > Foutmeldingen** en **Service > Waarschuwingen**, en in Home Assistant als sensoren. De codes van de buitenunit (P, F en E) zijn dezelfde als in de handleiding van de Amber; de TO-codes komen van OpenAmber zelf.

Elke melding heeft een eigen kaart met de code, de naam en de uitleg. De balk erboven telt de actieve meldingen. In het servicemenu wordt het icoon van **Foutmeldingen** rood en dat van **Waarschuwingen** oranje zolang er iets actief is.

<div class="screen-grid">

![Foutmeldingen met een TO-fout](/images/instellingen/nl/service_errors.jpg)
![Waarschuwingen](/images/instellingen/nl/service_warnings.jpg)

</div>

### Een fout resetten

Een TO-fout stopt de regeling en blijft staan tot je hem reset, ook als de oorzaak weg is. Los eerst de oorzaak op en reset dan de fout met de knop **Resetten** bij de foutmeldingen op het display, of met de schakelaar *Reset systeem timeout fouten* (*Reset systeem timeout fouten*) in Home Assistant.

## Foutcodes van OpenAmber

| Code | Melding | Uitleg |
| :-- | :-- | :-- |
| **TO01** | Pomp start timeout | De pomp startte niet binnen de verwachte tijd. Controleer pompaansturing, relais, bedrijfstoestand en de flow (flow switch), omdat deze timeout op flow-detectie wordt bepaald. |
| **TO02** | Compressor start timeout | De compressor startte niet binnen de verwachte tijd. Controleer permissies, beveiligingen en startcondities. |
| **TO03** | Pomp stop timeout | De pomp stopte niet binnen de verwachte tijd. Controleer relaisstatus, besturingslogica en de flow (flow switch), omdat deze timeout op flow-detectie wordt bepaald. |
| **TO04** | 3-weg klep status fout | De 3-weg klep bevindt zich niet in de verwachte stand (relaisterugmelding ontbreekt of temperatuurafwijking overschreden). Controleer klepaansturing, bedrading en klepmotor. |
| **TO05** | Modbus verbinding timeout | De Modbus-communicatie met de binnen- of buitenunit kon niet worden hersteld binnen de verwachte tijd. Controleer bekabeling, voeding en Modbus-instellingen. |
| **TO06** | Binnenunit failsafe / herstart | De binnenunit bevindt zich in failsafe of is herstart. Een of meer uitgangsregisters (1099-1113) wijken af van de verwachte status. De regeling is gestopt. |
| **TO07** | Compressor onverwacht gestopt | De buitenunit stopte de compressor zelf terwijl OpenAmber hem liet draaien. De regeling is gestopt. Controleer beveiligingen, voeding en de Modbus-verbinding met de buitenunit en reset daarna de fout. |
| **TO08** | Temperatuurverschil Tuo-Tui te groot | Het temperatuurverschil over de platenwisselaar (Tuo-Tui) bleef 60 seconden boven de grens (15 °C bij verwarmen en tapwater, 8 °C bij koelen). De regeling is gestopt. Controleer de flow (pomp, filter, lucht, kranen) en reset daarna de fout. |
| **TO09** | Geen flow bij draaiende compressor | De flowschakelaar meldde geen flow terwijl de compressor draaide, langer dan de ingestelde vertraging. De regeling is gestopt. Controleer pomp P0, filter, lucht en de flowschakelaar en reset daarna de fout. |
| **TO10** | Defrost start timeout | De buitenunit startte geen defrost binnen 120 seconden nadat OpenAmber erom vroeg. De regeling is gestopt. Controleer de Modbus-verbinding met de buitenunit, of zet de defrost controle op Buitenunit, en reset daarna de fout. |
| **TO11** | Aanvoertemperatuur zone te hoog | De aanvoertemperatuur van zone 1 of zone 2 bleef tijdens verwarmen 60 seconden boven de ingestelde maximale aanvoertemperatuur van die zone. De regeling is gestopt om bijvoorbeeld de vloerverwarming te beschermen. Controleer de stooklijn of het setpoint, de mengklep en de instellingen Maximale aanvoertemperatuur zone 1/2, en reset daarna de fout. |

## Codes van de buitenunit en waarschuwingen

### Waarschuwingen (B)

| Code | Melding | Uitleg |
| :-- | :-- | :-- |
| **B01** | Geen meting BLE-ruimtesensor | De gekozen BLE-ruimtesensor heeft 10 minuten geen meting gestuurd. Controleer de batterij en het bereik van de sensor. |

### Beveiligingen van de buitenunit (P)

| Code | Melding | Uitleg |
| :-- | :-- | :-- |
| **P01** | Bedrijfstroom warmtepomp | De eerste keer wordt de normale werking van de warmtepomp na 5 minuten automatisch hervat. |
| **P02** | Bedrijfstroom warmtepomp | De eerste keer wordt de normale werking van de warmtepomp na 5 minuten automatisch hervat. Als dezelfde storing binnen een bepaalde tijd drie keer optreedt, wordt de warmtepomp geblokkeerd en moet worden herstart. |
| **P03** | Storing compressorstart | De warmtepomp is geblokkeerd door een storing in de compressorstart. |
| **P05** | Storing compressor - hogedrukbeveiliging | Als de persdruk meer dan 32 bar bedraagt wordt de compressor uitgeschakeld. |
| **P06** | Storing compressor - laag drukverschil | De compressorfrequentie zal worden begrensd. De druk zal hierdoor zakken en een normale werking wordt voortgezet. |
| **P07** | Compressor voorverwarming | De compressor wordt voorverwarmd om te kunnen starten. Het zal maximaal 30 minuten duren voordat de compressor op bedrijfstemperatuur is. Daarna zal deze storing vanzelf verdwijnen en zal de compressor starten. |
| **P08** | Storing sensor persgasdruk | Storing sensor persgasdruk. |
| **P09** | Storing sensor verdamper/condensor buitendeel | Storing sensor verdamper/condensor buitendeel. |
| **P10** | Voedingsspanning te hoog of te laag | Voedingsspanning te hoog of te laag. |
| **P11** | Compressor geblokkeerd door buitentemperatuur | De buitenunit laat de compressor niet draaien bij deze buitentemperatuur (Ta). Bij verwarmen gebeurt dit onder ongeveer -25°C en boven 46°C. De compressor start weer zodra Ta binnen het werkgebied valt. |
| **P13** | Storing compressor - laag drukverschil | Toerental compressor wordt verlaagd. Als dezelfde storing binnen een bepaalde tijd drie keer optreedt, wordt de warmtepomp geblokkeerd en moet worden herstart. |

### Sensorstoringen van de buitenunit (F)

| Code | Melding | Uitleg |
| :-- | :-- | :-- |
| **F01** | Storing buitentemperatuursensor | Storing buitentemperatuursensor. |
| **F02** | Storing sensor verdamper/condensor buitendeel | Storing sensor verdamper/condensor buitendeel. |
| **F03** | Storing persgas temp sensor | Storing persgas temp sensor. |
| **F04** | Storing zuiggas temp sensor | Storing zuiggas temp sensor. |
| **F05** | Storing zuiggas druk sensor | Storing zuiggas druk sensor. |
| **F06** | Storing sensor persgasdruk | Storing sensor persgasdruk. |
| **F07** | Storing hogedrukbeveiliging | Storing hogedrukbeveiliging. |
| **F09** | Storing ventilatormotor DC | Storing ventilatormotor DC. |
| **F10** | Storing ventilatormotor DC | Storing ventilatormotor DC. |
| **F13** | Storing sensor ruimtetemperatuur | Storing sensor ruimtetemperatuur. |
| **F14** | Storing sensor tapwatertemperatuur | Storing sensor tapwatertemperatuur. |
| **F15** | Storing sensor cv-aanvoertemperatuur | Storing sensor cv-aanvoertemperatuur. |
| **F16** | Storing sensor aanvoertemperatuur Tuo | Storing sensor aanvoertemperatuur Tuo. |
| **F17** | Storing sensor retourtemperatuur Tui | Storing sensor retourtemperatuur Tui. |
| **F18** | Storing sensor condensortemperatuur Tup | Storing sensor condensortemperatuur Tup. |
| **F21** | Storing sensor cv-aanvoertemperatuur zone 1 | Storing sensor cv-aanvoertemperatuur zone 1. |
| **F22** | Storing sensor cv-aanvoertemperatuur zone 2 | Storing sensor cv-aanvoertemperatuur zone 2. |

### Communicatie en voeding (E)

| Code | Melding | Uitleg |
| :-- | :-- | :-- |
| **E01** | Communicatiestoring | Communicatiestoring tussen printplaten en/of bedieningspaneel. |
| **E02** | Communicatiestoring | Er is een communicatiestoring tussen beide printplaten in de warmtepomp. |
| **E03** | Voedingsspanning | De voedingsspanning is niet in orde. |
| **E04** | Overbelasting voedingsspanning | Er is een overbelasting van de voedingsspanning. |
| **E05** | Probleem inverter PCB | Er is een probleem met de inverter PCB. |
| **E06** | VDC-module voedingsspanning | De voedingsspanning in de VDC-module (24 Volt-omvormer) is te hoog of te laag. |
| **E07** | Voedingsspanning te hoog of te laag | Voedingsspanning te hoog of te laag. |
| **E08** | Storing EEPROM warmtepomp | Storing EEPROM warmtepomp. |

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
