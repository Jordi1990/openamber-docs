---
title: API reference (Modbus)
---

# API reference (Modbus)

OpenAmber talks Modbus RTU (RS485) with the indoor unit (address 11) and the outdoor unit. This page is meant for developers and anyone who wants to watch the bus; you don't need it for normal use.

## Where to find the registers

- **Overview of the registers** of the indoor and outdoor unit (read and write): in the [firmware README](https://github.com/Jordi1990/openamber#modbus-addresses-overview).
- **EEPROM parameters of the outdoor unit**: in [eeprom-parameters.md](https://github.com/Jordi1990/openamber/blob/dev/docs/eeprom-parameters.md).
- **Defrost control** (register 3274, operating mode 4 and 2118): in [custom-defrost.md](https://github.com/Jordi1990/openamber/blob/dev/docs/custom-defrost.md).

## Registers mentioned in this documentation

| Register | Unit | Meaning | See |
| :-- | :-- | :-- | :-- |
| 1108, 1109, 1110 | Indoor unit | Relays for tank element (no longer used), backup heater and heating signal (Com/CV) | [Auxiliary heating](./configuratie-bijverwarmen.html) |
| 1211, 1220 | Indoor unit | SG Ready contacts A and B | [Energy management](./configuratie-smartgrid.html) |
| 3236–3238 | Outdoor unit | Base plate heater | [Advanced > Base plate](./configuratie-geavanceerd.html#category-base-plate) |
| 3274 | Outdoor unit | Who decides when to defrost (outdoor unit or OpenAmber) | [Defrost](./defrost.html) |
| 3276–3278, 3336–3338 | Outdoor unit | Defrost start and stop temperatures and maximum duration | [Advanced > Defrost](./configuratie-geavanceerd.html#outdoor-unit-defrost-subtabs-unit-start-temperatures-and-end-of-defrost) |
| 3301–3328 | Outdoor unit | Fan speeds | [Advanced > Fan](./configuratie-geavanceerd.html#category-fan) |

On the display you can read and dump the outdoor unit's EEPROM parameters under **Service > EEPROM** (also with the button *Dump EEPROM parameters* in Home Assistant).
