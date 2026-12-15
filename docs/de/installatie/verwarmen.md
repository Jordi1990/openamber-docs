---
title: Heizen einstellen
---

# Heizen einstellen

Öffne [Einstellungen - Heizen](../configuratie-verwarmen.html).

## Thermostat-Strategie wählen

Gehe zu [Einstellungen - Thermostat](../configuratie-thermostaat.html) und wähle:

1. **Thermostatquelle** = `Intern`, wenn OpenAmber den Bedarf bestimmt.
2. **Thermostatquelle** = `Extern`, wenn ein externer Bedarf führen soll.

## Heizmodus wählen

1. **Heizmodus** = `Heizkurve` für die klassische witterungsgeführte Regelung.
2. **Heizmodus** = `Externer Sollwert` für eine von Home Assistant gesteuerte Regelung.

## Start- und Stopp-Delta

Stelle unter [Einstellungen - Heizen](../configuratie-verwarmen.html) ein:

1. **Start-Delta**.
2. **Stopp-Delta**.

Richtlinie:

1. Zu viele Starts: Start-Delta etwas erhöhen.
2. Zu träge Reaktion: Start-Delta etwas senken.
3. Zu starkes Überschwingen: Stopp-Delta etwas senken.

## Heizkurve oder externer Sollwert

Mit Heizkurve:

1. Stelle alle Punkte ein: -10 °C, 0 °C, +5 °C, +10 °C und +15 °C.
2. Halte die Linie gleichmäßig und fallend.

Mit externem Sollwert:

1. Setze einen sicheren Startwert für **Externer Sollwert**.
2. Lass danach gegebenenfalls Home Assistant dynamisch steuern.

Nächster Schritt: [Warmwasser einstellen](./tapwater.html).
