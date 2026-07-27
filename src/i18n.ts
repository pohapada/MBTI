import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

export const languages = [
  {code:'en',native:'English',label:'English',dir:'ltr'},
  {code:'fa',native:'فارسی',label:'Persian',dir:'rtl'},
  {code:'ar',native:'العربية',label:'Arabic',dir:'rtl'},
  {code:'tr',native:'Türkçe',label:'Turkish',dir:'ltr'},
  {code:'ru',native:'Русский',label:'Russian',dir:'ltr'},
  {code:'de',native:'Deutsch',label:'German',dir:'ltr'},
  {code:'fr',native:'Français',label:'French',dir:'ltr'},
  {code:'es',native:'Español',label:'Spanish',dir:'ltr'},
  {code:'it',native:'Italiano',label:'Italian',dir:'ltr'},
  {code:'pt',native:'Português',label:'Portuguese',dir:'ltr'},
  {code:'zh',native:'简体中文',label:'Chinese',dir:'ltr'},
  {code:'ja',native:'日本語',label:'Japanese',dir:'ltr'},
  {code:'ko',native:'한국어',label:'Korean',dir:'ltr'},
  {code:'hi',native:'हिन्दी',label:'Hindi',dir:'ltr'}
] as const;
export const rtlLanguages=['fa','ar'];

function detectLanguage(){
  const saved=localStorage.getItem('innerprint.language');
  if(saved && languages.some(l=>l.code===saved)) return saved;
  const browser=(navigator.language||'en').toLowerCase().split('-')[0];
  return languages.some(l=>l.code===browser)?browser:'en';
}

const loaders=import.meta.glob('./locales/*.json');
async function loadLanguage(code:string){
  if(i18n.hasResourceBundle(code,'translation')) return;
  const loader=loaders[`./locales/${code}.json`] as undefined|(()=>Promise<{default:Record<string,unknown>}>);
  if(!loader) return;
  const resource=await loader(); i18n.addResourceBundle(code,'translation',resource.default,true,true);
}

const initial=detectLanguage();
const en=await import('./locales/en.json');
await i18n.use(initReactI18next).init({resources:{en:{translation:en.default}},lng:'en',fallbackLng:'en',interpolation:{escapeValue:false},returnObjects:true});
await loadLanguage(initial); await i18n.changeLanguage(initial);

export async function changeLanguage(code:string){
  await loadLanguage(code); await i18n.changeLanguage(code); localStorage.setItem('innerprint.language',code);
  const dir=rtlLanguages.includes(code)?'rtl':'ltr'; document.documentElement.lang=code; document.documentElement.dir=dir;
}
changeLanguage(initial);
export default i18n;
