---
title: Hot water
---

# Hot water

The domestic hot water (DHW) settings control heating of the hot water tank. OpenAmber offers many options for efficient heating, schedules (e.g. for your own solar power), winter boost and automatic legionella prevention.

::: tip Recommended tuning order
1. Set a realistic base comfort (`setpoint` and `restart delta`).
2. Choose the base power and set the pump start mode to delta-T.
3. If you like, enable the schedule to charge during the day with solar power.
4. Set the winter temperature threshold and the winter power.
5. Enable and configure periodic legionella prevention.
:::

## Category: General

![Hot water general](/images/instellingen-tapwater-algemeen.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Setpoint (°C)** | 25 to 75 °C (step 1) | 55 °C | `Tapwater temperatuur setpoint` | Target temperature of the hot water tank. Guideline: 50 to 55 °C is a good compromise between hot water comfort and high heat pump efficiency (COP). |
| **Restart delta (°C)** | 5 to 25 °C (step 1) | 15 °C | `∆T herstart tapwater verwarmen` | How far the tank temperature must drop below the setpoint before the heat pump heats hot water again. With a setpoint of 55 °C and a delta of 15 °C, the tank only restarts at 40 °C. This prevents needless cycling. |
| **Base power** | Limited / Very low / Low / Medium / Raised / High / Maximum | Limited | `Tapwater basisvermogen` | Limits the compressor power during normal hot water charging. 'Limited' gives calm heating with lower discharge temperatures and maximum efficiency. |
| **Hot water pump start mode** | Supply warmer than tank (ΔT) / Together with compressor | Supply warmer than tank (ΔT) | `Tapwater pomp startmodus` | When the hot water charging pump starts. In delta-T mode the pump only starts once the supply is warmer than the tank, so the tank does not cool down while the compressor ramps up. |

---

## Category: Schedule

The weekly schedule limits hot water heating to specific times and days, for example to make the most of your own solar panels or cheap off-peak rates.

![Hot water schedule](/images/instellingen-tapwater-schema.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Hot water schedule** | On / Off | Off | `Tapwater schema actief` | Turns schedule control on. When off, the tank may charge at any time of day as soon as the temperature drops below `setpoint - restart delta`. |
| **Mon to Sun** | On / Off | Off (per day) | `Tapwater schema Maandag` to `Tapwater schema Zondag` | On which days the tank may charge within the time window. On a day that is off, the tank does not charge at all while the schedule is on. **Note:** all days are off by default. Turn the days on before you enable the schedule, otherwise no more hot water is made. |
| **Start time** | 00:00 to 23:30 (step 30 min) | 10:00 | `Tapwater starttijd` | Start of the allowed charging window (e.g. 10:00 when the solar panels start producing). |
| **End time** | 00:00 to 23:30 (step 30 min) | 17:00 | `Tapwater eindtijd` | End of the charging window. Windows that run past midnight are fully supported (e.g. 22:00 to 06:00). |

---

## Category: Winter

At low outside temperatures, heating hot water takes longer. Winter mode automatically switches to a higher compressor power below an adjustable outside temperature threshold.

![Hot water winter](/images/instellingen-tapwater-winter.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Winter power** | Medium / Raised / High / Maximum | Medium | `Tapwater wintervermogen` | Higher compressor power limit in winter mode, to keep the heating time reasonable in freezing weather. |
| **Winter temperature threshold** | -20 to 10 °C (step 1) | 5 °C | `Buitentemperatuur Tapwater winter vermogen` | Outside temperature below which winter mode for hot water becomes active. Change it in small steps and watch the heating time. |

---

## Category: Defrosting

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Defrost from DHW tank** | On / Off | Off | `Ontdooien via tapwatervat` | Runs a defrost during heating on water from the hot water tank instead of the heating circuit, when the heating supply is too cold to defrost effectively (Tuo ≤ 22.5 °C) and the tank is between 30 and 60 °C. The tank then supplies the heat for the defrost and cools down a little; the 3-way valve moves to the hot water position for this. After 90 s OpenAmber checks that the tank really delivers heat (Tui above the start value); if not, the defrost runs on the heating circuit after all, and the tank is only used again after a hot water cycle has heated it. Requires hot water to be enabled. Available in the beta ([beta channel](./installatie/firmware-flashen.html#updating-and-update-channel)). |

---

## Category: Legionella

![Hot water legionella](/images/instellingen-tapwater-legionella.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Legionella prevention** | On / Off | Off | `Legionellapreventie` | Turns on periodic thermal disinfection. Recommended for households with a hot water tank. |
| **Legionella interval (days)** | 7 to 60 days (step 1) | 7 d | `Legionellapreventie herhaling (dagen)` | Interval in days between automatic legionella disinfection runs. Weekly (7 days) by default. |
| **Legionella target temperature (°C)** | 55 to 65 °C (step 1) | 60 °C | `Legionellapreventie doeltemperatuur` | Target temperature during the legionella cycle. At least 60 °C according to hygiene guidelines. Can be reached with help of the backup heater if needed. |
