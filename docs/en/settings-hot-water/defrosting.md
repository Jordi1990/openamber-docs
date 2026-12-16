---
title: Defrosting
---

# Defrosting

On the display: **Settings › Hot water › Defrosting**

![Settings › Hot water › Defrosting](/images/instellingen/en/dhw_ontdooien.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Defrost from DHW tank** | On / Off | Off | `Ontdooien via tapwatervat` | Runs a defrost during heating on water from the hot water tank instead of the heating circuit, when the heating supply is too cold to defrost effectively (Tuo ≤ 22.5 °C) and the tank is between 30 and 60 °C. The tank then supplies the heat for the defrost and cools down a little; the 3-way valve moves to the hot water position for this. After 90 s OpenAmber checks that the tank really delivers heat (Tui above the start value); if not, the defrost runs on the heating circuit after all, and the tank is only used again after a hot water cycle has heated it. Requires hot water to be enabled. Available in the beta ([beta channel](../installation/flash-firmware.html#updating-and-update-channel)). |
