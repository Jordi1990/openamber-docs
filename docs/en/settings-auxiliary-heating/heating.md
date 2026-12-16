---
title: Heating
---

# Heating

On the display: **Settings › Auxiliary heating › Heating**

![Settings › Auxiliary heating › Heating](/images/instellingen/en/bijverwarmen_verwarmen.jpg)

| Setting | Options / range | Default | Home Assistant entity | Description |
| :-- | :-- | :-- | :-- | :-- |
| **Backup degree-minute threshold** | 0 to 600 °C·min (step 5) | 40 °C·min | `Backup element graadminuten` | Degree-minute threshold for switching on the backup heater during space heating. As soon as the cumulative shortfall between setpoint and actual water temperature exceeds this threshold, the backup switches on. A higher value saves electricity; a lower value gives comfort sooner. |
| **Backup element stop delta** | 0.0 to 10.0 °C (step 0.1) | 2.0 °C | `Backup element stop delta` | Temperature margin at which the backup heater switches off again: both the measured supply temperature and the one predicted from the heating rate must reach `setpoint + delta`. At 0.0 the element switches off as soon as the setpoint is (predicted to be) reached. A larger margin gives more heat buffer and fewer switching cycles, but uses more electricity. Available in the beta ([beta channel](../installation/flash-firmware.html#updating-and-update-channel)). |
| **Block backup element above outside temperature** | -10 to 30 °C (step 1) | 30 °C | `Backup element blokkeren boven buitentemperatuur` | Above this outside temperature (average Ta over the last hour) the degree minutes do not switch on the backup heater during heating. This keeps the element from stepping in during mild weather, for example after a night setback. The default (30 °C, the maximum) never blocks in practice, so nothing changes until you lower it. Without a valid average, nothing is blocked. |
