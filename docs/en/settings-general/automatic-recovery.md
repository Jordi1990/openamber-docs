---
title: Automatic recovery
---

# Automatic recovery

On the display: **Settings › General › Automatic recovery**

![Settings › General › Automatic recovery](/images/instellingen/en/general_herstel.jpg)

An OpenAmber TO error stops control. Many of these errors are caused by something temporary, such as air in the system, a short Modbus connection problem or a protection of the outdoor unit. With automatic recovery OpenAmber resets such an error itself after a wait time, so the heat pump does not stand still for hours until someone resets the error.

After the reset the heat pump starts again through the normal start sequence: first the pump with a flow check, then the compressor. All protections stay active, so if the cause is still there, the error comes back. Each error is reset at most the set number of times per 24 hours. After that it stays until you reset it yourself (see [Resetting an error](../troubleshooting.html#resetting-an-error)); an error that keeps coming back needs someone to look at it.

::: tip Home Assistant entity names
The Home Assistant entity names are Dutch, also when the display is set to English.
:::

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Automatic recovery after error** | On / Off | On | `Automatisch herstel na fout` | Resets the TO errors that are safe to retry automatically. Off: every TO error stays until you reset it yourself. |
| **Wait time** | 5 - 120 min (step 5) | 15 min | `Automatisch herstel wachttijd` | How long an error stays active before OpenAmber resets it. |
| **Max. attempts per 24 hours** | 1 - 5 | 3 | `Automatisch herstel max per 24 uur` | How often the same error is reset automatically within 24 hours. A higher value does not apply to an error that was already given up; you reset that one yourself. |

## Which errors

| Code | Automatic recovery | Why |
| :-- | :-- | :-- |
| **TO01** Pump start timeout | Yes | The compressor was not running yet. |
| **TO02** Compressor start timeout | Yes | After the reset the compressor gets three start attempts again. |
| **TO03** Pump stop timeout | Yes | The pump has already been asked to stop. |
| **TO05** Modbus connection timeout | Yes, once the connection is back | While a unit does not answer, OpenAmber cannot control anything. |
| **TO06** Indoor unit failsafe / restart | Yes | OpenAmber initializes the indoor unit again. |
| **TO07** Compressor stopped unexpectedly | Yes | An active outdoor unit error (P, F or E) still blocks the start by itself. |
| **TO08** Tuo-Tui temperature difference too high | Yes | The flow is checked again at the start. |
| **TO09** No flow while the compressor runs | Yes | The flow is checked again at the start (TO01). |
| **TO10** Defrost start timeout | Yes | The next defrost is simply requested again. |
| **TO04** 3-way valve state error | No | A valve in the wrong position can send hot tap water into the floor heating. |
| **TO11** Zone supply temperature too high | No | Protects the floor heating against too hot water. |

OpenAmber does not latch the codes of the outdoor and indoor unit (P, F and E); they clear by themselves when the unit clears them.

## Home Assistant

You can also change the three settings from Home Assistant, for example to turn automatic recovery off for a while when you are looking for a fault:

```yaml
action: switch.turn_off
target:
  entity_id: switch.openamber_automatisch_herstel_na_fout
```
