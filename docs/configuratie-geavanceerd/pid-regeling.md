---
title: PID-regeling
---

# PID-regeling

Op het display: **Instellingen › Geavanceerd › PID-regeling**

![Instellingen › Geavanceerd › PID-regeling](/images/instellingen/nl/advanced_pid.jpg)

## Verwarmen

![Instellingen › Geavanceerd › PID-regeling › Verwarmen](/images/instellingen/nl/advanced_pid_heat.jpg)

De PID-regelaar voor verwarmen stuurt het vermogen en toerental van de compressor aan op basis van het verschil tussen de actuele watertemperatuur en het berekende cv-aanvoersetpoint.

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Verwarmen PID P (Kp)** | 0.00 t/m 3.00 (stap 0.01) | 0.60 | `PID verwarmen Kp` | Proportionele versterking: bepaalt hoe fel de compressor optoert bij een temperatuurafwijking. Een hogere waarde reageert sneller op afkoeling, maar vergroot de kans op overshoot en pendelen; een lagere waarde geeft een rustiger maar trager verloop. |
| **Verwarmen PID I (Ki)** | 0.0000 t/m 0.0500 (stap 0.0001) | 0.0020 | `PID verwarmen Ki` | Integrale term: elimineert aanhoudende kleine afwijkingen tussen actuele temperatuur en het setpoint. Een lage waarde past het beste bij de trage respons van vloerverwarming. |
| **Verwarmen PID D (Kd)** | 0.00 t/m 25.00 (stap 0.01) | 0.70 | `PID verwarmen Kd` | Derivatieve term: dempt snelle temperatuurschommelingen en voorkomt overshoot wanneer de doeltemperatuur snel nadert. |
| **Verwarmen PID deadband (+/-)** | 0.0 t/m 5.0 °C (stap 0.1) | 1.0 °C | `PID verwarmen deadband` | Neutrale zone rond het setpoint waarin het PID-uitgangssignaal constant blijft. Voorkomt dat de compressor onrustig continu van frequentie wisselt bij minimale fluctuaties. |

## Koelen

![Instellingen › Geavanceerd › PID-regeling › Koelen](/images/instellingen/nl/advanced_pid_cool.jpg)

De PID-regelaar voor koelen stuurt de compressor aan wanneer het systeem in koelmodus actief is.

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Koelen PID P (Kp)** | 0.00 t/m 3.00 (stap 0.01) | 0.60 | `PID koelen Kp` | Proportionele actie voor de koelregeling. Bepaalt hoe fel de regeling reageert op een oplopende watertemperatuur. |
| **Koelen PID I (Ki)** | 0.0000 t/m 0.0500 (stap 0.0001) | 0.0020 | `PID koelen Ki` | Integrale term voor het compenseren van blijvende koeltemperatuurafwijkingen. |
| **Koelen PID D (Kd)** | 0.00 t/m 25.00 (stap 0.01) | 0.70 | `PID koelen Kd` | Derivatieve actie voor stabiliteit rond het koelsetpoint. |
| **Koelen PID deadband (+/-)** | 0.0 t/m 5.0 °C (stap 0.1) | 1.0 °C | `PID koelen deadband` | Dode band rond het koelsetpoint waarin de compressor op een stabiele capaciteit blijft draaien. |

## Pomp P0

![Instellingen › Geavanceerd › PID-regeling › Pomp P0](/images/instellingen/nl/advanced_pid_pump.jpg)

Regelt de automatische toerentalmodulatie van de primaire circulatiepomp (P0) op basis van de delta-T over de warmtepomp.

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Pomp P0 PID P (Kp)** | 0.00 t/m 1.00 (stap 0.01) | 0.12 | `Pomp P0 PID Kp` | Proportionele versterking: verhoogt het pompdebiet snel wanneer de delta-T (Tuo - Tui) boven het streefniveau oploopt. |
| **Pomp P0 PID I (Ki)** | 0.0000 t/m 0.0100 (stap 0.0001) | 0.0015 | `Pomp P0 PID Ki` | Integrale factor: zorgt voor een uiterst rustige aanpassing aan de traagheid van het leidingnetwerk zonder dat de pomp gaat jagen. |
| **Pomp P0 PID D (Kd)** | 0.00 t/m 2.00 (stap 0.01) | 0.00 | `Pomp P0 PID Kd` | Differentiële demping bij abrupte druk- of debietwisselingen. |

## Mengventielen zone 1 en 2

<div class="screen-grid">

![Instellingen › Geavanceerd › PID-regeling › Mengventiel zone 1](/images/instellingen/nl/advanced_pid_mv1.jpg)
![Instellingen › Geavanceerd › PID-regeling › Mengventiel zone 2](/images/instellingen/nl/advanced_pid_mv2.jpg)

</div>

Regelt de PID-regelaars van de mengventielen van zone 1 en zone 2 (alleen zichtbaar als het [mengventiel aanwezig](../configuratie-algemeen/mengventielen.html) is). De regelaar stuurt het ventiel naar de stooklijn van die zone.

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Mengventiel zone 1 PID Kp** | 0.00 t/m 5.00 (stap 0.01) | 1.00 | `Mengventiel zone 1 PID Kp` | Proportionele versterking: hoe sterk het ventiel reageert op een afwijking van de zone-aanvoertemperatuur. |
| **Mengventiel zone 1 PID Ki** | 0.0000 t/m 0.0500 (stap 0.0001) | 0.0050 | `Mengventiel zone 1 PID Ki` | Integrale term: haalt een blijvende kleine afwijking weg. |
| **Mengventiel zone 1 PID Kd** | 0.00 t/m 25.00 (stap 0.01) | 0.00 | `Mengventiel zone 1 PID Kd` | Derivatieve term: dempt snelle veranderingen. |
| **Mengventiel zone 1 PID deadband** | 0.0 t/m 5.0 °C (stap 0.1) | 1.0 °C | `Mengventiel zone 1 PID deadband` | Binnen deze afstand van het setpoint blijft het ventiel staan. |

Voor zone 2 zijn er dezelfde vier instellingen, met `zone2` in de naam (*Mengventiel zone 2 PID Kp* enzovoort).
