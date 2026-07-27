import json, os, time, requests, re
from copy import deepcopy

questions = [
"I feel energized after spending time with a lively group of people.",
"I trust direct experience and observable facts more than untested ideas.",
"I consider how a decision will affect people before choosing a course of action.",
"I feel calmer when plans, deadlines, and expectations are clearly defined.",
"After a busy social event, I need quiet time alone to feel restored.",
"I naturally look for patterns, possibilities, and meanings beneath the surface.",
"When solving a problem, I prioritize logical consistency over personal considerations.",
"I prefer to keep my options open rather than commit to a fixed plan early.",
"I find it easy to begin conversations with people I have not met before.",
"I notice practical details that others sometimes overlook.",
"I can quickly sense when someone in a group feels uncomfortable or excluded.",
"I usually finish important tasks well before the deadline.",
"I think through what I want to say before speaking in a group.",
"Imagining how the future could be different excites me more than preserving familiar methods.",
"I enjoy examining an argument for flaws, even when I agree with its conclusion.",
"Unexpected changes to a schedule can feel refreshing rather than disruptive.",
"I often think more clearly while talking an idea through with someone else.",
"I prefer instructions that include concrete examples and step-by-step details.",
"Maintaining harmony can be more important than proving that I am right.",
"I enjoy organizing spaces, information, or events into an orderly system.",
"I am comfortable spending long stretches of time absorbed in my own interests.",
"I am drawn to theories that connect ideas from very different fields.",
"I make difficult choices by applying consistent principles, even when the outcome feels impersonal.",
"I often adapt my approach as I go instead of following my original plan.",
"A day with plenty of interaction usually leaves me feeling upbeat rather than drained.",
"I remember specific details of past experiences with unusual clarity.",
"When giving feedback, I take care to protect the other person's dignity.",
"I like knowing what I will be doing several days in advance.",
"In unfamiliar groups, I usually wait for others to approach me first.",
"I enjoy exploring an idea without needing to know whether it is immediately useful.",
"I would rather hear an honest critique than comforting but inaccurate reassurance.",
"I work in bursts of inspiration and often become most productive near a deadline.",
"I actively seek opportunities to collaborate rather than work entirely on my own.",
"I value methods that have proved reliable over methods that are merely novel.",
"Personal stories often persuade me more strongly than statistics alone.",
"I make lists or schedules and feel satisfied when I can follow them.",
"I prefer a few deep conversations to circulating through a large room.",
"Metaphors and symbolic meanings come to me naturally.",
"I can separate my personal feelings from the evidence when evaluating a situation.",
"I enjoy taking spontaneous detours when something interesting appears.",
"When something exciting happens, my first impulse is to share it with someone.",
"I focus first on what is happening now rather than what might happen much later.",
"I often adjust my choices to support the needs of the people around me.",
"Unfinished decisions occupy my mind until I can bring them to closure.",
"I usually process strong emotions privately before discussing them with others.",
"I am more interested in the overall concept than in every implementation detail.",
"In a debate, clear reasoning matters more to me than maintaining agreement.",
"Too much routine makes me restless, even when the routine is efficient.",
"I am comfortable being the center of attention when the situation calls for it.",
"I learn a new skill best by practicing it with real materials or examples.",
"I readily express appreciation and encouragement to people I care about.",
"Before starting a complex project, I prefer to define the steps and milestones.",
"I protect time alone because it is essential to my sense of balance.",
"My mind frequently jumps from one possibility to another related possibility.",
"I naturally ask whether a rule is rational before deciding whether to follow it.",
"I prefer flexible goals that can evolve as I discover new information.",
"Meeting new people usually feels stimulating rather than intimidating.",
"I often trust a strong hunch about where events are heading, even before all the facts are available.",
"When resources are limited, I choose the most effective solution even if it disappoints someone.",
"I feel most in control when decisions have been made and the path ahead is settled."
]

