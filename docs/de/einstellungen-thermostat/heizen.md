---
title: Heizen
---

# Heizen

Am Display: **Einstellungen › Thermostat › Heizen**

![Einstellungen › Thermostat › Heizen](/images/instellingen/de/thermostat_verwarmen.jpg)

Diese Parameter bestimmen Hysterese und Schaltgrenzen des internen Thermostats beim Heizen.

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Totband Heizen** | 0,1 bis 5,0 °C (Schritt 0,1) | 0,3 °C | – (nur am Display) | Um wie viel die Raumtemperatur unter den Sollwert fallen muss, bevor die Heizanforderung startet (Einschalttemperatur = `Sollwert - Totband`). |
| **Nachlauf Heizen** | 0,1 bis 5,0 °C (Schritt 0,1) | 0,2 °C | – (nur am Display) | Um wie viel die Raumtemperatur über den Sollwert steigen darf, bevor die Heizanforderung endet (Ausschalttemperatur = `Sollwert + Nachlauf`). Verhindert, dass die Heizung beim Erreichen des Sollwerts sofort stoppt und kurz danach wieder startet. |
