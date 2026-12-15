---
title: Energiemanagement (optional)
---

# Energiemanagement (optional)

Soll die Wärmepumpe Solarstrom oder dynamischen Tarifen folgen, wähle einen der drei Wege aus [Energiemanagement](../configuratie-smartgrid.html):

1. **SG-Ready-Kontakte**: Schließe den SG-Ready-Ausgang deines Wechselrichters oder Energiemanagers an die Eingänge SGA und SGB der Inneneinheit an.
2. **Home Assistant**: Steuere den Select `SG-Ready modus` aus einer Automatisierung, zum Beispiel nach dynamischen Tarifen. Siehe [Beispiel 3](../home-assistant.html#beispiel-3-dynamische-tarife-mit-sg-modus-ohne-relais).
3. **EEBUS**: Schalte EEBUS ein und kopple OpenAmber über den SKI mit deinem Energiemanager. Siehe [Mit einem Energiemanager koppeln](../configuratie-smartgrid.html#mit-einem-energiemanager-koppeln).

Stelle danach den Heiz- und Warmwasser-Boost unter [Energiemanagement > SG Ready](../configuratie-smartgrid.html#kategorie-sg-ready) ein.

Nächster Schritt: [Prüfung nach der ersten Woche](./controle-na-eerste-week.html).
