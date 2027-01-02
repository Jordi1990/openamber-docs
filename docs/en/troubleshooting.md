---
title: Troubleshooting & FAQ
---

# Troubleshooting & FAQ

## Error codes

Active messages are shown on the display under **Service > Errors** and **Service > Warnings**. Each message shows the code with a short explanation. In Home Assistant the same messages are separate binary sensors in the group **Foutcodes**. The summary sensors `Error actief` and `Waarschuwing actief` turn on as soon as one error or warning is active.

The P, F and E codes come from the heat pump itself: from the outdoor unit or the indoor unit. OpenAmber reads them over Modbus and shows them, but does not create them. Only the TO and B messages come from OpenAmber itself.

OpenAmber sorts the messages into three types:

| Type | Meaning |
|---|---|
| **Error** | The heat pump or OpenAmber stops. Listed under Errors and turns on `Error actief`. |
| **Warning** | The heat pump adapts or waits, but in principle keeps working. Listed under Warnings and turns on `Waarschuwing actief`. |
| **Status** | Part of normal operation. Only visible as a diagnostic sensor in Home Assistant. |

The names below are the ones the OpenAmber firmware uses: first the text on the display, then the name of the sensor in Home Assistant. The Home Assistant names are in Dutch. The explanations are based on the fault chapter of the Itho Daalderop installation manual of the Amber, with how OpenAmber handles each code. Click a code for the explanation.

::: warning Safety
Leave work on the refrigerant circuit, the inverter or the 230V wiring to a certified installer. If you suspect a refrigerant leak (F05 and F06 at the same time), keep away from the outdoor unit and contact the supplier.
:::

### OpenAmber messages (TO and B)

OpenAmber creates these messages itself. A TO error stops control. Nothing starts again until you reset it, with the button **Reset timeout errors** on **Service > Errors** or with the switch `Reset systeem timeout fouten` in Home Assistant. TO03 is the exception: it is a warning that clears itself.

::: details TO01 – Pump start timeout
**Type:** error · **HA:** `Pomp start timeout`

The pump did not get going within the expected time. OpenAmber determines this from flow detection.

- Check the pump control, the relay and the flow switch or flow sensor.
- Check that flow is possible: valves open, filter clean, system bled.
:::

::: details TO02 – Compressor start timeout
**Type:** error · **HA:** `Compressor start timeout`

The compressor did not start within the expected time.

- Check whether the outdoor unit itself reports a P, F or E code.
- Check the start conditions, such as the outside temperature (P11) and preheating (P07).
:::

::: details TO03 – Flow switch drops out slowly
**Type:** warning · **HA:** `Pomp stop timeout`

The flow switch still reported flow 2 minutes after the pump stopped. The pump has stopped, so control carries on and the heat pump can start again. The warning clears itself once the flow switch drops out; no reset is needed.

- If this happens often, check the flow switch for dirt or magnetite.
:::

::: details TO04 – 3-way valve state error
**Type:** error · **HA:** `3-weg klep status fout`

The 3-way valve is not in the expected position. Either the relay feedback is missing, or the temperature deviates too much.

- Check the control, the wiring and the valve motor.
:::

::: details TO05 – Modbus connection timeout
**Type:** error · **HA:** `Modbus verbinding timeout`

The Modbus connection with the indoor unit or the outdoor unit was gone for too long.

- Check the cabling (A/B not swapped, good contacts) and the power supply.
- The sensors `Modbus binnenunit` and `Modbus buitenunit` show which side drops out.
:::

::: details TO06 – Indoor unit failsafe / restart
**Type:** error · **HA:** `Binnenunit failsafe - herstart fout`

The indoor unit has restarted or gone into failsafe. One or more outputs (registers 1099–1113) differ from what OpenAmber expects, so control has stopped.

- Find the cause of the restart (power supply, Modbus communication) and reset the error.
:::

::: details TO07 – Compressor stopped unexpectedly
**Type:** error · **HA:** `Compressor onverwacht gestopt`

The outdoor unit switched the compressor off itself while OpenAmber was running it.

- Check whether the outdoor unit reported a P, F or E code at the same time: that gives the reason.
- Check the power supply and the Modbus connection with the outdoor unit, then reset the error.
:::

::: details TO08 – Tuo-Tui temperature difference too high
**Type:** error · **HA:** `Temperatuurverschil Tuo-Tui te groot`

