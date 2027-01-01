---
title: Onderhoud
---

# Onderhoud: stoppen, onderhoudsmodus, ontluchten en flowkalibratie

Voor werk aan de installatie heeft OpenAmber een aantal functies die bij elkaar horen: de warmtepomp gecontroleerd stoppen, de onderhoudsmodus en de routines die alleen in de onderhoudsmodus draaien (ontluchten en flowkalibratie).


De volgorde is altijd:

1. **Gecontroleerd stoppen**: de warmtepomp stopt netjes en gaat naar stand-by.
2. **Onderhoudsmodus aan**: kan alleen in stand-by.
3. Voer de routine of het handmatige werk uit.
4. **Onderhoudsmodus uit**: de warmtepomp blijft daarna gestopt.
5. **Hervatten**: de regeling start weer.

## Gecontroleerd stoppen en hervatten

Op het display tik je in de navigatiebalk op **Systeem** en dan op de tegel **Stop warmtepomp** en bevestig je met **Eerst stoppen**. OpenAmber stopt dan de compressor met de normale uitloop, wacht tot alles stilstaat en gaat naar stand-by. De tegel verandert daarna in **Hervat warmtepomp**.

| Functie | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- |
| **Gecontroleerd stoppen** | `Gecontroleerd stoppen` | Stopt de warmtepomp netjes en zet hem in stand-by. |
| **Hervatten na gecontroleerd stoppen** | `Hervatten na gecontroleerd stoppen` | Start de regeling weer. Werkt pas als de warmtepomp helemaal gestopt is, en niet zolang de onderhoudsmodus aan staat: zet die eerst uit. |

::: warning Geen vorstbeveiliging tijdens een stop
Tijdens een gecontroleerde stop draait er geen vorstbeveiliging. Een vergeten stop hervat daarom vanzelf na **30 minuten**, tenzij de onderhoudsmodus aan staat.
:::

## Onderhoudsmodus

In de onderhoudsmodus regelt OpenAmber niets meer zelf. Je kunt dan relais, pompen, de 3-wegklep en de buitenunit handmatig bedienen, en de routines hieronder starten. Op het display zet je hem aan via **Service** (navigatiebalk) **> Algemeen > Onderhoudsmodus**.

| Instelling | Opties | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Onderhoudsmodus** | Aan / Uit | Uit | `Onderhoudsmodus` | Gaat alleen aan als de warmtepomp gecontroleerd gestopt is (stand-by); anders weigert OpenAmber en springt de schakelaar terug. Staat na een herstart altijd uit. In Home Assistant standaard uitgeschakeld (`disabled_by_default`). |

Zet je de onderhoudsmodus uit, dan blijft de warmtepomp gestopt. Hervat hem daarna met **Hervat warmtepomp** of *Hervatten na gecontroleerd stoppen*.

## Ontluchten

Na het vullen of bijvullen van de installatie zit er vaak lucht in het systeem. De ontluchtingsroutine laat de circulatiepomp afwisselend op hoge en lage snelheid draaien, zodat de lucht loskomt en naar de ontluchters gaat. Start hem op het display via **Service > Onderhoud > Ontluchten**.

| Routine | Duur | Wat er gebeurt |
| :-- | :-- | :-- |
| **Kort** | ca. 10 min | Per circuit 3 cycli van 1 minuut op 100 % en 30 seconden op 30 % pompsnelheid. |
| **Uitgebreid** | ca. 31 min | Per circuit 5 cycli van 2 minuten op 100 % en 1 minuut op 30 % pompsnelheid. |

Eerst wordt het cv-circuit (verwarmen/koelen) ontlucht. Is er een tapwatervat aanwezig, dan zet OpenAmber daarna de 3-wegklep om en herhaalt de cycli voor het tapwatercircuit. De zonepompen P1 en P2 draaien alleen mee in het cv-circuit, zodat er geen heet tapwater in de vloerverwarming komt.

| Functie | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- |
| **Ontluchting kort** | `Ontluchting kort` | Start of stopt de korte routine. Alleen in de onderhoudsmodus. In Home Assistant standaard uitgeschakeld. |
| **Ontluchting uitgebreid** | `Ontluchting uitgebreid` | Start of stopt de uitgebreide routine. Alleen in de onderhoudsmodus. In Home Assistant standaard uitgeschakeld. |

## Flowkalibratie

