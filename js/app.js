const $ = id => document.getElementById(id);
const STORE = 'cybershield-professional-v1';
const freshState = {points:0,completed:[],preScore:null,postScore:null,scenarioCorrect:false};
let state;
try { state = {...freshState, ...JSON.parse(localStorage.getItem(STORE) || '{}')}; }
catch { state = {...freshState}; }

const modules = {
  social: {
    title:'Social Engineering', intro:'Social engineering uses psychological manipulation to persuade people to reveal information or perform an unsafe action. Attackers may pretend to be a colleague, manager, service provider or trusted organization.',
    tips:['Pause when a message creates pressure, fear or unusual urgency.','Verify unexpected requests using a known phone number or official channel.','Never disclose passwords, verification codes or one-time passwords.','Be cautious when someone asks you to bypass normal approval steps.'],
    remember:'A familiar name or confident voice is not proof of identity. Verify the request independently.',
    question:'A caller claims to be from technical support and asks for your one-time password to “secure” your account. What should you do?',
    options:['Share the code because the caller sounds professional.','Refuse and contact the support team through an official channel.','Send the code only after asking for the caller’s employee number.'],
    answer:1, explanation:'Correct. One-time passwords are confidential. End the conversation and contact support using a trusted, independently verified channel.'
  },
  password: {
    title:'Password Hygiene', intro:'Password hygiene is the set of habits used to create, store and protect account credentials. A password exposed on one service should not put your other accounts at risk.',
    tips:['Use a long, unique passphrase for every important account.','Avoid names, birthdays, common phrases and predictable substitutions.','Use a reputable password manager to create and store unique credentials.','Enable multi-factor authentication (MFA), especially for email and financial accounts.'],
    remember:'Never reuse passwords. A password manager and MFA provide important layers of protection.',
    question:'Which approach offers the strongest everyday password practice?',
    options:['Use one complex password for every website.','Use a unique long passphrase for each account and enable MFA.','Change one character in the same password for each website.'],
    answer:1, explanation:'Correct. Unique credentials limit password-reuse risk, while MFA adds another layer if a password is compromised.'
  },
  phishing: {
    title:'Phishing Recognition', intro:'Phishing is a deceptive message designed to make someone reveal information, open a harmful attachment, transfer money or visit a fraudulent website.',
    tips:['Check the full sender address, not only the display name.','Inspect a link destination before opening it; be cautious with shortened links.','Treat unexpected attachments, payment requests and urgent account warnings carefully.','When in doubt, visit the organization’s official website or app directly.'],
    remember:'Do not use a suspicious message link to verify that same message. Use a separate trusted route.',
    question:'An unexpected email says your account will be closed today unless you sign in using a shortened link. What is the safest response?',
    options:['Click immediately so the account is not closed.','Reply and ask the sender whether the email is genuine.','Do not click; check your account through the official website or app.'],
    answer:2, explanation:'Correct. Avoid the link and independently verify the alert through the organization’s official channel.'
  }
};

const assessmentQuestions = [
 {q:'A person creates urgency and asks you to reveal confidential information. Which risk does this most closely describe?',o:['Social engineering','Software update','Data backup'],a:0},
 {q:'What should you do with an unexpected request for your one-time password?',o:['Share it with support','Refuse and verify independently','Send it by email'],a:1},
 {q:'Which is the safest password habit?',o:['Reuse one strong password','Use a unique long passphrase for each account','Use your date of birth'],a:1},
 {q:'What does multi-factor authentication do?',o:['Adds another verification step','Makes every password public','Removes the need for passwords in all cases'],a:0},
 {q:'An unexpected message contains a shortened sign-in link. What should you do?',o:['Click it quickly','Forward it to friends','Visit the official website independently'],a:2}
];

