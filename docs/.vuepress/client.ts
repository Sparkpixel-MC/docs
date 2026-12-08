import { defineClientConfig } from 'vuepress/client'
import CraftingTable from './components/CraftingTable.vue'
import './theme/styles/custom.css'

export default defineClientConfig({
  enhance({ app }) {
    app.component('CraftingTable', CraftingTable)
  },
})
