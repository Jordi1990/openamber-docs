---
title: Warmwasser
---

# Warmwasser

Am Display: **Einstellungen › Zusatzheizung › Warmwasser**

![Einstellungen › Zusatzheizung › Warmwasser](/images/instellingen/de/bijverwarmen_tapwater.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Min. Aufheizrate** | 0,00 bis 5,00 °C/min (Schritt 0,01) | 0,12 °C/min | `Tapwater backup heater min verwarmsnelheid` | Minimaler durchschnittlicher Anstieg der Speichertemperatur pro Minute. Heizt der Speicher langsamer auf (z. B. bei starkem Frost), darf die Zusatzheizung helfen. |
| **Heizstab-Verzögerung** | 0 bis 60 min (Schritt 1) | 5 min | `Tapwater backup heater vertraging` | Zeit, die die Aufheizrate ununterbrochen unter dem Minimum bleiben muss, bevor die Zusatzheizung tatsächlich zuschaltet. Verhindert zu frühes Einschalten. |
