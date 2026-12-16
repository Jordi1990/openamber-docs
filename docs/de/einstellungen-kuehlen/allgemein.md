---
title: Allgemein
---

# Allgemein

Am Display: **Einstellungen › Kühlen › Allgemein**

![Einstellungen › Kühlen › Allgemein](/images/instellingen/de/cooling_algemeen.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Kühlen erlaubt** | Ein / Aus | Ein | `Koelen toegestaan` | Hauptschalter der Kühlfunktion. Solange er aus ist, wird jede Kühlanforderung (internes oder externes Signal) ignoriert. Standardmäßig ein; schalte ihn aus, wenn deine Anlage nicht kühlen darf, etwa ohne Taupunktschutz. Gekühlt wird außerdem nur ohne Störungen, ohne SG-Ready-Sperre und ohne Heizanforderung. |
| **Kühlleistung** | Begrenzt / Sehr niedrig / Niedrig / Mittel / Erhöht / Hoch / Maximal | Maximal | `Koelen vermogen` | Begrenzt die maximale Kompressorleistung beim Kühlen. Zu hoch kann die Kondensationsgrenze schnell unterschreiten und kurze Zyklen verursachen; zu niedrig kühlt langsam. |
| **Start-Delta (°C)** | 0,1 bis 10,0 °C (Schritt 0,1) | 3,0 °C | `Compressor start delta koelen` | Um wie viel die Wassertemperatur über den aktiven Kühlsollwert steigen muss, bevor der Kompressor startet. |
| **Stopp-Delta (°C)** | 0,1 bis 10,0 °C (Schritt 0,1) | 5,0 °C | `Compressor stop delta koelen` | Um wie viel die Wassertemperatur unter den Kühlsollwert fallen darf, bevor der Kompressor stoppt. |