The difference between supply (Tuo) and return (Tui) across the plate heat exchanger stayed too large for 60 seconds: above 15 °C for heating and hot water, above 8 °C for cooling. This almost always means too little flow.

- Check the pump, the filter, air in the system and closed valves or circuits.
:::

::: details TO09 – No flow while the compressor runs
**Type:** error · **HA:** `Geen flow bij draaiende compressor`

The flow switch saw no flow while the compressor was running, for longer than the set delay. In OpenAmber this error replaces the Itho codes S02 and S10.

- Check pump P0, the filter, bleeding and the flow switch.
:::

::: details TO10 – Defrost start timeout
**Type:** error · **HA:** `Defrost start timeout`

OpenAmber requested a defrost cycle, but the outdoor unit did not start it within 120 seconds. This can only happen with OpenAmber's own defrost control.

- Check the Modbus connection with the outdoor unit.
- If needed, set **Defrost control** back to `Outdoor unit` (see [Defrost](./settings-advanced/defrost.md)).
:::

::: details TO11 – Zone supply temperature too high
**Type:** error · **HA:** `Aanvoertemperatuur zone te hoog`

The supply of zone 1 or zone 2 stayed above the maximum supply temperature set for that zone for 60 seconds while heating. OpenAmber then stops, for example to protect floor heating.

- Check the heating curve or the setpoint, the mixing valve and **Maximum supply temperature zone 1/2** (see [Protection](./settings-heating/protection.md)).
:::

::: details B01 – No reading from BLE room sensor
**Type:** error · **HA:** `Geen meting BLE-ruimtesensor (B01)`

The selected Bluetooth room sensor has not sent anything for 10 minutes.

- Check the battery and the distance to the display.
:::

### P codes (outdoor unit)

The P codes come from the outdoor unit. Some of them are protections that the outdoor unit lifts again by itself.

::: details P01 – Heat pump operating current
**Type:** warning · **HA:** `Bedrijfstroom warmtepomp (P01)`

The outdoor unit stops because the current is too high: the mains voltage deviates or the system is overloaded. After 5 minutes it tries again by itself.

- Measure the mains voltage.
- Make sure enough circuits are open and there is enough water volume. If Tuo − Tui is more than 8 °C, the flow is almost certainly too low.
- Check that the fan and the fins of the outdoor unit are free and clean.
- If Pd and Td rise extremely at start-up, there may be air or another non-condensable gas in the refrigerant. That is work for a refrigeration technician.
- A newer EEPROM version of the outdoor unit can help.
:::

::: details P02 – Heat pump operating current
**Type:** warning · **HA:** `Bedrijfstroom warmtepomp (P02)`

This is the same situation as P01. A restart follows after 5 minutes, but after three times within a short period the outdoor unit locks until a restart. The checks are the same as for P01.
:::

::: details P03 – Compressor start fault
**Type:** error · **HA:** `Storing compressorstart (P03)`

The compressor drive could not get the compressor running properly. The outdoor unit locks.

- First go through the points of P01: voltage, flow, air side, refrigerant and EEPROM.
- If it keeps coming back, the heat pump board or the inverter board may be defective.
:::

::: details P04 – Oil return cycle active
**Type:** status · **HA:** `Olieretourcyclus actief`

If the compressor has run at a low speed for a long time (about 2 hours), the outdoor unit briefly runs at a higher speed to get the oil back into the compressor. This is normal and needs no action. Itho calls this "oil pressure protection".
:::

::: details P05 – Compressor fault - high pressure protection
**Type:** error · **HA:** `Hogedrukbeveiliging (P05)`

The discharge pressure rose above about 32 bar, after which the compressor switched off. Usually the heat cannot be carried away fast enough.

- Make sure there is enough flow: open circuits, clean filter, Tuo − Tui no more than 8 °C.
- Check that the supply temperature is not set higher than needed.
- For the other points, see P01.
:::

::: details P06 – Compressor fault - low pressure difference
**Type:** warning · **HA:** `Laag drukverschil (P06)`

The outdoor unit limits the compressor frequency to bring down the pressure in the refrigerant circuit, and then carries on normally. If this happens often, check the same points as for P05.
:::

::: details P07 – Compressor preheating
**Type:** warning · **HA:** `Compressor voorverwarming (P07)`

