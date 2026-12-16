---
title: Pompsnelheid
---

# Pompsnelheid

Op het display: **Instellingen › Pomp › Pompsnelheid**

![Instellingen › Pomp › Pompsnelheid](/images/instellingen/nl/pump_pompsnelheid.jpg)

Vaste toerentallen van de circulatiepomp voor verschillende bedrijfsmodi (wanneer dynamische PWM-regeling is uitgeschakeld).

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Pompsnelheid verwarmen** | 0 t/m 100% (stap 1) | 100% | `Pomp snelheid verwarmen` | Vaste pompsnelheid tijdens cv-bedrijf. Zoek naar een balans tussen voldoende volumestroom over de warmtewisselaar en minimaal stroomverbruik en stromingsgeluid. |
| **Pompsnelheid koelen** | 0 t/m 100% (stap 1) | 100% | `Pomp snelheid koelen` | Vaste pompsnelheid tijdens actief koelbedrijf. |
| **Pompsnelheid tapwater** | 0 t/m 100% (stap 1) | 100% | `Pomp snelheid tapwater` | Pompsnelheid tijdens de tapwaterlaadcyclus. Een hoge snelheid bevordert snelle warmteoverdracht in de boilerspiraal. |
