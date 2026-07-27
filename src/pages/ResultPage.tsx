import { useRef, useState } from 'react';
import { ArrowRight, Check, Copy, Download, FileText, Heart, RefreshCw, Share2, Sparkles } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { findResult, getHistory, updateHistory, type SavedResult } from '../lib/storage';
import { typeStyles } from '../data/personalities';
import { DimensionBars, PersonalityWheel, RadarChart } from '../components/Charts';
import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';

const sections=['overview','strengths','weaknesses','careerSuggestions','leadershipStyle','learningStyle','decisionMaking','communicationStyle','relationships','friendships','romanticCompatibility','stressManagement','personalGrowth','bestWorkEnvironment','suitableCareers','careersToAvoid','famousPeople','dailyAdvice'];
export default function ResultPage(){
 const {id}=useParams();const {t}=useTranslation();const nav=useNavigate();const [result,setResult]=useState<SavedResult|undefined>(()=>findResult(id||''));const [copied,setCopied]=useState(false);const card=useRef<HTMLDivElement>(null);
 if(!result)return <section className="empty-state"><h1>{t('history.empty')}</h1><Link className="button primary" to="/test">{t('hero.start')}</Link></section>;
 const style=typeStyles[result.type];const toggleFavorite=()=>{const all=getHistory().map(x=>x.id===result.id?{...x,favorite:!x.favorite}:x);updateHistory(all);setResult(all.find(x=>x.id===result.id))};
 const text=`${result.type} — ${t(`types.${result.type}.title`)}\n${t(`types.${result.type}.tagline`)}\n${location.origin}/result/${result.id}`;
 const share=async()=>{if(navigator.share)await navigator.share({title:`Innerprint: ${result.type}`,text,url:location.href});else{await navigator.clipboard.writeText(text);setCopied(true)}};
 const copy=async()=>{await navigator.clipboard.writeText(text);setCopied(true);setTimeout(()=>setCopied(false),1800)};
 const png=async()=>{if(!card.current)return;const data=await toPng(card.current,{pixelRatio:2,backgroundColor:getComputedStyle(document.body).backgroundColor});const a=document.createElement('a');a.href=data;a.download=`innerprint-${result.type}.png`;a.click()};
 const pdf=()=>{const doc=new jsPDF();doc.setFont('helvetica','bold');doc.setFontSize(38);doc.text(result!.type,20,30);doc.setFontSize(21);doc.text(String(t(`types.${result!.type}.title`)),20,44);doc.setFont('helvetica','normal');doc.setFontSize(11);doc.text(doc.splitTextToSize(String(t(`types.${result!.type}.overview`)),170),20,58);let y=94;result!.dimensions.forEach(d=>{doc.text(`${d.left} ${d.leftPct}%  —  ${d.rightPct}% ${d.right}`,20,y);y+=10});doc.save(`innerprint-${result!.type}.pdf`)};
 return <section className="result-page" style={{'--accent':style.accent,'--type-gradient':style.gradient} as React.CSSProperties}>
  <div className="confetti" aria-hidden="true">{Array.from({length:24}).map((_,i)=><i key={i}/>)}</div>
  <div className="result-wrap">
   <div className="result-hero-card" ref={card}><div className="result-bloom"><span>{style.icon}</span></div><div className="eyebrow"><Sparkles/>{t('result.eyebrow')}</div><p>{t('result.youAre')}</p><h1>{result.type}</h1><h2>{t(`types.${result.type}.title`)}</h2><h3>{t(`types.${result.type}.tagline`)}</h3><div className="confidence"><span>{t('result.confidence')}</span><b>{result.confidence}%</b><i><em style={{width:`${result.confidence}%`}}/></i></div></div>
   <div className="result-toolbar"><button onClick={toggleFavorite} className={result.favorite?'active':''}><Heart fill={result.favorite?'currentColor':'none'}/>{result.favorite?t('result.favorited'):t('result.favorite')}</button><button onClick={share}><Share2/>{t('result.share')}</button><button onClick={copy}>{copied?<Check/>:<Copy/>}{copied?t('result.copied'):t('result.copy')}</button><button onClick={png}><Download/>{t('result.png')}</button><button onClick={pdf}><FileText/>{t('result.pdf')}</button></div>
   <div className="result-grid"><article className="panel dimensions-panel"><h2>{t('result.dimensions')}</h2><DimensionBars items={result.dimensions}/></article><article className="panel mini-chart"><h2>{t('result.radar')}</h2><RadarChart items={result.dimensions}/></article><article className="panel mini-chart"><h2>{t('result.wheel')}</h2><PersonalityWheel type={result.type}/></article></div>
   <div className="report-heading"><span></span><h2>{t('result.report')}</h2><span></span></div><div className="report-grid">{sections.map((s,i)=>{const value=t(`types.${result!.type}.${s}`,{returnObjects:true}) as string|string[];return <article className={`report-card report-${i%4}`} key={s}><small>{String(i+1).padStart(2,'0')}</small><h3>{t(`report.${s}`)}</h3>{Array.isArray(value)?<ul>{value.map(x=><li key={x}>{x}</li>)}</ul>:<p>{value}</p>}</article>})}</div>
   <div className="result-disclaimer">{t('result.disclaimer')}</div><div className="result-bottom"><button className="button secondary" onClick={()=>nav('/test')}><RefreshCw/>{t('result.retake')}</button><Link className="button primary" to={`/compare?a=${result.type}`}>{t('result.compare')}<ArrowRight/></Link></div>
  </div>
 </section>
}
