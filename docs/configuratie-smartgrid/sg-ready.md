---
title: SG-Ready
---

# SG-Ready

Op het display: **Instellingen › Energiebeheer › SG-Ready**

![Instellingen › Energiebeheer › SG-Ready](/images/instellingen/nl/energie_sgready.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Verwarmingsboost (°C)** | 0 t/m 10 °C (stap 1) | 5 °C | `SG-Ready verwarmingsboost setpoint` | Extra verhoging van de cv-aanvoertemperatuur bovenop het stooklijn- of handmatige setpoint bij Boost en Max boost. Hiermee wordt de vloer als warmtebuffer opgeladen. Beperk de boost om oververhitting in huis te voorkomen. |
| **Tapwater boost (°C)** | 0 t/m 25 °C (stap 1) | 5 °C | `SG-Ready tapwaterboost setpoint` | Extra verhoging van de boilertemperatuur bovenop het normale tapwatersetpoint bij Boost en Max boost. Zo laadt de boiler door met goedkope stroom en is er later op de dag geen dure stroom nodig. |
| **SG-Ready modus** | Normaal / Blokkeren / Boost / Max boost | Normaal | `SG-Ready modus` | Kiest de stand vanuit software, naast de contacten. Niet op het touchscreen: je zet hem via Home Assistant, de webinterface of EEBUS. Wordt niet bewaard: na een herstart staat hij weer op `Normaal`. |
