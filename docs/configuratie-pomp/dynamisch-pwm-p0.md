---
title: Dynamisch PWM P0
---

# Dynamisch PWM P0

Op het display: **Instellingen › Pomp › Dynamisch PWM P0**

<div class="screen-grid">

![Instellingen › Pomp › Dynamisch PWM P0](/images/instellingen/nl/pump_p0_pid.jpg)
![Instellingen › Pomp › Dynamisch PWM P0 › Regeling](/images/instellingen/nl/pump_p0_pid_limieten.jpg)
![Instellingen › Pomp › Dynamisch PWM P0 › PID-parameters](/images/instellingen/nl/pump_p0_pid_params.jpg)

</div>

Dynamische PWM-modulatie past het toerental van circulatiepomp P0 continu aan via een PID-regelaar om een constant temperatuurverschil (delta-T) tussen aanvoer en retour te handhaven.

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Pomp P0 Dynamisch PWM (Verwarmen)** | Aan / Uit | Uit | `Pomp P0 PID regeling` | Schakelt de automatische PID-toerentalregeling van pomp P0 tijdens verwarmen in. |
| **Gewenste delta-T** | 2.0 t/m 10.0 °C (stap 0.1) | 3.0 °C | `Pomp P0 PID gewenste delta-T` | Gewenst temperatuurverschil tussen cv-aanvoer en retour (Tuo - Tui) tijdens verwarmen (typisch 3.0 tot 5.0 °C voor vloerverwarming). |
| **Minimale pompsnelheid** | 20 t/m 100% (stap 1) | 70% | `Pomp P0 PID minimum PWM` | Ondergrens voor het PWM-stuursignaal naar de pomp om te garanderen dat altijd aan het minimum debiet van de buitenunit wordt voldaan. |
| **Maximale pomp snelheid** | 20 t/m 100% (stap 1) | 100% | `Pomp P0 PID maximum PWM` | Bovengrens voor de pomp tijdens dynamische modulatie. |
| **Pompsnelheid ontdooien** | 20 t/m 100% (stap 1) | 100% | `Pomp P0 PID defrost PWM` | Pompsnelheid tijdens een actieve ontdooicyclus. **Belangrijk:** altijd op 100% laten staan om maximale warmte uit de cv-installatie naar de verdamper te voeren. |
| **PID P (Kp)** | 0.00 t/m 1.00 (stap 0.01) | 0.12 | `Pomp P0 PID Kp` | Proportionele versterking: regelt snel meer pompdebiet bij een stijgende delta-T. |
| **PID I (Ki)** | 0.0000 t/m 0.0100 (stap 0.0001) | 0.0015 | `Pomp P0 PID Ki` | Integrale factor: elimineert aanhoudende kleine delta-T-afwijkingen zonder dat de pomp gaat jagen. |
| **PID D (Kd)** | 0.00 t/m 2.00 (stap 0.01) | 0.00 | `Pomp P0 PID Kd` | Differentiële demping: stabiliseert bij plotselinge stromings- of temperatuurschommelingen. |
