import { defineClientConfig } from 'vuepress/client'
import TabelGrafiek from './components/TabelGrafiek.vue'

export default defineClientConfig({
  enhance({ app }) {
    app.component('TabelGrafiek', TabelGrafiek)
  },
})
