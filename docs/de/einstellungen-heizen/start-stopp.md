---
title: Start/Stopp
---

# Start/Stopp

Am Display: **Einstellungen › Heizen › Start/Stopp**

![Einstellungen › Heizen › Start/Stopp](/images/instellingen/de/heating_start_stop.jpg)

Start- und Stoppdelta bestimmen die Hysterese um den aktiven Heizkurven- oder manuellen Sollwert. Diese Werte sind entscheidend, um Takten zu vermeiden.

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Start-Delta (°C)** | 0,1 bis 10,0 °C (Schritt 0,1) | 3,0 °C | `Compressor start delta` | Um wie viel die Wassertemperatur unter den berechneten Sollwert fallen muss, bevor der Kompressor starten darf. Ein kleinerer Wert startet früher; ein größerer sorgt für längere Pausen und weniger Starts. |
| **Stopp-Delta (°C)** | 0,1 bis 10,0 °C (Schritt 0,1) | 5,0 °C | `Compressor stop delta` | Um wie viel die Wassertemperatur über den Sollwert steigen darf, bevor der Kompressor stoppt. Verhindert frühes Abschalten beim Aufheizen. Zu niedrig verursacht kurze Zyklen; zu hoch kann überhitzen. |
