---
title: Pomp
---

# Pomp

De pompinstellingen regelen het gedrag van de primaire circulatiepomp (P0) en de optionele pompen P1 en P2. Je kunt vaste snelheden instellen, periodieke spoelcycli finetunen, dynamische PWM-modulatie op basis van delta-T inschakelen en tweetraps vorstbeveiliging configureren.

::: tip Synchronisatie met Home Assistant
Alle onderstaande instellingen zijn via het touchscreen en via Home Assistant aanpasbaar. Wijzigingen worden direct doorgevoerd en opgeslagen.
:::

## Categorie: Algemeen

![Pomp algemeen](/images/instellingen-pomp-algemeen.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Pomp P1 aanwezig** | Aan / Uit | Uit | `Pomp P1 aanwezig` | Schakelt de aansturing van een secundaire circulatiepomp (P1) in. Alleen activeren indien fysiek aangesloten op de daarvoor bestemde klemmenstrook. |
| **Pomp P2 aanwezig** | Aan / Uit | Uit | `Pomp P2 aanwezig` | Schakelt de aansturing van een circulatiepomp voor zone 2 (P2) in. P2 draait alleen bij warmtevraag van zone 2, en tijdens vorstbeveiliging als de hoofdpomp draait. Bij koelen en bij het [ontluchten](./onderhoud.html#ontluchten) van het tapwatercircuit blijft P2 uit. Zet je de schakelaar uit, dan gaat ook het relais uit. Beschikbaar in de bètaversie ([bètakanaal](./installatie/firmware-flashen.html#updaten-en-updatekanaal)). |
| **Pompinterval (min)** | 5 t/m 60 min (stap 1) | 15 min | `Pomp interval (minuten)` | Wachttijd tussen periodieke spoelbeurten bij warmte- of koelvraag om stilstaand leidingwater door te spoelen voor een betrouwbare temperatuurmeting. |
| **Pompduur (min)** | 2 t/m 10 min (stap 1) | 2 min | `Pomp duur (minuten)` | Looptijd van de pomp tijdens elke periodieke spoelbeurt. Zo kort mogelijk om stroom te besparen, maar lang genoeg voor een stabiele temperatuurmeting. |

De vertraging van de flowbewaking (*Flow switch uitvalvertraging*) staat bij [Geavanceerd > Pomp](./configuratie-geavanceerd.html#categorie-pomp).

---

## Categorie: Snelheid

Vaste toerentallen van de circulatiepomp voor verschillende bedrijfsmodi (wanneer dynamische PWM-regeling is uitgeschakeld).

![Pomp snelheid](/images/instellingen-pomp-snelheid.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Pompsnelheid verwarmen** | 0 t/m 100% (stap 1) | 100% | `Pomp snelheid verwarmen` | Vaste pompsnelheid tijdens cv-bedrijf. Zoek naar een balans tussen voldoende volumestroom over de warmtewisselaar en minimaal stroomverbruik en stromingsgeluid. |
| **Pompsnelheid koelen** | 0 t/m 100% (stap 1) | 100% | `Pomp snelheid koelen` | Vaste pompsnelheid tijdens actief koelbedrijf. |
| **Pompsnelheid tapwater** | 0 t/m 100% (stap 1) | 100% | `Pomp snelheid tapwater` | Pompsnelheid tijdens de tapwaterlaadcyclus. Een hoge snelheid bevordert snelle warmteoverdracht in de boilerspiraal. |

---

## Categorie: Dynamisch PWM P0

Dynamische PWM-modulatie past het toerental van circulatiepomp P0 continu aan via een PID-regelaar om een constant temperatuurverschil (delta-T) tussen aanvoer en retour te handhaven.

![Pomp dynamisch PWM P0](/images/instellingen-pomp-dynamisch-1.jpg)
![Pomp dynamisch PWM P0](/images/instellingen-pomp-dynamisch-2.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Pomp P0 Dynamisch PWM (Verwarmen)** | Aan / Uit | Uit | `Pomp P0 PID regeling` | Schakelt de automatische PID-toerentalregeling van pomp P0 tijdens verwarmen in. |
| **Gewenste delta-T** | 2.0 t/m 10.0 °C (stap 0.1) | 3.0 °C | `Pomp P0 PID gewenste delta-T` | Gewenst temperatuurverschil tussen cv-aanvoer en retour (Tuo - Tui) tijdens verwarmen (typisch 3.0 tot 5.0 °C voor vloerverwarming). |
| **Minimale pompsnelheid** | 20 t/m 100% (stap 1) | 70% | `Pomp P0 PID minimum PWM` | Ondergrens voor het PWM-stuursignaal naar de pomp om te garanderen dat altijd aan het minimum debiet van de buitenunit wordt voldaan. |
| **Maximale pomp snelheid** | 20 t/m 100% (stap 1) | 100% | `Pomp P0 PID maximum PWM` | Bovengrens voor de pomp tijdens dynamische modulatie. |
| **Pompsnelheid ontdooien** | 20 t/m 100% (stap 1) | 100% | `Pomp P0 PID defrost PWM` | Pompsnelheid tijdens een actieve ontdooicyclus. **Belangrijk:** altijd op 100% laten staan om maximale warmte uit de cv-installatie naar de verdamper te voeren. |
| **PID P (Kp)** | 0.00 t/m 1.00 (stap 0.01) | 0.12 | `Pomp P0 PID Kp` | Proportionele versterking: regelt snel meer pompdebiet bij een stijgende delta-T. |
| **PID I (Ki)** | 0.0000 t/m 0.0100 (stap 0.0001) | 0.0015 | `Pomp P0 PID Ki` | Integrale factor: elimineert aanhoudende kleine delta-T-afwijkingen zonder dat de pomp gaat jagen. |
| **PID D (Kd)** | 0.00 t/m 2.00 (stap 0.01) | 0.00 | `Pomp P0 PID Kd` | Differentiële demping: stabiliseert bij plotselinge stromings- of temperatuurschommelingen. |

---

## Categorie: Vorstbescherming

Tweetraps vorstbeveiliging beschermt de externe leidingen en warmtewisselaar tegen bevriezing bij koud weer.

![Vorstbescherming](/images/instellingen-pomp-vorstbescherming.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Buitentemperatuur 1e trap** | 0.0 t/m 10.0 °C (stap 0.1) | 5.0 °C | `Vorstbescherming 1e trap buiten temperatuur(Ta)` | Buitentemperatuurdrempel (Ta) waaronder de circulatiepomp periodiek start om stilstaand water in het buitenleidingwerk in beweging te houden. |
| **Buitentemperatuur 2e trap** | 0.0 t/m 10.0 °C (stap 0.1) | 4.0 °C | `Vorstbescherming 2e trap buiten temperatuur(Ta)` | Buitentemperatuurdrempel voor de 2e trap van de vorstbeveiliging (intensievere pompcyclus of elektrische ondersteuning). |
| **Watertemperatuur 2e trap** | 0.0 t/m 10.0 °C (stap 0.1) | 7.0 °C | `Vorstbescherming 2e trap water temperatuur (Tui)` | Retourwatertemperatuur (Tui) waaronder de 2e trap direct ingrijpt om bevriezing van de platenwisselaar te voorkomen. |
