---
title: Energiemeter
---

# Energiemeter

Op het display: **Instellingen › Connectiviteit › Energiemeter**

![Instellingen › Connectiviteit › Energiemeter](/images/instellingen/nl/wifi_power_meter.jpg)

Standaard schat OpenAmber het stroomverbruik van de warmtepomp uit de spanning en stroom van de buitenunit, plus de pomp en de verwarmingselementen. Heb je een energiemeter op de groep van de warmtepomp, dan kan OpenAmber die meter uitlezen over je netwerk. Het **Stroomverbruik**, de COP en de energietellers kloppen dan precies. Na het koppelen kies je de meter als **Vermogensbron** onder [Algemeen › Opties](../configuratie-algemeen/opties.html#vermogensbron-kiezen).

OpenAmber leest de meter lokaal uit, elke 5 seconden, zonder cloud. Deze meters worden ondersteund:

| Type | Voorbeelden | Voorwaarde |
| :-- | :-- | :-- |
| **Shelly Gen2+** | Shelly Pro 3EM, 3EM-63 Gen3, Pro EM, EM Gen3, PM Mini, Plus 1PM | Geen wachtwoord ingesteld op de Shelly |
| **Shelly Gen1** | Shelly 3EM, EM, 1PM, Plug S | Geen wachtwoord ingesteld op de Shelly |
| **HomeWizard** | kWh-meter (1- en 3-fase), P1-meter, Energy Socket | **Lokale API** aangezet in de HomeWizard Energy-app |

::: tip Meet de warmtepomp, niet het hele huis
Een P1-meter of een meter op de hoofdaansluiting meet het hele huis. Gebruik als vermogensbron alleen een meter die de groep van de warmtepomp meet, anders worden COP en energietellers fout.
:::

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Gekoppelde meter** | – | – | `Energiemeter type`, `Energiemeter adres` | De gekoppelde meter met zijn type, IP-adres en laatste meting. Met **Ontkoppelen** haal je de meter weg; stond hij als vermogensbron, dan gaat die terug naar `Geschat`. Een meter kun je ook vanuit Home Assistant instellen: kies het type en vul het IP-adres in (eventueel met `:poort`). |
| **Kanaal** | Totaal / L1 / kanaal 1 / L2 / kanaal 2 / L3 / kanaal 3 | Totaal | `Energiemeter kanaal` | Welke waarde van de meter de warmtepomp is. `Totaal` telt alle fasen of kanalen op. Kies een fase of kanaal als de meter ook andere groepen meet. |
| **Gevonden meters** | – | – | – | Bij het openen van de pagina en met **Zoeken** zoekt OpenAmber 10 seconden naar meters in je netwerk (mDNS). Tik bij een gevonden meter op **Koppelen**. Een nieuwe meter vervangt de vorige. |

De meting staat in Home Assistant in de sensor `Energiemeter vermogen`.

## Status van de meter

| Melding | Betekenis |
| :-- | :-- |
| **… W · …s geleden** | De meter geeft een actuele meting. |
| **Wacht op eerste meting** | De meter is net gekoppeld of OpenAmber is net gestart. |
| **Niet bereikbaar** | De meter antwoordt al een minuut niet. OpenAmber gebruikt dan de schatting tot de meter weer antwoordt. Krijgt de meter een ander IP-adres, dan zoekt OpenAmber hem op zijn naam terug. |
| **Meter vraagt een wachtwoord** | Op de Shelly staat een wachtwoord. Zet het uit in de Shelly-app of de webpagina van de Shelly. |
| **Geen vermogen in het antwoord** | Het antwoord past niet bij het gekozen type of kanaal, bijvoorbeeld kanaal L3 op een 1-fase meter. |

::: tip Meter niet gevonden?
De meter moet in hetzelfde netwerk zitten als het display. Vindt het zoeken hem niet (sommige routers laten mDNS niet door), stel hem dan in Home Assistant in met `Energiemeter type` en `Energiemeter adres`. Een meter die alleen in Home Assistant bekend is, kun je doorsturen met de bron `Extern`, zie [Vermogen uit Home Assistant](../configuratie-algemeen/opties.html#vermogen-uit-home-assistant).
:::
