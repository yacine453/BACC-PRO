const branches = [
  {id:"common",name:"جذع مشترك",years:["1AS"],desc:"علوم وتكنولوجيا • آداب"},
  {id:"science",name:"علوم تجريبية",years:["2AS","3AS"],desc:"شعبة علمية"},
  {id:"math",name:"رياضيات",years:["2AS","3AS"],desc:"شعبة علمية"},
  {id:"tech",name:"تقني رياضي",years:["2AS","3AS"],desc:"هندسة وتقنيات"},
  {id:"management",name:"تسيير واقتصاد",years:["2AS","3AS"],desc:"شعبة اقتصادية"},
  {id:"philosophy",name:"آداب وفلسفة",years:["2AS","3AS"],desc:"شعبة أدبية"},
  {id:"languages",name:"لغات أجنبية",years:["2AS","3AS"],desc:"شعبة لغات"},
  {id:"arts",name:"فنون",years:["2AS","3AS"],desc:"مسار فني"},
  {id:"literature",name:"آداب",years:["2AS","3AS"],desc:"مسار أدبي"}
];
const yearNames={"1AS":"الأولى ثانوي","2AS":"الثانية ثانوي","3AS":"الثالثة ثانوي"};
const samples=[
 {id:"s1",title:"منهجية تحليل وثيقة علمية",year:"2AS",branch:"science",subject:"علوم الطبيعة والحياة",type:"ملخص",description:"خطوات منظمة لملاحظة الوثيقة وتحليل المعطيات واستخلاص النتائج وفق منهجية واضحة.",icon:"🧬"},
 {id:"s2",title:"الدوال العددية: المفاهيم الأساسية",year:"2AS",branch:"science",subject:"الرياضيات",type:"درس",description:"مراجعة مجال التعريف والتمثيل البياني وصور الأعداد وقراءة المنحنيات.",icon:"📐"},
 {id:"s3",title:"الحركة والقوى",year:"1AS",branch:"common",subject:"العلوم الفيزيائية",type:"درس",description:"مدخل إلى وصف الحركة والتأثيرات الميكانيكية وتمثيل القوى.",icon:"⚛️"},
 {id:"s4",title:"منهجية الإجابة في التاريخ",year:"3AS",branch:"philosophy",subject:"التاريخ",type:"ملخص",description:"تنظيم الإجابة وتحليل السندات وبناء فقرة تاريخية مترابطة.",icon:"🌍"},
 {id:"s5",title:"الاحتمالات",year:"3AS",branch:"math",subject:"الرياضيات",type:"تمرين محلول",description:"مفاهيم التجربة العشوائية والحوادث وحساب الاحتمالات مع أمثلة تدريبية.",icon:"📊"},
 {id:"s6",title:"أساسيات المحاسبة",year:"3AS",branch:"management",subject:"التسيير المحاسبي والمالي",type:"درس",description:"مراجعة المفاهيم المحاسبية الأساسية وطريقة تنظيم الحسابات.",icon:"💼"},
 {id:"s7",title:"التعبير الكتابي",year:"2AS",branch:"languages",subject:"اللغة الإنجليزية",type:"ملخص",description:"تنظيم الفقرة واستعمال الروابط اللغوية وتحسين بناء النص.",icon:"🌐"},
 {id:"s8",title:"التركيب الكهربائي",year:"3AS",branch:"tech",subject:"الهندسة الكهربائية",type:"درس",description:"مفاهيم تمهيدية حول الدارات والرموز وقراءة المخططات.",icon:"🔌"},
 {id:"s9",title:"تحليل نص أدبي",year:"2AS",branch:"literature",subject:"اللغة العربية",type:"منهجية",description:"خطوات فهم النص وتحديد الأفكار والصور والأساليب.",icon:"✍️"}
];
let customResources=JSON.parse(localStorage.getItem("bacc_custom")||"[]");
let favorites=JSON.parse(localStorage.getItem("bacc_favorites")||"[]");
let activeBranch="all", favoritesOnly=false;
const $=s=>document.querySelector(s);
const allResources=()=>[...samples,...customResources];
function branchName(id){return branches.find(b=>b.id===id)?.name||id}
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2300)}
function initBranchOptions(){
 $("#branchFilter").innerHTML='<option value="all">كل الشعب</option>'+branches.map(b=>`<option value="${b.id}">${b.name}</option>`).join("");
 $("#adminBranch").innerHTML=branches.map(b=>`<option value="${b.id}">${b.name}</option>`).join("");
 renderBranches();renderResources();
}
function renderBranches(){
 const year=$("#yearFilter").value;
 const list=branches.filter(b=>year==="all"||b.years.includes(year));
 $("#branchGrid").innerHTML=list.map(b=>`<button class="branch-chip ${activeBranch===b.id?"selected":""}" data-branch="${b.id}">${b.name}<small>${b.desc}</small></button>`).join("");
 document.querySelectorAll("[data-branch]").forEach(btn=>btn.addEventListener("click",()=>{activeBranch=activeBranch===btn.dataset.branch?"all":btn.dataset.branch;$("#branchFilter").value=activeBranch;renderBranches();renderResources()}));
}
function renderResources(){
 const year=$("#yearFilter").value, branch=$("#branchFilter").value, q=$("#searchInput").value.trim().toLowerCase();
 const items=allResources().filter(r=>(year==="all"||r.year===year)&&(branch==="all"||r.branch===branch)&&(!favoritesOnly||favorites.includes(r.id))&&(!q||[r.title,r.subject,r.description,r.type,branchName(r.branch)].join(" ").toLowerCase().includes(q)));
 $("#resultCount").textContent=`${items.length} مورد`;
 $("#resourceGrid").innerHTML=items.map(r=>`<article class="resource-card"><div class="resource-meta"><span class="resource-icon">${r.icon||"📘"}</span><span class="type-tag">${r.type}</span></div><h4>${escapeHtml(r.title)}</h4><p>${escapeHtml(r.description)}</p><div class="resource-footer"><small>${yearNames[r.year]} • ${escapeHtml(r.subject)}</small><button class="text-btn" data-open="${r.id}">عرض التفاصيل ←</button></div></article>`).join("");
 $("#emptyState").classList.toggle("hidden",items.length!==0);$("#resourceGrid").classList.toggle("hidden",items.length===0);
 document.querySelectorAll("[data-open]").forEach(b=>b.addEventListener("click",()=>openResource(b.dataset.open)));
 $("#favoriteCount").textContent=favorites.length;
}
function escapeHtml(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function openResource(id){
 const r=allResources().find(x=>x.id===id);if(!r)return;
 const saved=favorites.includes(id);
 $("#resourceDetails").innerHTML=`<div class="eyebrow">${yearNames[r.year]} • ${branchName(r.branch)}</div><h2>${escapeHtml(r.title)}</h2><div class="resource-detail-meta"><span class="pill">${escapeHtml(r.type)}</span><span class="pill">${escapeHtml(r.subject)}</span></div><div class="detail-description">${escapeHtml(r.description)}</div><p>هذا المورد نموذج تنظيمي. أضف رابط ملف الدرس أو محتواه من لوحة الإدارة قبل نشره للتلاميذ.</p><div class="detail-actions"><button class="primary-btn" id="saveFavorite">${saved?"إزالة من المفضلة":"☆ حفظ في المفضلة"}</button>${r.url?`<a class="secondary-btn" href="${escapeHtml(r.url)}" target="_blank" rel="noopener">فتح المورد ↗</a>`:""}</div>`;
 $("#saveFavorite").addEventListener("click",()=>{favorites=saved?favorites.filter(x=>x!==id):[...favorites,id];localStorage.setItem("bacc_favorites",JSON.stringify(favorites));renderResources();openResource(id);toast(saved?"تمت الإزالة من المفضلة":"تم الحفظ في المفضلة")});
 $("#resourceModal").classList.remove("hidden");
}
$("#yearFilter").addEventListener("change",()=>{activeBranch="all";$("#branchFilter").value="all";renderBranches();renderResources()});
$("#branchFilter").addEventListener("change",()=>{activeBranch=$("#branchFilter").value;renderBranches();renderResources()});
$("#searchInput").addEventListener("input",renderResources);
$("#showFavorites").addEventListener("click",()=>{favoritesOnly=!favoritesOnly;$("#showFavorites").textContent=favoritesOnly?"عرض كل الموارد":"عرض المفضلة";$("#library").scrollIntoView({behavior:"smooth"});renderResources();toast(favoritesOnly?"عرض الموارد المحفوظة":"عرض كل الموارد")});
$("#openAdmin").addEventListener("click",()=>$("#adminModal").classList.remove("hidden"));
$("#resourceForm").addEventListener("submit",e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target).entries());customResources.unshift({...d,id:"c"+Date.now(),icon:"📘"});localStorage.setItem("bacc_custom",JSON.stringify(customResources));e.target.reset();$("#adminModal").classList.add("hidden");initBranchOptions();toast("تم حفظ المورد في هذا المتصفح")});
document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>$("#"+b.dataset.close).classList.add("hidden")));
document.querySelectorAll(".modal").forEach(m=>m.addEventListener("click",e=>{if(e.target===m)m.classList.add("hidden")}));
$("#themeBtn").addEventListener("click",()=>{document.body.classList.toggle("light");localStorage.setItem("bacc_theme",document.body.classList.contains("light")?"light":"dark")});
if(localStorage.getItem("bacc_theme")==="light")document.body.classList.add("light");
$("#menuBtn").addEventListener("click",()=>$(".desktop-nav").classList.toggle("open"));
document.querySelectorAll(".desktop-nav a").forEach(a=>a.addEventListener("click",()=>$(".desktop-nav").classList.remove("open")));
$("#yearNow").textContent=new Date().getFullYear();

