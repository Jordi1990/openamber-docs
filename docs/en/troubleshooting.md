---
title: Troubleshooting & FAQ
---

# Troubleshooting & FAQ

## Error codes and warnings

Active errors and warnings are shown on the display under **Service > Errors** and **Service > Warnings**, and in Home Assistant as sensors. The outdoor unit codes (P, F and E) are the same as in the Amber manual; the TO codes come from OpenAmber itself.

Every alert has its own card with the code, the name and the explanation. The bar above them counts the active alerts. In the service menu, the icon of **Errors** turns red and the icon of **Warnings** turns orange while something is active.

<div class="screen-grid">

![Errors with a TO error](/images/instellingen/en/service_errors.jpg)
![Warnings](/images/instellingen/en/service_warnings.jpg)

</div>

### Resetting an error

A TO error stops control and stays until you reset it, even when the cause is gone. Fix the cause first, then reset the error with the button **Reset** next to the errors on the display, or with the switch *Reset systeem timeout fouten* in Home Assistant.

## OpenAmber error codes

| Code | Message | Explanation |
| :-- | :-- | :-- |
| **TO01** | Pump start timeout | The pump did not start within the expected time. Check pump control, relays, operating state and the flow (flow switch), because this timeout is based on flow detection. |
| **TO02** | Compressor start timeout | The compressor did not start within the expected time. Check permissions, protections and start conditions. |
| **TO03** | Pump stop timeout | The pump did not stop within the expected time. Check relay status, control logic and the flow (flow switch), because this timeout is based on flow detection. |
| **TO04** | 3-way valve state error | The 3-way valve is not in the expected position (relay feedback missing or temperature deviation exceeded). Check valve control, wiring and valve motor. |
| **TO05** | Modbus connection timeout | Modbus communication with the indoor or outdoor unit could not be restored within the expected time. Check cabling, power and Modbus settings. |
| **TO06** | Indoor unit failsafe / restart | The indoor unit is in failsafe or has restarted. One or more output registers (1099-1113) differ from the expected state. Control has stopped. |
| **TO07** | Compressor stopped unexpectedly | The outdoor unit stopped the compressor itself while OpenAmber was running it. Control has stopped. Check protections, power and the Modbus connection to the outdoor unit, then reset the error. |
| **TO08** | Tuo-Tui temperature difference too high | The temperature difference across the plate heat exchanger (Tuo-Tui) stayed above the limit for 60 seconds (15 °C for heating and DHW, 8 °C for cooling). Control has stopped. Check the flow (pump, filter, air, valves), then reset the error. |
| **TO09** | No flow while the compressor runs | The flow switch reported no flow while the compressor was running, for longer than the set delay. Control has stopped. Check pump P0, filter, air and the flow switch, then reset the error. |
| **TO10** | Defrost start timeout | The outdoor unit did not start a defrost within 120 seconds after OpenAmber requested it. Control has stopped. Check the Modbus connection to the outdoor unit, or set the defrost control to Outdoor unit, then reset the error. |
| **TO11** | Zone supply temperature too high | The supply temperature of zone 1 or zone 2 stayed above the maximum supply temperature set for that zone for 60 seconds while heating. Control has stopped, for example to protect floor heating. Check the heating curve or the setpoint, the mixing valve and the settings Maximum supply temperature zone 1/2, then reset the error. |

## Outdoor unit codes and warnings

### Warnings (B)

| Code | Message | Explanation |
| :-- | :-- | :-- |
| **B01** | No reading from BLE room sensor | The selected BLE room sensor has not sent a reading for 10 minutes. Check the battery and the range of the sensor. |

### Outdoor unit protections (P)

