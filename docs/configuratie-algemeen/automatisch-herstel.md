---
title: Automatisch herstel
---

# Automatisch herstel

Op het display: **Instellingen › Algemeen › Automatisch herstel**

![Instellingen › Algemeen › Automatisch herstel](/images/instellingen/nl/general_herstel.jpg)

Een TO-fout van OpenAmber stopt de regeling. Veel van die fouten komen door iets tijdelijks, zoals lucht in het systeem, een korte storing in de Modbus-verbinding of een beveiliging van de buitenunit. Met automatisch herstel reset OpenAmber zo'n fout zelf na een wachttijd, zodat de warmtepomp niet uren stil staat tot iemand de fout reset.

Na de reset start de warmtepomp weer via de normale startvolgorde: eerst de pomp met een controle van de flow, daarna de compressor. Alle beveiligingen blijven actief, dus is de oorzaak er nog, dan komt de fout terug. Elke fout wordt maximaal het ingestelde aantal keer per 24 uur gereset. Daarna blijft hij staan tot je hem zelf reset (zie [Een fout resetten](../troubleshooting.html#een-fout-resetten)); een fout die steeds terugkomt moet iemand bekijken.

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Automatisch herstel na fout** | Aan / Uit | Aan | `Automatisch herstel na fout` | Reset de TO-fouten die veilig opnieuw geprobeerd kunnen worden automatisch. Uit: elke TO-fout blijft staan tot je hem zelf reset. |
| **Wachttijd** | 5 - 120 min (stap 5) | 15 min | `Automatisch herstel wachttijd` | Zo lang blijft een fout actief voordat OpenAmber hem reset. |
| **Max. pogingen per 24 uur** | 1 - 5 | 3 | `Automatisch herstel max per 24 uur` | Hoe vaak dezelfde fout binnen 24 uur automatisch gereset wordt. Een hogere waarde geldt niet voor een fout die al opgegeven is; die reset je zelf. |

## Welke fouten

| Code | Automatisch herstel | Waarom |
| :-- | :-- | :-- |
| **TO01** Pomp start timeout | Ja | De compressor draaide nog niet. |
| **TO02** Compressor start timeout | Ja | Na de reset krijgt de compressor weer drie startpogingen. |
| **TO03** Pomp stop timeout | Ja | OpenAmber had de pomp al laten stoppen. |
| **TO05** Modbus verbinding timeout | Ja, zodra de verbinding terug is | Zolang een unit niet antwoordt, kan OpenAmber niets regelen. |
| **TO06** Binnenunit failsafe / herstart | Ja | OpenAmber initialiseert de binnenunit opnieuw. |
| **TO07** Compressor onverwacht gestopt | Ja | Een actieve fout van de buitenunit (P, F of E) blokkeert de start zelf nog. |
| **TO08** Temperatuurverschil Tuo-Tui te groot | Ja | De flow wordt bij de start opnieuw gecontroleerd. |
| **TO09** Geen flow bij draaiende compressor | Ja | De flow wordt bij de start opnieuw gecontroleerd (TO01). |
| **TO10** Defrost start timeout | Ja | De volgende defrost wordt gewoon opnieuw gevraagd. |
| **TO04** 3-weg klep status fout | Nee | Een klep in de verkeerde stand kan heet tapwater in de vloerverwarming sturen. |
| **TO11** Aanvoertemperatuur zone te hoog | Nee | Beschermt de vloerverwarming tegen te heet water. |

De codes van de buitenunit en binnenunit (P, F en E) zet OpenAmber niet vast; die verdwijnen vanzelf als de unit ze opheft.

## Home Assistant

Je kunt de drie instellingen ook vanuit Home Assistant wijzigen, bijvoorbeeld om automatisch herstel tijdelijk uit te zetten terwijl je een storing zoekt:

```yaml
action: switch.turn_off
target:
  entity_id: switch.openamber_automatisch_herstel_na_fout
```
