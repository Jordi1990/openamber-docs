---
title: Legionella
---

# Legionella

Op het display: **Instellingen › Tapwater › Legionella**

![Instellingen › Tapwater › Legionella](/images/instellingen/nl/dhw_legionella.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Legionellapreventie** | Aan / Uit | Uit | `Legionellapreventie` | Schakelt periodieke thermische desinfectie in. Aanbevolen voor huishoudens met een boilervat. |
| **Legionella herhaling (dgn)** | 7 t/m 60 dagen (stap 1) | 7 d | `Legionellapreventie herhaling (dagen)` | Interval in dagen tussen automatische legionelladesinfectie-runs. Standaard wekelijks (7 dagen). |
| **Legionella doeltemperatuur (°C)** | 55 t/m 65 °C (stap 1) | 60 °C | `Legionellapreventie doeltemperatuur` | Doeltemperatuur tijdens de legionellacyclus. Minimaal 60 °C volgens de geldende hygiënerichtlijnen. Kan eventueel met behulp van het backupelement worden bereikt. |
