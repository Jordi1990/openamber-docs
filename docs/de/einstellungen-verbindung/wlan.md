---
title: WLAN
---

# WLAN

Am Display: **Einstellungen › Verbindung › WLAN**

<div class="screen-grid">

![Einstellungen › Verbindung › WLAN (verbunden)](/images/instellingen/de/wifi_wifi.jpg)
![Einstellungen › Verbindung › WLAN (nicht verbunden)](/images/instellingen/de/wifi_wifi_disconnected.jpg)

</div>

Auf dieser Seite siehst du, ob das Display mit deinem WLAN verbunden ist, und wählst ein anderes Netzwerk. Diese Einstellungen gibt es nur am Display, nicht in Home Assistant.

## Verbunden

| Element | Beschreibung |
| :-- | :-- |
| **WLAN-Verbindung** | Status der Verbindung: `Verbunden` oder `Nicht verbunden`. |
| **Netzwerk (SSID), IP-Adresse, MAC-Adresse, Signalstärke** | Daten der aktuellen Verbindung. Die IP-Adresse brauchst du, um die Weboberfläche zu öffnen oder OpenAmber in Home Assistant hinzuzufügen. |
| **Verbindung trennen** | Trennt die Verbindung und löscht das gespeicherte Netzwerk. Das Display bleibt danach offline, bis du ein neues Netzwerk wählst. |

## Nicht verbunden

Ohne Verbindung zeigt die Seite einen Hinweis und die Felder zur Netzwerkwahl. Du kannst dich auch über das eigene Netzwerk des Displays verbinden: Verbinde dich mit dem WLAN **OpenAmber** (Passwort `openamber`) und öffne `http://192.168.4.1`.

| Element | Beschreibung |
| :-- | :-- |
| **Netzwerk** | Wähle ein gefundenes Netzwerk aus der Liste. Mit **Suchen** sucht das Display erneut. Steht dein Netzwerk nicht in der Liste, wähle **Manuell...**. |
| **Verborgenes Netzwerk (SSID)** | Erscheint bei **Manuell...**: Gib hier den Namen eines versteckten Netzwerks ein. |
| **Passwort** | Das Passwort des Netzwerks. Mit dem Auge machst du es sichtbar. |
| **Verbinden** | Speichert das Netzwerk und verbindet. |

Siehe auch [Erster Start](../installation/erster-start.html) für die Verbindung während der Installation.
