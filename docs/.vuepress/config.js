import { defaultTheme } from '@vuepress/theme-default'
import { defineUserConfig } from 'vuepress'
import { viteBundler } from '@vuepress/bundler-vite'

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
          { text: 'What is OpenAmber?', link: '/en/wat-is-openamber.html' },
          { text: 'Getting started', link: '/en/aan-de-slag.html' },
          { text: 'Installation', link: '/en/installatie.html' },
          { text: 'Configuration', link: '/en/configuratie.html' },
          { text: 'Home Assistant', link: '/en/home-assistant.html' },
          {
            text: 'More',
            children: [
              { text: 'Hardware', link: '/en/hardware.html' },
              { text: 'Defrost', link: '/en/defrost.html' },
              { text: 'Power and efficiency', link: '/en/vermogen-en-rendement.html' },
              { text: 'Troubleshooting & FAQ', link: '/en/troubleshooting.html' },
              { text: 'API reference (Modbus)', link: '/en/api.html' },
              { text: 'Contributing & support', link: '/en/contributing.html' },
            ],
          },
        ],
        sidebar: [
          { text: 'What is OpenAmber?', link: '/en/wat-is-openamber.html' },
          {
            text: 'Getting started',
            link: '/en/aan-de-slag.html',
            children: [
              '/en/benodigdheden.html',
              {
                text: 'Hardware',
                link: '/en/hardware.html',
                children: ['/en/waveshare-5-inch.html', '/en/leejoow.html'],
              },
            ],
          },
          {
            text: 'Installation',
            link: '/en/installatie.html',
            children: [
              '/en/installatie/firmware-flashen.html',
              '/en/installatie/hardware-aansluiten.html',
              '/en/installatie/eerste-opstart.html',
              '/en/installatie/basiscontrole.html',
              '/en/installatie/verwarmen.html',
              '/en/installatie/tapwater.html',
              '/en/installatie/koelen.html',
              '/en/installatie/smartgrid.html',
              '/en/installatie/controle-na-eerste-week.html',
            ],
          },
          {
            text: 'Configuration & settings',
            link: '/en/configuratie.html',
            children: [
              '/en/configuratie-algemeen.html',
              '/en/configuratie-thermostaat.html',
              '/en/configuratie-pomp.html',
              '/en/configuratie-verwarmen.html',
              '/en/configuratie-koelen.html',
              '/en/configuratie-tapwater.html',
              '/en/configuratie-bijverwarmen.html',
              '/en/configuratie-smartgrid.html',
              '/en/configuratie-geavanceerd.html',
              '/en/onderhoud.html',
            ],
          },
          {
            text: 'Background',
            children: ['/en/defrost.html', '/en/vermogen-en-rendement.html'],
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
          { text: 'Was ist OpenAmber?', link: '/de/wat-is-openamber.html' },
          { text: 'Erste Schritte', link: '/de/aan-de-slag.html' },
          { text: 'Installation', link: '/de/installatie.html' },
          { text: 'Konfiguration', link: '/de/configuratie.html' },
          { text: 'Home Assistant', link: '/de/home-assistant.html' },
          {
            text: 'Mehr',
            children: [
              { text: 'Hardware', link: '/de/hardware.html' },
              { text: 'Abtauen (Defrost)', link: '/de/defrost.html' },
              { text: 'Leistung und Effizienz', link: '/de/vermogen-en-rendement.html' },
              { text: 'Probleme & FAQ', link: '/de/troubleshooting.html' },
              { text: 'API-Referenz (Modbus)', link: '/de/api.html' },
              { text: 'Mitwirken & Support', link: '/de/contributing.html' },
            ],
          },
        ],
        sidebar: [
          { text: 'Was ist OpenAmber?', link: '/de/wat-is-openamber.html' },
          {
            text: 'Erste Schritte',
            link: '/de/aan-de-slag.html',
            children: [
              '/de/benodigdheden.html',
              {
                text: 'Hardware',
                link: '/de/hardware.html',
                children: ['/de/waveshare-5-inch.html', '/de/leejoow.html'],
              },
            ],
          },
          {
            text: 'Installation',
            link: '/de/installatie.html',
            children: [
              '/de/installatie/firmware-flashen.html',
              '/de/installatie/hardware-aansluiten.html',
              '/de/installatie/eerste-opstart.html',
              '/de/installatie/basiscontrole.html',
              '/de/installatie/verwarmen.html',
              '/de/installatie/tapwater.html',
              '/de/installatie/koelen.html',
              '/de/installatie/smartgrid.html',
              '/de/installatie/controle-na-eerste-week.html',
            ],
          },
          {
            text: 'Konfiguration & Einstellungen',
            link: '/de/configuratie.html',
            children: [
              '/de/configuratie-algemeen.html',
              '/de/configuratie-thermostaat.html',
              '/de/configuratie-pomp.html',
              '/de/configuratie-verwarmen.html',
              '/de/configuratie-koelen.html',
              '/de/configuratie-tapwater.html',
              '/de/configuratie-bijverwarmen.html',
              '/de/configuratie-smartgrid.html',
              '/de/configuratie-geavanceerd.html',
              '/de/onderhoud.html',
            ],
          },
          {
            text: 'Hintergrund',
            children: ['/de/defrost.html', '/de/vermogen-en-rendement.html'],
          },
          { text: 'Home-Assistant-Integration', link: '/de/home-assistant.html' },
          { text: 'Probleme & FAQ', link: '/de/troubleshooting.html' },
          { text: 'API-Referenz (Modbus)', link: '/de/api.html' },
          { text: 'Mitwirken & Support', link: '/de/contributing.html' },
        ],
      },
    },
  }),

  markdown: {
    anchor: { slugify },
    headers: { slugify },
    toc: { slugify },
  },

  bundler: viteBundler(),
})