The compressor is too cold to start and is warmed up first. This takes at most half an hour, then it starts by itself. You do not need to do anything.
:::

::: details P08 – Discharge pressure sensor fault
**Type:** error · **HA:** `Storing sensor persgasdruk (P08)`

The discharge pressure sensor (Pd) gives an implausible value.

- Check that the requested supply temperature is not too high, especially in frost.
- Check the flow rate and the number of open circuits.
- Have the refrigerant charge (evaporating pressure) and possible leaks checked.
:::

::: details P09 – Outdoor evaporator/condenser sensor fault
**Type:** error · **HA:** `Storing sensor verdamper⁄condensor (P09)`

The airflow through the outdoor unit is insufficient.

- Clear and clean the fan and the fins, and remove leaves, snow or ice.
:::

::: details P10 – Supply voltage too high or too low
**Type:** error · **HA:** `Voedingsspanning (P10)`

The supply voltage of the outdoor unit is outside the permitted range.

- Measure the mains voltage.
- Switch off the power to the outdoor unit, disconnect the fan motor from the board and switch the power back on. If the message is gone, the fan motor is the cause.
- Otherwise the heat pump board is the suspect.
:::

::: details P11 – Compressor blocked by outside temperature
**Type:** warning · **HA:** `Compressor geblokkeerd door buitentemperatuur (P11)`

At the current outside temperature (Ta) the outdoor unit does not let the compressor run. When heating this happens below about −25 °C and above 46 °C. As soon as Ta is back within the operating range, it starts by itself.

- If Ta seems wrong, check whether the sensor is in the sun or not properly in the airflow.
- Also check the wiring and the resistance of the sensor.
:::

::: details P12 – Outside temperature limit active
**Type:** status · **HA:** `Begrenzing op buitentemperatuur actief (P12)`

The outdoor unit limits the maximum compressor frequency based on the outside temperature. In mild weather this is normal operation. The message clears by itself.
:::

::: details P13 – Compressor fault - low pressure difference
**Type:** warning · **HA:** `Laag drukverschil (P13)`

The pressure in the refrigerant circuit is too high or too low, so the speed goes down. If this happens three times within a short period, the outdoor unit locks until a restart.

- Check the fan, the circulation pump and the plate heat exchanger (clogging).
- If Tuo − Tui is more than 8 °C, the flow is too low.
- Have the refrigerant charge checked.
:::

### F codes (outdoor unit)

For sensor faults the approach is always the same. Check that the sensor is connected, inspect the cable and the plug and measure the resistance. Replace the sensor if the value is wrong. With all F codes of the outdoor unit the heat pump locks.

::: details F01 – Outside temperature sensor fault
**Type:** error · **HA:** `Storing buitentemperatuursensor (F01)`

The outside temperature sensor (Ta) is loose, open or short-circuited, or measures something outside the normal range. Do the standard sensor check.
:::

::: details F02 – Outdoor evaporator/condenser sensor fault
**Type:** error · **HA:** `Storing sensor verdamper⁄condensor (F02)`

This is the sensor on the fin heat exchanger of the outdoor unit (Tp). Do the standard sensor check.
:::

::: details F03 – Discharge gas temperature sensor fault
**Type:** error · **HA:** `Storing persgas temperatuursensor (F03)`

This is the temperature sensor on the discharge line (Td). Do the standard sensor check.
:::

::: details F04 – Suction gas temperature sensor fault
**Type:** error · **HA:** `Storing zuigas temperatuursensor (F04)`

This is the temperature sensor on the suction line (Ts). Do the standard sensor check.
:::

::: details F05 – Suction gas pressure sensor fault
**Type:** error · **HA:** `Storing zuiggas druk sensor (F05)`

This is the pressure sensor on the suction side (Ps).

- **If F06 is on at the same time, there is probably a refrigerant leak.** Stay away from the outdoor unit and contact the supplier.
- Otherwise: do the standard sensor check.
:::

::: details F06 – Discharge pressure sensor fault
**Type:** error · **HA:** `Storing persgas druk sensor (F06)`

This is the pressure sensor on the discharge side (Pd).

- **If F05 is on at the same time, there is probably a refrigerant leak.** Stay away from the outdoor unit and contact the supplier.
- Otherwise: do the standard sensor check.
:::

