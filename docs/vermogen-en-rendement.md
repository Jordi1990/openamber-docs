---
title: Vermogen en rendement
---

# Vermogen en rendement

Op deze pagina staan het minimale en maximale vermogen en het rendement (COP en EER) van de Amber 65, 95 en 120 bij verwarmen en koelen. Dezelfde grafieken staan in de bijlage van de Itho-handleiding. Hier is ook het lagere minimumvermogen toegevoegd dat je met OpenAmber haalt.

## Lager minimumvermogen met OpenAmber

De compressor van de buitenunit draait in tien standen, elk met een eigen frequentie. In de originele frequentietabel is de laagste stand bij verwarmen 36 Hz en bij koelen 30 Hz. OpenAmber zet de laagste stand in beide gevallen op 20 Hz. De warmtepomp kan daardoor verder terugmoduleren. In het voorjaar en najaar, als het huis weinig warmte vraagt, kan hij dan langer achter elkaar doordraaien in plaats van steeds aan en uit te gaan (pendelen).

::: warning Alleen met Buitenunit optimalisaties
OpenAmber schrijft de eigen frequentietabel alleen naar de buitenunit als **Buitenunit optimalisaties** aan staat (zie [Geavanceerd > Compressor](./configuratie-geavanceerd.html#categorie-compressor)). Standaard staat die instelling aan. Zet je hem uit, dan gelden de originele frequenties en het originele minimumvermogen. Bij HP-S-buitenunits slaat OpenAmber de tabel altijd over.
:::

### Zo lees je de grafieken

- **Blauwe doorgetrokken lijn:** vermogen of rendement bij de maximale compressorfrequentie.
- **Blauwe stippellijn:** vermogen of rendement bij de minimale frequentie van de originele software.
- **Oranje stippellijn:** geschat minimumvermogen met OpenAmber (20 Hz).
- Het blauwe vlak is het moduleerbereik van de originele software. Het oranje vlak is wat OpenAmber daar aan de onderkant aan toevoegt.

Beweeg met de muis over een grafiek om de waarden te zien. Onder elke grafiek kun je de tabel met waarden openklappen.

### Herkomst van de gegevens

- **Origineel (blauw):** overgenomen uit de bijlage *Vermogen en rendement* van de Itho-handleiding van de Amber. De waarden zijn exact uit de lijnen van de grafieken in de PDF gelezen, bij verwarmen voor een cv-aanvoertemperatuur van 35 en 55 °C en bij koelen voor 18 °C.
- **OpenAmber (oranje):** een schatting. Het vermogen van een compressor is ongeveer evenredig met zijn frequentie. Het minimum van de originele software is daarom vermenigvuldigd met 20/36 bij verwarmen (ongeveer 45 % lager) en met 20/30 bij koelen (ongeveer 33 % lager). Bij een lage frequentie levert een compressor in de praktijk vaak iets minder dan evenredig, dus het werkelijke minimum kan iets afwijken.
- **COP en EER:** hier staan alleen de Itho-gegevens. Voor 20 Hz zijn er geen meetgegevens, dus er is geen schatting van het rendement.

::: tip Waarom 36 Hz?
36 Hz is de laagste stand in de standaard EEPROM-tabel van de buitenunit (register 3012). Bij nieuwere firmware van de buitenunit kan de originele tabel ook op 30 Hz beginnen. Het verschil met OpenAmber is dan kleiner.
:::

## Grafieken per model

Klap het model van je warmtepomp open.

::: details Amber 65

<TabelGrafiek titel="Amber 65: vermogen verwarmen bij 35 °C aanvoer" xlabel="Buitentemperatuur (°C)" ylabel="Vermogen (kW)" kleuren="1,1,2" streep="2,3" vlak="1-2,2-3">

| Buitentemperatuur (°C) | Maximaal (90 Hz) | Minimaal origineel (36 Hz) | Minimaal OpenAmber (20 Hz, schatting) |
| --: | --: | --: | --: |
| -10 | 3,3 | 1,3 | 0,7 |
| -8 | 3,6 | 1,4 | 0,8 |
| -6 | 3,9 | 1,5 | 0,8 |
| -4 | 4,2 | 1,6 | 0,9 |
| -2 | 4,5 | 1,7 | 1,0 |
| 0 | 4,8 | 1,9 | 1,0 |
| 2 | 5,1 | 2,0 | 1,1 |
| 4 | 5,7 | 2,1 | 1,1 |
| 6 | 6,3 | 2,1 | 1,2 |
| 8 | 6,8 | 2,2 | 1,2 |
| 10 | 7,0 | 2,4 | 1,3 |
| 12 | 7,2 | 2,6 | 1,4 |

</TabelGrafiek>

<TabelGrafiek titel="Amber 65: vermogen verwarmen bij 55 °C aanvoer" xlabel="Buitentemperatuur (°C)" ylabel="Vermogen (kW)" kleuren="1,1,2" streep="2,3" vlak="1-2,2-3">

| Buitentemperatuur (°C) | Maximaal (90 Hz) | Minimaal origineel (36 Hz) | Minimaal OpenAmber (20 Hz, schatting) |
| --: | --: | --: | --: |
| -10 | 2,7 | 1,1 | 0,6 |
| -8 | 3,1 | 1,1 | 0,6 |
| -6 | 3,6 | 1,3 | 0,7 |
| -4 | 4,0 | 1,5 | 0,8 |
| -2 | 4,4 | 1,6 | 0,9 |
| 0 | 4,8 | 1,7 | 0,9 |
| 2 | 5,2 | 1,8 | 1,0 |
| 4 | 5,6 | 1,9 | 1,0 |
| 6 | 6,0 | 2,0 | 1,1 |
| 8 | 6,3 | 2,1 | 1,2 |
| 10 | 6,4 | 2,2 | 1,2 |
| 12 | 6,6 | 2,3 | 1,3 |

</TabelGrafiek>

<TabelGrafiek titel="Amber 65: vermogen koelen bij 18 °C aanvoer" xlabel="Buitentemperatuur (°C)" ylabel="Vermogen (kW)" kleuren="1,1,2" streep="2,3" vlak="1-2,2-3">

| Buitentemperatuur (°C) | Maximaal | Minimaal origineel (30 Hz) | Minimaal OpenAmber (20 Hz, schatting) |
| --: | --: | --: | --: |
| 20 | 7,0 | 2,4 | 1,6 |
| 22 | 6,9 | 2,4 | 1,6 |
| 24 | 6,8 | 2,3 | 1,5 |
| 26 | 6,6 | 2,3 | 1,5 |
| 28 | 6,5 | 2,2 | 1,5 |
| 30 | 6,4 | 2,2 | 1,4 |
| 32 | 6,3 | 2,1 | 1,4 |
| 34 | 6,2 | 2,0 | 1,4 |

</TabelGrafiek>

<TabelGrafiek titel="Amber 65: COP verwarmen bij 35 °C aanvoer" xlabel="Buitentemperatuur (°C)" ylabel="COP" kleuren="1,1" streep="2">

| Buitentemperatuur (°C) | COP bij maximale frequentie (origineel) | COP bij minimale frequentie (origineel) |
| --: | --: | --: |
| -10 | 2,36 | 2,77 |
| -8 | 2,54 | 2,97 |
| -6 | 2,73 | 3,16 |
| -4 | 2,93 | 3,34 |
| -2 | 3,13 | 3,51 |
| 0 | 3,33 | 3,69 |
| 2 | 3,53 | 3,87 |
| 4 | 3,98 | 4,28 |
| 6 | 4,43 | 4,68 |
| 8 | 4,78 | 5,03 |
| 10 | 5,03 | 5,31 |
| 12 | 5,29 | 5,60 |

</TabelGrafiek>

<TabelGrafiek titel="Amber 65: COP verwarmen bij 55 °C aanvoer" xlabel="Buitentemperatuur (°C)" ylabel="COP" kleuren="1,1" streep="2">

| Buitentemperatuur (°C) | COP bij maximale frequentie (origineel) | COP bij minimale frequentie (origineel) |
| --: | --: | --: |
| -10 | 1,59 | 1,95 |
| -8 | 1,82 | 1,98 |
| -6 | 2,02 | 2,09 |
| -4 | 2,21 | 2,28 |
| -2 | 2,39 | 2,46 |
| 0 | 2,57 | 2,65 |
| 2 | 2,75 | 2,83 |
| 4 | 2,93 | 3,02 |
| 6 | 3,11 | 3,21 |
| 8 | 3,22 | 3,32 |
| 10 | 3,26 | 3,36 |
| 12 | 3,30 | 3,40 |

</TabelGrafiek>

<TabelGrafiek titel="Amber 65: EER koelen bij 18 °C aanvoer" xlabel="Buitentemperatuur (°C)" ylabel="EER" kleuren="1,1" streep="2">

| Buitentemperatuur (°C) | EER bij maximale frequentie (origineel) | EER bij minimale frequentie (origineel) |
| --: | --: | --: |
| 20 | 9,54 | 5,13 |
| 22 | 9,32 | 5,06 |
| 24 | 9,11 | 4,99 |
| 26 | 8,90 | 4,92 |
| 28 | 8,69 | 4,84 |
| 30 | 8,48 | 4,78 |
| 32 | 8,27 | 4,71 |
| 34 | 8,06 | 4,64 |

</TabelGrafiek>

:::

::: details Amber 95

<TabelGrafiek titel="Amber 95: vermogen verwarmen bij 35 °C aanvoer" xlabel="Buitentemperatuur (°C)" ylabel="Vermogen (kW)" kleuren="1,1,2" streep="2,3" vlak="1-2,2-3">

| Buitentemperatuur (°C) | Maximaal (90 Hz) | Minimaal origineel (36 Hz) | Minimaal OpenAmber (20 Hz, schatting) |
| --: | --: | --: | --: |
| -10 | 5,4 | 1,9 | 1,1 |
| -8 | 5,5 | 2,1 | 1,1 |
| -6 | 5,6 | 2,2 | 1,2 |
| -4 | 5,9 | 2,3 | 1,3 |
| -2 | 6,3 | 2,5 | 1,4 |
| 0 | 6,6 | 2,6 | 1,5 |
| 2 | 6,9 | 2,8 | 1,5 |
| 4 | 8,0 | 2,9 | 1,6 |
| 6 | 9,1 | 3,1 | 1,7 |
| 8 | 9,7 | 3,2 | 1,8 |
| 10 | 9,9 | 3,3 | 1,8 |
| 12 | 10,1 | 3,4 | 1,9 |

</TabelGrafiek>

<TabelGrafiek titel="Amber 95: vermogen verwarmen bij 55 °C aanvoer" xlabel="Buitentemperatuur (°C)" ylabel="Vermogen (kW)" kleuren="1,1,2" streep="2,3" vlak="1-2,2-3">

| Buitentemperatuur (°C) | Maximaal (90 Hz) | Minimaal origineel (36 Hz) | Minimaal OpenAmber (20 Hz, schatting) |
| --: | --: | --: | --: |
| -10 | 4,9 | 1,8 | 1,0 |
| -8 | 5,4 | 1,9 | 1,0 |
| -6 | 5,9 | 2,0 | 1,1 |
| -4 | 6,3 | 2,1 | 1,2 |
| -2 | 6,8 | 2,2 | 1,2 |
| 0 | 7,3 | 2,4 | 1,3 |
| 2 | 7,7 | 2,5 | 1,4 |
| 4 | 8,2 | 2,6 | 1,5 |
| 6 | 8,7 | 2,8 | 1,5 |
| 8 | 9,1 | 2,9 | 1,6 |
| 10 | 9,4 | 3,1 | 1,7 |
| 12 | 9,8 | 3,3 | 1,8 |

</TabelGrafiek>

<TabelGrafiek titel="Amber 95: vermogen koelen bij 18 °C aanvoer" xlabel="Buitentemperatuur (°C)" ylabel="Vermogen (kW)" kleuren="1,1,2" streep="2,3" vlak="1-2,2-3">

| Buitentemperatuur (°C) | Maximaal | Minimaal origineel (30 Hz) | Minimaal OpenAmber (20 Hz, schatting) |
| --: | --: | --: | --: |
| 20 | 8,7 | 4,0 | 2,7 |
| 22 | 8,5 | 3,9 | 2,6 |
| 24 | 8,4 | 3,8 | 2,6 |
| 26 | 8,2 | 3,7 | 2,5 |
| 28 | 8,1 | 3,6 | 2,4 |
| 30 | 8,0 | 3,6 | 2,4 |
| 32 | 7,8 | 3,5 | 2,3 |
| 34 | 7,7 | 3,4 | 2,3 |

</TabelGrafiek>

<TabelGrafiek titel="Amber 95: COP verwarmen bij 35 °C aanvoer" xlabel="Buitentemperatuur (°C)" ylabel="COP" kleuren="1,1" streep="2">

| Buitentemperatuur (°C) | COP bij maximale frequentie (origineel) | COP bij minimale frequentie (origineel) |
| --: | --: | --: |
| -10 | 2,63 | 3,10 |
| -8 | 2,76 | 3,29 |
| -6 | 2,90 | 3,49 |
| -4 | 3,04 | 3,72 |
| -2 | 3,17 | 3,95 |
| 0 | 3,31 | 4,17 |
| 2 | 3,45 | 4,39 |
| 4 | 3,89 | 4,62 |
| 6 | 4,33 | 4,85 |
| 8 | 4,68 | 5,09 |
| 10 | 4,94 | 5,34 |
| 12 | 5,20 | 5,60 |

</TabelGrafiek>

<TabelGrafiek titel="Amber 95: COP verwarmen bij 55 °C aanvoer" xlabel="Buitentemperatuur (°C)" ylabel="COP" kleuren="1,1" streep="2">

| Buitentemperatuur (°C) | COP bij maximale frequentie (origineel) | COP bij minimale frequentie (origineel) |
| --: | --: | --: |
| -10 | 1,96 | 2,17 |
| -8 | 2,09 | 2,25 |
| -6 | 2,23 | 2,37 |
| -4 | 2,37 | 2,49 |
| -2 | 2,52 | 2,62 |
| 0 | 2,66 | 2,75 |
| 2 | 2,81 | 2,88 |
| 4 | 2,95 | 3,00 |
| 6 | 3,10 | 3,13 |
| 8 | 3,26 | 3,20 |
| 10 | 3,43 | 3,20 |
| 12 | 3,60 | 3,20 |

</TabelGrafiek>

<TabelGrafiek titel="Amber 95: EER koelen bij 18 °C aanvoer" xlabel="Buitentemperatuur (°C)" ylabel="EER" kleuren="1,1" streep="2">

| Buitentemperatuur (°C) | EER bij maximale frequentie (origineel) | EER bij minimale frequentie (origineel) |
| --: | --: | --: |
| 20 | 9,53 | 5,13 |
| 22 | 9,32 | 5,05 |
| 24 | 9,11 | 4,98 |
| 26 | 8,89 | 4,91 |
| 28 | 8,68 | 4,84 |
| 30 | 8,47 | 4,78 |
| 32 | 8,26 | 4,71 |
| 34 | 8,05 | 4,64 |

</TabelGrafiek>

:::

::: details Amber 120

<TabelGrafiek titel="Amber 120: vermogen verwarmen bij 35 °C aanvoer" xlabel="Buitentemperatuur (°C)" ylabel="Vermogen (kW)" kleuren="1,1,2" streep="2,3" vlak="1-2,2-3">

| Buitentemperatuur (°C) | Maximaal (90 Hz) | Minimaal origineel (36 Hz) | Minimaal OpenAmber (20 Hz, schatting) |
| --: | --: | --: | --: |
| -10 | 7,2 | 2,4 | 1,3 |
| -8 | 7,5 | 2,6 | 1,4 |
| -6 | 7,7 | 2,7 | 1,5 |
| -4 | 8,0 | 2,9 | 1,6 |
| -2 | 8,2 | 3,1 | 1,7 |
| 0 | 8,5 | 3,3 | 1,8 |
| 2 | 8,7 | 3,5 | 2,0 |
| 4 | 10,0 | 3,7 | 2,1 |
| 6 | 11,2 | 3,9 | 2,2 |
| 8 | 11,9 | 4,2 | 2,3 |
| 10 | 12,0 | 4,4 | 2,4 |
| 12 | 12,1 | 4,6 | 2,6 |

</TabelGrafiek>

<TabelGrafiek titel="Amber 120: vermogen verwarmen bij 55 °C aanvoer" xlabel="Buitentemperatuur (°C)" ylabel="Vermogen (kW)" kleuren="1,1,2" streep="2,3" vlak="1-2,2-3">

| Buitentemperatuur (°C) | Maximaal (90 Hz) | Minimaal origineel (36 Hz) | Minimaal OpenAmber (20 Hz, schatting) |
| --: | --: | --: | --: |
| -10 | 6,8 | 2,2 | 1,2 |
| -8 | 7,2 | 2,4 | 1,3 |
| -6 | 7,7 | 2,5 | 1,4 |
| -4 | 8,2 | 2,7 | 1,5 |
| -2 | 8,7 | 2,9 | 1,6 |
| 0 | 9,2 | 3,1 | 1,7 |
| 2 | 9,7 | 3,2 | 1,8 |
| 4 | 10,2 | 3,4 | 1,9 |
| 6 | 10,7 | 3,6 | 2,0 |
| 8 | 11,0 | 3,8 | 2,1 |
| 10 | 11,1 | 4,0 | 2,2 |
| 12 | 11,1 | 4,2 | 2,4 |

</TabelGrafiek>

<TabelGrafiek titel="Amber 120: vermogen koelen bij 18 °C aanvoer" xlabel="Buitentemperatuur (°C)" ylabel="Vermogen (kW)" kleuren="1,1,2" streep="2,3" vlak="1-2,2-3">

| Buitentemperatuur (°C) | Maximaal | Minimaal origineel (30 Hz) | Minimaal OpenAmber (20 Hz, schatting) |
| --: | --: | --: | --: |
| 20 | 11,8 | 5,0 | 3,3 |
| 22 | 11,6 | 4,9 | 3,3 |
| 24 | 11,4 | 4,8 | 3,2 |
| 26 | 11,2 | 4,7 | 3,1 |
| 28 | 11,1 | 4,6 | 3,0 |
| 30 | 10,9 | 4,5 | 3,0 |
| 32 | 10,7 | 4,3 | 2,9 |
| 34 | 10,5 | 4,2 | 2,8 |

</TabelGrafiek>

<TabelGrafiek titel="Amber 120: COP verwarmen bij 35 °C aanvoer" xlabel="Buitentemperatuur (°C)" ylabel="COP" kleuren="1,1" streep="2">

| Buitentemperatuur (°C) | COP bij maximale frequentie (origineel) | COP bij minimale frequentie (origineel) |
| --: | --: | --: |
| -10 | 2,64 | 2,62 |
| -8 | 2,73 | 2,71 |
| -6 | 2,82 | 2,87 |
| -4 | 2,91 | 3,08 |
| -2 | 3,00 | 3,30 |
| 0 | 3,09 | 3,51 |
| 2 | 3,17 | 3,73 |
| 4 | 3,52 | 4,14 |
| 6 | 3,87 | 4,56 |
| 8 | 4,27 | 4,75 |
| 10 | 4,72 | 4,72 |
| 12 | 5,17 | 4,68 |

</TabelGrafiek>

<TabelGrafiek titel="Amber 120: COP verwarmen bij 55 °C aanvoer" xlabel="Buitentemperatuur (°C)" ylabel="COP" kleuren="1,1" streep="2">

| Buitentemperatuur (°C) | COP bij maximale frequentie (origineel) | COP bij minimale frequentie (origineel) |
| --: | --: | --: |
| -10 | 2,03 | 1,91 |
| -8 | 2,14 | 1,98 |
| -6 | 2,29 | 2,09 |
| -4 | 2,44 | 2,23 |
| -2 | 2,58 | 2,37 |
| 0 | 2,74 | 2,51 |
| 2 | 2,90 | 2,65 |
| 4 | 3,05 | 2,79 |
| 6 | 3,20 | 2,93 |
| 8 | 3,25 | 3,03 |
| 10 | 3,20 | 3,09 |
| 12 | 3,15 | 3,15 |

</TabelGrafiek>

<TabelGrafiek titel="Amber 120: EER koelen bij 18 °C aanvoer" xlabel="Buitentemperatuur (°C)" ylabel="EER" kleuren="1,1" streep="2">

| Buitentemperatuur (°C) | EER bij maximale frequentie (origineel) | EER bij minimale frequentie (origineel) |
| --: | --: | --: |
| 20 | 9,29 | 3,85 |
| 22 | 9,08 | 3,80 |
| 24 | 8,88 | 3,74 |
| 26 | 8,67 | 3,69 |
| 28 | 8,46 | 3,63 |
| 30 | 8,26 | 3,59 |
| 32 | 8,05 | 3,53 |
| 34 | 7,85 | 3,48 |

</TabelGrafiek>

:::

