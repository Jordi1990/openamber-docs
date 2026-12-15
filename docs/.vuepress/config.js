import { defaultTheme } from '@vuepress/theme-default'
import { defineUserConfig } from 'vuepress'
import { viteBundler } from '@vuepress/bundler-vite'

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
        backToHome: 'Back to home',
        navbar: [
          { text: 'Home', link: '/en/' },
          { text: 'What is OpenAmber?', link: '/en/wat-is-openamber.html' },
          { text: 'Getting started', link: '/en/aan-de-slag.html' },
          { text: 'What you need', link: '/en/benodigdheden.html' },
          {
            text: 'Detailed docs (Dutch)',
            children: [
              { text: 'Installation', link: '/installatie.html' },
              { text: 'Configuration', link: '/configuratie.html' },
              { text: 'Defrost', link: '/defrost.html' },
              { text: 'Home Assistant', link: '/home-assistant.html' },
              { text: 'Troubleshooting & FAQ', link: '/troubleshooting.html' },
            ],
          },
        ],
        sidebar: [
          { text: 'What is OpenAmber?', link: '/en/wat-is-openamber.html' },
          {
            text: 'Getting started',
            link: '/en/aan-de-slag.html',
            children: ['/en/benodigdheden.html', '/en/hardware.html'],
          },
          {
            text: 'Detailed docs (Dutch)',
            children: [
              { text: 'Installation', link: '/installatie.html' },
              { text: 'Configuration & settings', link: '/configuratie.html' },
              { text: 'Defrost', link: '/defrost.html' },
              { text: 'Power and efficiency', link: '/vermogen-en-rendement.html' },
              { text: 'Home Assistant integration', link: '/home-assistant.html' },
              { text: 'Troubleshooting & FAQ', link: '/troubleshooting.html' },
              { text: 'API reference (Modbus)', link: '/api.html' },
              { text: 'Contributing & support', link: '/contributing.html' },
            ],
          },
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
          { text: 'Was du brauchst', link: '/de/benodigdheden.html' },
          {
            text: 'Ausführliche Doku (Niederländisch)',
            children: [
              { text: 'Installation', link: '/installatie.html' },
              { text: 'Konfiguration', link: '/configuratie.html' },
              { text: 'Abtauen', link: '/defrost.html' },
              { text: 'Home Assistant', link: '/home-assistant.html' },
              { text: 'Probleme & FAQ', link: '/troubleshooting.html' },
            ],
          },
        ],
        sidebar: [
          { text: 'Was ist OpenAmber?', link: '/de/wat-is-openamber.html' },
          {
            text: 'Erste Schritte',
            link: '/de/aan-de-slag.html',
            children: ['/de/benodigdheden.html', '/de/hardware.html'],
          },
          {
            text: 'Ausführliche Doku (Niederländisch)',
            children: [
              { text: 'Installation', link: '/installatie.html' },
              { text: 'Konfiguration & Einstellungen', link: '/configuratie.html' },
              { text: 'Abtauen', link: '/defrost.html' },
              { text: 'Leistung und Effizienz', link: '/vermogen-en-rendement.html' },
              { text: 'Home-Assistant-Integration', link: '/home-assistant.html' },
              { text: 'Probleme & FAQ', link: '/troubleshooting.html' },
              { text: 'API-Referenz (Modbus)', link: '/api.html' },
              { text: 'Mitwirken & Support', link: '/contributing.html' },
            ],
          },
        ],
      },
    },
  }),

  bundler: viteBundler(),
})
