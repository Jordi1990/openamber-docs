---
home: true
title: OpenAmber
heroImage: /images/logo-512x512.png
tagline: A modern, open controller for your Itho Daalderop Amber heat pump. OpenAmber replaces the WinCE controller with an ESP32 with touchscreen, Home Assistant integration and smart energy control.
actions:
  - text: What is OpenAmber?
    link: /en/wat-is-openamber.html
    type: primary

  - text: Getting started
    link: /en/aan-de-slag.html
    type: primary

  - text: Dashboard
    link: https://openamber.nl/devices
    type: secondary

features:
  - title: ⚙️ Modern controller
    details: OpenAmber replaces the outdated WinCE controller with an ESP32 running ESPHome, with a 5-inch touchscreen in the original control module.
  - title: 🏠 Integration
    details: Direct integration with Home Assistant. All settings and measurements are available there too, so you can monitor and automate them.
  - title: ⚡ Energy management and SmartGrid
    details: Ready for smart control via EEBUS and SG Ready. An energy management system or your own automation can let the heat pump buffer heat on surplus solar or cheap power, and throttle it when the grid is full.
  - title: 📈 Wider modulation range
    details: A wider compressor frequency range for more stable modulation, more comfort and better part-load efficiency.
  - title: 📊 PID compressor modulation
    details: Advanced compressor modulation based on a PID controller for optimal efficiency.
  - title: ❄️ Smart defrost
    details: A new defrost algorithm decides when the outdoor unit defrosts, so it defrosts needlessly less often. With an optional external humidity sensor it calculates how much ice grows on the coil.

footer: OpenAmber is open source under the GNU GPL v3 licence · <a href="https://github.com/Jordi1990/openamber">GitHub</a>
footerHtml: true
---

## How to get started with OpenAmber

<div class="start-steps">
  <a class="start-step" href="./wat-is-openamber.html">
    <span class="start-step-nr">1</span>
    <h3>What is it?</h3>
    <p>What OpenAmber does, which heat pumps it is for and what you get.</p>
  </a>
  <a class="start-step" href="./benodigdheden.html">
    <span class="start-step-nr">2</span>
    <h3>What do I buy?</h3>
    <p>Choose your board and see which parts and optional sensors you need.</p>
  </a>
  <a class="start-step" href="../installatie.html">
    <span class="start-step-nr">3</span>
    <h3>Install</h3>
    <p>Flash the firmware, connect the board in the control module and start it up (in Dutch for now).</p>
  </a>
  <a class="start-step" href="../configuratie.html">
    <span class="start-step-nr">4</span>
    <h3>Configure</h3>
    <p>Set up heating, hot water and the options that fit your installation (in Dutch for now).</p>
  </a>
</div>

![OpenAmber home screen](/images/home.jpg)
