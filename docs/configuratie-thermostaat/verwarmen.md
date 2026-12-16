---
title: Verwarmen
---

# Verwarmen

Op het display: **Instellingen › Thermostaat › Verwarmen**

![Instellingen › Thermostaat › Verwarmen](/images/instellingen/nl/thermostat_verwarmen.jpg)

Deze parameters bepalen de hysterese en schakelgrenzen van de interne thermostaat bij verwarmen.

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Deadband verwarmen** | 0.1 t/m 5.0 °C (stap 0.1) | 0.3 °C | – (alleen op het display) | Aantal graden dat de kamertemperatuur onder het setpoint moet zakken voordat de verwarmingsvraag inschakelt (Inschakeltemperatuur = `Setpoint - Deadband`). |
| **Overrun verwarmen** | 0.1 t/m 5.0 °C (stap 0.1) | 0.2 °C | – (alleen op het display) | Aantal graden dat de kamertemperatuur boven het setpoint mag oplopen voordat de verwarmingsvraag stopt (Uitschakeltemperatuur = `Setpoint + Overrun`). Voorkomt dat de verwarming direct bij het bereiken van het setpoint stopt en daarna snel weer start. |
