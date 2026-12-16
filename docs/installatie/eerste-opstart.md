---
title: Eerste opstart en netwerkverbinding
---

# Eerste opstart en netwerkverbinding

Na het inschakelen start OpenAmber op en begint het te praten met de binnen- en buitenunit.

## WiFi instellen

Op een board met scherm kies je het netwerk op het display: **Instellingen > Connectiviteit > WiFi**, tik op **Zoeken**, kies je netwerk en vul het wachtwoord in.

Zonder scherm, of als dat makkelijker is: maak met je telefoon of laptop verbinding met het WiFi-netwerk **OpenAmber** (wachtwoord `openamber`). Er opent een pagina waarop je je eigen WiFi-netwerk kiest; anders ga je naar `http://192.168.4.1`.

Het P4-board met 7-inch scherm kan ook via een netwerkkabel (ethernet).

## Controleren

1. Controleer dat het board verbinding heeft met je netwerk. Op het display zie je het IP-adres onder **Connectiviteit > WiFi**.
2. Voeg het apparaat optioneel toe in Home Assistant. Meestal vindt Home Assistant het vanzelf via de ESPHome-integratie; anders voeg je het toe met het IP-adres.
3. Controleer dat de binnen- en buitenunit online zijn en dat de temperaturen plausibel zijn. Op het display zie je dat op het homescherm; in Home Assistant aan de entiteiten.
4. Kijk in de logs (ESPHome of de webinterface op het IP-adres van het board) of de Modbus-communicatie zonder fouten binnenkomt.

Ga pas verder als dit klopt: zonder stabiele verbinding met de warmtepomp heeft verder instellen geen zin.

Volgende stap: [Basiscontrole](./basiscontrole.html).
