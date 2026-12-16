---
title: Legionella
---

# Legionella

On the display: **Settings › Hot water › Legionella**

![Settings › Hot water › Legionella](/images/instellingen/en/dhw_legionella.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Legionella prevention** | On / Off | Off | `Legionellapreventie` | Turns on periodic thermal disinfection. Recommended for households with a hot water tank. |
| **Legionella interval (days)** | 7 to 60 days (step 1) | 7 d | `Legionellapreventie herhaling (dagen)` | Interval in days between automatic legionella disinfection runs. Weekly (7 days) by default. |
| **Legionella target temperature (°C)** | 55 to 65 °C (step 1) | 60 °C | `Legionellapreventie doeltemperatuur` | Target temperature during the legionella cycle. At least 60 °C according to hygiene guidelines. Can be reached with help of the backup heater if needed. |
