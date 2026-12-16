---
title: Koelen
---

# Koelen

Op het display: **Instellingen › Thermostaat › Koelen**

![Instellingen › Thermostaat › Koelen](/images/instellingen/nl/thermostat_koelen.jpg)

Deze parameters bepalen de hysterese en schakelgrenzen van de interne thermostaat bij koelen.

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Deadband koelen** | 0.1 t/m 5.0 °C (stap 0.1) | 0.5 °C | – (alleen op het display) | Aantal graden dat de kamertemperatuur boven het koelsetpoint moet stijgen voordat de koelvraag inschakelt (Inschakeltemperatuur = `Setpoint + Deadband`). |
| **Overrun koelen** | 0.1 t/m 10.0 °C (stap 0.1) | 3.0 °C | – (alleen op het display) | Aantal graden dat de kamertemperatuur onder het koelsetpoint mag zakken voordat de koeling stopt (Uitschakeltemperatuur = `Setpoint - Overrun`). |
