---
title: Startbildschirm
---

# Startbildschirm

Der Startbildschirm zeigt, was die Wärmepumpe gerade macht. Die aktive Betriebsart steht in der farbigen Leiste und bekommt die große Karte. Die andere Funktion steht daneben, und unten siehst du, welche Komponenten laufen.

![Startbildschirm beim Heizen](/images/instellingen/de/home_heating.jpg)

## Kopfzeile

Die Kopfzeile ist auf jedem Bildschirm sichtbar. Sie zeigt das Modell der Wärmepumpe, die Verbindung zu Home Assistant (rot ohne Verbindung), die WLAN-Stärke und die Uhrzeit. Bei einer Heiz-, Kühl- oder Warmwasseranforderung kommt eine Flamme, eine Schneeflocke oder ein Wasserhahn dazu.

Auch Meldungen stehen in der Kopfzeile: **Störung**, **Warnung**, **Notbetrieb aktiv** oder **Wärmepumpe gestoppt**. Tippe auf **Störung** oder **Warnung**, um die Erklärung zu lesen. Bei mehreren Meldungen wird die Störung oder Warnung zu einem Symbol.

![Startbildschirm mit einer Störung](/images/instellingen/de/home_error.jpg)

## Betriebsarten

<div class="screen-grid">

![Warmwasser mit aktivem Boost](/images/instellingen/de/home_boost.jpg)
![Kühlen](/images/instellingen/de/home_cooling.jpg)
![Keine aktive Betriebsart](/images/instellingen/de/home_rest.jpg)
![Frostschutz](/images/instellingen/de/home_frost.jpg)

</div>

| Betriebsart | Was du siehst |
|:---|:---|
| **Heizen** | Die Fußbodenschleife von warm (rot) nach kalt (blau), die Vorlauftemperatur (Tc) mit Sollwert sowie Vorlauf (Tuo), Rücklauf (Tui) und die Differenz. |
| **Kühlen** | Dasselbe in Blau. |
| **Warmwasser** | Der Speicher füllt sich mit der Temperatur, von 10 bis 70 °C. Die dunkle Linie ist der Sollwert. Die Heizung steht so lange auf **Pausiert**. |
| **Abtauen** | Die Betriebsart bleibt stehen, mit **Abtauen** in der Leiste. |
| **Keine aktive Betriebsart** | Heizung und Warmwasser stehen gleich groß in gedämpften Farben nebeneinander. |
| **Frostschutz** | Wie ohne aktive Betriebsart, mit **Frostschutz** in der Leiste. Unten siehst du, ob nur die Pumpe läuft oder auch der Kompressor. |

Hinter der Betriebsart steht die Effizienz der letzten Stunde (COP, beim Kühlen EER). Dafür muss eine **Durchflussquelle** eingestellt sein. Die Kachel der Pumpe zeigt dann auch den Durchfluss.

Rechts in der Leiste steht die Außentemperatur. Dahinter steht die Luftfeuchtigkeit, wenn eine Quelle dafür eingestellt ist.

## Heizkurven-Korrektur

Möchtest du vorübergehend etwas wärmer oder kühler heizen, tippe auf die Taste oben rechts auf der Heizungskarte. Wähle mit − und +, wie viel Grad zur Heizkurve dazukommen oder abgezogen werden (−10 bis +10), und tippe auf **Übernehmen**. Mit **Zurück auf normal** setzt du die Korrektur wieder auf 0. Die Heizkurve selbst ändert sich nicht; sie stellst du in den Einstellungen ein.

<div class="screen-grid">

![Heizkurve 3 Grad höher](/images/instellingen/de/home_curve.jpg)
![Fenster Heizkurven-Korrektur](/images/instellingen/de/home_curve_dialog.jpg)

</div>

Solange eine Korrektur aktiv ist, steht sie in einem Abzeichen neben dem Sollwert, orange bei einem höheren und blau bei einem niedrigeren Wert. Die Korrektur bleibt, bis du sie zurücksetzt oder OpenAmber neu startet. Sie startet die Wärmepumpe nicht: Ohne Wärmeanforderung merkst du sie erst bei der nächsten Anforderung.

Das ist derselbe Wert wie *Stooklijn verschuiving zone 1* in [Home Assistant](./home-assistant.html). Eine Automatisierung, die diesen Wert schreibt, überschreibt also deine Wahl am Display und umgekehrt. Zone 2 passt du nur in Home Assistant an. Die Taste fehlt beim Kühlen und wenn der **Heizmodus** auf **Externer Sollwert** steht.

## Boost

Mit **Boost** auf der Warmwasserkarte heizt du den Speicher sofort auf. Solange der Boost läuft, siehst du, wie lange er höchstens noch dauert, und beendest ihn mit **Boost beenden**. In Home Assistant nutzt du dafür **Tapwaterboost**. Bei einer Störung oder einer gestoppten Wärmepumpe lässt sich kein Boost starten.

## Ohne Warmwasser

Ist Warmwasser ausgeschaltet, steht an dieser Stelle etwas anderes:

- **OpenAmber ist der Thermostat:** die Raumtemperatur und die Solltemperatur, die du mit − und + änderst. In Home Assistant nutzt du dafür den Thermostat.
- **Externer Thermostat:** eine Grafik der Vorlauftemperatur der letzten 6 Stunden, mit dem Sollwert als gestrichelter Linie. Tippe darauf für die vollständige Grafik.

<div class="screen-grid">

![Ohne Warmwasser, interner Thermostat](/images/instellingen/de/home_no_dhw_room.jpg)
![Ohne Warmwasser, externer Thermostat](/images/instellingen/de/home_no_dhw_graph.jpg)

</div>

::: tip Entitätsnamen
Die Namen der Entitäten in Home Assistant sind niederländisch.
:::
