---
title: Allgemein
---

# Allgemein

Am Display: **Einstellungen › Zusatzheizung › Allgemein**

![Einstellungen › Zusatzheizung › Allgemein](/images/instellingen/de/bijverwarmen_algemeen.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Heizstab** | Interner Heizstab / Externe Zusatzheizung | Interner Heizstab | `Backup verwarmingsmodus` | Wahl zwischen dem eingebauten elektrischen Heizstab der Amber und einer extern angesteuerten Zusatzheizung (z. B. ein Gaskessel in einer Hybridanlage). |
| **Boost-Temperatur beim Abtauen** | -15 bis 15 °C (Schritt 1) | -3 °C | `Defrost boost buitentemperatuur` | Außentemperatur, unter der die Zusatzheizung direkt nach einem Abtauzyklus zuschalten darf, um die Abkühlung der Heizungsanlage schnell auszugleichen. |

::: info Verdrahtung der Zusatzheizungsrelais (aktuelle Software)
Den internen Heizstab schaltet OpenAmber über das Holding-Register **1109**, das Heizsignal (Klemme 1, Com/CV) für eine externe Zusatzheizung über Register **1110**. Register **1108** wird nicht mehr genutzt: Ältere Softwareversionen gaben dort das Heizsignal aus; es wird jetzt nur noch beim Start ausgeschaltet. Im Wartungsmodus kannst du die Relais von Hand schalten, mit den in Home Assistant standardmäßig deaktivierten Schaltern „Backup verwarmingselement (Onderhoud)“ und „CV Hybride backup relais (Onderhoud)“.
:::
