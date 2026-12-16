---
title: Setpoint
---

# Setpoint

Op het display: **Instellingen › Koelen › Setpoint**

![Instellingen › Koelen › Setpoint](/images/instellingen/nl/cooling_setpoint.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Koelmodus** | Intern setpoint / Extern setpoint | Intern setpoint | `Koelmodus` | Keuze tussen interne vaste temperatuurregeling of externe sturing via Home Assistant. Gebruik `Intern setpoint` voor een eenvoudige, autonome opstelling en `Extern setpoint` voor geavanceerde regelingen (bijvoorbeeld dynamisch net boven het actuele dauwpunt). |
| **Setpoint (°C)** | 5 t/m 25 °C (stap 1) | 7 °C | `Koelen setpoint` | Doeltemperatuur van het koelwater bij interne koelmodus. **Waarschuwing:** de fabriekswaarde van 7 °C is uitsluitend bedoeld voor fancoils. Verhoog dit bij vloerkoeling direct naar minimaal 18 °C! |
| **Extern setpoint (°C)** | 15 t/m 45 °C (stap 1) | 30 °C | `Handmatig setpoint Cv-aanvoertemperatuur` | Actieve aanvoertemperatuur wanneer koelmodus op *Extern setpoint* staat. Wordt typisch aangestuurd via Home Assistant-automatiseringen op basis van buitentemperatuur of relatieve luchtvochtigheid in de woning. |