function save(){localStorage.setItem(STORE,JSON.stringify(state));}
function render(){
 $('pointsValue').textContent=state.points;
 $('modulesValue').innerHTML=`${state.completed.length}<span class="small-total"> / 3</span>`;
 $('progressValue').textContent=`${Math.round(state.completed.length/3*100)}%`;
 $('progressBar').style.width=`${state.completed.length/3*100}%`;
 $('modulesCaption').textContent=state.completed.length===3?'All learning modules completed':`${3-state.completed.length} module${state.completed.length===2?'':'s'} remaining`;
 $('levelValue').textContent=state.points>=30?'Security Pro':state.points>=10?'Aware Learner':'Starter';
 Object.keys(modules).forEach(k=>{const el=$(`state-${k}`);if(el){el.textContent=state.completed.includes(k)?'COMPLETED':'NOT STARTED';el.classList.toggle('done',state.completed.includes(k));}});
 $('preScore').textContent=state.preScore===null?'—':`${state.preScore}%`;
 $('postScore').textContent=state.postScore===null?'—':`${state.postScore}%`;
 $('gainScore').textContent=state.preScore===null||state.postScore===null?'—':`${state.postScore-state.preScore>0?'+':''}${state.postScore-state.preScore} pts`;
 $('postTestBtn').disabled=state.completed.length!==3;
 $('postTestBtn').title=state.completed.length!==3?'Complete all three modules first':'Start the post-training assessment';
 save();
}
let currentModule=null;
function openModule(key){
 currentModule=key;const m=modules[key];
 $('modalKicker').textContent=`MODULE 0${Object.keys(modules).indexOf(key)+1} · LEARNING`;
 $('modalTitle').textContent=m.title;$('modalIntro').textContent=m.intro;
 $('modalTips').innerHTML=m.tips.map(t=>`<li>${escapeHTML(t)}</li>`).join('');
 $('modalRemember').textContent=m.remember;$('quizQuestion').textContent=m.question;
 $('quizFeedback').textContent='';$('modalDone').hidden=true;
 $('quizOptions').innerHTML=m.options.map((o,i)=>`<button class="quiz-option" data-answer="${i}">${String.fromCharCode(65+i)}. ${escapeHTML(o)}</button>`).join('');
 document.querySelectorAll('#quizOptions .quiz-option').forEach(btn=>btn.addEventListener('click',()=>gradeModule(Number(btn.dataset.answer))));
 $('lessonModal').hidden=false;document.body.style.overflow='hidden';
}
function gradeModule(choice){
 const m=modules[currentModule];const buttons=[...document.querySelectorAll('#quizOptions .quiz-option')];
 buttons.forEach((b,i)=>{b.disabled=true;if(i===m.answer)b.classList.add('correct');if(i===choice&&choice!==m.answer)b.classList.add('incorrect');});
 $('quizFeedback').textContent=(choice===m.answer?'✓ Correct. ':'Review this point. ')+m.explanation;
 if(choice===m.answer&&!state.completed.includes(currentModule)){state.completed.push(currentModule);state.points+=10;render();}
 $('modalDone').hidden=false;
}
function closeLesson(){ $('lessonModal').hidden=true;document.body.style.overflow='';render(); }
$('closeLesson').addEventListener('click',closeLesson);$('modalDone').addEventListener('click',closeLesson);
document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>openModule(b.dataset.open)));
$('beginBtn').addEventListener('click',()=>$('learning-path').scrollIntoView({behavior:'smooth'}));

let testType='pre',testIndex=0,testCorrect=0,answered=false;
function startTest(type){
 if(type==='post'&&state.completed.length!==3)return;
 testType=type;testIndex=0;testCorrect=0;answered=false;
 $('testKicker').textContent=type==='pre'?'BASELINE ASSESSMENT':'POST-TRAINING ASSESSMENT';
 $('testTitle').textContent=type==='pre'?'What do you know today?':'What have you learned?';
 $('testResult').hidden=true;$('testQuestion').hidden=false;$('testOptions').hidden=false;$('testFeedback').textContent='';$('nextQuestion').hidden=false;
 showTestQuestion();$('testModal').hidden=false;document.body.style.overflow='hidden';
}
function showTestQuestion(){
 const q=assessmentQuestions[testIndex];answered=false;
 $('testCount').textContent=`QUESTION ${testIndex+1} OF ${assessmentQuestions.length}`;
 $('testProgress').style.width=`${(testIndex+1)/assessmentQuestions.length*100}%`;
 $('testQuestion').textContent=q.q;$('testFeedback').textContent='';$('nextQuestion').disabled=true;
 $('nextQuestion').textContent=testIndex===assessmentQuestions.length-1?'View results':'Next question →';
 $('testOptions').innerHTML=q.o.map((o,i)=>`<button class="quiz-option" data-test-answer="${i}">${String.fromCharCode(65+i)}. ${escapeHTML(o)}</button>`).join('');
 document.querySelectorAll('[data-test-answer]').forEach(b=>b.addEventListener('click',()=>answerTest(Number(b.dataset.testAnswer))));
}
function answerTest(choice){
 if(answered)return;answered=true;const q=assessmentQuestions[testIndex];
 document.querySelectorAll('[data-test-answer]').forEach((b,i)=>{b.disabled=true;if(i===q.a)b.classList.add('correct');if(i===choice&&choice!==q.a)b.classList.add('incorrect');});
 if(choice===q.a)testCorrect++;
 $('testFeedback').textContent=choice===q.a?'✓ Correct.':'Not quite. Review the learning principles and continue.';
 $('nextQuestion').disabled=false;
}
function finishTest(){
 const score=Math.round(testCorrect/assessmentQuestions.length*100);
 if(testType==='pre')state.preScore=score;else state.postScore=score;
 render();
 $('testQuestion').hidden=true;$('testOptions').hidden=true;$('testFeedback').textContent='';$('nextQuestion').hidden=true;
 const extra=testType==='pre'?'Your baseline is saved. Complete the learning modules, then take the post-test.':`Knowledge gain: ${state.postScore-state.preScore>0?'+':''}${state.postScore-state.preScore} percentage points compared with your baseline.`;
 $('testResult').hidden=false;$('testResult').innerHTML=`<div class="result-panel"><p class="eyebrow">ASSESSMENT COMPLETE</p><strong>${score}%</strong><p>You answered ${testCorrect} of ${assessmentQuestions.length} questions correctly.</p><p>${extra}</p><button class="btn btn-primary" id="resultClose">Return to dashboard</button></div>`;
 $('resultClose').addEventListener('click',closeTest);
}
$('nextQuestion').addEventListener('click',()=>{if(!answered)return;if(testIndex===assessmentQuestions.length-1)finishTest();else{testIndex++;showTestQuestion();}});
function closeTest(){$('testModal').hidden=true;document.body.style.overflow='';render();}
$('closeTest').addEventListener('click',closeTest);
$('preTestBtn').addEventListener('click',()=>startTest('pre'));
$('postTestBtn').addEventListener('click',()=>startTest('post'));
$('postTestBtn').disabled=true;
function escapeHTML(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
render();