| Code | Message | Explanation |
| :-- | :-- | :-- |
| **P01** | Heat pump operating current | The first time, normal heat pump operation resumes automatically after 5 minutes. |
| **P02** | Heat pump operating current | The first time, normal heat pump operation resumes automatically after 5 minutes. If the same fault occurs three times within a certain period, the heat pump is blocked and must be restarted. |
| **P03** | Compressor start fault | The heat pump is blocked by a compressor start fault. |
| **P05** | Compressor fault - high pressure protection | The compressor is switched off when the discharge pressure exceeds 32 bar. |
| **P06** | Compressor fault - low pressure difference | The compressor frequency is limited. The pressure drops and normal operation continues. |
| **P07** | Compressor preheating | The compressor is being preheated so it can start. It takes up to 30 minutes for the compressor to reach operating temperature. After that this warning clears by itself and the compressor starts. |
| **P08** | Discharge pressure sensor fault | Discharge pressure sensor fault. |
| **P09** | Outdoor evaporator/condenser sensor fault | Outdoor evaporator/condenser sensor fault. |
| **P10** | Supply voltage too high or too low | Supply voltage too high or too low. |
| **P11** | Compressor blocked by outside temperature | The outdoor unit does not run the compressor at this outside temperature (Ta). When heating this happens below about -25°C and above 46°C. The compressor starts again once Ta is within the operating range. |
| **P13** | Compressor fault - low pressure difference | The compressor speed is reduced. If the same fault occurs three times within a certain period, the heat pump is blocked and must be restarted. |

### Outdoor unit sensor faults (F)

| Code | Message | Explanation |
| :-- | :-- | :-- |
| **F01** | Outside temperature sensor fault | Outside temperature sensor fault. |
| **F02** | Outdoor evaporator/condenser sensor fault | Outdoor evaporator/condenser sensor fault. |
| **F03** | Discharge gas temperature sensor fault | Discharge gas temperature sensor fault. |
| **F04** | Suction gas temperature sensor fault | Suction gas temperature sensor fault. |
| **F05** | Suction gas pressure sensor fault | Suction gas pressure sensor fault. |
| **F06** | Discharge pressure sensor fault | Discharge pressure sensor fault. |
| **F07** | High pressure protection fault | High pressure protection fault. |
| **F09** | DC fan motor fault | DC fan motor fault. |
| **F10** | DC fan motor fault | DC fan motor fault. |
| **F13** | Room temperature sensor fault | Room temperature sensor fault. |
| **F14** | Hot water temperature sensor fault | Hot water temperature sensor fault. |
| **F15** | Supply temperature sensor fault | Supply temperature sensor fault. |
| **F16** | Supply temperature sensor Tuo fault | Supply temperature sensor Tuo fault. |
| **F17** | Return temperature sensor Tui fault | Return temperature sensor Tui fault. |
| **F18** | Condenser temperature sensor Tup fault | Condenser temperature sensor Tup fault. |
| **F21** | Supply temperature sensor zone 1 fault | Supply temperature sensor zone 1 fault. |
| **F22** | Supply temperature sensor zone 2 fault | Supply temperature sensor zone 2 fault. |

### Communication and power (E)

| Code | Message | Explanation |
| :-- | :-- | :-- |
| **E01** | Communication fault | Communication fault between circuit boards and/or control panel. |
| **E02** | Communication fault | There is a communication fault between the two circuit boards in the heat pump. |
| **E03** | Supply voltage | The supply voltage is not OK. |
| **E04** | Supply voltage overload | The supply voltage is overloaded. |
| **E05** | Inverter PCB problem | There is a problem with the inverter PCB. |
| **E06** | VDC module supply voltage | The supply voltage in the VDC module (24 volt converter) is too high or too low. |
| **E07** | Supply voltage too high or too low | Supply voltage too high or too low. |
| **E08** | Heat pump EEPROM fault | Heat pump EEPROM fault. |

## Frequently asked questions

### The board does not connect to WiFi

Choose the network again on the display under **Settings > Connectivity > WiFi**. Without a screen: connect to the network **OpenAmber** (password `openamber`) and choose your own network there, or go to `http://192.168.4.1`. If the board is far from the router, check the signal strength on the same page; a weak signal can also make an update from the display fail.

### TO05: no connection with the indoor or outdoor unit

Check the Modbus wires: A to A and B to B, not swapped, and firmly in the terminal. On the Waveshare 5 inch the RS485 termination resistor (dip switch) must be on. See [Connect the hardware](./installation/connect-hardware.html).

### The compressor does not start and P07 is shown

That is not a fault: the outdoor unit preheats the compressor after a long standstill in the cold. That takes at most 30 minutes; after that the compressor starts by itself.

### I want to go back to the stable version

Set the **Update channel** to `Stable`. The display then offers **Install stable**. See [Updating and update channel](./installation/flash-firmware.html#updating-and-update-channel).

### My question is not listed

Search or ask your question in the [issues on GitHub](https://github.com/Jordi1990/openamber/issues). See also [Contributing & support](./contributing.html).
