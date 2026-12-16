---
title: Ontdooien (defrost)
---

# Ontdooien (defrost)

Bij verwarmen onder ongeveer 7 °C buitentemperatuur kan er ijs op de verdamper van de buitenunit groeien. Dan moet de buitenunit af en toe ontdooien: hij draait de koudemiddelkring even om en haalt warmte uit het cv-water om het ijs te smelten. Een ontdooicyclus kost energie en comfort, dus je wilt hem pas als er echt ijs zit, maar ook niet te laat.

OpenAmber heeft daarvoor een eigen defrost-algoritme. Het beslist zelf wanneer de buitenunit ontdooit, in plaats van de vaste logica van de buitenunit.

::: tip Beschikbaarheid
De OpenAmber-defrost zit in de **bètaversie** van de firmware, via het [bètakanaal](./installatie/firmware-flashen.html#updaten-en-updatekanaal). In de stabiele release 0.9.3 zit hij nog niet; daar ontdooit altijd de buitenunit zelf.
:::

## Wie beslist: buitenunit of OpenAmber

Met de instelling **Defrost controle** (Instellingen > Geavanceerd > Defrost > Algemeen) kies je wie het moment van ontdooien bepaalt:

| Defrost controle | Wat er gebeurt |
| :-- | :-- |
| **Buitenunit** (standaard) | De buitenunit ontdooit zelf, zoals met de originele controller. OpenAmber houdt alleen statistieken bij. |
| **OpenAmber** | OpenAmber bepaalt het moment en vraagt de buitenunit dan om te ontdooien. |

Je kunt op elk moment wisselen, ook vanuit Home Assistant. Een ontdooicyclus die al loopt, maakt eerst zijn werk af.

## Zo werkt de OpenAmber-defrost

OpenAmber ontdooit alleen tijdens verwarmen met draaiende compressor, bij een buitentemperatuur tot 7 °C. Er zijn twee manieren waarop een ontdooicyclus start.

### Zonder vochtigheidssensor: het adaptieve interval

Na een bepaalde compressordraaitijd (het interval) start een ontdooicyclus zodra de verdamper (Tp) 10 minuten onder −2 °C is geweest. Het interval past zich aan op de duur van de vorige ontdooicyclus die OpenAmber zelf startte:

| Duur van de vorige ontdooicyclus | Volgende interval |
| :-- | :-- |
| tot 3 minuten (weinig ijs) | 20 minuten langer, tot maximaal 120 minuten |
| 3 tot 4,5 minuten | blijft gelijk |
| langer dan 4,5 minuten (veel ijs) | terug naar het minimale interval |

Het interval begint bij het **minimale interval** (standaard 35 minuten). Zo ontdooit de warmtepomp bij vochtig weer vaker dan bij droog weer, en loopt het interval op zolang er telkens weinig ijs blijkt te zitten.

### Met vochtigheidssensor: de ijsteller

Met een vochtigheidssensor buiten kan OpenAmber uitrekenen hoeveel ijs er groeit. Hoe vochtiger de buitenlucht en hoe kouder de verdamper, hoe sneller het ijs aangroeit. OpenAmber telt die ijsgroei op over de draaitijd van de compressor: de **ijsteller** (in Pa·h). Haalt de ijsteller de **drempel** (standaard 90 Pa·h), dan start een ontdooicyclus, maar niet voor het minimale interval voorbij is.

- De ijsteller telt alleen als de verdamper (Tp) onder de **grens Tp** komt (standaard −1 °C). Net onder 0 °C loopt condens nog als water weg in plaats van te bevriezen.
- Blijft de verdamper 10 minuten boven +1 °C, dan is het ijs gesmolten en gaat de ijsteller terug naar 0. Zo telt een zachte dag niet als ijsgroei mee.
- De drempel past zich aan. Was de verdamper bij een ontdooicyclus nog schoon (korte ontdooiing), dan gaat de drempel omhoog; was er veel ijs, dan gaat hij omlaag. Zo corrigeert OpenAmber een sensor die te hoog meet, bijvoorbeeld een sensor die nat is en op 99 % blijft staan. De sensor **Defrost drempel ijsteller actueel** toont de drempel die nu geldt.
- Met een geldige vochtigheid is het interval alleen nog een noodgrens na 4 uur draaitijd, voor als de sensor een verkeerde waarde geeft.
- Valt een Bluetooth-sensor weg, dan gebruikt OpenAmber de laatste geldige waarde nog 6 uur. Daarna valt de regeling terug op het adaptieve interval.

### Beveiligingen

- Na een ontdooicyclus wacht OpenAmber altijd minstens 30 minuten compressordraaitijd voor het om een nieuwe vraagt. Dat is ook de grens van de buitenunit zelf.
- Start de buitenunit binnen 120 seconden geen ontdooicyclus nadat OpenAmber erom vroeg, dan stopt de regeling met de fout **TO10 - Defrost start timeout**. Zie [Problemen & FAQ](./troubleshooting.html#foutcodes-van-openamber).
- Op het tegel **Status** kun je een ontdooicyclus handmatig forceren. Dat werkt alleen tijdens verwarmen met draaiende compressor en buiten de wachttijd van 30 minuten.

## Vochtigheidssensor toevoegen

Een vochtigheidssensor is optioneel. Zonder sensor werkt de OpenAmber-defrost met het adaptieve interval; met een sensor ontdooit hij gerichter. De bron kies je bij **Bron buitenvochtigheid** op het tegel **Algemeen** van Defrost. Dit kan alleen op de schermboards (Waveshare), niet op de Amber Control Module.

### Bluetooth-sensor

1. Zet Bluetooth aan via [Instellingen › Connectiviteit › Bluetooth](./configuratie-connectiviteit/bluetooth.html) en koppel de sensor. OpenAmber ondersteunt sensoren die ATC- (Xiaomi met ATC-firmware), BTHome- of SwitchBot-berichten uitzenden. Er zijn drie koppelplaatsen, die je deelt met een eventuele ruimtesensor.
2. Kies de sensor bij **Bron buitenvochtigheid** (of in Home Assistant met de select *Luchtvochtigheid buiten bron*).

### Sensor uit Home Assistant

1. Kies `Extern` bij **Bron buitenvochtigheid**.
2. Stuur in Home Assistant de waarde van je sensor naar het getal *Luchtvochtigheid buiten extern* van OpenAmber met een automatisering. Laat die bij elke verandering van de sensor sturen, en ook elke paar minuten: OpenAmber bewaart de waarde niet over een herstart.

```yaml
automation:
  - alias: "OpenAmber: buitenluchtvochtigheid doorsturen"
    trigger:
      - platform: state
        entity_id: sensor.buiten_luchtvochtigheid
      - platform: time_pattern
        minutes: "/5"
    condition:
      - condition: template
        value_template: "{{ states('sensor.buiten_luchtvochtigheid') | is_number }}"
    action:
      - service: number.set_value
        target:
          entity_id: number.openamber_luchtvochtigheid_buiten_extern
        data:
          value: "{{ states('sensor.buiten_luchtvochtigheid') | float }}"
```

Vervang `sensor.buiten_luchtvochtigheid` door je eigen sensor, en controleer de entity-id van OpenAmber in Home Assistant.

### Waar hang je de sensor?

- In de lucht die de buitenunit aanzuigt, niet in de uitblaaslucht: die is afgekoeld en staat altijd dicht bij 100 %.
- Beschut tegen regen en zon, op ongeveer 1,5 m hoogte aan de schaduwkant, bij voorkeur in een stralingsscherm of onder een overstek.
- Niet plat op een open oppervlak: dauw, regen en rijp laten hem dan urenlang 99–100 % meten.
- Binnen het bereik van het display. Een metalen behuizing of een muur ertussen kan het bereik flink beperken.

## Instellingen

Alle instellingen voor ontdooien staan in de tabel bij [Geavanceerd > Defrost](./configuratie-geavanceerd/defrost.html). Instelbaar is alleen wat het moment van ontdooien bepaalt: de defrost controle, het minimale interval, de drempel van de ijsteller en de grens Tp.

## Ontdooien via het tapwatervat

Is het cv-water te koud om goed op te ontdooien, dan kan OpenAmber de warmte voor de ontdooiing uit het tapwatervat halen. Dat staat los van wie het moment bepaalt. Zie [Ontdooien via tapwatervat](./configuratie-tapwater/ontdooien.html).
