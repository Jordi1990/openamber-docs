---
title: Verwarmen instellen
---

# Verwarmen instellen

Open [Instellingen - Verwarmen](../configuratie-verwarmen.html).

## Thermostaatstrategie kiezen

Ga naar [Instellingen - Thermostaat](../configuratie-thermostaat.html) en kies:

1. *Thermostaat keuze* = `Intern` als OpenAmber de vraag bepaalt.
2. *Thermostaat keuze* = `Extern` als externe vraag leidend moet zijn.

## Verwarmingsmodus kiezen

1. *Verwarmingsmodus* = `Stooklijn` voor klassieke weersafhankelijke regeling.
2. *Verwarmingsmodus* = `Extern setpoint` voor een door Home Assistant gestuurde regeling.

## Start- en stopdelta

Stel in op [Instellingen - Verwarmen](../configuratie-verwarmen.html):

1. *Compressor start delta*.
2. *Compressor stop delta*.

Richtlijn:

1. Te veel starts: startdelta iets verhogen.
2. Te trage reactie: startdelta iets verlagen.
3. Te veel doorschieten: stopdelta iets verlagen.

## Stooklijn of extern setpoint

Bij stooklijn:

1. Stel alle punten in: *Stooklijn Tc @ -10°C*, *Stooklijn Tc @ 0°C*, *Stooklijn Tc @ +5°C*, *Stooklijn @ +10°C*, *Stooklijn @ +15°C*.
2. Houd de lijn vloeiend en dalend.

Bij extern setpoint:

1. Zet een veilige beginwaarde op *Handmatig setpoint Cv-aanvoertemperatuur*.
2. Laat daarna eventueel Home Assistant dynamisch sturen.

Volgende stap: [Tapwater instellen](./tapwater.html).
