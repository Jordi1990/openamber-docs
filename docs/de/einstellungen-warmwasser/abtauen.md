---
title: Abtauen
---

# Abtauen

Am Display: **Einstellungen › Warmwasser › Abtauen**

![Einstellungen › Warmwasser › Abtauen](/images/instellingen/de/dhw_ontdooien.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Abtauen über Warmwasserspeicher** | Ein / Aus | Aus | `Ontdooien via tapwatervat` | Führt eine Abtauung im Heizbetrieb mit Wasser aus dem Warmwasserspeicher statt aus dem Heizkreis durch, wenn der Heizungsvorlauf zu kalt für wirksames Abtauen ist (Tuo ≤ 22,5 °C) und der Speicher zwischen 30 und 60 °C hat. Der Speicher liefert dann die Wärme für die Abtauung und kühlt dabei etwas ab; das 3-Wege-Ventil geht dazu in die Warmwasserstellung. Nach 90 s prüft OpenAmber, ob der Speicher wirklich Wärme liefert (Tui über dem Startwert); wenn nicht, läuft die Abtauung doch über den Heizkreis, und der Speicher wird erst wieder genutzt, nachdem ein Warmwasserzyklus ihn aufgeheizt hat. Setzt eingeschaltetes Warmwasser voraus. Verfügbar in der Beta ([Beta-Kanal](../installation/firmware-flashen.html#updates-und-update-kanal)). |
