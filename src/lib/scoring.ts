import { questions, type Dimension, type Pole } from '../data/questions';
import type { PersonalityCode } from '../data/personalities';

export type Answer = 1 | 2 | 3 | 4 | 5;
export type Answers = Record<number, Answer>;
export interface DimensionResult { dimension: Dimension; left: Pole; right: Pole; leftPct: number; rightPct: number; winner: Pole; clarity: number; }
export interface ScoreResult { type: PersonalityCode; dimensions: DimensionResult[]; confidence: number; raw: Record<Pole, number>; }

const pairs: Record<Dimension, [Pole, Pole]> = { EI:['E','I'], SN:['S','N'], TF:['T','F'], JP:['J','P'] };

export function calculateResult(answers: Answers): ScoreResult {
  const raw = {E:0,I:0,S:0,N:0,T:0,F:0,J:0,P:0} as Record<Pole, number>;
  for (const q of questions) {
    const answer = answers[q.id];
    if (!answer) continue;
    const [left,right] = pairs[q.dimension];
    // 1..5 becomes -2..2. Positive evidence supports the keyed pole,
    // while negative evidence supports its opposite. Neutral adds no bias.
    const evidence = answer - 3;
    const opposite = q.pole === left ? right : left;
    if (evidence >= 0) raw[q.pole] += evidence;
    else raw[opposite] += Math.abs(evidence);
  }
  const dimensions = (Object.keys(pairs) as Dimension[]).map(dimension => {
    const [left,right] = pairs[dimension];
    const total = raw[left] + raw[right];
    const leftPct = total ? Math.round(raw[left] / total * 100) : 50;
    const rightPct = 100-leftPct;
    const winner = (leftPct >= rightPct ? left : right) as Pole;
    return {dimension,left,right,leftPct,rightPct,winner,clarity:Math.abs(leftPct-rightPct)};
  });
  const type = dimensions.map(d=>d.winner).join('') as PersonalityCode;
  const answeredRatio = Object.keys(answers).length / questions.length;
  const averageClarity = dimensions.reduce((s,d)=>s+d.clarity,0)/dimensions.length;
  const confidence = Math.round(Math.min(98, 58 + answeredRatio*20 + averageClarity*.28));
  return {type,dimensions,confidence,raw};
}

export function compatibilityScore(a: PersonalityCode, b: PersonalityCode, mode: 'friendship'|'romance'|'work') {
  if (a===b) return mode==='work'?78:82;
  let shared=0;
  for(let i=0;i<4;i++) if(a[i]===b[i]) shared++;
  const complements=4-shared;
  const base = mode==='work' ? 66 + shared*5 : mode==='romance' ? 63 + complements*4 + shared*2 : 67 + shared*4 + complements*2;
  const intuitiveBonus = a[1]==='N' && b[1]==='N' ? 5 : 0;
  const valuesBonus = mode!=='work' && a[2]===b[2] ? 4 : 0;
  return Math.min(96, base+intuitiveBonus+valuesBonus);
}
