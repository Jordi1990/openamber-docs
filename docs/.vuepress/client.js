import { defineClientConfig } from 'vuepress/client'
import FirmwareInstaller from './components/FirmwareInstaller.vue'
import TabelGrafiek from './components/TabelGrafiek.vue'

export default defineClientConfig({
  enhance({ app }) {
    app.component('FirmwareInstaller', FirmwareInstaller)
    app.component('TabelGrafiek', TabelGrafiek)
  },
})
