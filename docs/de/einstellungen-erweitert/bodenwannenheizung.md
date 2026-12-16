---
title: Bodenwannenheizung
---

# Bodenwannenheizung

Am Display: **Einstellungen › Erweitert › Bodenwannenheizung**

![Einstellungen › Erweitert › Bodenwannenheizung](/images/instellingen/de/advanced_bodemplaat.jpg)

Diese Einstellungen steuern das elektrische Heizelement in der Kondensatwanne der Außeneinheit, um Eisbildung bei Frost zu verhindern und den Kondensatablauf freizuhalten.

::: note Direkte Modbus-Kopplung
Diese Einstellungen werden direkt an die EEPROM-Holding-Register der Außeneinheit übertragen (Register 3236, 3237 und 3238).
:::

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Bodenwanne** | Unbekannt / Außentemperatur / Beim Abtauen | Beim Abtauen | `Bodemplaat verwarmingsmodus` | Wann das Wannenelement einschaltet (Register 3236). Mit `Beim Abtauen` schaltet es beim Start des Abtauzyklus ein und 2 Minuten nach dessen Ende aus. Mit `Außentemperatur` schaltet es unter der eingestellten Außentemperatur ein. |
| **Starttemperatur Bodenwanne** | -10 bis 10 °C (Schritt 1) | 4 °C *(34 roh)* | – (nur am Display) | Außentemperatur, unter der das Bodenwannenelement im Außentemperaturmodus einschaltet (Register 3237, Rohwert = T + 30). |
| **Stopp-Hysterese Bodenwanne** | 1 bis 10 °C (Schritt 1) | 3 °C | – (nur am Display) | Hysterese für das Ausschalten der Bodenwannenheizung (Register 3238). Ausgeschaltet wird bei `Starttemperatur + Hysterese`. |