::: details F07 – High pressure protection fault
**Type:** error · **HA:** `Storing hogedrukbeveiliging (F07)`

The high pressure protection tripped three times within half an hour.

- If F07 comes back immediately after a restart in heating, the high pressure switch itself is probably broken.
- If Pd rises above 30 bar within a few minutes of starting, check the flow and the heat output as for P05.
:::

::: details F09 – DC fan motor fault
**Type:** error · **HA:** `Storing ventilatormotor DC (F09)`

The fan does not reach its speed or gives no feedback.

- Check that the fan can turn freely and clean it if needed.
- If strong wind blows straight against the outlet, shield it.
- If F09 comes back immediately after a restart, check the motor cable and the plug.
:::

::: details F10 – DC fan motor fault
**Type:** error · **HA:** `Storing ventilatormotor DC (F10)`

The fan motor or its drive is defective. Replace the motor. If that does not help, replace the heat pump board.
:::

### E codes (outdoor unit)

With all E codes the heat pump locks.

::: details E01 – Communication fault
**Type:** error · **HA:** `Communicatiefout PCB (E01)`

Communication between the boards or with the control panel does not work.

- Check the cable connection.
- Check that the four DIP switches on the board of the indoor unit are set to 1-0-0-0.
- If that does not help, one of the boards may be defective.
:::

::: details E02 – Communication fault
**Type:** error · **HA:** `Storing inverter communicatie (E02)`

The two boards in the outdoor unit do not talk to each other. This happens mainly with the Amber 120.

- Check the cable between the heat pump board and the inverter board.
- An LED should blink on both boards. If one does not blink, that board is suspect.
- Disconnect the fan, the compressor and the base plate heater one by one to see which part causes the fault.
:::

::: details E03 – Supply voltage
**Type:** error · **HA:** `Bedrijfsstroom warmtepomp (E03)`

The current to the compressor is not right.

- Have the compressor wiring and the compressor itself checked for damage or short circuits.
- If nothing is wrong there, the inverter board is the suspect.
:::

::: details E04 – Supply voltage overload
**Type:** error · **HA:** `Bedrijfsstroom warmtepomp (E04)`

The current to the compressor is too high. The check is the same as for E03. A newer EEPROM version of the outdoor unit can also help.
:::

::: details E05 – Inverter PCB problem
**Type:** error · **HA:** `Storing inverter (E05)`

The inverter board reports a problem.

- Switch off the power to the outdoor unit, **wait at least 2 minutes** and switch it back on.
- If the error comes back, check the compressor wiring and the compressor as for E03.
:::

::: details E06 – VDC module supply voltage
**Type:** error · **HA:** `Storing VCD-module (E06)`

The 24V supply in the outdoor unit (VDC module) is too high or too low.

- Measure the mains voltage.
- Disconnect the fan motor from the board. If the error is then gone, the motor is the cause.
:::

::: details E07 – Supply voltage too high or too low
**Type:** error · **HA:** `Storing voedingsspanning (E07)`

The supply voltage is out of range.

- Restart the outdoor unit. If you then see a remarkably low evaporating temperature or a remarkably high discharge temperature, think of a refrigerant leak.
- Measure the mains voltage and test the fan motor as for E06.
- If nothing helps, the heat pump board is the suspect.
:::

::: details E08 – Heat pump EEPROM fault
**Type:** error · **HA:** `Storing EEPROM warmtepomp (E08)`

The EEPROM memory of the outdoor unit does not work properly. An update to the latest EEPROM version sometimes solves this. Otherwise the heat pump board must be replaced.
:::

### F codes (indoor unit)

