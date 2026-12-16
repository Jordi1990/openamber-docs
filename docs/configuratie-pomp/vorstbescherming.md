---
title: Vorstbescherming
---

# Vorstbescherming

Op het display: **Instellingen › Pomp › Vorstbescherming**

![Instellingen › Pomp › Vorstbescherming](/images/instellingen/nl/pump_vorstbescherming.jpg)

Tweetraps vorstbeveiliging beschermt de externe leidingen en warmtewisselaar tegen bevriezing bij koud weer.

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Buitentemperatuur 1e trap** | 0.0 t/m 10.0 °C (stap 0.1) | 5.0 °C | `Vorstbescherming 1e trap buiten temperatuur(Ta)` | Buitentemperatuurdrempel (Ta) waaronder de circulatiepomp periodiek start om stilstaand water in het buitenleidingwerk in beweging te houden. |
| **Buitentemperatuur 2e trap** | 0.0 t/m 10.0 °C (stap 0.1) | 4.0 °C | `Vorstbescherming 2e trap buiten temperatuur(Ta)` | Buitentemperatuurdrempel voor de 2e trap van de vorstbeveiliging (intensievere pompcyclus of elektrische ondersteuning). |
| **Watertemperatuur 2e trap** | 0.0 t/m 10.0 °C (stap 0.1) | 7.0 °C | `Vorstbescherming 2e trap water temperatuur (Tui)` | Retourwatertemperatuur (Tui) waaronder de 2e trap direct ingrijpt om bevriezing van de platenwisselaar te voorkomen. |
