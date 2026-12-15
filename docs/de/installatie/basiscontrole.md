---
title: Grundprüfung
---

# Grundprüfung

Prüfe nach dem ersten Start auf dem Display oder in Home Assistant:

1. Innen- und Außeneinheit sind online und es gibt keine Störungen (**Service > Störungen**).
2. Die Temperaturfühler zeigen plausible Werte.
3. Das Modell deiner Wärmepumpe wird erkannt.

Geh danach diese Einstellungen durch:

1. **Warmwasser vorhanden** ([Allgemein > System](../configuratie-algemeen.html#kategorie-system)) ist an, wenn du einen Warmwasserspeicher hast, und aus, wenn nicht.
2. Die **Mischer** und **Pumpen P1/P2** sind nur an, wenn sie wirklich vorhanden sind ([Allgemein > Mischer](../configuratie-algemeen.html#kategorie-mischer), [Pumpe > Allgemein](../configuratie-pomp.html#kategorie-allgemein)).
3. **Notbetrieb** ([Heizen > Notbetrieb](../configuratie-verwarmen.html#kategorie-notbetrieb)) ist aus.
4. Die Fühler-Offsets ([Allgemein > Fühlerabgleich](../configuratie-algemeen.html#kategorie-fuhlerabgleich)) stehen auf 0, außer du hast einen klaren Grund.
5. Hast du die Anlage gerade befüllt, lass die [Entlüftungsroutine](../onderhoud.html#entluften) laufen.

Nächster Schritt: [Heizen einstellen](./verwarmen.html).
