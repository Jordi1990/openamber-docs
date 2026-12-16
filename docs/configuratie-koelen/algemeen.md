---
title: Algemeen
---

# Algemeen

Op het display: **Instellingen › Koelen › Algemeen**

![Instellingen › Koelen › Algemeen](/images/instellingen/nl/cooling_algemeen.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Koelen toegestaan** | Aan / Uit | Aan | `Koelen toegestaan` | Hoofdschakelaar voor de koelfunctie. Zolang deze uit staat, wordt koelvraag (intern of extern signaal) genegeerd. Staat standaard aan; zet hem uit als je installatie niet mag koelen, bijvoorbeeld zonder dauwpuntbeveiliging. Koeling is daarnaast alleen actief wanneer er geen fouten zijn, SG Ready niet blokkeert en er geen verwarmingsvraag is. |
| **Koelen vermogen** | Beperkt / Zeer laag / Laag / Gemiddeld / Verhoogd / Hoog / Maximaal | Maximaal | `Koelen vermogen` | Begrenzing van het maximale compressorvermogen tijdens koelen. Een te hoge stand kan leiden tot snelle onderschrijding van de condensatiegrens en korte cycli; een te lage stand geeft trage koeling. |
| **Start delta (°C)** | 0.1 t/m 10.0 °C (stap 0.1) | 3.0 °C | `Compressor start delta koelen` | Aantal graden dat de watertemperatuur boven het actieve koelsetpoint moet stijgen voordat de compressor start. |
| **Stop delta (°C)** | 0.1 t/m 10.0 °C (stap 0.1) | 5.0 °C | `Compressor stop delta koelen` | Aantal graden dat de watertemperatuur onder het koelsetpoint mag zakken voordat de compressor stopt. |
