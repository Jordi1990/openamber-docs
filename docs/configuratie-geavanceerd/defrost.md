---
title: Defrost
---

# Defrost

Op het display: **Instellingen › Geavanceerd › Defrost**

<div class="screen-grid">

![Instellingen › Geavanceerd › Defrost (Defrost controle: OpenAmber)](/images/instellingen/nl/advanced_defrost_oa.jpg)
![Instellingen › Geavanceerd › Defrost (Defrost controle: Buitenunit)](/images/instellingen/nl/advanced_defrost.jpg)

</div>

De ontdooiinstellingen staan op het display onder **Geavanceerd > Defrost**, verdeeld over vijf tegels. Welke je ziet, hangt af van de **Defrost controle**:

| Tegel | Inhoud | Zichtbaar |
| :-- | :-- | :-- |
| **Algemeen** | Defrost controle; bij OpenAmber ook het minimale interval en de bron van de buitenluchtvochtigheid | altijd |
| **Luchtvochtigheid** | Drempel en grens Tp van de ijsteller, actuele vochtigheid en ijsteller | bij OpenAmber |
| **Starttemperaturen unit** | De starttemperaturen van de buitenunit zelf | bij Buitenunit |
| **Einde defrost** | Stoptemperatuur en maximale ontdooitijd van de buitenunit | bij Buitenunit |
| **Status** | Draaitijd en interval sinds de laatste defrost, ijsteller, laatste trigger en defrostduur, plus een knop om een ontdooicyclus te forceren | bij OpenAmber |

Hoe de OpenAmber-defrost werkt en wanneer een vochtigheidssensor helpt, staat op [Ontdooien (defrost)](../defrost.html).

## OpenAmber-defrost

<div class="screen-grid">

![Instellingen › Geavanceerd › Defrost › Algemeen (OpenAmber)](/images/instellingen/nl/advanced_defrost_general_oa.jpg)
![Instellingen › Geavanceerd › Defrost › Luchtvochtigheid](/images/instellingen/nl/advanced_defrost_vocht.jpg)
![Instellingen › Geavanceerd › Defrost › Status](/images/instellingen/nl/advanced_defrost_status.jpg)

</div>

