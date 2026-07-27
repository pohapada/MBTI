export const typeCodes = [
  'INTJ','INTP','ENTJ','ENTP','INFJ','INFP','ENFJ','ENFP',
  'ISTJ','ISFJ','ESTJ','ESFJ','ISTP','ISFP','ESTP','ESFP'
] as const;
export type PersonalityCode = typeof typeCodes[number];

export interface TypeStyle { icon: string; gradient: string; accent: string; family: 'analyst'|'diplomat'|'sentinel'|'explorer'; }
export const typeStyles: Record<PersonalityCode, TypeStyle> = {
  INTJ:{icon:'♟',gradient:'linear-gradient(135deg,#665b9d,#9d7bc9)',accent:'#7559a8',family:'analyst'},
  INTP:{icon:'⌬',gradient:'linear-gradient(135deg,#5e62a9,#7c9bd1)',accent:'#676bb5',family:'analyst'},
  ENTJ:{icon:'♜',gradient:'linear-gradient(135deg,#7a4b9d,#bf6fa7)',accent:'#914fa2',family:'analyst'},
  ENTP:{icon:'✦',gradient:'linear-gradient(135deg,#5a62ad,#9e76cf)',accent:'#7165be',family:'analyst'},
  INFJ:{icon:'☾',gradient:'linear-gradient(135deg,#48a186,#80c9ad)',accent:'#3d907a',family:'diplomat'},
  INFP:{icon:'❀',gradient:'linear-gradient(135deg,#44a67d,#91d3a7)',accent:'#3d9a72',family:'diplomat'},
  ENFJ:{icon:'☀',gradient:'linear-gradient(135deg,#2e9c89,#6dc7b3)',accent:'#268d7b',family:'diplomat'},
  ENFP:{icon:'✿',gradient:'linear-gradient(135deg,#34aa83,#9bd58c)',accent:'#329873',family:'diplomat'},
  ISTJ:{icon:'▦',gradient:'linear-gradient(135deg,#477f9e,#76b2c6)',accent:'#3e7895',family:'sentinel'},
  ISFJ:{icon:'♢',gradient:'linear-gradient(135deg,#4694a4,#78c3bd)',accent:'#3b8997',family:'sentinel'},
  ESTJ:{icon:'◆',gradient:'linear-gradient(135deg,#357b9e,#619dbb)',accent:'#33728f',family:'sentinel'},
  ESFJ:{icon:'♥',gradient:'linear-gradient(135deg,#4699a1,#81c7b8)',accent:'#3d8d94',family:'sentinel'},
  ISTP:{icon:'⚙',gradient:'linear-gradient(135deg,#bf8b37,#e2bc65)',accent:'#ad792d',family:'explorer'},
  ISFP:{icon:'◒',gradient:'linear-gradient(135deg,#ca7d50,#eba36d)',accent:'#bc7045',family:'explorer'},
  ESTP:{icon:'⚡',gradient:'linear-gradient(135deg,#d2853f,#efb05c)',accent:'#c47832',family:'explorer'},
  ESFP:{icon:'★',gradient:'linear-gradient(135deg,#db7857,#f1ab72)',accent:'#ca694b',family:'explorer'}
};

export const compatibilityBase: Record<PersonalityCode, PersonalityCode[]> = {
  INTJ:['ENFP','ENTP','INFJ'], INTP:['ENTJ','ENFJ','ENTP'], ENTJ:['INTP','INFP','ENTP'], ENTP:['INFJ','INTJ','ENFP'],
  INFJ:['ENTP','ENFP','INTJ'], INFP:['ENFJ','ENTJ','ENFP'], ENFJ:['INFP','ISFP','INTP'], ENFP:['INTJ','INFJ','ENTP'],
  ISTJ:['ESFP','ESTP','ISFJ'], ISFJ:['ESFP','ESTP','ISTJ'], ESTJ:['ISFP','ISTP','ESFJ'], ESFJ:['ISFP','ISTP','ESTJ'],
  ISTP:['ESFJ','ESTJ','ISFP'], ISFP:['ENFJ','ESFJ','ESTJ'], ESTP:['ISFJ','ISTJ','ESFP'], ESFP:['ISFJ','ISTJ','ESTP']
};