ui = {
"appName":"Innerprint","nav":{"test":"Take the test","about":"About MBTI","history":"History","compare":"Compare types"},
"hero":{"eyebrow":"A clearer way to understand yourself","titleStart":"Your mind has a pattern.","titleAccent":"Let's discover it.","subtitle":"A thoughtful personality assessment to uncover how you think, connect, and grow.","start":"Start the test","resume":"Resume your test","duration":"Takes 8–10 minutes","questions":"60 questions","private":"Private by design","note":"Free · No account needed · Results saved on your device"},
"home":{"featureTitle":"Not just a four-letter label","featureSubtitle":"Get a nuanced portrait of your natural preferences, strengths, and opportunities for growth.","f1Title":"See your patterns","f1Text":"Understand how you take in information, make decisions, and recharge.","f2Title":"Grow with intention","f2Text":"Turn self-awareness into practical steps for work, relationships, and daily life.","f3Title":"Keep it private","f3Text":"Your answers remain on this device. No account, tracking, or external API is required.","typesTitle":"Sixteen ways of seeing the world","typesSubtitle":"Every type brings a distinct combination of gifts. None is better than another.","ctaTitle":"Ready to meet yourself more clearly?","ctaText":"Answer honestly—there are no right or wrong personalities.","factLabel":"MBTI insight","factButton":"Another fact","tipLabel":"Daily reflection"},
"test":{"title":"Personality assessment","question":"Question {{current}} of {{total}}","remaining":"About {{minutes}} min left","previous":"Previous","next":"Next","finish":"See my results","saveNote":"Your progress is saved automatically","choose":"Choose the response that feels most true most of the time.","exit":"Save & exit","unanswered":"Please choose a response to continue."},
"scale":{"stronglyDisagree":"Strongly disagree","disagree":"Disagree","neutral":"Neutral","agree":"Agree","stronglyAgree":"Strongly agree"},
"result":{"eyebrow":"Your personality pattern","youAre":"You are","confidence":"Confidence score","dimensions":"Your preference balance","radar":"Trait signature","wheel":"Personality wheel","report":"Your in-depth portrait","favorite":"Favorite","favorited":"Saved","share":"Share","copy":"Copy result","copied":"Copied!","png":"Download PNG","pdf":"Download PDF","retake":"Retake test","compare":"Compare types","history":"View history","disclaimer":"Personality describes preferences, not limits. Use this result as a starting point for reflection—not a diagnosis."},
"report":{"overview":"Overview","strengths":"Strengths","weaknesses":"Growth edges","careerSuggestions":"Career direction","leadershipStyle":"Leadership style","learningStyle":"Learning style","decisionMaking":"Decision making","communicationStyle":"Communication style","relationships":"Relationships","friendships":"Friendships","romanticCompatibility":"Romantic compatibility","stressManagement":"Stress management","personalGrowth":"Personal growth","bestWorkEnvironment":"Best work environment","suitableCareers":"Suitable careers","careersToAvoid":"Careers to approach thoughtfully","famousPeople":"Often-typed famous people","dailyAdvice":"Daily advice"},
"compat":{"title":"Compatibility","subtitle":"Compare how two personality styles may connect—not a verdict, but a conversation guide.","typeA":"First type","typeB":"Second type","friendship":"Friendship","romance":"Romance","work":"Work","tips":"Communication tips","score":"{{score}}% natural fit","chooseDifferent":"Choose two different types to compare."},
"history":{"title":"Your history","subtitle":"Results stay privately on this device.","empty":"No results yet. Your completed assessments will appear here.","view":"View result","delete":"Delete","favorite":"Favorites","all":"All results","clear":"Clear history","date":"Completed {{date}}"},
"about":{"title":"About this assessment","intro":"This reflection tool explores four preference pairs inspired by the Myers–Briggs framework. It helps you notice consistent tendencies without putting you in a box.","pair1":"Where you direct energy","pair2":"How you notice information","pair3":"How you make decisions","pair4":"How you approach structure","ethicsTitle":"Use the result wisely","ethicsText":"Preferences can shift by context and over time. This test is educational and is not a substitute for professional psychological assessment."},
"settings":{"language":"Language","theme":"Theme","light":"Light","dark":"Dark","system":"System","menu":"Open menu","close":"Close menu"},
"common":{"home":"Home","back":"Back","close":"Close","yes":"Yes","no":"No"},
"footer":{"tagline":"Know your pattern. Write your own path.","privacy":"Private, local, and made for reflection.","copyright":"© {{year}} Innerprint"},
"dimensions":{"E":"Extraversion","I":"Introversion","S":"Sensing","N":"Intuition","T":"Thinking","F":"Feeling","J":"Judging","P":"Prospecting","EI":"Energy","SN":"Information","TF":"Decisions","JP":"Lifestyle"},
"facts":["Personality preferences describe what feels natural—not what you are capable of doing.","Most people use both sides of every preference pair each day.","Self-awareness works best when it increases choice rather than creates limits.","Stress can temporarily make your least-practiced habits more visible.","A strong team usually benefits from several different ways of noticing and deciding."],
"tips":["Notice one moment today when you feel naturally energized.","Ask a trusted person which strength they rely on you for.","Before a decision, name both the logical and human considerations.","Try the opposite of your usual planning style for one small task.","Treat a different communication style as information, not opposition."]
}

