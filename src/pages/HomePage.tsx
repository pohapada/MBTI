import { ArrowRight, Clock3, Eye, Fingerprint, LockKeyhole, Save, Sparkles, Sprout } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PersonalityArt from '../components/PersonalityArt';
import { getProgress } from '../lib/storage';
import { typeCodes, typeStyles } from '../data/personalities';
import { useMemo, useState } from 'react';

export default function HomePage(){
 const {t}=useTranslation(); const progress=getProgress(); const [fact,setFact]=useState(()=>Math.floor(Math.random()*5));
 const tip=useMemo(()=>new Date().getDate()%5,[]);
 return <>
 <section className="hero"><div className="hero-inner">
  <div className="hero-copy reveal">
   <div className="eyebrow"><Sparkles size={16}/>{t('hero.eyebrow')}</div>
   <h1>{t('hero.titleStart')}<br/><em>{t('hero.titleAccent')}</em></h1>
   <p className="hero-subtitle">{t('hero.subtitle')}</p>
   <div className="hero-actions"><Link to="/test" className="button primary">{progress?t('hero.resume'):t('hero.start')}<ArrowRight size={19}/></Link></div>
   <div className="hero-meta"><span><Clock3/>{t('hero.duration')}</span><span><Fingerprint/>{t('hero.questions')}</span><span><LockKeyhole/>{t('hero.private')}</span></div>
   <p className="hero-note"><Save size={14}/>{t('hero.note')}</p>
  </div>
  <div className="hero-visual reveal delay"><PersonalityArt/></div>
 </div></section>
 <section className="section features-section"><div className="section-heading"><span className="section-kicker">{t('appName')}</span><h2>{t('home.featureTitle')}</h2><p>{t('home.featureSubtitle')}</p></div>
  <div className="feature-grid"><article><span className="feature-icon coral"><Eye/></span><h3>{t('home.f1Title')}</h3><p>{t('home.f1Text')}</p></article><article><span className="feature-icon yellow"><Sprout/></span><h3>{t('home.f2Title')}</h3><p>{t('home.f2Text')}</p></article><article><span className="feature-icon mint"><LockKeyhole/></span><h3>{t('home.f3Title')}</h3><p>{t('home.f3Text')}</p></article></div>
 </section>
 <section className="section types-section" id="types"><div className="section-heading"><h2>{t('home.typesTitle')}</h2><p>{t('home.typesSubtitle')}</p></div><div className="type-cloud">{typeCodes.map(c=><Link to={`/type/${c}`} key={c} aria-label={`${c} — ${t(`types.${c}.title`)}`} style={{'--type-accent':typeStyles[c].accent} as React.CSSProperties}><span aria-hidden="true">{typeStyles[c].icon}</span><b>{c}</b><small>{t(`types.${c}.title`)}</small><i><ArrowRight/></i></Link>)}</div></section>
 <section className="section insight-grid"><article className="insight-card fact"><small>{t('home.factLabel')}</small><p>“{t(`facts.${fact}`)}”</p><button onClick={()=>setFact((fact+1)%5)}>{t('home.factButton')} <ArrowRight size={15}/></button></article><article className="insight-card tip"><small>{t('home.tipLabel')}</small><p>{t(`tips.${tip}`)}</p><Sparkles/></article></section>
 <section className="section final-cta"><div><h2>{t('home.ctaTitle')}</h2><p>{t('home.ctaText')}</p></div><Link to="/test" className="button dark">{t('hero.start')}<ArrowRight/></Link></section>
 </>;
}