$("#calcBtn").addEventListener("click",()=>{const vals=[[$("#grade1").value,$("#coef1").value],[$("#grade2").value,$("#coef2").value]].filter(x=>x[0]!==""&&Number(x[1])>0);if(!vals.length){$("#calcResult").textContent="أدخل علامة واحدة على الأقل";return}const sum=vals.reduce((a,x)=>a+Number(x[0])*Number(x[1]),0),coef=vals.reduce((a,x)=>a+Number(x[1]),0);$("#calcResult").textContent=(sum/coef).toFixed(2)+" / 20"});
let seconds=1500,timer=null;
function showTimer(){const m=String(Math.floor(seconds/60)).padStart(2,"0"),s=String(seconds%60).padStart(2,"0");$("#timerDisplay").textContent=m+":"+s}
$("#timerStart").addEventListener("click",()=>{if(timer){clearInterval(timer);timer=null;$("#timerStart").textContent="استئناف";return}$("#timerStart").textContent="إيقاف مؤقت";timer=setInterval(()=>{seconds--;showTimer();if(seconds<=0){clearInterval(timer);timer=null;$("#timerStart").textContent="ابدأ مجدداً";toast("انتهت جلسة التركيز! خذ استراحة قصيرة.")}},1000)});
$("#timerReset").addEventListener("click",()=>{clearInterval(timer);timer=null;seconds=1500;showTimer();$("#timerStart").textContent="ابدأ"});
const questions=[
 {q:"ما الوحدة الأساسية لقياس شدة التيار الكهربائي؟",a:["الأمبير","الفولت","الأوم"],c:0,why:"الأمبير هو وحدة قياس شدة التيار الكهربائي."},
 {q:"كم يساوي مجموع زوايا المثلث في الهندسة الإقليدية؟",a:["90°","180°","360°"],c:1,why:"مجموع الزوايا الداخلية لأي مثلث يساوي 180 درجة."},
 {q:"ما العضية المسؤولة أساساً عن إنتاج الطاقة في الخلية؟",a:["النواة","الميتوكوندريا","الغشاء الخلوي"],c:1,why:"الميتوكوندريا موقع أساسي للتنفس الخلوي وإنتاج ATP."}
];let qi=0,score=0;
function showQuestion(){const q=questions[qi];$("#quizContent").innerHTML=`<div class="eyebrow">السؤال ${qi+1} من ${questions.length}</div><h2>${q.q}</h2><div>${q.a.map((a,i)=>`<button class="quiz-option" data-answer="${i}">${a}</button>`).join("")}</div><p id="quizFeedback"></p><button class="primary-btn hidden" id="nextQuestion">${qi===questions.length-1?"عرض النتيجة":"السؤال التالي ←"}</button>`;document.querySelectorAll("[data-answer]").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll("[data-answer]").forEach(x=>x.disabled=true);const n=Number(b.dataset.answer);if(n===q.c){score++;b.classList.add("correct")}else{b.classList.add("wrong");document.querySelector(`[data-answer="${q.c}"]`).classList.add("correct")}$("#quizFeedback").textContent=q.why;$("#nextQuestion").classList.remove("hidden")}));$("#nextQuestion").addEventListener("click",()=>{qi++;if(qi<questions.length)showQuestion();else $("#quizContent").innerHTML=`<div class="eyebrow">انتهى الاختبار</div><h2>نتيجتك: ${score} من ${questions.length}</h2><p>${score===3?"ممتاز! أداء رائع.":"واصل التدريب، فكل محاولة فرصة للتعلم."}</p><button class="primary-btn" id="quizAgain">إعادة الاختبار</button>`;const again=$("#quizAgain");if(again)again.addEventListener("click",()=>{qi=0;score=0;showQuestion()})})}
$("#startQuiz").addEventListener("click",()=>{qi=0;score=0;showQuestion();$("#quizModal").classList.remove("hidden")});
initBranchOptions();showTimer();