type_data = {
"INTJ": ["The Architect","Strategic, independent, and quietly determined","You naturally turn complex possibilities into coherent long-range plans. Independent judgment and high standards help you improve systems, while private reflection keeps your vision precise.", ["Strategic foresight","Independent thinking","Systems design","Persistent improvement"],["Can over-perfect plans","May understate feelings","Impatient with inefficiency"], ["Systems architect","Research strategist","Product leader","Data scientist"], ["Rigidly scripted service work","Roles without autonomy"], "Elon Musk, Jane Austen, Friedrich Nietzsche"],
"INTP": ["The Logician","Curious, analytical, and endlessly inventive","You explore the hidden logic behind ideas and enjoy building elegant explanations. Intellectual freedom energizes you, and your originality often appears when a question has no obvious answer.",["Conceptual analysis","Original problem-solving","Intellectual honesty","Adaptability"],["May delay execution","Can seem detached","Overlooks routine details"],["Researcher","Software engineer","Mathematician","UX strategist"],["Highly repetitive administration","Roles driven by constant protocol"],"Albert Einstein, Marie Curie, Bill Gates"],
"ENTJ": ["The Commander","Decisive, ambitious, and strategically bold","You mobilize people and resources toward demanding goals. Clear priorities, direct communication, and a talent for structure help you convert vision into measurable progress.",["Decisive leadership","Strategic planning","Resource coordination","Confident communication"],["Can move too quickly","May overlook emotional cues","High expectations"],["Executive","Entrepreneur","Management consultant","Operations director"],["Passive support roles","Work with no growth path"],"Steve Jobs, Margaret Thatcher, Gordon Ramsay"],
"ENTP": ["The Debater","Inventive, energetic, and possibility-driven","You challenge assumptions and connect ideas in unexpected ways. Debate is a laboratory for you: a place to test concepts, uncover leverage, and invent a smarter route forward.",["Rapid ideation","Persuasive debate","Adaptive strategy","Opportunity spotting"],["May abandon routine follow-through","Can debate past the point","Resists restrictions"],["Innovation consultant","Creative director","Entrepreneur","Product strategist"],["Rule-bound clerical work","Roles with little variety"],"Leonardo da Vinci, Mark Twain, Thomas Edison"],
"INFJ": ["The Advocate","Insightful, principled, and quietly compassionate","You combine deep empathy with a clear inner vision of how life could improve. Meaning matters to you, and you often understand people's unspoken needs before they are voiced.",["Deep insight","Empathic listening","Purposeful creativity","Long-range commitment"],["Absorbs others' stress","Private perfectionism","Needs time to trust"],["Counselor","Writer","Organizational psychologist","Social impact strategist"],["Aggressive sales","Work that conflicts with values"],"Carl Jung, Martin Luther King Jr., Nelson Mandela"],
"INFP": ["The Mediator","Idealistic, creative, and deeply authentic","You navigate by an inner compass of meaning and personal values. Imagination and empathy help you see each person's unique story and envision kinder possibilities.",["Creative expression","Value clarity","Compassion","Open-minded imagination"],["Takes criticism personally","May avoid hard logistics","Idealizes possibilities"],["Writer","Therapist","Designer","Nonprofit advocate"],["Cutthroat competition","Highly impersonal bureaucracy"],"William Shakespeare, J. R. R. Tolkien, Audrey Hepburn"],
"ENFJ": ["The Protagonist","Warm, inspiring, and people-centered","You notice potential in people and naturally bring a group toward shared purpose. Expressive encouragement and social insight make others feel both seen and capable.",["Motivating others","Social awareness","Clear facilitation","Community building"],["Can overextend for others","Sensitive to disapproval","May avoid necessary conflict"],["Teacher","People leader","Coach","Communications director"],["Isolated technical work","Roles without human impact"],"Oprah Winfrey, Maya Angelou, Barack Obama"],
"ENFP": ["The Campaigner","Enthusiastic, imaginative, and warmly spontaneous","You see life as a field of meaningful possibilities. Curiosity draws you toward new people and ideas, while authenticity helps you spark hope and creative momentum.",["Inspiring energy","Creative connections","Empathic communication","Flexible exploration"],["Difficulty with routine","Scattered focus","Overcommits when excited"],["Creative strategist","Journalist","Counselor","Brand storyteller"],["Repetitive data entry","Highly controlled environments"],"Robin Williams, Walt Disney, Anne Frank"],
"ISTJ": ["The Inspector","Reliable, precise, and responsibly grounded","You create stability through careful observation, preparation, and follow-through. Commitments matter, and your practical memory helps people trust that important details are covered.",["Dependability","Attention to detail","Practical planning","Consistent standards"],["Can resist sudden change","May carry duty alone","Understates appreciation"],["Auditor","Project controller","Engineer","Operations analyst"],["Chaotic improvisational roles","Work with shifting standards"],"George Washington, Angela Merkel, Warren Buffett"],
"ISFJ": ["The Protector","Caring, observant, and quietly devoted","You support people through practical kindness and careful attention to what makes them comfortable. Loyalty and a strong memory for personal details make your care tangible.",["Thoughtful service","Detailed memory","Loyal collaboration","Patient execution"],["Finds it hard to say no","Avoids the spotlight","May resist unfamiliar change"],["Healthcare professional","Librarian","Customer success lead","Interior designer"],["Adversarial negotiation","Constantly disruptive workplaces"],"Mother Teresa, Rosa Parks, Kate Middleton"],
"ESTJ": ["The Executive","Organized, direct, and action-oriented","You bring order to shared goals and make expectations easy to understand. Practical judgment and decisive follow-through help groups operate reliably and efficiently.",["Operational leadership","Clear standards","Fast decisions","Accountability"],["Can sound inflexible","May rush reflection","Undervalues unconventional paths"],["Operations manager","Military officer","Financial manager","Public administrator"],["Ambiguous solo art roles","Work without clear outcomes"],"Michelle Obama, Henry Ford, Judge Judy"],
"ESFJ": ["The Consul","Sociable, considerate, and community-minded","You create belonging by noticing what people need and honoring shared traditions. Your warmth becomes especially powerful when paired with dependable practical help.",["Relationship building","Practical care","Team coordination","Positive communication"],["Needs appreciation","Can personalize disagreement","May overvalue convention"],["Event planner","Nurse","HR partner","Community manager"],["Isolated abstract research","Hostile competitive settings"],"Taylor Swift, Bill Clinton, Jennifer Garner"],
"ISTP": ["The Virtuoso","Calm, resourceful, and hands-on","You understand how things work by engaging with them directly. In fast-changing situations, detached observation and practical ingenuity help you find the cleanest solution.",["Real-time troubleshooting","Mechanical insight","Calm under pressure","Independent action"],["May seem unpredictable","Avoids long commitments","Can dismiss emotional context"],["Engineer","Emergency responder","Pilot","Technical specialist"],["Emotionally intensive coordination","Highly ceremonial administration"],"Clint Eastwood, Amelia Earhart, Michael Jordan"],
"ISFP": ["The Adventurer","Gentle, expressive, and present-focused","You respond to life with quiet sensitivity and an eye for authentic beauty. Rather than imposing a fixed path, you adapt to the moment and protect room for individual expression.",["Aesthetic sensitivity","Gentle empathy","Practical creativity","Flexible presence"],["Avoids confrontation","Underplans the future","Can doubt personal impact"],["Artist","Physical therapist","Photographer","Landscape designer"],["Aggressive corporate politics","Rigid long-term bureaucracy"],"Frida Kahlo, Bob Dylan, David Bowie"],
"ESTP": ["The Entrepreneur","Bold, perceptive, and quick to act","You read immediate conditions sharply and enjoy turning real-world challenges into action. Energy, pragmatism, and social confidence make you effective when the pace accelerates.",["Crisis response","Practical persuasion","Situational awareness","Bold experimentation"],["Can overlook long-term effects","Seeks stimulation","May act before listening"],["Entrepreneur","Sales leader","Paramedic","Sports manager"],["Solitary theoretical research","Slow repetitive processing"],"Ernest Hemingway, Madonna, Eddie Murphy"],
"ESFP": ["The Entertainer","Playful, generous, and vividly engaged","You bring warmth and immediacy to experiences. Your sensitivity to people and atmosphere helps you create memorable moments and invite others into the joy of the present.",["Social warmth","Aesthetic flair","Practical generosity","Adaptability"],["Avoids distant planning","Sensitive to criticism","Can lose focus in routine"],["Performer","Hospitality leader","Early childhood educator","Stylist"],["Isolated repetitive analysis","Roles with minimal human contact"],"Marilyn Monroe, Elton John, Serena Williams"]
}

