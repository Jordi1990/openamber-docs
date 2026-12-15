---
title: Contributing & support
---

# Contributing and support

OpenAmber is a community project. Help is always welcome, also if you don't write code.

## Asking for help or reporting a bug

- First search [Troubleshooting & FAQ](./troubleshooting.html).
- Report a bug or ask a question in the [firmware issues](https://github.com/Jordi1990/openamber/issues). Mention your firmware version, your board and what you see; logs or a screenshot help a lot.
- If something in this documentation is wrong, change it directly (see below) or report it in the firmware issues.

## How you can help

- **Testing**: set the update channel to [Beta](./installatie/firmware-flashen.html#updating-and-update-channel) and report what you run into. New features land in the beta first.
- **Turn on analytics**: with [Send analytics](./configuratie-algemeen.html#category-analytics) you share anonymous measurements. They help improve the control (such as defrost) for all Amber models. You can see your own device on the [dashboard](https://openamber.nl/devices).
- **Improve the documentation**: below every page is the link *Edit this page on GitHub*.
- **Code**: pull requests are welcome on [GitHub](https://github.com/Jordi1990/openamber). The firmware is ESPHome YAML with C++ controllers in `src/openamber`.

## Running the documentation locally

This site is built with VuePress. With Node.js 18 or newer:

```bash
git clone https://github.com/Jordi1990/openamber-docs.git
cd openamber-docs
npm install
npm run docs:dev
```

Then open `http://localhost:8080`. The English pages are in `docs/en/`, the German pages in `docs/de/`.

## License

OpenAmber is open source under the [GNU GPL v3](https://github.com/Jordi1990/openamber/blob/main/LICENSE).
