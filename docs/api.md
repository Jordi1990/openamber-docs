---
title: API-referentie (Modbus)
---

# API-referentie (Modbus)

OpenAmber praat via Modbus RTU (RS485) met de binnenunit (adres 11) en de buitenunit. Deze pagina is bedoeld voor ontwikkelaars en wie zelf wil meekijken op de bus; voor normaal gebruik heb je hem niet nodig.

## Waar vind je de registers?

- **Overzicht van de registers** van binnen- en buitenunit (lezen en schrijven): in de [README van de firmware](https://github.com/Jordi1990/openamber#modbus-addresses-overview).
- **EEPROM-parameters van de buitenunit**: in [eeprom-parameters.md](https://github.com/Jordi1990/openamber/blob/dev/docs/eeprom-parameters.md).
- **Defrost-regie** (register 3274, werkmodus 4 en 2118): in [custom-defrost.md](https://github.com/Jordi1990/openamber/blob/dev/docs/custom-defrost.md).

## Registers die in deze documentatie terugkomen

| Register | Unit | Betekenis | Zie |
| :-- | :-- | :-- | :-- |
| 1108, 1109, 1110 | Binnenunit | Relais boilerelement (niet meer gebruikt), backupelement en CV-signaal (Com/CV) | [Bijverwarmen](./configuratie-bijverwarmen.html) |
| 1211, 1220 | Binnenunit | SG Ready-contacten A en B | [Energiebeheer](./configuratie-smartgrid.html) |
| 3236–3238 | Buitenunit | Bodemplaatverwarming | [Geavanceerd > Bodemplaat](./configuratie-geavanceerd.html#categorie-bodemplaat) |
| 3274 | Buitenunit | Wie het ontdooien bepaalt (buitenunit of OpenAmber) | [Ontdooien](./defrost.html) |
| 3276–3278, 3336–3338 | Buitenunit | Start- en stoptemperaturen en maximale duur van de defrost | [Geavanceerd > Defrost](./configuratie-geavanceerd.html#defrost-van-de-buitenunit-subtabbladen-starttemperaturen-unit-en-einde-defrost) |
| 3301–3328 | Buitenunit | Ventilatortoerentallen | [Geavanceerd > Ventilator](./configuratie-geavanceerd.html#categorie-ventilator) |

Op het display kun je onder **Service > EEPROM** de EEPROM-parameters van de buitenunit uitlezen en dumpen (ook met de knop *Dump EEPROM parameters* in Home Assistant).
