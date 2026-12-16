---
title: Zeitplan
---

# Zeitplan

Am Display: **Einstellungen › Warmwasser › Zeitplan**

![Einstellungen › Warmwasser › Zeitplan](/images/instellingen/de/dhw_schema.jpg)

Mit dem Wochenplan beschränkst du die Warmwasserbereitung auf bestimmte Zeiten und Tage, etwa um eigenen Solarstrom oder günstige Niedertarife optimal zu nutzen.

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Warmwasser-Zeitplan** | Ein / Aus | Aus | `Tapwater schema actief` | Schaltet die Zeitplansteuerung ein. Wenn aus, darf der Speicher jederzeit laden, sobald die Temperatur unter `Sollwert - Wiederstart-Delta` fällt. |
| **Mo bis So** | Ein / Aus | Aus (pro Tag) | `Tapwater schema Maandag` bis `Tapwater schema Zondag` | An welchen Tagen der Speicher im Zeitfenster laden darf. An einem ausgeschalteten Tag lädt der Speicher gar nicht, solange der Zeitplan an ist. **Achtung:** Alle Tage sind standardmäßig aus. Schalte also zuerst die Tage ein, bevor du den Zeitplan aktivierst, sonst wird kein Warmwasser mehr bereitet. |
| **Startzeit** | 00:00 bis 23:30 (Schritt 30 min) | 10:00 | `Tapwater starttijd` | Beginn des erlaubten Ladefensters (z. B. 10:00, wenn die Solaranlage zu liefern beginnt). |
| **Endzeit** | 00:00 bis 23:30 (Schritt 30 min) | 17:00 | `Tapwater eindtijd` | Ende des Ladefensters. Fenster über Mitternacht werden voll unterstützt (z. B. 22:00 bis 06:00). |