::: tip Beschikbaarheid
De OpenAmber-defrost en de tegels Luchtvochtigheid en Status zitten in de **bètaversie** van de firmware, via het [bètakanaal](../installatie/firmware-flashen.html#updaten-en-updatekanaal). In de stabiele release 0.9.3 zitten ze nog niet.
:::

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Defrost controle** | Buitenunit / OpenAmber | Buitenunit | `Defrost controle` | Wie het moment van ontdooien bepaalt. Bij `Buitenunit` (fabrieksstandaard) doet de buitenunit dit met haar eigen logica, zoals voorheen. Bij `OpenAmber` beslist OpenAmber zelf en vraagt het de buitenunit te ontdooien. Wijzigen vraagt op het display om bevestiging. OpenAmber zet register 3274 bij elke wijziging en na elke herstart opnieuw. |
| **Minimaal interval** | 30 t/m 120 min (stap 5) | 35 min | `Defrost minimaal interval` | Alleen bij OpenAmber: compressordraaitijd waarmee het adaptieve interval begint, en de minimale draaitijd tussen twee ontdooicycli. |
| **Bron buitenvochtigheid** | Geen / BLE 1 / BLE 2 / BLE 3 / Extern | Geen | `Luchtvochtigheid buiten bron` | Alleen bij OpenAmber: bron van de buitenluchtvochtigheid voor de ijsteller. Een gekoppelde Bluetooth-sensor, of `Extern` voor een waarde uit Home Assistant. Staat op het tegel **Algemeen**. Alleen op de schermboards. |
| **Luchtvochtigheid buiten extern** | 0 t/m 100 % (stap 1) | leeg | `Luchtvochtigheid buiten extern` | De waarde voor de bron `Extern`. Vul deze vanuit Home Assistant met een automatisering, zie [Sensor uit Home Assistant](../defrost.html#sensor-uit-home-assistant). Wordt niet opgeslagen: na een herstart leeg tot Home Assistant een nieuwe waarde stuurt. |
| **Drempel ijsteller** | 0 t/m 300 Pa·h (stap 5) | 90 Pa·h | `Defrost drempel ijsteller` | Alleen met een geldige vochtigheid: bij deze opgetelde ijsgroei start een ontdooicyclus; 0 schakelt de ijsteller uit. OpenAmber past de drempel zelf aan na korte of lange ontdooicycli (tussen −30 en +60 Pa·h rond deze waarde); de sensor *Defrost drempel ijsteller actueel* toont de drempel die nu geldt. |
| **Grens Tp ijsteller** | -3.0 t/m 0.0 °C (stap 0.5) | -1.0 °C | `Defrost ijsteller grens Tp` | De ijsteller telt alleen zolang de verdampertemperatuur Tp onder deze grens ligt. Tp wordt op het koudste punt van de verdamper gemeten; net onder 0 °C is een groot deel van de lamellen nog boven het vriespunt en loopt condens als water weg. Lager = alleen koudere verdampers tellen mee. |

Op het tegel **Status** kun je een ontdooicyclus forceren. Dat werkt alleen tijdens verwarmen met draaiende compressor en niet binnen 30 minuten draaitijd na de vorige ontdooicyclus. Reageert de buitenunit niet op een verzochte defrost, dan stopt de regeling met de fout **TO10 - Defrost start timeout**; die blijft staan totdat je de fout reset.

## Defrost van de buitenunit

<div class="screen-grid">

![Instellingen › Geavanceerd › Defrost › Algemeen (Buitenunit)](/images/instellingen/nl/advanced_defrost_general.jpg)
![Instellingen › Geavanceerd › Defrost › Starttemperaturen unit](/images/instellingen/nl/advanced_defrost_start_temps.jpg)
![Instellingen › Geavanceerd › Defrost › Einde defrost](/images/instellingen/nl/advanced_defrost_end.jpg)

</div>

Deze waarden gebruikt de buitenunit als die zelf het moment van ontdooien bepaalt (Defrost controle = `Buitenunit`). Ze worden direct naar de holdingregisters van de buitenunit geschreven.

::: warning Experimenteel en niet blijvend
Wijzigingen worden niet in de buitenunit opgeslagen: na een stroomonderbreking van de buitenunit staan ze weer op de standaardwaarde. De entiteiten zijn standaard gedeactiveerd in Home Assistant (`disabled_by_default`). Zet ze aan via **Instellingen → Entiteiten** (toon uitgeschakelde entiteiten) om ze te gebruiken.
:::

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Defrost starttemperatuur 1** | -15 t/m 5 °C (stap 1) | -3 °C *(27 raw)* | `EEPROM defrost starttemperatuur` | Verdampertemperatuur waaronder de buitenunit gaat ontdooien bij een buitentemperatuur vanaf 3 °C (register 3276, ruwe waarde = T + 30). |
| **Defrost starttemperatuur 2** | -15 t/m 0 °C (stap 1) | -3 °C *(27 raw)* | `EEPROM defrost starttemperatuur 2` | Idem bij een buitentemperatuur van -3 tot 3 °C (register 3336). |
| **Defrost starttemperatuur 3** | -15 t/m 0 °C (stap 1) | -5 °C *(25 raw)* | `EEPROM defrost starttemperatuur 3` | Idem bij een buitentemperatuur van -10 tot -3 °C (register 3337). |
| **Defrost starttemperatuur 4** | -15 t/m 0 °C (stap 1) | -12 °C *(18 raw)* | `EEPROM defrost starttemperatuur 4` | Idem bij een buitentemperatuur onder -10 °C (register 3338). |
| **Exit defrost temperatuur** | 0 t/m 25 °C (stap 1) | 17 °C *(47 raw)* | `EEPROM defrost stoptemperatuur` | Temperatuur van de buitenwarmtewisselaar waarop de ontdooicyclus als voltooid wordt beschouwd en de vierwegklep terugschakelt naar verwarmen (register 3277, ruwe waarde = T + 30). |
| **Maximale ontdooitijd** | 1 t/m 30 min (stap 1) | 8 min | `EEPROM maximale ontdooitijd` | Maximale duur van een ontdooicyclus (register 3278). |
