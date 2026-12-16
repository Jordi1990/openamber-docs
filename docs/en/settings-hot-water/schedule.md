---
title: Schedule
---

# Schedule

On the display: **Settings › Hot water › Schedule**

![Settings › Hot water › Schedule](/images/instellingen/en/dhw_schema.jpg)

The weekly schedule limits hot water heating to specific times and days, for example to make the most of your own solar panels or cheap off-peak rates.

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Hot water schedule** | On / Off | Off | `Tapwater schema actief` | Turns schedule control on. When off, the tank may charge at any time of day as soon as the temperature drops below `setpoint - restart delta`. |
| **Mon to Sun** | On / Off | Off (per day) | `Tapwater schema Maandag` to `Tapwater schema Zondag` | On which days the tank may charge within the time window. On a day that is off, the tank does not charge at all while the schedule is on. **Note:** all days are off by default. Turn the days on before you enable the schedule, otherwise no more hot water is made. |
| **Start time** | 00:00 to 23:30 (step 30 min) | 10:00 | `Tapwater starttijd` | Start of the allowed charging window (e.g. 10:00 when the solar panels start producing). |
| **End time** | 00:00 to 23:30 (step 30 min) | 17:00 | `Tapwater eindtijd` | End of the charging window. Windows that run past midnight are fully supported (e.g. 22:00 to 06:00). |
