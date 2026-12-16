---
title: Externer Thermostat
---

# Externer Thermostat

Am Display: **Einstellungen › Thermostat › Externer Thermostat**

![Einstellungen › Thermostat › Externer Thermostat](/images/instellingen/de/thermostat_extern.jpg)

## Externer Thermostat

Steht **Thermostatquelle** auf `Extern`, kommt die Heiz- oder Kühlanforderung von außerhalb OpenAmber: von einem verdrahteten Raumthermostat an den Eingängen der Inneneinheit oder von Home Assistant über die Schalter unten. Eine Anforderung vom Kontakt *oder* vom Schalter genügt.

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Ausschaltverzögerung (externes Signal)** | 0 bis 60 min (Schritt 5) | 0 min | `Uitschakelvertraging externe thermostaat` | Verzögerung, bevor die Heiz-/Kühlanforderung eines verdrahteten Thermostats nach Wegfall des Signals zurückgesetzt wird. Verhindert Schaltspiele bei einem Thermostat, der den Kontakt kurz öffnet. Steht in der Kachel **Externer Thermostat**. |
| **Externe Wärmeanforderung** | Ein / Aus | Aus | `Externe warmtevraag` | Wärmeanforderung aus Home Assistant oder einer anderen externen Regelung, für Zone 1. Nur in Home Assistant, nicht am Display. Behält ihren Zustand nach einem Neustart. |
| **Externe Wärmeanforderung Zone 2** | Ein / Aus | Aus | `Externe warmtevraag Zone 2` | Dasselbe für Zone 2. |
| **Externe Kühlanforderung** | Ein / Aus | Aus | `Externe koudevraag` | Kühlanforderung aus Home Assistant. Gekühlt wird nur, wenn [Kühlen erlaubt](../einstellungen-kuehlen/allgemein.html) eingeschaltet ist. |

## Funkthermostat (ESP-NOW)

Neben dem verdrahteten Anschluss kann OpenAmber per ESP-NOW drahtlos mit einem OpenAmber-Thermostat kommunizieren: Temperaturen, Sollwerte und Modus werden geteilt, und Sollwert- und Modusbefehle des Thermostats werden ausgeführt. Der Verkehr ist verschlüsselt und nutzt Rolling Codes gegen Wiederholung (Replay).

::: warning Standardmäßig in Home Assistant deaktiviert
Die Entitäten unten sind in Home Assistant standardmäßig deaktiviert (`disabled_by_default`). Aktiviere sie unter **Einstellungen → Entitäten** (deaktivierte Entitäten anzeigen) oder nutze den Schalter am Display unter **Thermostat > Externer Thermostat**.
:::

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Funkthermostat** | Ein / Aus | Aus | `Draadloze thermostaat` | Schaltet die ESP-NOW-Thermostatverbindung ein (Kachel Externer Thermostat). Beim ersten Einschalten erzeugt OpenAmber einen 6-stelligen Kopplungscode, den du am Thermostat eingibst. Funktioniert nur, wenn **Thermostatquelle** auf `Intern` steht. |
| **Kopplungscode** | - | - | `Thermostaat koppelcode` | Der erzeugte Kopplungscode, sichtbar unter dem Schalter am Display und als Textsensor. |
| **Neuer Kopplungscode** | Taste | - | `Thermostaat nieuwe koppelcode` | Erzeugt einen neuen Kopplungscode; der Thermostat muss danach neu gekoppelt werden. |
