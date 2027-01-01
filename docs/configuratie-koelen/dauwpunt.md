---
title: Dauwpunt
---

# Dauwpunt

Op het display: **Instellingen › Koelen › Dauwpunt**

![Instellingen › Koelen › Dauwpunt](/images/instellingen/nl/cooling_dauwpunt.jpg)

Water dat kouder is dan het dauwpunt van de ruimte laat vocht uit de lucht condenseren op vloer, leidingen en radiatoren. De dauwpuntbeveiliging berekent het dauwpunt uit de ruimtetemperatuur en de luchtvochtigheid, en houdt het koelwater daarboven.

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Dauwpuntbeveiliging** | Aan / Uit | Uit | `Koelen dauwpuntbeveiliging` | Houdt het koelwater boven het dauwpunt van de ruimte. Zonder vochtmeting wordt er niet gekoeld zolang deze aan staat. |
| **Marge boven dauwpunt** | 1 t/m 5 °C (stap 0.5) | 2 °C | `Koelen dauwpuntmarge` | Zoveel graden blijft het koelsetpoint minimaal boven het dauwpunt. Een grotere marge is veiliger maar koelt minder. |

## Luchtvochtigheid instellen

De luchtvochtigheid komt van dezelfde bron als de ruimtetemperatuur, zie [Thermostaat › Algemeen](../configuratie-thermostaat/algemeen.html). De bron moet dus ook vocht meten:

- **BLE 1 t/m 3**: een gekoppelde Bluetooth-sensor meet temperatuur en vocht.
- **Extern**: Home Assistant stuurt beide waarden, zie [Ruimtetemperatuur uit Home Assistant](../configuratie-thermostaat/algemeen.html#ruimtetemperatuur-uit-home-assistant).
- **Tr**: de bedrade sensor meet geen vocht. Met deze bron werkt de dauwpuntbeveiliging niet.

## Zo werkt het

- **Setpoint**: het koelsetpoint is nooit lager dan dauwpunt + marge, bij een intern én een extern setpoint. Is je eigen setpoint hoger, dan geldt dat. Wil je zo koud koelen als veilig kan, zet het setpoint dan laag.
- **Compressor stopt**: komt de aanvoer 60 seconden lang onder het dauwpunt + de helft van de marge, dan stopt de compressor, ook binnen de minimale draaitijd. Dit is geen storing: het koelen start weer zodra het water boven setpoint + start delta komt.
- **Geen vochtmeting**: dan is het dauwpunt onbekend en wordt er niet gekoeld. Het display toont *Geen vochtmeting: koelen geblokkeerd*.

::: warning Meet op de juiste plek
Het dauwpunt geldt voor de ruimte waar de sensor hangt. In een vochtigere ruimte, zoals een badkamer, kan nog steeds condens ontstaan. De beveiliging stopt de compressor, niet de circulatie, en vervangt geen gecertificeerde dauwpuntbewaker.
:::

## Waarden in Home Assistant

| Entiteit | Betekenis |
| :-- | :-- |
| `Effectieve luchtvochtigheid` | Luchtvochtigheid van de gekozen bron |
| `Dauwpunt ruimte` | Berekend dauwpunt |
| `Koelen minimale aanvoertemperatuur` | Dauwpunt + marge, de ondergrens van het koelsetpoint |
| `Koelen geblokkeerd (geen dauwpunt)` | Aan als de beveiliging aan staat maar er geen vochtmeting is |
