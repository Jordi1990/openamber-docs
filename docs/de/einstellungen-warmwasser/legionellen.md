---
title: Legionellen
---

# Legionellen

Am Display: **Einstellungen › Warmwasser › Legionellen**

![Einstellungen › Warmwasser › Legionellen](/images/instellingen/de/dhw_legionella.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Legionellenschutz** | Ein / Aus | Aus | `Legionellapreventie` | Schaltet die periodische thermische Desinfektion ein. Empfohlen für Haushalte mit Warmwasserspeicher. |
| **Legionellen-Intervall (Tage)** | 7 bis 60 Tage (Schritt 1) | 7 T | `Legionellapreventie herhaling (dagen)` | Abstand in Tagen zwischen automatischen Legionellen-Desinfektionen. Standardmäßig wöchentlich (7 Tage). |
| **Legionellen-Zieltemperatur (°C)** | 55 bis 65 °C (Schritt 1) | 60 °C | `Legionellapreventie doeltemperatuur` | Zieltemperatur während des Legionellenzyklus. Mindestens 60 °C gemäß Hygienerichtlinien. Kann bei Bedarf mithilfe des Heizstabs erreicht werden. |
