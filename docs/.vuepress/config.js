import { defaultTheme } from '@vuepress/theme-default'
import { defineUserConfig } from 'vuepress'
import { viteBundler } from '@vuepress/bundler-vite'
import { getDirname, path } from 'vuepress/utils'

const __dirname = getDirname(import.meta.url)

// The default VuePress slugify, but with ß written as ss, so German headings
// get plain ASCII anchors (umlauts already lose their dots in the default).
const slugify = (str) =>
  str
    .replace(/ß/g, 'ss')
    .normalize('NFKD')
    .replace(/[\u0300-\u036F]/g, '')
    .replace(/[\u0000-\u001f]/g, '')
    .replace(/[\s~`!@#$%^&*()\-_+=[\]{}|\\;:"'“”‘’<>,.?/]+/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/^(\d)/, '_$1')
    .toLowerCase()

export default defineUserConfig({
  base: '/',

  locales: {
    '/': {
      lang: 'nl-NL',
      title: 'OpenAmber',
      description: 'OpenAmber vervangt de WinCE-controller van je Itho Daalderop Amber-warmtepomp door een ESP32 op basis van ESPHome. Volledige controle over je warmtepomp, met Home Assistant, slim ontdooien en energiemanagement via EEBUS en SG Ready.',
    },
    '/en/': {
      lang: 'en-US',
      title: 'OpenAmber',
      description: 'OpenAmber replaces the WinCE controller of your Itho Daalderop Amber heat pump with an ESP32 running ESPHome. Full control of your heat pump, with Home Assistant, smart defrost and energy management through EEBUS and SG Ready.',
    },
    '/de/': {
      lang: 'de-DE',
      title: 'OpenAmber',
      description: 'OpenAmber ersetzt den WinCE-Controller deiner Itho Daalderop Amber-Wärmepumpe durch einen ESP32 mit ESPHome. Volle Kontrolle über deine Wärmepumpe, mit Home Assistant, intelligentem Abtauen und Energiemanagement über EEBUS und SG Ready.',
    },
  },

  theme: defaultTheme({
    // Gebruik het lokale logo in de public map
    logo: '/images/icon.png',

    repo: 'Jordi1990/openamber-docs',
    docsRepo: 'https://github.com/Jordi1990/openamber-docs',
    docsBranch: 'main',
    docsDir: 'docs',
    editLink: true,

    locales: {
      '/': {
        selectLanguageName: 'Nederlands',
        selectLanguageText: 'Taal',
        selectLanguageAriaLabel: 'Kies een taal',
        editLinkText: 'Bewerk deze pagina op GitHub',
        lastUpdatedText: 'Laatst bijgewerkt',
        contributorsText: 'Bijdragers',
        prev: 'Vorige',
        next: 'Volgende',
        backToHome: 'Terug naar home',
        notFound: ['Deze pagina bestaat niet.'],
        navbar: [
          { text: 'Home', link: '/' },
          { text: 'Wat is OpenAmber?', link: '/wat-is-openamber.html' },
          { text: 'Aan de slag', link: '/aan-de-slag.html' },
          { text: 'Installatie', link: '/installatie.html' },
          { text: 'Configuratie', link: '/configuratie.html' },
          { text: 'Home Assistant', link: '/home-assistant.html' },
          {
            text: 'Meer',
            children: [
              { text: 'Hardware', link: '/hardware.html' },
              { text: 'Ontdooien (defrost)', link: '/defrost.html' },
              { text: 'Vermogen en rendement', link: '/vermogen-en-rendement.html' },
              { text: 'Problemen & FAQ', link: '/troubleshooting.html' },
              { text: 'API-referentie (Modbus)', link: '/api.html' },
              { text: 'Bijdragen & Support', link: '/contributing.html' },
            ],
          },
        ],

        sidebar: {
          '/': [
            { text: 'Wat is OpenAmber?', link: '/wat-is-openamber.html' },
            {
              text: 'Aan de slag',
              link: '/aan-de-slag.html',
              children: [
                '/benodigdheden.html',
                {
                  text: 'Hardware',
                  link: '/hardware.html',
                  children: ['/waveshare-5-inch.html', '/leejoow.html'],
                },
              ],
            },
            {
              text: 'Installatie',
              link: '/installatie.html',
              children: [
                '/installatie/firmware-flashen.html',
                '/installatie/hardware-aansluiten.html',
                '/installatie/eerste-opstart.html',
                '/installatie/basiscontrole.html',
                '/installatie/verwarmen.html',
                '/installatie/tapwater.html',
                '/installatie/koelen.html',
                '/installatie/smartgrid.html',
                '/installatie/controle-na-eerste-week.html',
              ],
            },
            {
              text: 'Configuratie & instellingen',
              link: '/configuratie.html',
              children: [
                '/configuratie-algemeen.html',
                '/configuratie-thermostaat.html',
                '/configuratie-pomp.html',
                '/configuratie-verwarmen.html',
                '/configuratie-koelen.html',
                '/configuratie-tapwater.html',
                '/configuratie-bijverwarmen.html',
                '/configuratie-smartgrid.html',
                '/configuratie-geavanceerd.html',
                '/onderhoud.html',
              ],
            },
            {
              text: 'Achtergrond',
              children: ['/defrost.html', '/vermogen-en-rendement.html'],
            },
            { text: 'Integratie met Home Assistant', link: '/home-assistant.html' },
            { text: 'Problemen & FAQ', link: '/troubleshooting.html' },
            { text: 'API-referentie (Modbus)', link: '/api.html' },
            { text: 'Bijdragen & Support', link: '/contributing.html' },
          ],
        },
      },

      '/en/': {
        selectLanguageName: 'English',
        selectLanguageText: 'Language',
        selectLanguageAriaLabel: 'Select language',
        editLinkText: 'Edit this page on GitHub',
        lastUpdatedText: 'Last updated',
        contributorsText: 'Contributors',
        prev: 'Previous',
        next: 'Next',
        backToHome: 'Back to home',
        notFound: ['This page does not exist.'],
        navbar: [
          { text: 'Home', link: '/en/' },
          { text: 'What is OpenAmber?', link: '/en/what-is-openamber.html' },
          { text: 'Getting started', link: '/en/getting-started.html' },
          { text: 'Installation', link: '/en/installation.html' },
          { text: 'Configuration', link: '/en/configuration.html' },
          { text: 'Home Assistant', link: '/en/home-assistant.html' },
          {
            text: 'More',
            children: [
              { text: 'Hardware', link: '/en/hardware.html' },
              { text: 'Defrost', link: '/en/defrost.html' },
              { text: 'Power and efficiency', link: '/en/power-and-efficiency.html' },
              { text: 'Troubleshooting & FAQ', link: '/en/troubleshooting.html' },
              { text: 'API reference (Modbus)', link: '/en/api.html' },
              { text: 'Contributing & support', link: '/en/contributing.html' },
            ],
          },
        ],
        sidebar: [
          { text: 'What is OpenAmber?', link: '/en/what-is-openamber.html' },
          {
            text: 'Getting started',
            link: '/en/getting-started.html',
            children: [
              '/en/what-you-need.html',
              {
                text: 'Hardware',
                link: '/en/hardware.html',
                children: ['/en/waveshare-5-inch.html', '/en/amber-control-module.html'],
              },
            ],
          },
          {
            text: 'Installation',
            link: '/en/installation.html',
            children: [
              '/en/installation/flash-firmware.html',
              '/en/installation/connect-hardware.html',
              '/en/installation/first-start.html',
              '/en/installation/basic-check.html',
              '/en/installation/heating.html',
              '/en/installation/hot-water.html',
              '/en/installation/cooling.html',
              '/en/installation/energy-management.html',
              '/en/installation/check-after-first-week.html',
            ],
          },
          {
            text: 'Configuration & settings',
            link: '/en/configuration.html',
            children: [
              '/en/settings-general.html',
              '/en/settings-thermostat.html',
              '/en/settings-pump.html',
              '/en/settings-heating.html',
              '/en/settings-cooling.html',
              '/en/settings-hot-water.html',
              '/en/settings-auxiliary-heating.html',
              '/en/settings-energy-management.html',
              '/en/settings-advanced.html',
              '/en/maintenance.html',
            ],
          },
          {
            text: 'Background',
            children: ['/en/defrost.html', '/en/power-and-efficiency.html'],
          },
          { text: 'Home Assistant integration', link: '/en/home-assistant.html' },
          { text: 'Troubleshooting & FAQ', link: '/en/troubleshooting.html' },
          { text: 'API reference (Modbus)', link: '/en/api.html' },
          { text: 'Contributing & support', link: '/en/contributing.html' },
        ],
      },

      '/de/': {
        selectLanguageName: 'Deutsch',
        selectLanguageText: 'Sprache',
        selectLanguageAriaLabel: 'Sprache wählen',
        editLinkText: 'Diese Seite auf GitHub bearbeiten',
        lastUpdatedText: 'Zuletzt aktualisiert',
        contributorsText: 'Mitwirkende',
        prev: 'Zurück',
        next: 'Weiter',
        backToHome: 'Zurück zur Startseite',
        notFound: ['Diese Seite existiert nicht.'],
        navbar: [
          { text: 'Start', link: '/de/' },
          { text: 'Was ist OpenAmber?', link: '/de/was-ist-openamber.html' },
          { text: 'Erste Schritte', link: '/de/erste-schritte.html' },
          { text: 'Installation', link: '/de/installation.html' },
          { text: 'Konfiguration', link: '/de/konfiguration.html' },
          { text: 'Home Assistant', link: '/de/home-assistant.html' },
          {
            text: 'Mehr',
            children: [
              { text: 'Hardware', link: '/de/hardware.html' },
              { text: 'Abtauen (Defrost)', link: '/de/abtauen.html' },
              { text: 'Leistung und Effizienz', link: '/de/leistung-und-effizienz.html' },
              { text: 'Probleme & FAQ', link: '/de/fehlerbehebung.html' },
              { text: 'API-Referenz (Modbus)', link: '/de/api.html' },
              { text: 'Mitwirken & Support', link: '/de/mitwirken.html' },
            ],
          },
        ],
        sidebar: [
          { text: 'Was ist OpenAmber?', link: '/de/was-ist-openamber.html' },
          {
            text: 'Erste Schritte',
            link: '/de/erste-schritte.html',
            children: [
              '/de/was-du-brauchst.html',
              {
                text: 'Hardware',
                link: '/de/hardware.html',
                children: ['/de/waveshare-5-zoll.html', '/de/amber-control-module.html'],
              },
            ],
          },
          {
            text: 'Installation',
            link: '/de/installation.html',
            children: [
              '/de/installation/firmware-flashen.html',
              '/de/installation/hardware-anschliessen.html',
              '/de/installation/erster-start.html',
              '/de/installation/grundpruefung.html',
              '/de/installation/heizen.html',
              '/de/installation/warmwasser.html',
              '/de/installation/kuehlen.html',
              '/de/installation/energiemanagement.html',
              '/de/installation/pruefung-nach-erster-woche.html',
            ],
          },
          {
            text: 'Konfiguration & Einstellungen',
            link: '/de/konfiguration.html',
            children: [
              '/de/einstellungen-allgemein.html',
              '/de/einstellungen-thermostat.html',
              '/de/einstellungen-pumpe.html',
              '/de/einstellungen-heizen.html',
              '/de/einstellungen-kuehlen.html',
              '/de/einstellungen-warmwasser.html',
              '/de/einstellungen-zusatzheizung.html',
              '/de/einstellungen-energiemanagement.html',
              '/de/einstellungen-erweitert.html',
              '/de/wartung.html',
            ],
          },
          {
            text: 'Hintergrund',
            children: ['/de/abtauen.html', '/de/leistung-und-effizienz.html'],
          },
          { text: 'Home-Assistant-Integration', link: '/de/home-assistant.html' },
          { text: 'Probleme & FAQ', link: '/de/fehlerbehebung.html' },
          { text: 'API-Referenz (Modbus)', link: '/de/api.html' },
          { text: 'Mitwirken & Support', link: '/de/mitwirken.html' },
        ],
      },
    },
  }),

  // Language switch that knows the page slugs of each language.
  alias: {
    '@theme/useNavbarSelectLanguage': path.resolve(__dirname, './useNavbarSelectLanguage.js'),
  },

  markdown: {
    anchor: { slugify },
    headers: { slugify },
    toc: { slugify },
  },

  bundler: viteBundler(),
})
