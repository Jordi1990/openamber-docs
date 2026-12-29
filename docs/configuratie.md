---
title: Configuratie & Instellingen
---

# Configuratie en instellingen

Deze sectie beschrijft alle instellingen uit de gebruikersinterface (UI) van OpenAmber en hun koppeling met Home Assistant. OpenAmber geeft je volledige controle over het gedrag, het rendement en het comfort van je Itho Daalderop Amber-warmtepomp.

::: tip Realtime synchronisatie met Home Assistant
Alle instellingen die op het touchscreen zichtbaar zijn, zijn ook in Home Assistant direct beschikbaar als entiteit. Wijzigingen worden bidirectioneel gesynchroniseerd en bewaard in het niet-vluchtige flashgeheugen (NVS) van de ESP32 of direct in de Modbus EEPROM-registers van de buitenunit.
:::

## Overzicht van de systeempagina's

![Instellingen](/images/instellingen/nl/overview.jpg)

Elke categorie heeft een overzichtspagina met de tegels op het display, en per tegel een eigen pagina met de instellingen, een schermafbeelding, de standaardwaarden en de Home Assistant-entiteiten.

De pagina's volgen de tegels onder **Instellingen** op het display. Klik op een categorie voor de instellingen met toelichting, standaardwaarden en Home Assistant-entiteiten:

<div class="config-grid">
  <a class="config-card" href="./configuratie-algemeen.html">
    <h3>⚙️ Algemeen</h3>
    <p>Systeemopzet, display, analytics, mengventielen zone 1 & 2, sensorkalibratie, stille modus en debietbron (flowsensor of pompcurve).</p>
  </a>
  <a class="config-card" href="./configuratie-thermostaat.html">
    <h3>🌡️ Thermostaat</h3>
    <p>Interne kamerthermostaat of externe vraag (bedraad contact of Home Assistant), setpoints, deadbands, Bluetooth-sensoren en draadloze thermostaat.</p>
  </a>
  <a class="config-card" href="./configuratie-pomp.html">
    <h3>🔄 Pomp</h3>
    <p>Circulatiepomp P0, P1 & P2, spoelintervallen, vaste toerentallen, dynamische delta-T-regeling met PID en tweetraps vorstbeveiliging.</p>
  </a>
  <a class="config-card" href="./configuratie-verwarmen.html">
    <h3>🔥 Verwarmen</h3>
    <p>Verwarmingsmodus, stooklijn per zone (5 punten), vermogenscurve per buitentemperatuur, start- en stopdelta, maximale aanvoertemperatuur en noodbedrijf.</p>
  </a>
  <a class="config-card" href="./configuratie-koelen.html">
    <h3>❄️ Koelen</h3>
    <p>Koelmodus, intern of extern koelsetpoint, vermogenscurve en start- en stopdelta.</p>
  </a>
  <a class="config-card" href="./configuratie-tapwater.html">
    <h3>🚿 Tapwater</h3>
    <p>Boilertemperatuur, herstartdelta, weekschema, vermogenscurve, ontdooien via het tapwatervat en legionellapreventie.</p>
  </a>
  <a class="config-card" href="./configuratie-bijverwarmen.html">
    <h3>🔌 Bijverwarmen</h3>
    <p>Backupelement (intern element of externe bron), boost na ontdooien, graadminutendrempel en tapwaterondersteuning.</p>
  </a>
  <a class="config-card" href="./configuratie-smartgrid.html">
    <h3>⚡ Energiebeheer</h3>
    <p>SG Ready (contacten of Home Assistant) en EEBUS voor energiemanagementsystemen: bufferen bij zonne-overschot, afremmen als het net vol is.</p>
  </a>
  <a class="config-card" href="./configuratie-connectiviteit.html">
    <h3>📶 Connectiviteit</h3>
    <p>WiFi-verbinding van het display en Bluetooth-sensoren voor ruimtetemperatuur en buitenluchtvochtigheid.</p>
  </a>
  <a class="config-card" href="./configuratie-geavanceerd.html">
    <h3>🔧 Geavanceerd</h3>
    <p>PID-regelaars, bodemplaatverwarming, defrost, compressor, ventilator en flowbewaking.</p>
  </a>
  <a class="config-card" href="./defrost.html">
    <h3>🧊 Ontdooien (defrost)</h3>
    <p>Hoe de OpenAmber-defrost werkt, met het adaptieve interval en de ijsteller met een optionele vochtigheidssensor.</p>
  </a>
  <a class="config-card" href="./onderhoud.html">
    <h3>🛠️ Onderhoud</h3>
    <p>Gecontroleerd stoppen, onderhoudsmodus, ontluchtingsroutine en flowkalibratie met het backupelement.</p>
  </a>
</div>

---

## Uitleg van de tabelkolommen

Op elke configuratiepagina vind je gestructureerde tabellen met de volgende gegevens:

| Kolom | Betekenis |
| :-- | :-- |
| **Instelling** | De naam zoals deze letterlijk op het touchscreen van OpenAmber verschijnt. |
| **Opties / Bereik** | De toegestane waarden, de selectiekeuzes, of het numerieke bereik inclusief eenheid en stapgrootte. |
| **Standaard** | De fabrieksinstelling of aanbevolen standaardwaarde bij ingebruikname. |
| **Home Assistant-entiteit** | De naam van de entiteit zoals Home Assistant die toont (ESPHome-integratie). Staat er *alleen op het display*, dan is de instelling niet in Home Assistant beschikbaar. |
| **Beschrijving & Advies** | Uitleg over de functie, werking en praktisch advies voor het optimaal inregelen van je installatie. |

## Entiteitstypen in Home Assistant

Home Assistant maakt de entity-id uit de apparaatnaam en de entiteitnaam. Met de standaard apparaatnaam *OpenAmber* wordt *Tapwater aanwezig* bijvoorbeeld `switch.openamber_tapwater_aanwezig`. Heb je het apparaat een andere naam gegeven, dan begint de entity-id met die naam. De precieze id zie je in Home Assistant bij de entiteit onder **Instellingen > Apparaten en diensten > Entiteiten**.

De entiteiten in OpenAmber zijn logisch opgebouwd volgens standaarden van Home Assistant:

- **`switch.*`**: Aan/uit-schakelaars voor functies, schema's en componenten (bijv. *Tapwater aanwezig*).
- **`number.*`**: Numerieke instellingen, offsets, temperaturen en PID-parameters (bijv. *Tapwater temperatuur setpoint*).
- **`select.*`**: Keuzemenu's met vooraf gedefinieerde opties (bijv. *Verwarmingsmodus*).
- **`datetime.*`**: Tijdstippen voor schema's en vensters (bijv. *Tapwater starttijd*).
- **`sensor.*`**: Meetwaarden en realtime statussen afkomstig van sensoren of berekeningen.

::: warning Pas op met uiterste waarden
Wijzig geavanceerde parameters (zoals PID-regeling, defrost-drempels en delta's) altijd in kleine stappen en observeer het systeemgedrag gedurende minimaal 24 tot 48 uur voordat je verdere aanpassingen doorvoert.
:::
