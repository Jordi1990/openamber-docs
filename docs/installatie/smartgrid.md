---
title: Energiebeheer (optioneel)
---

# Energiebeheer (optioneel)

Wil je de warmtepomp laten meebewegen met zonnestroom of dynamische tarieven, kies dan een van de drie manieren uit [Energiebeheer](../configuratie-smartgrid.html):

1. **SG Ready-contacten**: sluit de SG Ready-uitgang van je omvormer of energiemanager aan op de SGA- en SGB-ingangen van de binnenunit.
2. **Home Assistant**: stuur `select.sg_ready_mode_select` vanuit een automatisering, bijvoorbeeld op basis van dynamische tarieven. Zie [voorbeeld 3](../home-assistant.html#voorbeeld-3-dynamische-tarieven-met-sg-modus-zonder-relais).
3. **EEBUS**: zet EEBUS aan en koppel OpenAmber met je energiemanager via de SKI. Zie [Koppelen met een energiemanager](../configuratie-smartgrid.html#koppelen-met-een-energiemanager).

Stel daarna de verwarmings- en tapwaterboost in op [Energiebeheer > SG Ready](../configuratie-smartgrid.html#categorie-sg-ready).

Volgende stap: [Controle na de eerste week](./controle-na-eerste-week.html).
