---
title: Automatischer Neustart
---

# Automatischer Neustart

Am Display: **Einstellungen › Allgemein › Automatischer Neustart**

![Einstellungen › Allgemein › Automatischer Neustart](/images/instellingen/de/general_herstel.jpg)

Eine TO-Störung von OpenAmber stoppt die Regelung. Viele dieser Störungen haben eine vorübergehende Ursache, etwa Luft im System, eine kurze Störung der Modbus-Verbindung oder eine Schutzfunktion der Außeneinheit. Mit dem automatischen Neustart setzt OpenAmber eine solche Störung nach einer Wartezeit selbst zurück, damit die Wärmepumpe nicht stundenlang stillsteht, bis jemand die Störung zurücksetzt.

Nach dem Zurücksetzen startet die Wärmepumpe wieder über die normale Startfolge: zuerst die Pumpe mit einer Durchflussprüfung, danach der Kompressor. Alle Schutzfunktionen bleiben aktiv; besteht die Ursache noch, kommt die Störung zurück. Jede Störung wird höchstens so oft wie eingestellt pro 24 Stunden zurückgesetzt. Danach bleibt sie stehen, bis du sie selbst zurücksetzt (siehe [Eine Störung zurücksetzen](../fehlerbehebung.html#eine-storung-zurucksetzen)); eine Störung, die immer wiederkommt, muss sich jemand ansehen.

::: tip Namen in Home Assistant
Die Entitätsnamen in Home Assistant sind niederländisch, auch wenn das Display auf Deutsch steht.
:::

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Automatisch nach Fehler fortsetzen** | Ein / Aus | Ein | `Automatisch herstel na fout` | Setzt die TO-Störungen, die sicher erneut versucht werden können, automatisch zurück. Aus: jede TO-Störung bleibt stehen, bis du sie selbst zurücksetzt. |
| **Wartezeit** | 5 - 120 min (Schritt 5) | 15 min | `Automatisch herstel wachttijd` | So lange bleibt eine Störung aktiv, bevor OpenAmber sie zurücksetzt. |
| **Max. Versuche pro 24 Stunden** | 1 - 5 | 3 | `Automatisch herstel max per 24 uur` | Wie oft dieselbe Störung innerhalb von 24 Stunden automatisch zurückgesetzt wird. Ein höherer Wert gilt nicht für eine Störung, die schon aufgegeben wurde; diese setzt du selbst zurück. |

## Welche Störungen

| Code | Automatischer Neustart | Warum |
| :-- | :-- | :-- |
| **TO01** Zeitüberschreitung Pumpenstart | Ja | Der Kompressor lief noch nicht. |
| **TO02** Zeitüberschreitung Kompressorstart | Ja | Nach dem Zurücksetzen hat der Kompressor wieder drei Startversuche. |
| **TO03** Zeitüberschreitung Pumpenstopp | Ja | Die Pumpe wurde bereits gestoppt. |
| **TO05** Zeitüberschreitung Modbus-Verbindung | Ja, sobald die Verbindung zurück ist | Solange eine Einheit nicht antwortet, kann OpenAmber nichts regeln. |
| **TO06** Inneneinheit Failsafe / Neustart | Ja | OpenAmber initialisiert die Inneneinheit neu. |
| **TO07** Kompressor unerwartet gestoppt | Ja | Eine aktive Störung der Außeneinheit (P, F oder E) blockiert den Start weiterhin selbst. |
| **TO08** Temperaturdifferenz Tuo-Tui zu groß | Ja | Der Durchfluss wird beim Start erneut geprüft. |
| **TO09** Kein Durchfluss bei laufendem Kompressor | Ja | Der Durchfluss wird beim Start erneut geprüft (TO01). |
| **TO10** Zeitüberschreitung Abtaustart | Ja | Die nächste Abtauung wird einfach erneut angefordert. |
| **TO04** Statusfehler 3-Wege-Ventil | Nein | Ein Ventil in falscher Stellung kann heißes Warmwasser in die Fußbodenheizung leiten. |
| **TO11** Vorlauftemperatur Zone zu hoch | Nein | Schützt die Fußbodenheizung vor zu heißem Wasser. |

Die Codes der Außen- und Inneneinheit (P, F und E) hält OpenAmber nicht fest; sie verschwinden von selbst, wenn die Einheit sie aufhebt.

## Home Assistant

Du kannst die drei Einstellungen auch aus Home Assistant ändern, zum Beispiel um den automatischen Neustart bei einer Fehlersuche vorübergehend auszuschalten:

```yaml
action: switch.turn_off
target:
  entity_id: switch.openamber_automatisch_herstel_na_fout
```
