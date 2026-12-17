---
title: Heizkurve Zone 1
---

# Heizkurve Zone 1

Am Display: **Einstellungen › Heizen › Heizkurve Zone 1**

![Einstellungen › Heizen › Heizkurve Zone 1](/images/instellingen/de/heating_stooklijn.jpg)

Die Heizkurve legt die gewünschte Vorlauftemperatur bei fünf Außentemperaturen fest. Dazwischen interpoliert OpenAmber gleichmäßig.

::: tip Heizkurve einregeln
Senke die Kurve bei mildem Wetter (+10 °C / +15 °C) schrittweise, wenn es drinnen zu warm wird. Erhöhe sie bei kaltem Wetter (-10 °C / 0 °C), wenn das Haus nicht warm wird. Warte nach jeder Änderung mindestens 24 bis 48 Stunden, weil eine Fußbodenheizung träge reagiert.
:::

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **-10°C** | 15 bis 45 °C (Schritt 1) | 35 °C | `Stooklijn Tc @ -10°C` | Gewünschte Vorlauftemperatur bei einer Außentemperatur von -10 °C oder darunter. |
| **0°C** | 15 bis 45 °C (Schritt 1) | 30 °C | `Stooklijn Tc @ 0°C` | Gewünschte Vorlauftemperatur bei 0 °C außen. |
| **+5°C** | 15 bis 45 °C (Schritt 1) | 28 °C | `Stooklijn Tc @ +5°C` | Gewünschte Vorlauftemperatur bei +5 °C außen. |
| **+10°C** | 15 bis 45 °C (Schritt 1) | 27 °C | `Stooklijn @ +10°C` | Gewünschte Vorlauftemperatur bei +10 °C außen. |
| **+15°C** | 15 bis 45 °C (Schritt 1) | 25 °C | `Stooklijn @ +15°C` | Gewünschte Vorlauftemperatur bei +15 °C außen. |

::: tip Vorübergehend höher oder niedriger heizen
Für Nachtabsenkung oder Wärme puffern verschiebst du die Heizkurve vorübergehend aus Home Assistant. Das ist keine Einstellung am Display; siehe [Home-Assistant-Integration](../home-assistant.html#vorlauftemperatur-steuern-externer-sollwert-oder-heizkurven-verschiebung).
:::
