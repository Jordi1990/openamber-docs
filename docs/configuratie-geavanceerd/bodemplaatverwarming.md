---
title: Bodemplaatverwarming
---

# Bodemplaatverwarming

Op het display: **Instellingen › Geavanceerd › Bodemplaatverwarming**

![Instellingen › Geavanceerd › Bodemplaatverwarming](/images/instellingen/nl/advanced_bodemplaat.jpg)

Deze instellingen sturen het elektrische verwarmingselement in de lekbak van de buitenunit aan om ijsafzetting bij vrieskou en condensafvoer te voorkomen.

::: note Directe Modbus-koppeling
Deze instellingen worden direct gecommuniceerd met de EEPROM-holdingregisters van de buitenunit (registers 3236, 3237 en 3238).
:::

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Bodemplaat** | Onbekend / Buitentemperatuur / Tijdens defrost | Tijdens defrost | `Bodemplaat verwarmingsmodus` | Bepaalt wanneer het lekbakelement inschakelt (register 3236). Bij `Tijdens defrost` schakelt het element in zodra de ontdooicyclus start en stopt het 2 minuten na afloop. Bij `Buitentemperatuur` schakelt het in onder de ingestelde buitentemperatuur. |
| **Starttemperatuur bodemplaat** | -10 t/m 10 °C (stap 1) | 4 °C *(34 raw)* | – (alleen op het display) | Buitentemperatuurdrempel waaronder het bodemplaatelement inschakelt in buitentemperatuurmodus (register 3237, ruwe waarde = T + 30). |
| **Stop-hysterese bodemplaat** | 1 t/m 10 °C (stap 1) | 3 °C | – (alleen op het display) | Hysterese voor het uitschakelen van de bodemplaatverwarming (register 3238). Uitschakeling vindt plaats bij `Starttemperatuur + Hysterese`. |
