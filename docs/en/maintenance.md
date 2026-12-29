---
title: Maintenance
---

# Maintenance: stopping, maintenance mode, deaeration and flow calibration

For work on the installation, OpenAmber has a set of functions that belong together: a controlled stop of the heat pump, maintenance mode, and the routines that only run in maintenance mode (deaeration and flow calibration).


The order is always:

1. **Controlled stop**: the heat pump stops cleanly and goes to standby.
2. **Maintenance mode on**: only possible in standby.
3. Run the routine or do the manual work.
4. **Maintenance mode off**: the heat pump then stays stopped.
5. **Resume**: control starts again.

## Controlled stop and resume

On the display, tap **System** in the navigation bar, then the tile **Stop heat pump**, and confirm with **Stop first**. OpenAmber then stops the compressor with the normal run-down, waits until everything is still and goes to standby. The tile then changes to **Resume heat pump**.

| Function | Home Assistant entity | Description |
| :-- | :-- | :-- |
| **Controlled stop** | `Gecontroleerd stoppen` | Stops the heat pump cleanly and puts it in standby. |
| **Resume after controlled stop** | `Hervatten na gecontroleerd stoppen` | Starts control again. Only works once the heat pump has fully stopped, and not while maintenance mode is on: turn that off first. |

::: warning No frost protection during a stop
During a controlled stop no frost protection runs. A forgotten stop therefore resumes by itself after **30 minutes**, unless maintenance mode is on.
:::

## Maintenance mode

In maintenance mode OpenAmber no longer controls anything by itself. You can then operate relays, pumps, the 3-way valve and the outdoor unit by hand, and start the routines below. On the display you turn it on under **Service** (navigation bar) **> General > Maintenance mode**.

| Setting | Options | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Maintenance mode** | On / Off | Off | `Onderhoudsmodus` | Only turns on when the heat pump has been stopped in a controlled way (standby); otherwise OpenAmber refuses and the switch jumps back. Always off after a restart. Disabled by default in Home Assistant (`disabled_by_default`). |

When you turn maintenance mode off, the heat pump stays stopped. Then resume it with **Resume heat pump** or *Hervatten na gecontroleerd stoppen*.

## Deaeration

After filling or topping up the installation there is often air in the system. The deaeration routine runs the circulation pump alternately at high and low speed, so the air comes loose and moves to the air vents. Start it on the display under **Service > Maintenance > Deaeration**.

| Routine | Duration | What happens |
| :-- | :-- | :-- |
| **Short** | approx. 10 min | Per circuit 3 cycles of 1 minute at 100 % and 30 seconds at 30 % pump speed. |
| **Extended** | approx. 31 min | Per circuit 5 cycles of 2 minutes at 100 % and 1 minute at 30 % pump speed. |

The heating circuit (heating/cooling) is deaerated first. If a hot water tank is present, OpenAmber then switches the 3-way valve and repeats the cycles for the hot water circuit. The zone pumps P1 and P2 only run in the heating circuit, so no hot tap water gets into the underfloor heating.

| Function | Home Assistant entity | Description |
| :-- | :-- | :-- |
| **Deaeration short** | `Ontluchting kort` | Starts or stops the short routine. Only in maintenance mode. Disabled by default in Home Assistant. |
| **Deaeration extended** | `Ontluchting uitgebreid` | Starts or stops the extended routine. Only in maintenance mode. Disabled by default in Home Assistant. |

## Flow calibration

