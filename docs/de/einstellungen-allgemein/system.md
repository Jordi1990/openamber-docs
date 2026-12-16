---
title: System
---

# System

Am Display: **Einstellungen › Allgemein › System**

![Einstellungen › Allgemein › System](/images/instellingen/de/general_systeem.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Warmwasser vorhanden** | Ein / Aus | Aus | `Tapwater aanwezig` | Gibt an, ob ein Warmwasserspeicher (Boiler) angeschlossen ist. Schaltet die Warmwasserlogik, die Sensoren und die Kachel Warmwasser ein oder aus. Schalte dies nur bei Anlagen aus, die ausschließlich heizen/kühlen. |
| **Quelle Regeltemperatur** | Vorlauf (Tc) / Vorlauf Zone 1 (Tv1) | Vorlauf (Tc) | `Regeltemperatuur bron` | Welcher Temperaturfühler dem Regler als Istwert für die PID-Regelung auf den Sollwert dient. Wähle `Vorlauf (Tc)` für Standardanlagen und `Vorlauf Zone 1 (Tv1)` bei gemischten Heizkreisen mit Nachregelung. |
| **Erweiterte Einstellungen** | Ein / Aus | Aus | `Geavanceerde instellingen` | Blendet die Kachel Erweitert unter Einstellungen ein (etwa Kompressor-PID, Abtauparameter und Bodenwannenheizung). |
