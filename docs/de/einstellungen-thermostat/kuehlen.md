---
title: Kühlen
---

# Kühlen

Am Display: **Einstellungen › Thermostat › Kühlen**

![Einstellungen › Thermostat › Kühlen](/images/instellingen/de/thermostat_koelen.jpg)

Diese Parameter bestimmen Hysterese und Schaltgrenzen des internen Thermostats beim Kühlen.

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Totband Kühlen** | 0,1 bis 5,0 °C (Schritt 0,1) | 0,5 °C | – (nur am Display) | Um wie viel die Raumtemperatur über den Kühlsollwert steigen muss, bevor die Kühlanforderung startet (Einschalttemperatur = `Sollwert + Totband`). |
| **Nachlauf Kühlen** | 0,1 bis 10,0 °C (Schritt 0,1) | 3,0 °C | – (nur am Display) | Um wie viel die Raumtemperatur unter den Kühlsollwert fallen darf, bevor die Kühlung endet (Ausschalttemperatur = `Sollwert - Nachlauf`). |
