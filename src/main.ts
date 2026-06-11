import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import './theme/useTheme'; // Initialize theme before mount
import './styles/global.css';

const app = createApp(App);
app.use(router);
app.mount('#app');
