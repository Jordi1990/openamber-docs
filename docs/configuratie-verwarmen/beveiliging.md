---
title: Beveiliging
---

# Beveiliging

Op het display: **Instellingen › Verwarmen › Beveiliging**

![Instellingen › Verwarmen › Beveiliging](/images/instellingen/nl/heating_beveiliging.jpg)

::: tip Beschikbaarheid
De limieten voor de maximale aanvoertemperatuur en de stooklijnverschuiving zitten in de **bètaversie** van de firmware, via het [bètakanaal](../installatie/firmware-flashen.html#updaten-en-updatekanaal). In de stabiele release 0.9.3 zitten ze nog niet.
:::

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Maximale aanvoertemperatuur zone 1** | 30 t/m 75 °C (stap 1) | 50 °C | `Maximale aanvoertemperatuur zone 1` | Veiligheidslimiet voor de watertemperatuur in zone 1. Blijft de aanvoertemperatuur (met mengventiel: Tv1) tijdens verwarmen boven deze limiet, dan stopt OpenAmber en verschijnt de foutmelding "Aanvoertemperatuur zone te hoog". Vervangt de eerdere 3-wegklep-controle via temperatuur. |
| **Maximale aanvoertemperatuur zone 2** | 30 t/m 75 °C (stap 1) | 50 °C | `Maximale aanvoertemperatuur zone 2` | Dezelfde limiet voor zone 2. |
