import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import './i18n';
import './styles.css';
import App from './App';
registerSW({immediate:true});
// Telegram Mini App integration is optional and never blocks the standalone PWA.
const tg=(window as Window & {Telegram?:{WebApp?:{ready:()=>void;expand:()=>void}}}).Telegram?.WebApp;tg?.ready();tg?.expand();
createRoot(document.getElementById('root')!).render(<StrictMode><App/></StrictMode>);
