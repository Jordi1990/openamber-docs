---
title: WiFi
---

# WiFi

Op het display: **Instellingen › Connectiviteit › WiFi**

<div class="screen-grid">

![Instellingen › Connectiviteit › WiFi (verbonden)](/images/instellingen/nl/wifi_wifi.jpg)
![Instellingen › Connectiviteit › WiFi (niet verbonden)](/images/instellingen/nl/wifi_wifi_disconnected.jpg)

</div>

Op deze pagina zie je of het display met je WiFi-netwerk verbonden is, en kies je een ander netwerk. Deze instellingen staan alleen op het display, niet in Home Assistant.

## Verbonden

| Onderdeel | Beschrijving |
| :-- | :-- |
| **WiFi verbinding** | Status van de verbinding: `Verbonden` of `Niet verbonden`. |
| **Netwerk (SSID), IP adres, MAC adres, Signaalsterkte** | Gegevens van de huidige verbinding. Het IP-adres heb je nodig om de webinterface te openen of OpenAmber in Home Assistant toe te voegen. |
| **Verbinding verbreken** | Verbreekt de verbinding en wist het opgeslagen netwerk. Het display maakt daarna geen verbinding meer tot je een nieuw netwerk kiest. |

## Niet verbonden

Zonder verbinding toont de pagina een melding en de velden om een netwerk te kiezen. Je kunt ook verbinden via het eigen netwerk van het display: maak verbinding met het WiFi-netwerk **OpenAmber** (wachtwoord `openamber`) en open `http://192.168.4.1`.

| Onderdeel | Beschrijving |
| :-- | :-- |
| **Netwerk** | Kies een gevonden netwerk uit de lijst. Met **Zoeken** zoekt het display opnieuw naar netwerken. Staat je netwerk er niet tussen, kies dan **Handmatig...**. |
| **Verborgen netwerk (SSID)** | Verschijnt bij **Handmatig...**: typ hier de naam van een verborgen netwerk. |
| **Wachtwoord** | Het wachtwoord van het netwerk. Met het oogje maak je het zichtbaar. |
| **Verbinden** | Slaat het netwerk op en maakt verbinding. |

Zie ook [Eerste opstart](../installatie/eerste-opstart.html) voor het verbinden tijdens de installatie.
