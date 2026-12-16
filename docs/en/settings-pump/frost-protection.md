---
title: Frost protection
---

# Frost protection

On the display: **Settings › Pump › Frost protection**

![Settings › Pump › Frost protection](/images/instellingen/en/pump_vorstbescherming.jpg)

Two-stage frost protection keeps the outdoor pipes and heat exchanger from freezing in cold weather.

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Outside temperature stage 1** | 0.0 to 10.0 °C (step 0.1) | 5.0 °C | `Vorstbescherming 1e trap buiten temperatuur(Ta)` | Outside temperature (Ta) below which the circulation pump starts periodically to keep standing water in the outdoor pipework moving. |
| **Outside temperature stage 2** | 0.0 to 10.0 °C (step 0.1) | 4.0 °C | `Vorstbescherming 2e trap buiten temperatuur(Ta)` | Outside temperature for stage 2 of frost protection (a more intensive pump cycle or electric support). |
| **Water temperature stage 2** | 0.0 to 10.0 °C (step 0.1) | 7.0 °C | `Vorstbescherming 2e trap water temperatuur (Tui)` | Return water temperature (Tui) below which stage 2 steps in immediately to keep the plate heat exchanger from freezing. |
