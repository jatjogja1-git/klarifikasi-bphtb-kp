import { createApp } from 'vue'
import App from './App.vue'
import router from './router' // Akan dibuat nanti
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import '@mdi/font/css/materialdesignicons.css' // Import Material Design Icons


const vuetify = createVuetify({
  components,
  directives,
  icons: {
    iconfont: 'mdi',
  },
})

createApp(App)
  .use(router) // ✅ wajib
  .use(vuetify)
  .mount('#app')
