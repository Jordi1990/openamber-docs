---
title: Energiezähler
---

# Energiezähler

Am Display: **Einstellungen › Verbindung › Energiezähler**

![Einstellungen › Verbindung › Energiezähler](/images/instellingen/de/wifi_power_meter.jpg)

Standardmäßig schätzt OpenAmber den Stromverbrauch der Wärmepumpe aus Spannung und Strom der Außeneinheit, plus Pumpe und Heizstäbe. Hast du einen Energiezähler im Stromkreis der Wärmepumpe, kann OpenAmber ihn über dein Netzwerk auslesen. Stromverbrauch (**Stroomverbruik**), COP und Energiezähler stimmen dann genau. Nach dem Koppeln wählst du den Zähler als **Leistungsquelle** unter [Allgemein › Messquellen](../einstellungen-allgemein/messquellen.html#leistungsquelle-wahlen).

OpenAmber liest den Zähler lokal alle 5 Sekunden aus, ohne Cloud. Diese Zähler werden unterstützt:

| Typ | Beispiele | Voraussetzung |
| :-- | :-- | :-- |
| **Shelly Gen2+** | Shelly Pro 3EM, 3EM-63 Gen3, Pro EM, EM Gen3, PM Mini, Plus 1PM | Kein Passwort auf dem Shelly |
| **Shelly Gen1** | Shelly 3EM, EM, 1PM, Plug S | Kein Passwort auf dem Shelly |
| **HomeWizard** | kWh-Zähler (1- und 3-phasig), P1-Zähler, Energy Socket | **Lokale API** in der HomeWizard-Energy-App eingeschaltet |

Von Shelly zeigt die Suche am Display nur Energiezähler: die EM-Modelle und den PM Mini. Dimmer, Relais und Steckdosen erscheinen nicht. Ein Relais oder eine Steckdose mit Leistungsmessung (z. B. Plus 1PM oder Plug S) kannst du trotzdem verwenden, indem du Typ und IP-Adresse in Home Assistant einträgst.

::: tip Die Wärmepumpe messen, nicht das ganze Haus
Ein P1-Zähler oder ein Zähler am Hausanschluss misst das ganze Haus. Verwende als Leistungsquelle nur einen Zähler, der den Stromkreis der Wärmepumpe misst, sonst sind COP und Energiezähler falsch.
:::

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Gekoppelter Zähler** | – | – | `Energiemeter type`, `Energiemeter adres` | Der gekoppelte Zähler mit Typ, IP-Adresse und letztem Messwert. Mit **Entkoppeln** entfernst du den Zähler; war er die Leistungsquelle, geht diese zurück auf `Geschätzt`. Einen Zähler kannst du auch in Home Assistant einstellen: Typ wählen und IP-Adresse eintragen (optional mit `:Port`). |
| **Gefundene Zähler** | – | – | – | Beim Öffnen der Seite und mit **Suchen** sucht OpenAmber 10 Sekunden lang nach Zählern im Netzwerk (mDNS) und zeigt höchstens drei (zwei, wenn schon ein Zähler gekoppelt ist), damit die Seite nicht scrollen muss. Tippe bei einem gefundenen Zähler auf **Koppeln**. Ein neuer Zähler ersetzt den vorherigen. |

OpenAmber verwendet immer die Summe aller Phasen oder Kanäle des Zählers. Schließe also keine anderen Stromkreise daran an. Nur für die [Durchflusskalibrierung](../wartung.html#leistung-des-heizstabs) wählst du einen Kanal: den des Heizstabs.

::: tip Ohne Display
Auf einem Board ohne Display (Leejow) funktioniert der Energiezähler auch: Stelle in Home Assistant `Energiemeter type` und `Energiemeter adres` ein und wähle den Zähler mit `Vermogensbron`. Suchen geht nur am Display.
:::

Home Assistant zeigt den Messwert im Sensor `Energiemeter vermogen`.

::: tip Niederländische Entitätsnamen
Die Home-Assistant-Entitäten behalten in jeder Displaysprache ihren niederländischen Namen, damit Automationen beim Sprachwechsel weiter funktionieren.
:::

## Status des Zählers

| Meldung | Bedeutung |
| :-- | :-- |
| **… W · vor …s** | Der Zähler liefert einen aktuellen Messwert. |
| **Warte auf erste Messung** | Der Zähler wurde gerade gekoppelt oder OpenAmber ist gerade gestartet. |
| **Nicht erreichbar** | Der Zähler antwortet seit einer Minute nicht. OpenAmber verwendet dann die Schätzung, bis der Zähler wieder antwortet. Bekommt ein am Display gekoppelter Zähler eine andere IP-Adresse, findet OpenAmber ihn über seinen Namen wieder. |
| **Zähler verlangt ein Passwort** | Auf dem Shelly ist ein Passwort gesetzt. Schalte es in der Shelly-App oder auf der Webseite des Shelly aus. |
| **Keine Leistung in der Antwort** | Die Antwort passt nicht zum gewählten Typ, oder eine Phase oder ein Kanal des Zählers liefert keinen Wert. |

::: tip Zähler nicht gefunden?
Der Zähler muss im selben Netzwerk wie das Display sein. Findet die Suche ihn nicht (manche Router lassen mDNS nicht durch), stelle ihn in Home Assistant mit `Energiemeter type` und `Energiemeter adres` ein. Einen Zähler, den nur Home Assistant kennt, kannst du mit der Quelle `Extern` weitergeben, siehe [Leistung aus Home Assistant](../einstellungen-allgemein/messquellen.html#leistung-aus-home-assistant).
:::
