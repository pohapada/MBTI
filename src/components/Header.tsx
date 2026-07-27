import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Check, ChevronDown, Languages, Menu, Moon, Sun, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Brand from './Brand';
import { changeLanguage, languages } from '../i18n';
import { getTheme, saveTheme } from '../lib/storage';

export default function Header(){
 const {t,i18n}=useTranslation(); const [langOpen,setLangOpen]=useState(false); const [menu,setMenu]=useState(false); const root=useRef<HTMLDivElement>(null);
 const [theme,setTheme]=useState(getTheme());
 useEffect(()=>{ const handler=(e:MouseEvent)=>{if(!root.current?.contains(e.target as Node))setLangOpen(false)};document.addEventListener('mousedown',handler);return()=>document.removeEventListener('mousedown',handler)},[]);
 useEffect(()=>{ const dark=theme==='dark'||(theme==='system'&&matchMedia('(prefers-color-scheme:dark)').matches);document.documentElement.dataset.theme=dark?'dark':'light';saveTheme(theme);},[theme]);
 const toggleTheme=()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark');
 const current=languages.find(x=>x.code===i18n.resolvedLanguage)||languages[0];
 return <header className="site-header"><div className="header-inner">
   <Brand/>
   <nav className="desktop-nav" aria-label={t('appName')}>
    <NavLink to="/test">{t('nav.test')}</NavLink><NavLink to="/about">{t('nav.about')}</NavLink><NavLink to="/history">{t('nav.history')}</NavLink><NavLink to="/compare">{t('nav.compare')}</NavLink>
   </nav>
   <div className="header-actions" ref={root}>
    <div className="language-wrap">
      <button className="language-button" onClick={()=>setLangOpen(x=>!x)} aria-expanded={langOpen}><Languages size={18}/><span>{current.native}</span><ChevronDown size={15}/></button>
      {langOpen&&<div className="language-menu" role="menu">{languages.map(l=><button key={l.code} role="menuitem" onClick={()=>{changeLanguage(l.code);setLangOpen(false)}} className={l.code===current.code?'selected':''}><span>{l.native}</span><small>{l.label}</small>{l.code===current.code&&<Check size={16}/>}</button>)}</div>}
    </div>
    <button className="icon-button theme-button" onClick={toggleTheme} aria-label={t('settings.theme')}><Sun className="sun" size={19}/><Moon className="moon" size={18}/></button>
    <button className="icon-button menu-button" onClick={()=>setMenu(x=>!x)} aria-label={menu?t('settings.close'):t('settings.menu')}>{menu?<X/>:<Menu/>}</button>
   </div>
 </div>{menu&&<nav className="mobile-nav"><Link onClick={()=>setMenu(false)} to="/test">{t('nav.test')}</Link><Link onClick={()=>setMenu(false)} to="/about">{t('nav.about')}</Link><Link onClick={()=>setMenu(false)} to="/history">{t('nav.history')}</Link><Link onClick={()=>setMenu(false)} to="/compare">{t('nav.compare')}</Link></nav>}</header>
}
