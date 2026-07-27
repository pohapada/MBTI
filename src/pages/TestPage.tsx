import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Clock3, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { questions } from '../data/questions';
import { calculateResult, type Answer, type Answers } from '../lib/scoring';
import { clearProgress, getProgress, saveProgress, saveResult } from '../lib/storage';

const scale:[Answer,string][]=[[1,'stronglyDisagree'],[2,'disagree'],[3,'neutral'],[4,'agree'],[5,'stronglyAgree']];
export default function TestPage(){
 const {t}=useTranslation();const nav=useNavigate();const saved=getProgress();
 const [index,setIndex]=useState(saved?.index||0);const [answers,setAnswers]=useState<Answers>(saved?.answers||{});const [warning,setWarning]=useState(false);
 const q=questions[index];const progress=Math.round(Object.keys(answers).length/questions.length*100);const minutes=Math.max(1,Math.ceil((questions.length-index)*9/60));
 useEffect(()=>{saveProgress({answers,index,startedAt:saved?.startedAt||new Date().toISOString()})},[answers,index]);
 const choose=(value:Answer)=>{setAnswers(a=>({...a,[q.id]:value}));setWarning(false)};
 const next=()=>{if(!answers[q.id]){setWarning(true);return}if(index<questions.length-1){setIndex(i=>i+1);window.scrollTo({top:0,behavior:'smooth'})}else{const result=saveResult(calculateResult(answers));clearProgress();nav(`/result/${result.id}`)}};
 return <section className="test-page"><div className="test-shell">
  <div className="test-top"><Link to="/" className="round-back" aria-label={t('test.exit')}><X/></Link><div><strong>{t('test.title')}</strong><small>{t('test.saveNote')}</small></div><span className="test-percent">{progress}%</span></div>
  <div className="progress-track"><span style={{width:`${((index+1)/questions.length)*100}%`}}/></div>
  <div className="question-meta"><span>{t('test.question',{current:index+1,total:questions.length})}</span><span><Clock3/>{t('test.remaining',{minutes})}</span></div>
  <article className="question-card" key={q.id}><p className="question-hint">{t('test.choose')}</p><h1>{t(`questions.${q.id}`)}</h1>
   <div className="likert" role="radiogroup" aria-label={t('test.choose')}>{scale.map(([value,key])=><button key={value} role="radio" aria-checked={answers[q.id]===value} className={answers[q.id]===value?'active':''} onClick={()=>choose(value)}><span className={`choice-dot choice-${value}`}>{answers[q.id]===value&&<Check/>}</span><b>{t(`scale.${key}`)}</b></button>)}</div>
   {warning&&<p className="warning">{t('test.unanswered')}</p>}
  </article>
  <div className="test-nav"><button className="button secondary" disabled={index===0} onClick={()=>setIndex(i=>i-1)}><ArrowLeft/>{t('test.previous')}</button><button className="button primary" onClick={next}>{index===questions.length-1?t('test.finish'):t('test.next')}<ArrowRight/></button></div>
  <div className="question-dots">{questions.map((x,i)=><span key={x.id} className={answers[x.id]?'done':i===index?'current':''}/>)}</div>
 </div></section>
}