These sensors are connected to the indoor unit, and the indoor unit reports the fault. OpenAmber only shows the message if the sensor is actually used in your configuration. So a sensor that is not connected and that you do not need gives no error. For the approach, see the standard sensor check under the [F codes of the outdoor unit](#f-codes-outdoor-unit).

::: details F13 – Room temperature sensor fault
**Type:** error · **HA:** `Storing sensor ruimtetemperatuur (F13)`

This is the wired room sensor (Tr). You only see this error if **Thermostat source** is set to `Internal` and **Room temperature source** to `Tr`. If you have no wired sensor, choose another source (see [Thermostat](./settings-thermostat/general.md)).
:::

::: details F14 – Hot water temperature sensor fault
**Type:** error · **HA:** `Storing sensor tapwatertemperatuur (F14)`

This is the sensor in the hot water tank (Tw). You only see this error if **Hot water present** is on. If you have no tank, turn that setting off (see [System](./settings-general/system.md)). Is the sensor in the immersion pocket of the tank? Then check that it is inserted properly and far enough.
:::

::: details F15 – Supply temperature sensor fault
**Type:** error · **HA:** `Storing sensor cv-aanvoertemperatuur (F15)`

This is the system supply sensor (Tc). It belongs on the supply pipe between the heat pump and the heating system. Itho calls this the system water temperature.
:::

::: details F16 – Supply temperature sensor Tuo fault
**Type:** error · **HA:** `Storing sensor aanvoertemperatuur Tuo (F16)`

This is the supply sensor directly after the plate heat exchanger. Both the indoor unit and the outdoor unit can report this error.
:::

::: details F17 – Return temperature sensor Tui fault
**Type:** error · **HA:** `Storing sensor retourtemperatuur Tui (F17)`

This is the return sensor before the plate heat exchanger. Both the indoor unit and the outdoor unit can report this error.
:::

::: details F18 – Condenser temperature sensor Tup fault
**Type:** error · **HA:** `Storing sensor condensortemperatuur Tup (F18)`

This is the refrigerant sensor on the plate heat exchanger. Both the indoor unit and the outdoor unit can report this error.
:::

::: details F21 – Supply temperature sensor zone 1 fault
**Type:** error · **HA:** `Storing sensor cv-aanvoertemperatuur zone 1 (F21)`

This is the supply sensor of zone 1 (Tv1). You only see this error if the mixing valve of zone 1 is on or Tv1 is chosen as the control temperature. Itho calls this the sensor of mixing valve 1.
:::

::: details F22 – Supply temperature sensor zone 2 fault
**Type:** error · **HA:** `Storing sensor cv-aanvoertemperatuur zone 2 (F22)`

This is the supply sensor of zone 2 (Tv2). You only see this error if the mixing valve of zone 2 is on. Itho calls this the sensor of mixing valve 2.
:::

### Indoor unit status

These messages have no code on the display. They are listed under **Warnings**.

::: details Indoor unit communication failsafe
**Type:** warning · **HA:** `Communicatie-failsafe binnenunit`

The indoor unit has gone into its communication failsafe. This happens when it has heard nothing over Modbus for too long. Check the Modbus connection. See also TO05 and TO06.
:::

::: details Indoor unit EEPROM error
**Type:** warning · **HA:** `EEPROM-fout binnenunit`

The memory of the indoor unit board does not work properly. Itho calls this F27. The heat pump keeps working.

- Check the power supply of the board.
- If the message stays, the board must be replaced.
:::

::: details P0 pump feedback alarm
**Type:** warning · **HA:** `Pompterugmelding P0 alarm`

The feedback signal of circulation pump P0 is not right. Itho calls this F28. The heat pump keeps working.

- Check the signal cable and the plug of the pump.
- Replace the pump if needed.
:::

### Itho codes that OpenAmber does not use

The Itho manual lists more codes. The indoor and outdoor units do not pass these on as a code over Modbus, so OpenAmber cannot show them. For some of them OpenAmber has its own message or a message without a code:

| Itho code | In OpenAmber |
|---|---|
| F11, F12 (evaporating pressure too low, condensing pressure too high) | No own message. The outdoor unit reports pressure problems with P05, P06 or P13. |
| F25 (PCB communication fault) | TO05 and `Communicatie-failsafe binnenunit` |
| F27 (control module EEPROM) | `EEPROM-fout binnenunit` |
| F28 (pump P0 feedback) | `Pompterugmelding P0 alarm` |
| F29 (mixing valve) | No own message. A mixing valve that does not control properly can cause TO11. |
| S02, S03, S10 (flow rate, flow switch) | TO01, TO03 and TO09 |
| S04, S05 (communication) | TO05 |
| S01, S06, S11 (frost protection when cooling) | No own message. See [Cooling](./settings-cooling/general.md). |
| S07 (supply above 57 °C) | TO11 monitors the maximum supply temperature per zone. |
| S08, S09 (supply too low during defrost) | No own message. |
| S13 (four-way valve) | No own message. |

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
