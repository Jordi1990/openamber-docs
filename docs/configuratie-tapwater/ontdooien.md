---
title: Ontdooien
---

# Ontdooien

Op het display: **Instellingen › Tapwater › Ontdooien**

![Instellingen › Tapwater › Ontdooien](/images/instellingen/nl/dhw_ontdooien.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Ontdooien via tapwatervat** | Aan / Uit | Uit | `Ontdooien via tapwatervat` | Laat een ontdooicyclus tijdens verwarmen plaatsvinden op water uit het tapwatervat in plaats van op het cv-circuit, wanneer de cv-aanvoer te koud is om effectief te ontdooien (Tuo ≤ 22,5 °C) en het vat tussen 30 en 60 °C is. Het vat levert dan de warmte voor de ontdooiing en koelt daarvoor enigszins af; de 3-wegklep gaat daarvoor naar de tapwaterstand. Na 90 s controleert OpenAmber of het vat daadwerkelijk warmte levert (Tui boven de startwaarde); zo niet, dan gaat de defrost alsnog op het cv-circuit en wordt het vat pas weer gebruikt nadat een tapwatercyclus het heeft opgewarmd. Vereist ingeschakeld tapwater. Beschikbaar in de bètaversie ([bètakanaal](../installatie/firmware-flashen.html#updaten-en-updatekanaal)). |
