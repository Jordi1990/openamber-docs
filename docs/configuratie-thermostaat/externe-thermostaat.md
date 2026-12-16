---
title: Externe thermostaat
---

# Externe thermostaat

Op het display: **Instellingen › Thermostaat › Externe thermostaat**

![Instellingen › Thermostaat › Externe thermostaat](/images/instellingen/nl/thermostat_extern.jpg)

## Externe thermostaat

Staat **Thermostaat bron** op `Extern`, dan komt de warmte- of koelvraag van buiten OpenAmber: van een bedrade kamerthermostaat op de ingangen van de binnenunit, of van Home Assistant via de schakelaars hieronder. Een vraag van het contact óf van de schakelaar is genoeg.

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Uitschakelvertraging (extern signaal)** | 0 t/m 60 min (stap 5) | 0 min | `Uitschakelvertraging externe thermostaat` | Vertraging waarmee de warmte-/koelvraag van een bedrade thermostaat wordt gereset nadat het signaal wegvalt. Voorkomt schakelingen bij een thermostaat die het contact kort laat vallen. Staat op het tegel **Externe thermostaat**. |
| **Externe warmtevraag** | Aan / Uit | Uit | `Externe warmtevraag` | Warmtevraag vanuit Home Assistant of een andere externe regeling, voor zone 1. Alleen in Home Assistant, niet op het display. Blijft na een herstart in dezelfde stand staan. |
| **Externe warmtevraag Zone 2** | Aan / Uit | Uit | `Externe warmtevraag Zone 2` | Hetzelfde voor zone 2. |
| **Externe koudevraag** | Aan / Uit | Uit | `Externe koudevraag` | Koelvraag vanuit Home Assistant. Koelen gebeurt alleen als [Koelen toegestaan](../configuratie-koelen/algemeen.html) aan staat. |

## Draadloze thermostaat (ESP-NOW)

Naast de bedrade aansluiting kan OpenAmber via ESP-NOW draadloos met een OpenAmber-thermostaat communiceren: temperaturen, setpoints en modus worden gedeeld en setpoint-/moduscommando's van de thermostaat worden uitgevoerd. Verkeer is versleuteld en voorzien van rollende codes tegen herhaling (replay).

::: warning Standaard gedeactiveerd in Home Assistant
De onderstaande entiteiten zijn standaard gedeactiveerd in Home Assistant (`disabled_by_default`). Zet ze aan via **Instellingen → Entiteiten** (toon uitgeschakelde entiteiten), of gebruik de schakelaar op het display bij **Thermostaat > Externe thermostaat**.
:::

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Draadloze thermostaat** | Aan / Uit | Uit | `Draadloze thermostaat` | Zet de ESP-NOW-thermostaatlink aan (tegel Externe thermostaat). Bij de eerste inschakeling genereert OpenAmber een 6-cijferige koppelcode die op de thermostaat moet worden ingevoerd. Werkt alleen wanneer **Thermostaat bron** op `Intern` staat. |
| **Koppelcode** | - | - | `Thermostaat koppelcode` | De gegenereerde koppelcode, zichtbaar onder de schakelaar op het display en als tekstsensor. |
| **Nieuwe koppelcode** | Knop | - | `Thermostaat nieuwe koppelcode` | Genereert een nieuwe koppelcode; de thermostaat moet daarna opnieuw gekoppeld worden. |
