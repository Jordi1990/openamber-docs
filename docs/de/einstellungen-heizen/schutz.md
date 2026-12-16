---
title: Schutz
---

# Schutz

Am Display: **Einstellungen › Heizen › Schutz**

![Einstellungen › Heizen › Schutz](/images/instellingen/de/heating_beveiliging.jpg)

::: tip Verfügbarkeit
Die Grenzen für die maximale Vorlauftemperatur und die Heizkurven-Verschiebung sind in der **Beta**-Firmware enthalten, über den [Beta-Kanal](../installation/firmware-flashen.html#updates-und-update-kanal). In der stabilen Version 0.9.3 fehlen sie noch.
:::

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Maximale Vorlauftemperatur Zone 1** | 30 bis 75 °C (Schritt 1) | 50 °C | `Maximale aanvoertemperatuur zone 1` | Sicherheitsgrenze für die Wassertemperatur in Zone 1. Bleibt die Vorlauftemperatur (mit Mischer: Tv1) beim Heizen über dieser Grenze, stoppt OpenAmber und zeigt die Störung „Vorlauftemperatur Zone zu hoch“. Ersetzt die frühere temperaturbasierte Prüfung des 3-Wege-Ventils. |
| **Maximale Vorlauftemperatur Zone 2** | 30 bis 75 °C (Schritt 1) | 50 °C | `Maximale aanvoertemperatuur zone 2` | Dieselbe Grenze für Zone 2. |
