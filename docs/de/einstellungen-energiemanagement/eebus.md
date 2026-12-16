---
title: EEBUS
---

# EEBUS

Am Display: **Einstellungen › Energie › EEBUS**

![Einstellungen › Energie › EEBUS](/images/instellingen/de/energie_eebus.jpg)

Mit EEBUS spricht OpenAmber direkt mit einem Energiemanagementsystem (CEM) in deinem Netzwerk, ohne Verdrahtung und ohne Home Assistant.

::: tip Unterstützt: evcc
OpenAmber funktioniert mit [evcc](https://evcc.io) als Energiemanager. evcc kann die Wärmepumpe bei Solarüberschuss Wärme puffern lassen und ihren Verbrauch begrenzen.
:::

OpenAmber unterstützt diese EEBUS-Anwendungsfälle:

| Anwendungsfall | Was er macht |
| :-- | :-- |
| **MPC** (Messung Stromverbrauch) | OpenAmber meldet die aktuelle Leistung und den Energieverbrauch an das CEM. |
| **MDT** (Messung Warmwassertemperatur) | OpenAmber meldet die Speichertemperatur. |
| **OHPCF** (flexibler Kompressorbetrieb) | Das CEM kann bei PV-Überschuss zusätzlichen Verbrauch anfordern. OpenAmber setzt dann den Zustand **Boost**. |
| **LPC** (Leistungsbegrenzung, §14a EnWG) | Das CEM oder der Netzbetreiber kann den Verbrauch drosseln. OpenAmber setzt dann den Zustand **Sperre**. Eine dazwischenliegende Leistungsgrenze wird noch nicht unterstützt. |

Bricht die Verbindung zum CEM ab, hebt OpenAmber eine Sperre nach 2 Stunden selbst auf.

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **EEBUS einschalten** | Ein / Aus | Aus | `EEBUS ingeschakeld` | Schaltet EEBUS ein. OpenAmber macht sich dann per mDNS (`_ship._tcp`) im Netzwerk bekannt, damit das CEM es findet. |

## Mit einem Energiemanager koppeln

1. Schalte **EEBUS einschalten** ein.
2. In der Kachel **EEBUS** steht die **SKI** (Subject Key Identifier) von OpenAmber. Sie steht auch in Home Assistant als Sensor *EEBUS SKI*.
3. Füge OpenAmber in deinem Energiemanager hinzu und trage dort diese SKI ein. Wie genau, steht in der Anleitung deines Energiemanagers.
4. Ist die Kopplung gelungen, zeigt das Display unter **Verbindung zum EMS** den verbundenen Energiemanager. Mit **Verbindung trennen** löst du die Kopplung wieder.

In Home Assistant verfolgst du den Status über die Sensoren *EEBUS Status*, *EEBUS Verbonden*, *EEBUS EMS*, *EEBUS Laatste actie* und *EEBUS Vermogenslimiet*.
