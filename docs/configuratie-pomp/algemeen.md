---
title: Algemeen
---

# Algemeen

Op het display: **Instellingen › Pomp › Algemeen**

![Instellingen › Pomp › Algemeen](/images/instellingen/nl/pump_algemeen.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Pomp P1 aanwezig** | Aan / Uit | Uit | `Pomp P1 aanwezig` | Schakelt de aansturing van een secundaire circulatiepomp (P1) in. Alleen activeren indien fysiek aangesloten op de daarvoor bestemde klemmenstrook. |
| **Pomp P2 aanwezig** | Aan / Uit | Uit | `Pomp P2 aanwezig` | Schakelt de aansturing van een circulatiepomp voor zone 2 (P2) in. P2 draait alleen bij warmtevraag van zone 2, en tijdens vorstbeveiliging als de hoofdpomp draait. Bij koelen en bij het [ontluchten](../onderhoud.html#ontluchten) van het tapwatercircuit blijft P2 uit. Zet je de schakelaar uit, dan gaat ook het relais uit. Beschikbaar in de bètaversie ([bètakanaal](../installatie/firmware-flashen.html#updaten-en-updatekanaal)). |
| **Pompinterval (min)** | 5 t/m 60 min (stap 1) | 15 min | `Pomp interval (minuten)` | Wachttijd tussen periodieke spoelbeurten bij warmte- of koelvraag om stilstaand leidingwater door te spoelen voor een betrouwbare temperatuurmeting. |
| **Pompduur (min)** | 2 t/m 10 min (stap 1) | 2 min | `Pomp duur (minuten)` | Looptijd van de pomp tijdens elke periodieke spoelbeurt. Zo kort mogelijk om stroom te besparen, maar lang genoeg voor een stabiele temperatuurmeting. |

De vertraging van de flowbewaking (*Flow switch uitvalvertraging*) staat bij [Geavanceerd > Pomp](../configuratie-geavanceerd/pomp.html).