Without a flow sensor OpenAmber can still determine the flow. Flow calibration measures the flow at a number of pump levels, using the internal backup heater as a known heat source. The result is a pump curve that you can then choose as [Flow source](./settings-general/options.html#choosing-the-flow-source) (`Pump curve (flow calibration)`).

Start the calibration on the display under **Service > Maintenance > Flow calibration > Start**. The display shows the remaining time and, when done, the **Last result**.

How it works:

1. The compressor stays off. The pump first runs for a few minutes to mix the water.
2. **Minimum pump level:** OpenAmber raises the pump level from 40 % in steps of 5 % until the flow switch reports flow (at most 70 %). That value plus 5 % (at least 20 %) becomes the new **Minimum pump speed** of pump P0 (*Pomp P0 PID minimum PWM*), so the pump no longer starts without flow.
3. **Pump only:** at five pump levels (100, 85, 70, 55 and 40 %) OpenAmber measures the temperature difference between Tuo and Tui. That is the sensor offset without heating.
4. **With element:** the same five pump levels with the backup heater on. The element sits between Tui and Tuo. The flow per pump level follows from the extra temperature rise and the element's power.
5. The element turns off and the pump runs on for a while to carry away the heat.

Count on a little over half an hour. The calibration stops by itself if the supply temperature Tuo goes above 55 °C, and a pump level is skipped if the temperature difference is too small (flow too high to measure). If the calibration fails or stops, the reason is shown under **Last result**. The results are saved to memory right away and are kept after a restart.

::: tip Tips for a good measurement
- Run the calibration once the installation is well deaerated.
- Make sure the underfloor heating or radiators are open, as in normal operation. The measured flow applies to the position of the valves and zones during the measurement.
- The calibration uses the internal backup heater. Without a working element it cannot measure.
:::

### Pump curve on the display

After a successful calibration the display draws the pump curve on the right of the screen, under **Last result**: the flow in L/min against the pump level (PWM) of pump P0. Above the chart are the minimum pump level that was found and the new *Pomp P0 PID minimum PWM*.

![Service › Maintenance › Flow calibration with pump curve](/images/instellingen/en/service_flowkalibratie.jpg)

- **Dots:** the measured flow per pump level, with the value in L/min above it. A skipped pump level has no dot.
- **Dark line:** the flow that the flow source `Pump curve (flow calibration)` uses. It runs straight between two measured pump levels, and above the highest measured level the flow stays the same.
- **Light line:** the part between the minimum pump level and the lowest measured level. Nothing was measured there, so the flow is extended along the two lowest points.
- **Orange dashed line:** the minimum pump level at which the flow switch reported flow.

Without a stored calibration the chart is hidden.

:::: details The formula behind flow calibration

The backup heater turns a known power into heat, and all of that heat goes into the water flowing past the element. The more water passes per minute, the less it warms up. That gives the flow:

```
              P
Q = ─────────────────────
      ρ · c · ΔT / 60000
```

| Symbol | Meaning | Value |
| :-- | :-- | :-- |
| **Q** | Flow | in l/min |
| **P** | Power of the backup heater | 2600 W (fixed value in the firmware) |
| **ρ** | Density of water | 998 kg/m³ |
| **c** | Specific heat of water | 4190 J/(kg·K) |
| **ΔT** | Temperature rise from the element | in K |
| **60000** | Conversion from m³/s to l/min | |

Together, `ρ · c / 60000` give a constant of about **69.7 W per (l/min · K)**. That is the same constant OpenAmber uses for thermal power. The formula then becomes:

```
Q = 2600 / (69.7 · ΔT)
```

The temperature rise ΔT is the difference between the two measurements per pump level. That cancels the offset between the Tuo and Tui sensors, together with the small amount of heat the water already gains or loses without the element:

```
ΔT = (Tuo − Tui with element on) − (Tuo − Tui with pump only)
```

**Example:** with the element on, Tuo − Tui is 3.9 K, with the pump only 0.1 K. Then ΔT = 3.8 K and the flow Q = 2600 / (69.7 × 3.8) ≈ **9.8 l/min**.

If ΔT is less than 0.3 K, the flow is too high to measure reliably and OpenAmber skips that pump level. That is why the calibration sometimes gets no value at a high pump level.

**Between pump levels:** in operation OpenAmber uses the current pump PWM. Between two measured pump levels it interpolates linearly. Above the highest measured level, the flow of that level applies. Below the lowest measured level, OpenAmber extrapolates along the two lowest levels.

::: tip Accuracy
The element power is a fixed value of 2600 W. The real power depends on the mains voltage: at a lower voltage the element delivers less, and the calibration then estimates the flow a little too high. At 220 V instead of 230 V that is about 9 %.
:::

::::
