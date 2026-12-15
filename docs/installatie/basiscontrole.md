---
title: Basiscontrole
---

# Basiscontrole

Controleer na de eerste opstart, op het display of in Home Assistant:

1. Binnen- en buitenunit zijn online en er staan geen foutmeldingen (**Service > Foutmeldingen**).
2. De temperatuursensoren geven plausibele waarden.
3. Het model van je warmtepomp wordt herkend.

Loop daarna deze instellingen na:

1. **Tapwater aanwezig** ([Algemeen > Systeem](../configuratie-algemeen.html#categorie-systeem)) staat aan als je een boilervat hebt, en uit als je dat niet hebt.
2. De **mengventielen** en **pompen P1/P2** staan alleen aan als ze er echt zijn ([Algemeen > Mengventielen](../configuratie-algemeen.html#categorie-mengventielen), [Pomp > Algemeen](../configuratie-pomp.html#categorie-algemeen)).
3. **Noodbedrijf** ([Verwarmen > Noodbedrijf](../configuratie-verwarmen.html#categorie-noodbedrijf)) staat uit.
4. De sensoroffsets ([Algemeen > Sensor kalibratie](../configuratie-algemeen.html#categorie-sensor-kalibratie)) staan op 0, tenzij je een duidelijke reden hebt.
5. Heb je de installatie net gevuld, draai dan de [ontluchtingsroutine](../onderhoud.html#ontluchten).

Volgende stap: [Verwarmen instellen](./verwarmen.html).
