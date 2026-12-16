---
title: Allgemein
---

# Allgemein

Am Display: **Einstellungen › Pumpe › Allgemein**

![Einstellungen › Pumpe › Allgemein](/images/instellingen/de/pump_algemeen.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Pumpe P1 vorhanden** | Ein / Aus | Aus | `Pomp P1 aanwezig` | Aktiviert die Ansteuerung einer zweiten Umwälzpumpe (P1). Nur einschalten, wenn die Pumpe an der dafür vorgesehenen Klemmleiste angeschlossen ist. |
| **Pumpe P2 vorhanden** | Ein / Aus | Aus | `Pomp P2 aanwezig` | Aktiviert die Ansteuerung einer Umwälzpumpe für Zone 2 (P2). P2 läuft nur bei Wärmeanforderung von Zone 2 und beim Frostschutz, wenn die Hauptpumpe läuft. Beim Kühlen und beim [Entlüften](../wartung.html#entluften) des Warmwasserkreises bleibt P2 aus. Schaltest du den Schalter aus, geht auch das Relais aus. Verfügbar in der Beta ([Beta-Kanal](../installation/firmware-flashen.html#updates-und-update-kanal)). |
| **Pumpenintervall (min)** | 5 bis 60 min (Schritt 1) | 15 min | `Pomp interval (minuten)` | Wartezeit zwischen periodischen Spülvorgängen bei Heiz- oder Kühlanforderung, um stehendes Wasser für eine zuverlässige Temperaturmessung zu bewegen. |
| **Pumpdauer (min)** | 2 bis 10 min (Schritt 1) | 2 min | `Pomp duur (minuten)` | Laufzeit der Pumpe bei jedem periodischen Spülvorgang. So kurz wie möglich, um Strom zu sparen, aber lang genug für eine stabile Temperaturmessung. |

Die Verzögerung der Durchflussüberwachung (*Flow switch uitvalvertraging*) steht unter [Erweitert > Pumpe](../einstellungen-erweitert/pumpe.html).
