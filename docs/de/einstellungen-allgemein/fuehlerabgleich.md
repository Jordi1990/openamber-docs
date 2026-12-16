---
title: Fühlerabgleich
---

# Fühlerabgleich

Am Display: **Einstellungen › Allgemein › Fühlerabgleich**

<div class="screen-grid">

![Einstellungen › Allgemein › Fühlerabgleich](/images/instellingen/de/general_sensor_kalibratie.jpg)
![Einstellungen › Allgemein › Fühlerabgleich › Raum und Warmwasser](/images/instellingen/de/general_sensor_kalibratie_ruimte.jpg)
![Einstellungen › Allgemein › Fühlerabgleich › Heizsystem](/images/instellingen/de/general_sensor_kalibratie_cv.jpg)

</div>

Mit dem Fühlerabgleich gleichst du Abweichungen zwischen den NTC-Temperaturfühlern und einem externen, kalibrierten Thermometer aus.

::: tip Tipp zum Abgleich
Ändere den Abgleich immer in kleinen Schritten von 0,1 °C und beurteile die Messwerte erst nach einer stabilen Phase von mindestens 24 Stunden bei durchgehend laufender Anlage.
:::

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Raumtemperatur-Offset** | -5,0 bis +5,0 °C (Schritt 0,1) | 0,0 °C | `Ruimte temperatuur offset` | Korrektur für den internen Raumtemperaturfühler des Touchscreens oder des angeschlossenen Raumthermostats. |
| **Warmwassertemperatur-Offset** | -5,0 bis +5,0 °C (Schritt 0,1) | 0,0 °C | `Tapwater temperatuur offset` | Korrektur für den Tauchfühler des Warmwasserspeichers (Tw). Nach einem vollständigen Aufheizzyklus prüfen. |
| **Vorlauftemperatur-Offset** | -5,0 bis +5,0 °C (Schritt 0,1) | 0,0 °C | `CV-aanvoertemperatuur offset` | Korrektur für die interne Vorlauftemperaturmessung (Tc). |
| **Rücklauftemperatur-Offset (Tui)** | -5,0 bis +5,0 °C (Schritt 0,1) | 0,0 °C | `CV-retourtemperatuur (Tui) offset` | Korrektur für den Rücklauffühler zur Außeneinheit (Tui). Wichtig für ein genaues Delta-T über den Wärmetauscher. |
| **Vorlauftemperatur-Offset (Tuo)** | -5,0 bis +5,0 °C (Schritt 0,1) | 0,0 °C | `CV-aanvoertemperatuur (Tuo) offset` | Korrektur für den Vorlauffühler aus der Außeneinheit (Tuo). |
