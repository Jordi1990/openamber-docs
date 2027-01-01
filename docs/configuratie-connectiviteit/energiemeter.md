---
title: Energiemeter
---

# Energiemeter

Op het display: **Instellingen › Connectiviteit › Energiemeter**

![Instellingen › Connectiviteit › Energiemeter](/images/instellingen/nl/wifi_power_meter.jpg)

Standaard schat OpenAmber het stroomverbruik van de warmtepomp uit de spanning en stroom van de buitenunit, plus de pomp en de verwarmingselementen. Heb je een energiemeter op de groep van de warmtepomp, dan kan OpenAmber die meter uitlezen over je netwerk. Het **Stroomverbruik**, de COP en de energietellers kloppen dan precies. Na het koppelen kies je de meter als **Vermogensbron** onder [Algemeen › Meetbronnen](../configuratie-algemeen/meetbronnen.html#vermogensbron-kiezen).

OpenAmber leest de meter lokaal uit, elke 5 seconden, zonder cloud. Deze meters worden ondersteund:

| Type | Voorbeelden | Voorwaarde |
| :-- | :-- | :-- |
| **Shelly Gen2+** | Shelly Pro 3EM, 3EM-63 Gen3, Pro EM, EM Gen3, PM Mini, Plus 1PM | Geen wachtwoord ingesteld op de Shelly |
| **Shelly Gen1** | Shelly 3EM, EM, 1PM, Plug S | Geen wachtwoord ingesteld op de Shelly |
| **HomeWizard** | kWh-meter (1- en 3-fase), P1-meter, Energy Socket | **Lokale API** aangezet in de HomeWizard Energy-app |

Het zoeken op het display toont van Shelly alleen de energiemeters: de EM-modellen en de PM Mini. Dimmers, relais en stekkers staan er niet tussen. Een relais of stekker met vermogensmeting (zoals Plus 1PM of Plug S) kun je wel gebruiken door het type en IP-adres in Home Assistant in te vullen.

::: tip Meet de warmtepomp, niet het hele huis
Een P1-meter of een meter op de hoofdaansluiting meet het hele huis. Gebruik als vermogensbron alleen een meter die de groep van de warmtepomp meet, anders worden COP en energietellers fout.
:::

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Gekoppelde meter** | – | – | `Energiemeter type`, `Energiemeter adres` | De gekoppelde meter met zijn type, IP-adres en laatste meting. Met **Ontkoppelen** haal je de meter weg; stond hij als vermogensbron, dan gaat die terug naar `Geschat`. Een meter kun je ook vanuit Home Assistant instellen: kies het type en vul het IP-adres in (eventueel met `:poort`). |
| **Gevonden meters** | – | – | – | Bij het openen van de pagina en met **Zoeken** zoekt OpenAmber 10 seconden naar meters in je netwerk (mDNS) en toont er maximaal drie (twee als er al een meter gekoppeld is), zodat de pagina niet hoeft te scrollen. Tik bij een gevonden meter op **Koppelen**. Een nieuwe meter vervangt de vorige. |

OpenAmber gebruikt altijd het totaal van alle fasen of kanalen van de meter. Sluit er dus geen andere groepen op aan. Alleen voor de [flowkalibratie](../onderhoud.html#vermogen-van-het-element) kies je een kanaal: dat van het backup-element.

::: tip Zonder display
Op een board zonder display (Leejow) werkt de energiemeter ook: stel in Home Assistant `Energiemeter type` en `Energiemeter adres` in en kies de meter met `Vermogensbron`. Zoeken kan alleen op het display.
:::

De meting staat in Home Assistant in de sensor `Energiemeter vermogen`.

## Status van de meter

| Melding | Betekenis |
| :-- | :-- |
| **… W · …s geleden** | De meter geeft een actuele meting. |
| **Wacht op eerste meting** | De meter is net gekoppeld of OpenAmber is net gestart. |
| **Niet bereikbaar** | De meter antwoordt al een minuut niet. OpenAmber gebruikt dan de schatting tot de meter weer antwoordt. Krijgt een op het display gekoppelde meter een ander IP-adres, dan zoekt OpenAmber hem op zijn naam terug. |
| **Meter vraagt een wachtwoord** | Op de Shelly staat een wachtwoord. Zet het uit in de Shelly-app of de webpagina van de Shelly. |
| **Geen vermogen in het antwoord** | Het antwoord past niet bij het gekozen type, of een fase of kanaal van de meter geeft geen waarde. |

::: tip Meter niet gevonden?
De meter moet in hetzelfde netwerk zitten als het display. Vindt het zoeken hem niet (sommige routers laten mDNS niet door), stel hem dan in Home Assistant in met `Energiemeter type` en `Energiemeter adres`. Een meter die alleen in Home Assistant bekend is, kun je doorsturen met de bron `Extern`, zie [Vermogen uit Home Assistant](../configuratie-algemeen/meetbronnen.html#vermogen-uit-home-assistant).
:::
