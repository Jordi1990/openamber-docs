---
title: Bluetooth
---

# Bluetooth

Op het display: **Instellingen › Connectiviteit › Bluetooth**

![Instellingen › Connectiviteit › Bluetooth](/images/instellingen/nl/wifi_bluetooth.jpg)

Op de schermboards kan OpenAmber temperatuur- en vochtigheidssensoren met Bluetooth LE uitlezen: SwitchBot-sensoren, sensoren met BTHome en Xiaomi-sensoren met ATC-firmware. Je kunt tot drie sensoren koppelen. Een gekoppelde sensor kun je daarna gebruiken als:

- **ruimtetemperatuur** voor de interne thermostaat, zie [Thermostaat › Algemeen](../configuratie-thermostaat/algemeen.html#ruimtetemperatuur-bron-ble-sensoren-of-home-assistant);
- **buitenluchtvochtigheid** voor de OpenAmber-defrost, zie [Geavanceerd › Defrost](../configuratie-geavanceerd/defrost.html#openamber-defrost).

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Bluetooth** | Aan / Uit | Uit | `Bluetooth` | Zet de Bluetooth-ontvanger aan. Pas daarna verschijnen de lijsten met gekoppelde en gevonden sensoren. |
| **Gekoppelde sensoren** | – | – | `SwitchBot MAC Adres` t/m `SwitchBot MAC Adres 3` | De sensoren in de drie koppelslots (BLE 1 t/m 3), met hun laatste meting. Met **Ontkoppelen** maak je een slot weer vrij. In Home Assistant staat per slot het MAC-adres. |
| **Gevonden sensoren** | – | – | – | Tik op **Zoeken** om sensoren in de buurt te vinden. Tik bij een gevonden sensor op **Koppelen** om hem in een vrij slot te zetten. |

::: tip Sensor valt weg
Heeft de gekozen ruimtesensor 10 minuten geen meting gestuurd, dan verschijnt fout **B01 - Geen meting BLE-ruimtesensor**. Controleer dan de batterij en het bereik van de sensor.
:::
