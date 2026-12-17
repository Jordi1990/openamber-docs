---
title: Energiemanagement (SG Ready und EEBUS)
---

# Energiemanagement: SG Ready und EEBUS

OpenAmber kann bei der intelligenten Energiesteuerung mitmachen. Bei PV-Überschuss oder günstigem Strom kann die Wärmepumpe eine höhere Zieltemperatur halten und so Wärme im Fußboden und im Warmwasserspeicher speichern. Ist das Stromnetz ausgelastet oder der Strom teuer, kann sie gedrosselt oder gesperrt werden. Damit ist deine Wärmepumpe bereit für dynamische Tarife, Heimspeicher und Energiemanagementsysteme.

Es gibt drei Wege der Ansteuerung. Alle führen zu denselben vier SG-Ready-Zuständen:

| Ansteuerung | Wie | Für wen |
| :-- | :-- | :-- |
| **SG-Ready-Kontakte** | Zwei potenzialfreie Kontakte (SGA und SGB) an der Inneneinheit, zum Beispiel von einem Wechselrichter oder Energiemanager | Wenn dein Gerät einen SG-Ready-Ausgang hat |
| **Home Assistant** | Die Auswahl `SG-Ready modus`, zum Beispiel aus einer Automatisierung auf dynamische Tarife | Wenn du selbst automatisierst, ohne zusätzliche Verdrahtung. Siehe [Beispiel 5](./home-assistant.html#beispiel-5-dynamische-tarife-mit-sg-modus-ohne-relais) |
| **EEBUS** | Ein Energiemanagementsystem (CEM) wie [evcc](https://evcc.io) (unterstützt) spricht über das Netzwerk mit OpenAmber | Wenn du einen EEBUS-Energiemanager hast |

Am Display findest du diese Einstellungen unter **Einstellungen > Energie**, mit den Kacheln **SG Ready** und **EEBUS**.

::: tip Synchronisation mit Home Assistant
Alle folgenden Einstellungen lassen sich am Touchscreen und in Home Assistant ändern. Änderungen wirken sofort und werden gespeichert.
:::

![Einstellungen › Energie](/images/instellingen/de/energie.jpg)

## Bereiche

Tippe am Display auf eine Kachel, um ihre Einstellungen zu öffnen. Jede Kachel hat eine eigene Seite:

- [SG-Ready](./einstellungen-energiemanagement/sg-ready.html)
- [EEBUS](./einstellungen-energiemanagement/eebus.html)

---

## Die vier Zustände

| Zustand | Kontakte (SGA / SGB) | Was OpenAmber macht |
| :-- | :-- | :-- |
| **Normal** (`Normaal`) | offen / offen | Normale Regelung. |
| **Sperre** (`Blokkeren`) | geschlossen / offen | Kein Heizen, Kühlen oder Warmwasser mit dem Kompressor. Der Frostschutz arbeitet weiter. |
| **Boost** (`Boost`) | offen / geschlossen | Die Zieltemperatur für Heizen und Warmwasser steigt um den eingestellten Boost. |
| **Max-Boost** (`Max boost`) | geschlossen / geschlossen | Wie Boost, zusätzlich darf der Heizstab helfen, die erhöhte Zieltemperatur zu erreichen. |

In Klammern steht die Option der Auswahl in Home Assistant. Ein Zustand ist aktiv, wenn die Kontakte *oder* die Auswahl ihn anfordern.
