---
title: Boost
---

# Boost

Op het display: **Instellingen › Tapwater › Boost**

![Instellingen › Tapwater › Boost](/images/instellingen/nl/dhw_boost.jpg)

Met een tapwaterboost warm je het boilervat direct op, bijvoorbeeld voordat je lang gaat douchen. Je start een boost met de **Boost**-knop op de tapwaterkaart van het homescherm, met de schakelaar op deze pagina of vanuit Home Assistant (`Tapwaterboost`). De knop is oranje zolang de boost loopt; tik er nog een keer op om de boost te stoppen.

![Homescherm met actieve boost](/images/instellingen/nl/home_dhw_boost.jpg)

Tijdens een boost:

- start het opwarmen direct, ook buiten het [tapwaterschema](./schema.html) en ook als het vat nog boven setpoint − herstart delta zit;
- is het doel het tapwater setpoint plus de **setpointverhoging** (een legionellarun houdt zijn eigen doel als dat hoger is);
- draait de compressor op het **boostvermogen**, maar nooit lager dan het normale vermogen of het [wintervermogen](./winter.html);
- begrenst de [stille modus](../configuratie-algemeen/stille-modus.html) het vermogen niet.

De boost stopt vanzelf zodra het vat het boost-setpoint haalt, als tapwater wordt uitgeschakeld, of na maximaal 3 uur. Daarna geldt weer het normale setpoint. Na een herstart van OpenAmber staat de boost uit.

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Tapwaterboost** | Aan / Uit | Uit | `Tapwaterboost` | Start of stopt een boost. Gaat vanzelf uit als de boost klaar is. |
| **Setpointverhoging** | 0 t/m 20 °C (stap 1) | 5 °C | `Tapwaterboost setpointverhoging` | Aantal graden boven het tapwater setpoint tijdens een boost. Met 0 °C warmt de boost alleen op tot het normale setpoint. |
| **Boostvermogen** | Beperkt / Zeer laag / Laag / Gemiddeld / Verhoogd / Hoog / Maximaal | Maximaal | `Tapwaterboost vermogen` | Compressorvermogen tijdens een boost. Is het normale of wintervermogen hoger, dan geldt dat. |
| **Bijverwarming bij boost** | Aan / Uit | Uit | `Tapwaterboost met bijverwarming` | Schakelt de bijverwarming direct bij zodra de tapwaterpomp draait, in plaats van pas als het opwarmen te traag gaat. Niet als het vat het setpoint toch al bijna haalt. |
