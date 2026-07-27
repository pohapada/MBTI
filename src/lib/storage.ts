import type { Answers, ScoreResult } from './scoring';

export interface Progress { answers: Answers; index: number; startedAt: string; }
export interface SavedResult extends ScoreResult { id: string; date: string; favorite: boolean; }
const KEYS={progress:'innerprint.progress',history:'innerprint.history',theme:'innerprint.theme'};

function read<T>(key:string,fallback:T):T { try { const value=localStorage.getItem(key); return value?JSON.parse(value):fallback; } catch { return fallback; } }
function write<T>(key:string,value:T){ try{ localStorage.setItem(key,JSON.stringify(value)); }catch{/* private mode/full storage */} }
export const getProgress=()=>read<Progress|null>(KEYS.progress,null);
export const saveProgress=(v:Progress)=>write(KEYS.progress,v);
export const clearProgress=()=>localStorage.removeItem(KEYS.progress);
export const getHistory=()=>read<SavedResult[]>(KEYS.history,[]);
export const saveResult=(result:ScoreResult):SavedResult=>{ const saved={...result,id:crypto.randomUUID(),date:new Date().toISOString(),favorite:false}; write(KEYS.history,[saved,...getHistory()].slice(0,30)); return saved; };
export const updateHistory=(items:SavedResult[])=>write(KEYS.history,items);
export const findResult=(id:string)=>getHistory().find(x=>x.id===id);
export const getTheme=()=>read<string>(KEYS.theme,'system');
export const saveTheme=(v:string)=>write(KEYS.theme,v);
