---
title: Energiemanagement (SG Ready und EEBUS)
---

# Energiemanagement: SG Ready und EEBUS

OpenAmber kann bei der intelligenten Energiesteuerung mitmachen. Bei PV-Überschuss oder günstigem Strom kann die Wärmepumpe eine höhere Zieltemperatur halten und so Wärme im Fußboden und im Warmwasserspeicher speichern. Ist das Stromnetz ausgelastet oder der Strom teuer, kann sie gedrosselt oder gesperrt werden. Damit ist deine Wärmepumpe bereit für dynamische Tarife, Heimspeicher und Energiemanagementsysteme.

Es gibt drei Wege der Ansteuerung. Alle führen zu denselben vier SG-Ready-Zuständen:

| Ansteuerung | Wie | Für wen |
| :-- | :-- | :-- |
| **SG-Ready-Kontakte** | Zwei potenzialfreie Kontakte (SGA und SGB) an der Inneneinheit, zum Beispiel von einem Wechselrichter oder Energiemanager | Wenn dein Gerät einen SG-Ready-Ausgang hat |
| **Home Assistant** | Die Auswahl `SG-Ready modus`, zum Beispiel aus einer Automatisierung auf dynamische Tarife | Wenn du selbst automatisierst, ohne zusätzliche Verdrahtung. Siehe [Beispiel 3](./home-assistant.html#beispiel-3-dynamische-tarife-mit-sg-modus-ohne-relais) |
| **EEBUS** | Ein Energiemanagementsystem (CEM) wie evcc spricht über das Netzwerk mit OpenAmber | Wenn du einen EEBUS-Energiemanager hast |

Am Display findest du diese Einstellungen unter **Einstellungen > Energie**, mit den Unterreitern **SG Ready** und **EEBUS**.

::: tip Synchronisation mit Home Assistant
Alle folgenden Einstellungen lassen sich am Touchscreen und in Home Assistant ändern. Änderungen wirken sofort und werden gespeichert.
:::

## Die vier Zustände

| Zustand | Kontakte (SGA / SGB) | Was OpenAmber macht |
| :-- | :-- | :-- |
| **Normal** (`Normaal`) | offen / offen | Normale Regelung. |
| **Sperre** (`Blokkeren`) | geschlossen / offen | Kein Heizen, Kühlen oder Warmwasser mit dem Kompressor. Der Frostschutz arbeitet weiter. |
| **Boost** (`Boost`) | offen / geschlossen | Die Zieltemperatur für Heizen und Warmwasser steigt um den eingestellten Boost. |
| **Max-Boost** (`Max boost`) | geschlossen / geschlossen | Wie Boost, zusätzlich darf der Heizstab helfen, die erhöhte Zieltemperatur zu erreichen. |

In Klammern steht die Option der Auswahl in Home Assistant. Ein Zustand ist aktiv, wenn die Kontakte *oder* die Auswahl ihn anfordern.

## Kategorie: SG Ready

![SmartGrid](/images/instellingen-smartgrid.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Heiz-Boost (°C)** | 0 bis 10 °C (Schritt 1) | 5 °C | `SG-Ready verwarmingsboost setpoint` | Zusätzliche Anhebung der Vorlauftemperatur über den Heizkurven- oder manuellen Sollwert bei Boost und Max-Boost. So wird der Fußboden als Wärmepuffer geladen. Begrenze den Boost, damit das Haus nicht überheizt. |
| **Warmwasser-Boost (°C)** | 0 bis 25 °C (Schritt 1) | 5 °C | `SG-Ready tapwaterboost setpoint` | Zusätzliche Anhebung der Speichertemperatur über den normalen Warmwasser-Sollwert bei Boost und Max-Boost. So lädt der Speicher mit günstigem Strom weiter, und später am Tag ist kein teurer Strom nötig. |
| **SG-Ready-Modus** | Normal / Sperre / Boost / Max-Boost | Normal | `SG-Ready modus` | Wählt den Zustand per Software, zusätzlich zu den Kontakten. Nicht am Touchscreen: Du setzt ihn über Home Assistant, die Weboberfläche oder EEBUS. Wird nicht gespeichert: Nach einem Neustart steht er wieder auf `Normaal`. |

---

## Kategorie: EEBUS

Mit EEBUS spricht OpenAmber direkt mit einem Energiemanagementsystem (CEM) in deinem Netzwerk, ohne Verdrahtung und ohne Home Assistant. OpenAmber unterstützt diese EEBUS-Anwendungsfälle:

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

### Mit einem Energiemanager koppeln

1. Schalte **EEBUS einschalten** ein.
2. Im Unterreiter **EEBUS** steht die **SKI** (Subject Key Identifier) von OpenAmber. Sie steht auch in Home Assistant als Sensor *EEBUS SKI*.
3. Füge OpenAmber in deinem Energiemanager hinzu und trage dort diese SKI ein. Wie genau, steht in der Anleitung deines Energiemanagers.
4. Ist die Kopplung gelungen, zeigt das Display unter **Verbindung zum EMS** den verbundenen Energiemanager. Mit **Verbindung trennen** löst du die Kopplung wieder.

In Home Assistant verfolgst du den Status über die Sensoren *EEBUS Status*, *EEBUS Verbonden*, *EEBUS EMS*, *EEBUS Laatste actie* und *EEBUS Vermogenslimiet*.
