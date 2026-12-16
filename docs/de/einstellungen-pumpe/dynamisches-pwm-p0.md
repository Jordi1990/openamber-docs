---
title: Dynamisches PWM P0
---

# Dynamisches PWM P0

Am Display: **Einstellungen › Pumpe › Dynamisches PWM P0**

<div class="screen-grid">

![Einstellungen › Pumpe › Dynamisches PWM P0](/images/instellingen/de/pump_p0_pid.jpg)
![Einstellungen › Pumpe › Dynamisches PWM P0 › Regelung](/images/instellingen/de/pump_p0_pid_limieten.jpg)
![Einstellungen › Pumpe › Dynamisches PWM P0 › PID-Parameter](/images/instellingen/de/pump_p0_pid_params.jpg)

</div>

Die dynamische PWM-Modulation passt die Drehzahl der Umwälzpumpe P0 laufend über einen PID-Regler an, um eine konstante Temperaturdifferenz (Delta-T) zwischen Vor- und Rücklauf zu halten.

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Pumpe P0 dynamisches PWM (Heizen)** | Ein / Aus | Aus | `Pomp P0 PID regeling` | Schaltet die automatische PID-Drehzahlregelung von Pumpe P0 beim Heizen ein. |
| **Gewünschtes Delta-T** | 2,0 bis 10,0 °C (Schritt 0,1) | 3,0 °C | `Pomp P0 PID gewenste delta-T` | Gewünschte Temperaturdifferenz zwischen Vor- und Rücklauf (Tuo - Tui) beim Heizen (typisch 3,0 bis 5,0 °C bei Fußbodenheizung). |
| **Minimale Pumpendrehzahl** | 20 bis 100 % (Schritt 1) | 70 % | `Pomp P0 PID minimum PWM` | Untergrenze des PWM-Signals zur Pumpe, damit der Mindestdurchfluss der Außeneinheit immer erreicht wird. |
| **Maximale Pumpendrehzahl** | 20 bis 100 % (Schritt 1) | 100 % | `Pomp P0 PID maximum PWM` | Obergrenze der Pumpe bei dynamischer Modulation. |
| **Pumpendrehzahl Abtauen** | 20 bis 100 % (Schritt 1) | 100 % | `Pomp P0 PID defrost PWM` | Pumpendrehzahl während eines aktiven Abtauzyklus. **Wichtig:** immer auf 100 % lassen, um möglichst viel Wärme aus der Heizungsanlage zum Verdampfer zu bringen. |
| **PID P (Kp)** | 0,00 bis 1,00 (Schritt 0,01) | 0,12 | `Pomp P0 PID Kp` | Proportionalverstärkung: erhöht schnell den Pumpendurchfluss bei steigendem Delta-T. |
| **PID I (Ki)** | 0,0000 bis 0,0100 (Schritt 0,0001) | 0,0015 | `Pomp P0 PID Ki` | Integralanteil: beseitigt bleibende kleine Delta-T-Abweichungen, ohne dass die Pumpe pendelt. |
| **PID D (Kd)** | 0,00 bis 2,00 (Schritt 0,01) | 0,00 | `Pomp P0 PID Kd` | Differentialdämpfung: stabilisiert bei plötzlichen Durchfluss- oder Temperaturschwankungen. |