Zonder flowsensor kan OpenAmber het debiet toch bepalen. De flowkalibratie meet het debiet bij een aantal pompstanden met het interne backup-element als bekende warmtebron. Het resultaat is een pompcurve die je daarna als [Debietbron](./configuratie-algemeen/opties.html#debietbron-kiezen) kunt kiezen (`Pompcurve (flowkalibratie)`).

Start de kalibratie op het display via **Service > Onderhoud > Flowkalibratie > Starten**. Het display toont de resterende tijd en na afloop het **Laatste resultaat**. Kies vooraf waar het [vermogen van het element](#vermogen-van-het-element) vandaan komt.

<div class="screen-grid">

![Flowkalibratie met handmatig vermogen](/images/instellingen/nl/service_flow_calibration.jpg)
![Flowkalibratie met een energiemeter](/images/instellingen/nl/service_flow_calibration_meter.jpg)

</div>

Zo werkt het:

1. De compressor blijft uit. De pomp draait eerst een paar minuten om het water te mengen.
2. **Minimale pompstand:** OpenAmber verhoogt de pompstand vanaf 40 % in stappen van 5 % tot de flowschakelaar doorstroming meldt (uiterlijk 70 %). Die waarde plus 5 % (minimaal 20 %) wordt de nieuwe **Minimale pomp snelheid** van pomp P0 (*Pomp P0 PID minimum PWM*), zodat de pomp niet meer start zonder doorstroming.
3. **Alleen pomp:** bij vijf pompstanden (100, 85, 70, 55 en 40 %) meet OpenAmber het temperatuurverschil tussen Tuo en Tui. Dat is de afwijking van de sensoren zonder verwarming.
4. **Met element:** dezelfde vijf pompstanden met het backup-element aan. Het element zit tussen Tui en Tuo. Uit de extra temperatuurstijging en het vermogen van het element volgt het debiet per pompstand.
5. Het element gaat uit en de pomp draait nog even na om de warmte af te voeren.

Reken op ruim een half uur. De kalibratie stopt vanzelf als de aanvoertemperatuur Tuo boven 55 °C komt, en bij een te klein temperatuurverschil (te hoog debiet om te meten) wordt die pompstand overgeslagen. Mislukt of stopt de kalibratie, dan staat de reden bij **Laatste resultaat**. De resultaten worden direct in het geheugen opgeslagen en blijven na een herstart bewaard.

::: tip Tips voor een goede meting
- Draai de kalibratie als de installatie goed ontlucht is.
- Zorg dat de vloerverwarming of radiatoren openstaan, zoals bij normaal bedrijf. Het gemeten debiet geldt voor de stand van de kranen en groepen tijdens de meting.
- De kalibratie gebruikt het interne backup-element. Zonder werkend element kan ze niet meten.
:::

### Pompcurve op het display

Na een geslaagde kalibratie tekent het display rechts op het scherm, onder **Laatste resultaat**, de pompcurve: het debiet in L/min tegen de pompstand (PWM) van pomp P0. Boven de grafiek staan de gevonden minimale pompstand, de nieuwe *Pomp P0 PID minimum PWM* en het vermogen van het element waarmee is gerekend. De grafiek staat ook op de schermafbeeldingen hierboven.

- **Punten:** het gemeten debiet per pompstand, met de waarde in L/min erboven. Een overgeslagen pompstand heeft geen punt.
- **Donkere lijn:** het debiet dat de debietbron `Pompcurve (flowkalibratie)` gebruikt. Tussen twee gemeten pompstanden loopt die recht, boven de hoogste gemeten stand blijft het debiet gelijk.
- **Lichte lijn:** het stuk tussen de minimale pompstand en de laagste gemeten stand. Daar is niet gemeten en wordt het debiet doorgetrokken langs de twee laagste punten.
- **Oranje stippellijn:** de minimale pompstand waarbij de flowschakelaar doorstroming meldde.

Zonder opgeslagen kalibratie is de grafiek verborgen.

### Vermogen van het element

De kalibratie rekent het debiet uit met het vermogen van het backup-element. Hoe beter dat vermogen klopt, hoe beter het debiet klopt. Je stelt het in op de pagina Flowkalibratie of in Home Assistant.

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Vermogensbron** | Handmatig / *gekoppelde energiemeter* / Extern | Handmatig | `Flowkalibratie vermogensbron` | Waar het vermogen van het element vandaan komt. De energiemeter staat er alleen tussen als er een [gekoppeld](./configuratie-connectiviteit/energiemeter.html) is. Staat los van de vermogensbron voor de COP. |
| **Vermogen element** | 500 – 6000 W | 2600 W | `Flowkalibratie vermogen element` | Bij `Handmatig`: het vermogen waarmee de kalibratie rekent. Op het display in stappen van 50 W, in Home Assistant in stappen van 10 W. |
| **Kanaal van het element** | Totaal / L1 / kanaal 1 / L2 / kanaal 2 / L3 / kanaal 3 | Totaal | `Flowkalibratie kanaal energiemeter` | Bij een energiemeter: de fase of het kanaal waar het backup-element op zit. Eronder staat wat dat kanaal nu meet. |
| **Vermogen element** (extern) | 0 – 30000 W | – | `Flowkalibratie vermogen extern` | Bij `Extern`: het gemeten vermogen, gevuld vanuit Home Assistant. |

Bij een energiemeter of `Extern` meet OpenAmber per pompstand het vermogen met het element uit en met het element aan. Het verschil is het vermogen van het element. De pomp en andere apparaten die constant aan staan tellen dus niet mee. Stuur bij `Extern` daarom de meting de hele kalibratie door, ook als het element uit is.

Stijgt het gemeten vermogen minder dan 500 W als het element aangaat, bijvoorbeeld door een verkeerd kanaal, dan rekent OpenAmber met het handmatige vermogen en meldt het dat bij het **Laatste resultaat**. Daar staat ook met welk vermogen is gerekend.

```yaml
automation:
  - alias: "OpenAmber: vermogen backup-element doorsturen"
    trigger:
      - platform: state
        entity_id: sensor.backup_element_vermogen
    condition:
      - condition: template
        value_template: "{{ states('sensor.backup_element_vermogen') | is_number }}"
    action:
      - service: number.set_value
        target:
          entity_id: number.openamber_flowkalibratie_vermogen_extern
        data:
          value: "{{ states('sensor.backup_element_vermogen') | float | abs | round(0) }}"
```

Vervang `sensor.backup_element_vermogen` door je eigen sensor, in W. Verander de energiemeter niet tijdens een kalibratie: metingen van een andere meter tellen dan niet mee.

:::: details De formule achter de flowkalibratie

Het backup-element zet een bekend vermogen om in warmte, en al die warmte gaat in het water dat langs het element stroomt. Hoe meer water er per minuut langskomt, hoe minder het opwarmt. Daaruit volgt het debiet:

```
              P
Q = ─────────────────────
      ρ · c · ΔT / 60000
```

| Symbool | Betekenis | Waarde |
| :-- | :-- | :-- |
| **Q** | Debiet | in l/min |
| **P** | Vermogen van het backup-element | ingevoerd (standaard 2600 W) of gemeten |
| **ρ** | Dichtheid van water | 998 kg/m³ |
| **c** | Soortelijke warmte van water | 4190 J/(kg·K) |
| **ΔT** | Temperatuurstijging door het element | in K |
| **60000** | Omrekening van m³/s naar l/min | |

Samen geven `ρ · c / 60000` een constante van ongeveer **69,7 W per (l/min · K)**. Dat is dezelfde constante die OpenAmber gebruikt voor het thermisch vermogen. Met 2600 W wordt de formule dan:

```
Q = 2600 / (69,7 · ΔT)
```

De temperatuurstijging ΔT is het verschil tussen de twee metingen per pompstand. Zo valt de afwijking tussen de sensoren Tuo en Tui weg, samen met het kleine beetje warmte dat het water zonder element al opneemt of verliest:

```
ΔT = (Tuo − Tui met element aan) − (Tuo − Tui met alleen de pomp)
```

**Rekenvoorbeeld:** met het element aan is Tuo − Tui 3,9 K, met alleen de pomp 0,1 K. Dan is ΔT = 3,8 K en het debiet Q = 2600 / (69,7 × 3,8) ≈ **9,8 l/min**.

Is ΔT kleiner dan 0,3 K, dan is het debiet te hoog om betrouwbaar te meten en slaat OpenAmber die pompstand over. Daarom haalt de kalibratie bij een hoge pompstand soms geen waarde.

**Tussen de pompstanden:** in bedrijf rekent OpenAmber met de actuele pomp-PWM. Tussen twee gemeten pompstanden wordt lineair geïnterpoleerd. Boven de hoogste gemeten stand geldt het debiet van die stand. Onder de laagste gemeten stand extrapoleert OpenAmber langs de twee laagste standen.

::: tip Nauwkeurigheid
Bij `Handmatig` rekent de kalibratie met een vast vermogen. Het werkelijke vermogen hangt af van de netspanning: bij een lagere spanning levert het element minder, en dan schat de kalibratie het debiet iets te hoog. Bij 220 V in plaats van 230 V is dat ongeveer 9 %. Met een energiemeter of `Extern` meet OpenAmber het werkelijke vermogen en speelt dit niet.
:::

::::