leadership = {
'I':'You lead through preparation, depth, and well-considered direction, giving people room to work independently.',
'E':'You lead visibly and energetically, aligning people through direct conversation and shared momentum.'}
learning={'S':'You learn best through concrete examples, practice, and a clear sequence from fundamentals to mastery.','N':'You learn best by grasping the big picture, connecting concepts, and experimenting with possibilities.'}
decision={'T':'You test choices against evidence, internal logic, and consistent principles before committing.','F':'You weigh values, human consequences, and relational context alongside the available evidence.'}
communication={'I':'Your communication is considered and precise. Advance context and time to reflect bring out your best contribution.','E':'Your communication is expressive and interactive. Talking ideas through helps you clarify and build energy.'}
relationships={'F':'You seek emotional authenticity, mutual care, and values that can be lived—not merely stated.','T':'You show care through honesty, useful solutions, loyalty, and respect for another person’s competence.'}
friendships={'I':'You prefer a smaller circle built on trust, depth, shared interests, and comfortable stretches of quiet.','E':'You value active connection, shared experiences, lively exchange, and friends who join your curiosity.'}
stress={'J':'Under stress, loosen one standard, name what is controllable, and deliberately leave space for revision.','P':'Under stress, reduce open loops, choose one small next action, and create a gentle temporary structure.'}
growth={'I':'Practice sharing an early draft of your thinking before it feels complete; dialogue can sharpen rather than dilute it.','E':'Practice pausing before responding and let quiet reflection reveal ideas that group energy may conceal.'}
workenv={'J':'You thrive where priorities are clear, commitments matter, and you can steadily improve a dependable system.','P':'You thrive where autonomy, variety, and room to adapt let you respond intelligently to emerging needs.'}
advice={'T':'Today, ask one more question about how your decision will feel to the people involved.','F':'Today, pair your empathy with one clear boundary or measurable criterion.','J':'Today, leave one low-stakes detail open and notice what flexibility makes possible.','P':'Today, close one small open loop before pursuing a new possibility.'}

