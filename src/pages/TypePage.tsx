import { ArrowLeft, ArrowRight, GitCompareArrows, Sparkles } from 'lucide-react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { typeCodes, typeStyles, type PersonalityCode } from '../data/personalities';

const sections = [
  'overview','strengths','weaknesses','careerSuggestions','leadershipStyle','learningStyle',
  'decisionMaking','communicationStyle','relationships','friendships','romanticCompatibility',
  'stressManagement','personalGrowth','bestWorkEnvironment','suitableCareers','careersToAvoid',
  'famousPeople','dailyAdvice'
] as const;

export default function TypePage(){
 const {code}=useParams();
 const {t}=useTranslation();
 const type=code?.toUpperCase() as PersonalityCode|undefined;
 if(!type || !typeCodes.includes(type)) return <Navigate to="/" replace/>;
 const style=typeStyles[type];
 return <section className="type-detail-page" style={{'--accent':style.accent,'--type-gradient':style.gradient} as React.CSSProperties}>
  <div className="type-detail-wrap">
   <Link to="/#types" className="type-back"><ArrowLeft/>{t('common.back')}</Link>
   <header className="type-profile-hero">
    <div className="type-profile-icon">{style.icon}</div>
    <div className="eyebrow"><Sparkles/>{t('result.eyebrow')}</div>
    <h1>{type}</h1>
    <h2>{t(`types.${type}.title`)}</h2>
    <p className="type-tagline">{t(`types.${type}.tagline`)}</p>
    <p className="type-intro">{t(`types.${type}.overview`)}</p>
    <div className="type-profile-actions">
     <Link to="/test" className="button primary">{t('hero.start')}<ArrowRight/></Link>
     <Link to={`/compare?a=${type}`} className="button secondary"><GitCompareArrows/>{t('result.compare')}</Link>
    </div>
   </header>
   <div className="report-heading"><span/><h2>{t('result.report')}</h2><span/></div>
   <div className="report-grid type-report-grid">
    {sections.slice(1).map((section,index)=>{
     const value=t(`types.${type}.${section}`,{returnObjects:true}) as string|string[];
     return <article className={`report-card report-${index%4}`} key={section}>
      <small>{String(index+1).padStart(2,'0')}</small>
      <h3>{t(`report.${section}`)}</h3>
      {Array.isArray(value)?<ul>{value.map(item=><li key={item}>{item}</li>)}</ul>:<p>{value}</p>}
     </article>;
    })}
   </div>
   <div className="result-disclaimer">{t('result.disclaimer')}</div>
   <div className="type-neighbors">
    {typeCodes.map(item=><Link key={item} to={`/type/${item}`} className={item===type?'active':''} style={{'--neighbor-accent':typeStyles[item].accent} as React.CSSProperties}>
     <span>{typeStyles[item].icon}</span><b>{item}</b>
    </Link>)}
   </div>
  </div>
 </section>;
}
