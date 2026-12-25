'use strict';
const answers=JSON.parse(document.getElementById('answers').textContent);
const score=document.getElementById('lesson-score');
const answered=new Map();
for(const [i,field] of Array.from(document.querySelectorAll('#lesson fieldset')).entries()){
 const q=answers[i],radios=Array.from(field.querySelectorAll('input[type=radio]')),button=field.querySelector('button'),feed=field.querySelector('.feedback');
 for(const r of radios)r.addEventListener('change',()=>button.disabled=false);
 button.addEventListener('click',()=>{
  if(answered.has(i)){
   answered.delete(i);radios.forEach(r=>{r.disabled=false;r.checked=false;});feed.replaceChildren();button.textContent='Antwort prüfen';button.disabled=true;radios[0].focus();score.textContent='';return;
  }
  const pick=radios.findIndex(r=>r.checked);if(pick<0)return;
  const good=pick===q.answer;answered.set(i,good);const status=document.createElement('span'),explanation=document.createElement('span');status.textContent=good?'Richtig!':'Richtige Antwort: '+radios[q.answer].nextElementSibling.textContent;explanation.textContent=q.why;explanation.className='en';explanation.lang='en';feed.replaceChildren(status,explanation);
  radios.forEach(r=>r.disabled=true);button.textContent='Erneut versuchen';if(answered.size===answers.length)score.textContent=`${[...answered.values()].filter(Boolean).length} von ${answers.length} richtig.`;
 });
}