for code,v in type_data.items():
 title,tag,overview,strengths,weaknesses,careers,avoid,famous=v
 ui.setdefault('types',{})[code]={
  'title':title,'tagline':tag,'overview':overview,'strengths':strengths,'weaknesses':weaknesses,
  'careerSuggestions':f"Look for work that uses your {strengths[0].lower()} and {strengths[1].lower()} while leaving room to build less-practiced skills.",
  'leadershipStyle':leadership[code[0]],'learningStyle':learning[code[1]],'decisionMaking':decision[code[2]],
  'communicationStyle':communication[code[0]],'relationships':relationships[code[2]],'friendships':friendships[code[0]],
  'romanticCompatibility':f"A strong relationship respects your need for {('depth and independence' if code[0]=='I' else 'engagement and shared energy')} while making room for honest repair. Complementary types can expand you when differences are discussed directly.",
  'stressManagement':stress[code[3]],'personalGrowth':growth[code[0]],'bestWorkEnvironment':workenv[code[3]],
  'suitableCareers':careers,'careersToAvoid':avoid,'famousPeople':famous,'dailyAdvice':advice[code[2] if code[2] in advice else code[3]]
 }
ui['questions']={str(i+1):q for i,q in enumerate(questions)}
ui['compat']['friendshipText']='This pairing can build trust through shared interests and respect for each person’s social rhythm.'
ui['compat']['romanceText']='Chemistry grows when both partners translate preferences into needs instead of expecting mind-reading.'
ui['compat']['workText']='Agree on outcomes, ownership, and decision rules; different methods can then become an advantage.'
ui['compat']['tipsText']='Name your intent, ask before assuming, and summarize what you heard before offering a solution.'

