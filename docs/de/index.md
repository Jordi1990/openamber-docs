---
home: true
title: OpenAmber
heroImage: /images/logo-512x512.png
tagline: Eine moderne, offene Steuerung für deine Itho Daalderop Amber-Wärmepumpe. OpenAmber ersetzt den WinCE-Controller durch einen ESP32 mit Touchscreen, Home-Assistant-Anbindung und intelligenter Energiesteuerung.
actions:
  - text: Was ist OpenAmber?
    link: /de/wat-is-openamber.html
    type: primary

  - text: Erste Schritte
    link: /de/aan-de-slag.html
    type: primary

  - text: Dashboard
    link: https://openamber.nl/devices
    type: secondary

features:
  - title: ⚙️ Moderner Controller
    details: OpenAmber ersetzt den veralteten WinCE-Controller durch einen ESP32 mit ESPHome, mit einem 5-Zoll-Touchscreen im originalen Regelmodul.
  - title: 🏠 Integration
    details: Direkte Integration mit Home Assistant. Alle Einstellungen und Messwerte sind dort ebenfalls verfügbar, sodass du sie verfolgen und automatisieren kannst.
  - title: ⚡ Energiemanagement und SmartGrid
    details: Bereit für intelligente Steuerung über EEBUS und SG Ready. Ein Energiemanagementsystem oder deine eigene Automatisierung kann die Wärmepumpe bei Solarüberschuss oder günstigem Strom Wärme puffern lassen und sie drosseln, wenn das Netz voll ist.
  - title: 📈 Größerer Modulationsbereich
    details: Ein breiterer Frequenzbereich des Verdichters für stabilere Modulation, mehr Komfort und bessere Effizienz im Teillastbetrieb.
  - title: 📊 PID-Verdichtermodulation
    details: Fortschrittliche Verdichtermodulation mit einem PID-Regler für optimale Effizienz.
  - title: ❄️ Intelligentes Abtauen
    details: Ein neuer Abtau-Algorithmus entscheidet, wann die Außeneinheit abtaut, sodass seltener unnötig abgetaut wird. Mit einem optionalen externen Feuchtesensor berechnet er, wie viel Eis auf dem Verdampfer wächst.

footer: OpenAmber ist Open Source unter der GNU-GPL-v3-Lizenz · <a href="https://github.com/Jordi1990/openamber">GitHub</a>
footerHtml: true
---

## So startest du mit OpenAmber

<div class="start-steps">
  <a class="start-step" href="./wat-is-openamber.html">
    <span class="start-step-nr">1</span>
    <h3>Was ist das?</h3>
    <p>Was OpenAmber macht, für welche Wärmepumpen es gedacht ist und was es dir bringt.</p>
  </a>
  <a class="start-step" href="./benodigdheden.html">
    <span class="start-step-nr">2</span>
    <h3>Was brauche ich?</h3>
    <p>Wähle dein Board und sieh, welche Teile und optionalen Sensoren du brauchst.</p>
  </a>
  <a class="start-step" href="../installatie.html">
    <span class="start-step-nr">3</span>
    <h3>Installieren</h3>
    <p>Firmware flashen, das Board im Regelmodul anschließen und starten (vorerst auf Niederländisch).</p>
  </a>
  <a class="start-step" href="../configuratie.html">
    <span class="start-step-nr">4</span>
    <h3>Konfigurieren</h3>
    <p>Heizen, Warmwasser und die Optionen für deine Anlage einstellen (vorerst auf Niederländisch).</p>
  </a>
</div>

![OpenAmber-Startbildschirm](/images/home.jpg)
