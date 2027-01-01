---
title: Homescherm
---

# Homescherm

Het homescherm laat zien wat de warmtepomp nu doet. De actieve stand staat in de gekleurde balk en krijgt de grote kaart. De andere functie staat ernaast en onderaan zie je welke onderdelen draaien.

![Homescherm tijdens verwarmen](/images/instellingen/nl/home_heating.jpg)

## Bovenbalk

De bovenbalk staat op elk scherm. Je ziet er het model van de warmtepomp, de verbinding met Home Assistant (rood zonder verbinding), de WiFi-sterkte en de tijd. Bij een warmtevraag, koelvraag of tapwatervraag staat er een vlam, sneeuwvlok of kraan bij.

Meldingen staan ook in de bovenbalk: **Storing**, **Waarschuwing**, **Noodbedrijf actief** of **Warmtepomp gestopt**. Tik op **Storing** of **Waarschuwing** voor de uitleg. Zijn er meerdere meldingen, dan wordt de storing of waarschuwing een los icoon.

![Homescherm met een storing](/images/instellingen/nl/home_error.jpg)

## Standen

<div class="screen-grid">

![Tapwater met actieve boost](/images/instellingen/nl/home_boost.jpg)
![Koelen](/images/instellingen/nl/home_cooling.jpg)
![Geen actieve stand](/images/instellingen/nl/home_rest.jpg)
![Vorstbescherming](/images/instellingen/nl/home_frost.jpg)

</div>

| Stand | Wat je ziet |
|:---|:---|
| **Verwarmen** | De vloerlus van warm (rood) naar koud (blauw), de aanvoertemperatuur (Tc) met het doel, en Aanvoer (Tuo), Retour (Tui) en het verschil. |
| **Koelen** | Hetzelfde in blauw. |
| **Tapwater** | Het vat vult zich met de temperatuur, van 10 tot 70 °C. De donkere lijn is het setpoint. Verwarming staat zo lang op **Gepauzeerd**. |
| **Ontdooien** | De stand blijft staan, met **Ontdooien** in de balk. |
| **Geen actieve stand** | Verwarming en tapwater staan even groot naast elkaar in rustige kleuren. |
| **Vorstbescherming** | Als in rust, met **Vorstbescherming** in de balk. Onderaan zie je of alleen de pomp draait of ook de compressor. |

Achter de stand staat het rendement van het afgelopen uur (COP, bij koelen EER). Daarvoor moet een **Debietbron** zijn ingesteld. De tegel van de pomp toont dan ook het debiet.

Rechts in de balk staat de buitentemperatuur. De luchtvochtigheid staat erachter als er een bron voor is ingesteld.

## Stooklijncompensatie

Wil je even iets warmer of koeler stoken, tik dan op de knop rechtsboven op de verwarmingskaart. Kies met − en + hoeveel graden er bij de stooklijn op of af gaat (−10 tot +10) en tik op **Toepassen**. Met **Terug naar normaal** zet je de compensatie weer op 0. De stooklijn zelf verandert niet; die stel je in bij de instellingen.

<div class="screen-grid">

![Stooklijn 3 graden hoger](/images/instellingen/nl/home_curve.jpg)
![Venster Stooklijncompensatie](/images/instellingen/nl/home_curve_dialog.jpg)

</div>

Zolang er een compensatie actief is, staat die in een badge naast het doel, oranje als hij hoger is en blauw als hij lager is. De compensatie blijft staan tot je hem terugzet of OpenAmber herstart. De compensatie start de warmtepomp niet: zonder warmtevraag merk je er pas iets van bij de volgende vraag.

Dit is dezelfde waarde als *Stooklijn verschuiving zone 1* in [Home Assistant](./home-assistant.html). Een automatisering die deze waarde schrijft, overschrijft dus wat je op het display kiest, en andersom. Zone 2 pas je alleen in Home Assistant aan. De knop is er niet tijdens koelen en niet als de **Verwarmingsmodus** op **Extern setpoint** staat.

## Boost

Met **Boost** op de tapwaterkaart warm je het vat direct op. Zolang de boost loopt, zie je hoe lang hij nog maximaal duurt en stop je hem met **Boost stoppen**. In Home Assistant gebruik je hiervoor **Tapwaterboost**. Bij een storing of een gestopte warmtepomp kun je geen boost starten.

## Zonder tapwater

Staat tapwater uit, dan komt er iets anders op die plek:

- **OpenAmber is de thermostaat:** de kamertemperatuur en de gewenste temperatuur, die je met − en + aanpast. In Home Assistant doe je dat met de thermostaat.
- **Externe thermostaat:** een grafiek van de aanvoertemperatuur van de laatste 6 uur, met het setpoint als stippellijn. Tik erop voor de volledige grafiek.

<div class="screen-grid">

![Zonder tapwater, met interne thermostaat](/images/instellingen/nl/home_no_dhw_room.jpg)
![Zonder tapwater, met externe thermostaat](/images/instellingen/nl/home_no_dhw_graph.jpg)

</div>