os.makedirs('src/locales',exist_ok=True)
json.dump(ui,open('src/locales/en.json','w'),ensure_ascii=False,indent=2)

langs={'fa':'Persian','ar':'Arabic','tr':'Turkish','ru':'Russian','de':'German','fr':'French','es':'Spanish','it':'Italian','pt':'Portuguese','zh':'Chinese (Simplified)','ja':'Japanese','ko':'Korean','hi':'Hindi'}

def flatten(x,p=''):
 out=[]
 if isinstance(x,dict):
  for k,v in x.items():out+=flatten(v,f'{p}.{k}' if p else k)
 elif isinstance(x,list):
  for i,v in enumerate(x):out+=flatten(v,f'{p}.{i}')
 elif isinstance(x,str):out.append((p,x))
 return out

def setpath(root,path,val):
 parts=path.split('.'); cur=root
 for i,p in enumerate(parts[:-1]):
  nxt=parts[i+1];
  if isinstance(cur,list):cur=cur[int(p)]
  else:cur=cur[p]
 last=parts[-1]
 if isinstance(cur,list):cur[int(last)]=val
 else:cur[last]=val

flat=flatten(ui)
# Keep requests moderate while retaining exact object shape and interpolation tokens.
for lang,name in langs.items():
 if os.path.exists(f'src/locales/{lang}.json'):
  print('skip',lang,flush=True); continue
 print('translating',lang,len(flat),flush=True)
 out=deepcopy(ui)
 # batching joined with a marker reduces network calls
 for start in range(0,len(flat),25):
  batch=flat[start:start+25]
  texts=[v for _,v in batch]
  # protect mustache interpolation and type codes
  protected=[]; maps=[]
  for text in texts:
   m={}
   def repl(mt):
    key=f'ZXQ{len(m)}QXZ';m[key]=mt.group(0);return key
   text=re.sub(r'\{\{[^}]+\}\}|\b(?:INTJ|INTP|ENTJ|ENTP|INFJ|INFP|ENFJ|ENFP|ISTJ|ISFJ|ESTJ|ESFJ|ISTP|ISFP|ESTP|ESFP|MBTI)\b',repl,text)
   protected.append(text);maps.append(m)
  marker='\nZXSEPARATORQZ\n'
  joined=marker.join(protected)
  for attempt in range(5):
   try:
    r=requests.get('https://translate.googleapis.com/translate_a/single',params={'client':'gtx','sl':'en','tl':lang,'dt':'t','q':joined},timeout=30)
    r.raise_for_status(); trans=''.join(part[0] for part in r.json()[0] if part[0])
    pieces=re.split(r'\s*ZXSEPARATORQZ\s*',trans,flags=re.I)
    if len(pieces)!=len(batch):
     # Translators occasionally mutate the marker. Fall back to individual calls.
     pieces=[]
     for single in protected:
      rr=requests.get('https://translate.googleapis.com/translate_a/single',params={'client':'gtx','sl':'en','tl':lang,'dt':'t','q':single},timeout=30)
      rr.raise_for_status(); pieces.append(''.join(part[0] for part in rr.json()[0] if part[0]))
    break
   except Exception as e:
    if attempt==4: raise
    time.sleep(1+attempt)
  for (path,_),text,m in zip(batch,pieces,maps):
   for k,v in m.items(): text=text.replace(k,v).replace(k.lower(),v)
   setpath(out,path,text.strip())
  time.sleep(.08)
 json.dump(out,open(f'src/locales/{lang}.json','w'),ensure_ascii=False,indent=2)
 print('done',lang,flush=True)
