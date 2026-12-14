const K={teams:'asfan.stage.teams',imprints:'asfan.stage.imprints',boxes:'asfan.stage.boxes',done:'asfan.stage.done',winner:'asfan.stage.winner',muted:'asfan.stage.muted'};
const initialTeams=[{name:'فريق الضاد',score:0},{name:'فريق البيان',score:0},{name:'فريق الفصاحة',score:0},{name:'فريق الإبداع',score:0}];
const get=(k,d)=>{try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch{return d}};const set=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const $=(s,root=document)=>root.querySelector(s),$$=(s,root=document)=>[...root.querySelectorAll(s)],arab=n=>new Intl.NumberFormat('ar-SA').format(n);
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>e.classList.remove('show'),2600)}
function safeText(t){return String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
let audioContext=null,muted=get(K.muted,false);function tone(kind='good'){if(muted)return;try{audioContext??=new(window.AudioContext||window.webkitAudioContext)();const now=audioContext.currentTime;const seq=kind==='good'?[660,880,1100]:kind==='bad'?[230,170]:[440,660,880];seq.forEach((hz,i)=>{const osc=audioContext.createOscillator(),gain=audioContext.createGain();osc.type='sine';osc.frequency.value=hz;gain.gain.setValueAtTime(.0001,now+i*.11);gain.gain.exponentialRampToValueAtTime(.12,now+i*.11+.02);gain.gain.exponentialRampToValueAtTime(.0001,now+i*.11+.16);osc.connect(gain);gain.connect(audioContext.destination);osc.start(now+i*.11);osc.stop(now+i*.11+.17);});}catch{}}
function burst(){for(let i=0;i<65;i++){const s=document.createElement('span');s.textContent=['✦','✧','•','ض'][i%4];s.style.cssText=`position:fixed;z-index:300;pointer-events:none;top:-28px;right:${Math.random()*100}vw;color:${['#51f631','#0866f5','#3433dc','#fff'][i%4]};font-size:${16+Math.random()*28}px;animation:confetti ${1.9+Math.random()*1.8}s cubic-bezier(.15,.68,.34,1) forwards`;document.body.append(s);setTimeout(()=>s.remove(),4000);}if(!$('#confettiStyle')){const style=document.createElement('style');style.id='confettiStyle';style.textContent='@keyframes confetti{to{transform:translateY(112vh) rotate(740deg);opacity:.2}}';document.head.append(style);}}

// Short school-screen scripts: questions are separated by category and level.
const Q={
 typo:[
  {level:'middle',p:'أين الخطأ؟ «قرأت الطالبه قصةً جميلة.» اختاري كتابة الكلمة الصحيحة.',a:'الطالبة',options:['الطالبة','الطالبه','الطالبت','الطالبات'],e:'تُكتب تاء الاسم المؤنث المربوطة «ة» عند الوقف هاءً وعند الوصل تاءً.'},
  {level:'middle',p:'صححن الجملة: «ذهبت الى المكتبة.»',a:'ذهبت إلى المكتبة.',options:['ذهبت إلى المكتبة.','ذهبت الى المكتبه.','ذهبت الي المكتبة.','ذهبت ألا المكتبة.'],e:'«إلى» همزتها همزة قطع تُكتب تحت الألف.'},
  {level:'middle',p:'أيّهما أصح في الكتابة؟',a:'مسؤولية',options:['مسؤولية','مسئولية','مسؤلية','مسؤوليه'],e:'الرسم الإملائي الأشهر: مسؤولية، وتكتب الهمزة المتوسطة على الواو.'},
  {level:'secondary',p:'اكتشفن الخطأ النحوي وصححن الجملة: «إنَّ اللغةُ العربيةَ جميلةٌ.»',a:'إنَّ اللغةَ العربيةَ جميلةٌ.',options:['إنَّ اللغةَ العربيةَ جميلةٌ.','إنَّ اللغةُ العربيةُ جميلةٌ.','إنَّ اللغةَ العربيةِ جميلةٌ.','إنَّ اللغةِ العربيةَ جميلةٌ.'],e:'اسم إنّ منصوب، وخبرها مرفوع.'},
  {level:'secondary',p:'صححن الضبط: «لم تسعى الطالبةُ إلى التميّز.»',a:'لم تسعَ الطالبةُ إلى التميّز.',options:['لم تسعَ الطالبةُ إلى التميّز.','لم تسعى الطالبةُ إلى التميّز.','لم تسعي الطالبةُ إلى التميّز.','لم تسعو الطالبةُ إلى التميّز.'],e:'الفعل المعتل الآخر يُجزم بحذف حرف العلة بعد «لم».'},
  {level:'secondary',p:'اكتشفن الخطأ: «إنَّ الطالباتُ مبدعاتٌ.»',a:'إنَّ الطالباتِ مبدعاتٌ.',options:['إنَّ الطالباتِ مبدعاتٌ.','إنَّ الطالباتُ مبدعاتٌ.','إنَّ الطالباتَ مبدعاتٌ.','إنَّ الطالباتٌ مبدعاتٌ.'],e:'اسم إنَّ منصوب، وعلامة نصبه الكسرة نيابةً عن الفتحة في جمع المؤنث السالم.'}
 ],
 vocab:[
  {level:'middle',p:'ما معنى «أريج»؟',a:'رائحة طيبة فواحة',e:'يقال: أريج الزهر، أي عبيره.'},
  {level:'middle',p:'ما معنى «ديمة»؟',a:'مطر يدوم في سكون',e:'الديمة مطر يدوم بلا رعد ولا برق.'},
  {level:'middle',p:'ما معنى «السَّنا»؟',a:'الضياء والرفعة',e:'السنا هو الضوء واللمعان، ويأتي للرفعة والبهاء.'},
  {level:'secondary',p:'ما معنى «السُّلافة»؟',a:'خلاصة الشيء وأفضله',e:'السلافة خيار كل شيء وخالصه.'},
  {level:'secondary',p:'ما معنى «الوَشي»؟',a:'نقش الثوب وزخرفته',e:'الوَشي تحسين الثوب بنقوش وألوان؛ ويستعمل مجازًا للتزيين.'},
  {level:'secondary',p:'ما معنى «الوَجْد» بحسب السياق؟',a:'الحب أو الحزن الشديد',e:'تتعدد دلالة الوجد، ومنها شدة الحب أو الحزن.'}
 ],
 scramble:[
  {level:'middle',p:'رتّبن الحروف لتكوين كلمة: (غ ـ ة ـ ل)',a:'لغة',options:['لغة','غلة','لهغ','ةغل'],e:'اللغة نظام من الأصوات والكلمات يتواصل به الناس.'},
  {level:'middle',p:'رتّبن الحروف: (ج ـ ب ـ ر)',a:'جبر',options:['جبر','برج','جرب','ربج'],e:'الجبر إصلاح الكسر؛ ومنها «الجبر» اسم علم رياضي.'},
  {level:'middle',p:'رتّبن الحروف: (ر ـ ا ـ ح ـ و)',a:'حوار',options:['حوار','حاور','روح','وارح'],e:'الحوار تبادل الحديث بين طرفين أو أكثر.'},
  {level:'secondary',p:'رتّبن الحروف: (ب ـ د ـ إ ـ ا ـ ع)',a:'إبداع',options:['إبداع','إبداعة','بداع','عابد'],e:'الإبداع ابتكار ما يحمل جدةً وقيمة.'},
  {level:'secondary',p:'رتّبن الحروف: (ف ـ ض ـ ا ـ ء)',a:'فضاء',options:['فضاء','فداء','فاضء','أفضا'],e:'فضاء الشيء سعته؛ ويستعمل لمساحة التعبير.'},
  {level:'secondary',p:'رتّبن الحروف: (س ـ ا ـ ت ـ ع ـ ا ـ ر ـ ة)',a:'استعارة',options:['استعارة','استعاره','عارةاست','استعراة'],e:'الاستعارة نقل لفظ لمعنى آخر لعلاقة المشابهة.'}
 ],
 poetry:[
  {level:'middle',p:'أكملن: «إذا غامرتَ في شرفٍ مرومٍ…»',a:'فلا تقنعْ بما دونَ النجومِ',e:'من شعر أبي الطيب المتنبي.'},
  {level:'middle',p:'أكملن: «الخيلُ والليلُ والبيداءُ تعرفني…»',a:'والسيفُ والرمحُ والقرطاسُ والقلمُ',e:'من قصيدة المتنبي في مدح سيف الدولة.'},
  {level:'middle',p:'أكملن: «على قدرِ أهلِ العزمِ تأتي العزائمُ…»',a:'وتأتي على قدرِ الكرامِ المكارمُ',e:'من شعر المتنبي؛ يصوّر تناسب الطموح والإنجاز.'},
  {level:'secondary',p:'أكملن: «ومن يجعلِ المعروفَ في غيرِ أهلِه…»',a:'يكنْ حمدُه ذمًّا عليه ويندمِ',e:'بيت منسوب إلى زهير بن أبي سلمى.'},
  {level:'secondary',p:'أكملن: «إذا الشعبُ يومًا أراد الحياةَ…»',a:'فلا بد أن يستجيب القدرُ',e:'من أبيات أبي القاسم الشابي.'},
  {level:'secondary',p:'أكملن: «وما نيلُ المطالبِ بالتمنّي…»',a:'ولكن تؤخذ الدنيا غلابا',e:'بيت مشهور من شعر أحمد شوقي.'}
 ],
 who:[
  {level:'middle',p:'مَن الشاعر الملقب بأبي الطيب، وصاحب بيت «الخيل والليل والبيداء تعرفني»؟',a:'أبو الطيب المتنبي',e:'من أبرز شعراء العصر العباسي.'},
  {level:'middle',p:'مَن الشاعر الذي قال: «إذا الشعب يومًا أراد الحياة»؟',a:'أبو القاسم الشابي',e:'شاعر تونسي من رواد الشعر العربي الحديث.'},
  {level:'middle',p:'مَن الأديب العربي الذي اشتهر بكتاب «الأيام»؟',a:'طه حسين',e:'أديب وناقد مصري لُقّب بعميد الأدب العربي.'},
  {level:'secondary',p:'مَن الشاعر الجاهلي صاحب معلقة «قفا نبكِ من ذكرى حبيب ومنزل»؟',a:'امرؤ القيس',e:'يُعد من أشهر شعراء المعلقات.'},
  {level:'secondary',p:'مَن الشاعر صاحب ديوان «لزوم ما لا يلزم»؟',a:'أبو العلاء المعري',e:'شاعر وفيلسوف من العصر العباسي.'},
  {level:'secondary',p:'مَن الأديب المصري الحاصل على نوبل في الأدب عام ١٩٨٨؟',a:'نجيب محفوظ',e:'كاتب وروائي عربي نال جائزة نوبل في الأدب.'}
 ],
 minute:[
  {level:'middle',p:'في سباق الدقيقة: ما جمع «كتاب»؟',a:'كُتُب',e:'جمع تكسير.'},
  {level:'middle',p:'ما ضد «الشجاعة»؟',a:'الجُبن',e:'الجُبن ضد الشجاعة.'},
  {level:'middle',p:'ما مفرد «أقلام»؟',a:'قلم',e:'أقلام جمع تكسير.'},
  {level:'middle',p:'أيّ علامة ترسم في آخر الجملة التامة؟',a:'النقطة',e:'توضع النقطة عند اكتمال معنى الجملة.'},
  {level:'secondary',p:'ما مصدر الفعل «أبدع»؟',a:'إبداع',e:'مصدر الفعل الرباعي أبدع: إبداع.'},
  {level:'secondary',p:'ما نوع «لكنَّ» في: «لكنَّ الحوارَ مفيدٌ»؟',a:'حرف ناسخ',e:'لكنّ من أخوات إنّ، تنصب الاسم وترفع الخبر.'},
  {level:'secondary',p:'ما مرادف «يُجيد»؟',a:'يُتقن',e:'أجاد الشيء أي أتقنه.'},
  {level:'secondary',p:'ما ضد «الإيجاز»؟',a:'الإطناب',e:'الإطناب بسط القول، وهو ضد الإيجاز.'}
 ],
 guess:[
  {level:'middle',p:'خمنّ الكلمة من التلميحات التدريجية:',hints:['أنا حرف عربي.','أحمل اسم يوم الاحتفاء بلغتنا.','أنا حرف فريد ارتبط بلقب اللغة.'],a:'ضاد',e:'الضاد من الحروف العربية، ومنه لقب «لغة الضاد».'},
  {level:'middle',p:'خمنّ الكلمة من التلميحات التدريجية:',hints:['أنا علامة ترقيم.','أظهر في نهاية الجملة التامة.','شكلي نقطة صغيرة.'],a:'النقطة',e:'توضع النقطة عند نهاية الجملة المكتملة.'},
  {level:'middle',p:'خمنّ الكلمة:',hints:['أحمل معنى وطنيًا.','أكتب وأتحدث بها.','هي لغتنا العربية.'],a:'الهوية',e:'الهوية ما يميز الفرد أو الجماعة من سمات وانتماء.'},
  {level:'secondary',p:'خمنّ المصطلح:',hints:['أنا صورة بيانية.','أحذف أحد طرفي التشبيه.','أقول: «ابتسم الصباح».'],a:'استعارة مكنية',e:'أُسندت صفة الابتسام إلى الصباح؛ حُذف المشبه به وبقيت قرينته.'},
  {level:'secondary',p:'خمنّ المصطلح:',hints:['أجمع بين كلمتين متضادتين.','أظهر المعنى بالمقابلة.','مثل: الليل والنهار.'],a:'طباق',e:'الطباق الجمع بين لفظين متضادين في المعنى.'},
  {level:'secondary',p:'خمنّ الكلمة:',hints:['أدل على حدث بلا زمن.','من أمثلتي: كتابة وقراءة.','أنا صيغة صرفية.'],a:'المصدر',e:'المصدر اسم يدل على الحدث من غير ارتباط بزمن.'}
 ],
 memory:[
  {level:'middle',p:'طابقن الكلمات مع معانيها في لعبة الذاكرة.',a:'أريج: رائحة طيبة • ديمة: مطر هادئ • سنا: ضياء • وَشي: نقش الثوب',e:'تذكّرن المفردة ومعناها، ثم أعِدن المحاولة بأزواج أسرع.'},
  {level:'secondary',p:'طابقن المفردات بدلالاتها الدقيقة.',a:'أريج: رائحة طيبة • ديمة: مطر هادئ • سنا: ضياء • وَشي: نقش الثوب',e:'التذكر البصري يقوّي الصلة بين اللفظ ودلالته.'}
 ],
 truth:[
  {level:'middle',p:'صح أم خطأ؟ تكتب العربية من اليمين إلى اليسار.',a:'صح',e:'اتجاه الكتابة العربية من اليمين إلى اليسار.'},
  {level:'middle',p:'صح أم خطأ؟ تُعد «إلى» بهمزة وصل.',a:'خطأ',e:'«إلى» تبدأ بهمزة قطع تحت الألف.'},
  {level:'middle',p:'صح أم خطأ؟ الفاعل في الغالب مرفوع.',a:'صح',e:'الفاعل مرفوع، وعلامة رفعه الأصلية الضمة.'},
  {level:'secondary',p:'صح أم خطأ؟ العربية إحدى اللغات الرسمية الست في الأمم المتحدة.',a:'صح',e:'تُعد العربية واحدة من اللغات الرسمية الست للأمم المتحدة.'},
  {level:'secondary',p:'صح أم خطأ؟ «لم» تنصب الفعل المضارع.',a:'خطأ',e:'لم تجزم الفعل المضارع، ولا تنصبه.'},
  {level:'secondary',p:'صح أم خطأ؟ في التشبيه البليغ تُحذف أداة التشبيه ووجه الشبه.',a:'صح',e:'يتألف التشبيه البليغ من المشبه والمشبه به، وتحذف الأداة ووجه الشبه.'}
 ],
 proverb:[
  {level:'middle',p:'أكملن المثل: «الصديق وقت …»',a:'الضيق',e:'المثل يحث على وفاء الصديق عند الشدائد.'},
  {level:'middle',p:'أكملن المثل: «في التأني …»',a:'السلامة، وفي العجلة الندامة',e:'يدعو المثل إلى التروي قبل اتخاذ القرار.'},
  {level:'middle',p:'أكملن المثل: «من جدّ …»',a:'وجد',e:'أي من اجتهد بلغ مراده.'},
  {level:'secondary',p:'أكملن المثل: «ربَّ أخٍ لك لم تلده …»',a:'أمك',e:'يقال في الصديق الوفي الذي بمنزلة الأخ.'},
  {level:'secondary',p:'أكملن المثل: «الكتاب يُقرأ من …»',a:'عنوانه',e:'يُستعمل للتعبير عن دلالة المقدمات على ما بعدها.'},
  {level:'secondary',p:'أكملن المثل: «عند الامتحان يُكرم المرء أو …»',a:'يُهان',e:'أي تظهر نتيجة الاستعداد والعمل عند الاختبار.'}
 ]
};

const secrets=[
 ['لماذا ١٨ ديسمبر؟','في ١٨ ديسمبر ١٩٧٣ اعتمدت الجمعية العامة للأمم المتحدة العربية لغةً رسمية.'],
 ['لقبٌ له حكاية','«لغة الضاد» لقب اشتهر به العربية، نسبة إلى حرف الضاد المميز في تقاليد أصواتها.'],
 ['كلمة تسافر','وصلت كلمة «الجبر» إلى الإنجليزية عبر مسارات أوروبية تاريخية في صورة algebra.'],
 ['لغةُ خطوط','من الخطوط العربية: النسخ والثلث والرقعة والديواني والكوفي؛ لكل منها ملامح واستعمالات.'],
 ['اليوم العالمي','بدأت اليونسكو الاحتفاء السنوي باليوم العالمي للغة العربية عام ٢٠١٢.'],
 ['لغةٌ متنوعة','للعربية تنوعات محكية وثقافية متعددة، وهي مساحة للتواصل وتبادل الخبرات.'],
 ['صورة بلاغية','في «ابتسم الصباح» استعارة مكنية؛ أُسند فعل إنساني إلى الصباح.'],
 ['أصل «صِفر»','ترتبط كلمتا zero وcipher تاريخيًا بمسارات من اللفظ العربي «صِفر».']
];
const rare=[['أريج','الرائحة الطيبة الفوّاحة'],['ديمة','مطر يدوم في سكون'],['سنا','الضياء والرفعة'],['سلافة','خلاصة الشيء وأفضله'],['وَشي','نقش الثوب وزخرفته'],['وَجد','الحب أو الحزن الشديد'],['أُوار','حرّ النار أو الشمس'],['غسق','أول ظلمة الليل']];
const wordChallenges=[
 {p:'أي كلمة إنجليزية ارتبط أصلها بكلمة «الجبر»؟',o:['algebra','garden','window'],a:'algebra',e:'وصلت algebra عبر لغات أوروبية من العربية «الجبر». '},
 {p:'أي كلمة أوروبية ترتبط تاريخيًا بكلمة «قهوة» العربية؟',o:['coffee','paper','orange'],a:'coffee',e:'انتقلت كلمة القهوة عبر التركية والإيطالية إلى لغات أوروبية.'},
 {p:'أي كلمة إنجليزية ارتبطت بـ«صِفر» العربية؟',o:['cipher','candle','circle'],a:'cipher',e:'تعود cipher عبر مسارات لاتينية وأوروبية إلى العربية «صِفر».'},
 {p:'أي كلمة إنجليزية ترتبط بمسار تاريخي من «السُّكَّر»؟',o:['sugar','silver','summer'],a:'sugar',e:'انتقلت الكلمة عبر لغات عدة؛ العربية محطة في هذا المسار التاريخي.'}
];
const wheelPrompts=['اذكرن ثلاث كلمات تبدأ بحرف الضاد','صححن خطأً إملائيًا تختاره المعلمة','اذكرن مرادف كلمة «بهاء»','اذكرن ضد كلمة «الاختلاف»','ألقين بيتًا من الشعر العربي التراثي','تحدثن بالفصحى لمدة ٣٠ ثانية','أكملن مثلًا عربيًا مشهورًا','عبّرن عن حبكنّ للعربية بجملة فصيحة'];
const boxContent=[
 ['صائدة الأخطاء','صححن: «ذهبت الطالبة الى المكتبة.»','ذهبت الطالبة إلى المكتبة.'],
 ['الحروف المبعثرة','رتّبن: (ر ـ ا ـ ح ـ و)','حوار'],
 ['صائدة الأخطاء','صححن: «إنَّ الطالباتُ مبدعاتٌ.»','إنَّ الطالباتِ مبدعاتٌ.'],
 ['نقاط إضافية','اختاري فريقًا يحصل على نقطتين.','+٢ نقطة'],
 ['الحروف المبعثرة','رتّبن: (غ ـ ة ـ ل)','لغة'],
 ['صائدة الأخطاء','صححن كتابة الكلمة: «قرأت الطالبه قصة.»','الطالبة'],
 ['تحدٍ جماعي','كل فريق يذكر كلمة عربية تبدأ بحرف الضاد.','تحدٍّ شفهي للجميع'],
 ['الحروف المبعثرة','رتّبن: (ب ـ د ـ إ ـ ا ـ ع)','إبداع'],
 ['صائدة الأخطاء','صححن: «لم تسعى الطالبةُ.»','لم تسعَ الطالبةُ.'],
 ['نقاط إضافية','اختاري فريقًا يحصل على نقطة واحدة.','+١ نقطة'],
 ['صائدة الأخطاء','اختاري الرسم الإملائي الأصح: «مسئولية».','مسؤولية'],
 ['الحروف المبعثرة','رتّبن: (ت ـ ف ـ ا ـ ه ـ م)','تفاهم']
];
const memoryPairs=[['ديمة','مطر يدوم في سكون'],['أريج','رائحة طيبة'],['سنا','ضياء'],['وَشي','نقش الثوب']];
let currentQ=null,questionCount=get(K.done,0),seconds=60,timer=null,boxes=get(K.boxes,[]),currentHints=0,matchedMemory=new Set();

// Navigation and start transition.
$('#navToggle').onclick=()=>$('#nav').classList.toggle('open');$$('#nav a').forEach(a=>a.onclick=()=>$('#nav').classList.remove('open'));
$('#begin').onclick=()=>{document.body.classList.add('started');$('#story').scrollIntoView({behavior:'smooth'});tone('good');};
$('#backToTop').onclick=()=>window.scrollTo({top:0,behavior:'smooth'});
$('#fullscreen').onclick=async()=>{try{if(!document.fullscreenElement)await document.documentElement.requestFullscreen();else await document.exitFullscreen();}catch{toast('تعذّر تفعيل ملء الشاشة على هذا المتصفح.');}};
$('#soundToggle').textContent=muted?'♪':'♫';$('#soundToggle').setAttribute('aria-pressed',String(muted));$('#soundToggle').onclick=()=>{muted=!muted;set(K.muted,muted);$('#soundToggle').textContent=muted?'♪':'♫';$('#soundToggle').title=muted?'تفعيل الصوت':'كتم الصوت';$('#soundToggle').setAttribute('aria-pressed',String(muted));if(!muted)tone('good');};

// Knowledge cards.
const storyText={importance:['مكانة اللغة وأهميتها','العربية لغةُ معرفةٍ وأدبٍ وحوار، ووعاء لذاكرة ثقافية متجددة. يتعلمها الناس ويتحدثون بها في مجتمعات كثيرة، وتفتح أبوابًا للقراءة والتواصل.'],history:['لمحة من تاريخ العربية','للعربية تاريخ طويل في الشعر والرواية والعلوم. ازدهرت بها المعارف في عصور متعددة، وامتد حضورها إلى مجتمعات ولغات عبر التجارة والترجمة والتواصل.'],dad:['لماذا لغة الضاد؟','اشتهر وصف العربية بـ«لغة الضاد» نسبة إلى حرف الضاد. ارتبط اللقب بخصوصية نطق الحرف ومكانته في التراث اللغوي العربي.'],calligraphy:['الخط العربي فنٌّ وحرفة','النسخ واضح للقراءة، والثلث ذو امتداد وزخرفة، والرقعة سريع عملي، والديواني انسيابي، والكوفي هندسيّ السمات. تتعدد أنماط الخط بتعدد المقاصد.'],influence:['أثر العربية في لغات العالم','انتقلت كلمات عربية إلى لغات أخرى في مسارات طويلة؛ من أمثلتها algebra من «الجبر»، وcipher من «صِفر». وتحمل الكلمة آثار لقاءات الشعوب وتبادل العلم والتجارة.'],dialogue:['العربية جسرٌ للحوار','تجمع اللغة أفكارًا وأصواتًا متنوعة. حين ننصت، ونسأل بلطف، ونختلف باحترام، تصبح الكلمات جسرًا للتفاهم بين الناس والثقافات.']};
let storyDialog=document.createElement('dialog');storyDialog.className='story-dialog';storyDialog.innerHTML='<button class="dialog-close" aria-label="إغلاق">×</button><small></small><h2></h2><p></p><button class="button button-lime">تابعي الرحلة</button>';document.body.append(storyDialog);
$$('.story-card').forEach(c=>c.onclick=()=>{const [title,body]=storyText[c.dataset.story];$('small',storyDialog).textContent='حكاية لغة';$('h2',storyDialog).textContent=title;$('p',storyDialog).textContent=body;storyDialog.showModal();tone('good');});$('.dialog-close',storyDialog).onclick=()=>storyDialog.close();$('.button',storyDialog).onclick=()=>storyDialog.close();
function setSecretCard(card,show){const i=+card.dataset.secret;const [title,body]=secrets[i];card.classList.toggle('flipped',show);card.setAttribute('aria-expanded',String(show));card.innerHTML=show?`<span class="secret-label">سرّ ${arab(i+1)} • معلومة</span><strong class="secret-title">${safeText(title)}</strong><span class="secret-text">${safeText(body)}</span><span class="secret-action">اضغطي للعودة</span>`:`<span class="secret-label">أسرار الضاد • ${arab(i+1)}</span><strong class="secret-title">اكتشفي معلومة</strong><span class="secret-text">اضغطي على البطاقة لتظهر لك الحكاية.</span><span class="secret-action">اكشفي السر ✦</span>`;}
$('#secretGrid').innerHTML=secrets.map((s,i)=>`<button class="secret-card" data-secret="${i}" aria-expanded="false" aria-label="اكشفي السر ${arab(i+1)}"><span class="secret-label">أسرار الضاد • ${arab(i+1)}</span><strong class="secret-title">اكتشفي معلومة</strong><span class="secret-text">اضغطي على البطاقة لتظهر لك الحكاية.</span><span class="secret-action">اكشفي السر ✦</span></button>`).join('');$$('.secret-card').forEach(c=>c.onclick=()=>{setSecretCard(c,!c.classList.contains('flipped'));tone('good');});
$('#nextSecret').onclick=()=>{const cards=$$('.secret-card');const closed=cards.filter(c=>!c.classList.contains('flipped'));if(!closed.length){cards.forEach(c=>setSecretCard(c,false));}else setSecretCard(closed[Math.floor(Math.random()*closed.length)],true);tone('good');};
$('#wordTiles').innerHTML=rare.map(w=>`<button class="word-tile"><b>${safeText(w[0])}</b><span>${safeText(w[1])}</span></button>`).join('');$$('.word-tile').forEach(b=>b.onclick=()=>b.classList.toggle('open'));
let loanRound=0;function setLoanRound(){const q=wordChallenges[loanRound%wordChallenges.length];$('#loanwordPrompt').textContent=q.p;$('#loanwordOptions').innerHTML=[...q.o].sort(()=>Math.random()-.5).map(o=>`<button data-word="${o}">${o}</button>`).join('');$('#loanwordFeedback').textContent='';$$('[data-word]').forEach(b=>b.onclick=()=>{const ok=b.dataset.word===q.a;$('#loanwordFeedback').textContent=ok?`صحيح! ${q.e}`:`حاولي مرة أخرى؛ ابحثي عن كلمة مشتقة من أصل عربي.`;tone(ok?'good':'bad');if(ok){loanRound++;setTimeout(setLoanRound,2200);}});}setLoanRound();

// Team score controls.
function renderTeams(){const teams=get(K.teams,initialTeams);$('#teams').innerHTML=teams.map((t,i)=>`<div class="team-row"><button class="team-name" data-rename="${i}" title="اضغطي لتغيير اسم الفريق">${safeText(t.name)}</button><b class="team-score">${arab(t.score)}</b><div class="team-buttons"><button class="plus" data-score="${i}" data-delta="1" aria-label="إضافة نقطة">+</button><button data-score="${i}" data-delta="-1" aria-label="خصم نقطة">−</button><button data-score="${i}" data-delta="2" aria-label="إضافة نقطتين">+٢</button></div></div>`).join('');$$('[data-score]').forEach(b=>b.onclick=()=>{const teams=get(K.teams,initialTeams),i=+b.dataset.score;teams[i].score=Math.max(0,teams[i].score+(+b.dataset.delta));set(K.teams,teams);set(K.winner,'');renderTeams();updateClosing();tone(+b.dataset.delta>0?'good':'bad');});$$('[data-rename]').forEach(b=>b.onclick=()=>{const teams=get(K.teams,initialTeams),i=+b.dataset.rename;const name=prompt('اكتبي اسم الفريق الجديد:',teams[i].name);if(name&&name.trim()){teams[i].name=name.trim().slice(0,24);set(K.teams,teams);set(K.winner,'');renderTeams();updateClosing();}});}
renderTeams();
$('#declareWinner').onclick=()=>{const teams=get(K.teams,initialTeams),max=Math.max(...teams.map(t=>t.score)),winners=teams.filter(t=>t.score===max);if(max===0){toast('ابدئي المنافسة وسجّلي النقاط أولًا.');return;}const winner=winners.length>1?`تعادل: ${winners.map(t=>t.name).join(' و ')}`:winners[0].name;set(K.winner,winner);$('#winnerName').textContent=winner;$('#winnerDialog').showModal();updateClosing();tone('win');burst();};$('#closeWinner').onclick=()=>$('#winnerDialog').close();$('#winnerDone').onclick=()=>$('#winnerDialog').close();

// Challenge bank, teacher reveals only on request or after an answer choice.
function poolFor(category,level){const pool=Q[category].filter(q=>q.level===level);return pool.length?pool:Q[category];}
function loadQuestion(){clearInterval(timer);seconds=60;showTimer();currentHints=0;matchedMemory.clear();const category=$('#gameCategory').value,level=$('#level').value;const pool=poolFor(category,level);currentQ=pool[Math.floor(Math.random()*pool.length)];$('#questionPrompt').textContent=currentQ.p;$('#hintLine').textContent='';$('#answerPanel').innerHTML='';$('#questionStage').classList.remove('answer-shown');$('.question-id').innerHTML=`${categoryLabel(category)} <span>${level==='middle'?'المتوسطة':'الثانوية'}</span>`;
 const hintBtn=$('#hintButton');hintBtn.classList.toggle('hidden',category!=='guess');hintBtn.textContent='اكشفي التلميح التالي';$('#revealAnswer').classList.remove('hidden');$('#nextQuestion').classList.remove('hidden');
 if(category==='guess'){hintBtn.onclick=showHint;$('#revealAnswer').textContent='اكشفي الكلمة';}
 else if(category==='memory'){renderMemoryBoard();$('#revealAnswer').textContent='اكشفي الحل';}
 else {$('#revealAnswer').textContent='اكشفي الإجابة';renderChoices(currentQ);}
}
const categoryNames={typo:'صائدة الأخطاء',vocab:'تحدي الفصيحات',scramble:'الحروف المبعثرة',poetry:'أكملن البيت',who:'من القائل؟',minute:'سباق الدقيقة',guess:'خمنّ الكلمة',memory:'الذاكرة اللغوية',truth:'صح أم خطأ',proverb:'تحدي الأمثال'};
function categoryLabel(k){return categoryNames[k]||'ساحة التحديات';}
function renderChoices(q){const choices=q.options||[q.a];$('#hintLine').innerHTML=`<div class="choice-row">${[...choices].sort(()=>Math.random()-.5).map(c=>`<button data-choice="${safeText(c)}">${safeText(c)}</button>`).join('')}</div>`;$$('[data-choice]').forEach(b=>b.onclick=()=>{const text=b.dataset.choice,correct=text===q.a;reveal(correct?'إجابة صحيحة':'إجابة غير صحيحة',correct);$$('[data-choice]').forEach(x=>{x.disabled=true;if(x.dataset.choice===q.a)x.classList.add('answer-correct');else if(x===b)x.classList.add('answer-wrong');});});}
function showHint(){if(!currentQ||!currentQ.hints)return;if(currentHints<currentQ.hints.length){const line=document.createElement('p');line.className='hint-chip';line.textContent=`تلميح ${arab(currentHints+1)}: ${currentQ.hints[currentHints]}`;$('#hintLine').append(line);currentHints++;if(currentHints===currentQ.hints.length)$('#hintButton').textContent='كُشفت كل التلميحات';tone('tap');}}
function renderMemoryBoard(){const cards=memoryPairs.flatMap((p,i)=>[{id:i,text:p[0],pair:i},{id:i+4,text:p[1],pair:i}]).sort(()=>Math.random()-.5);$('#hintLine').innerHTML=`<div class="memory-board">${cards.map(c=>`<button class="memory-tile" data-pair="${c.pair}" data-text="${safeText(c.text)}">؟</button>`).join('')}</div><small class="memory-help">اختاري البطاقات تباعًا لمطابقة الكلمة بمعناها.</small>`;let first=null,lock=false;$$('.memory-tile').forEach(btn=>btn.onclick=()=>{if(lock||btn.classList.contains('matched')||btn.classList.contains('open'))return;btn.textContent=btn.dataset.text;btn.classList.add('open');if(!first){first=btn;return;}if(first.dataset.pair===btn.dataset.pair){first.classList.add('matched');btn.classList.add('matched');first=null;tone('good');if($$('.memory-tile.matched').length===8){$('#answerPanel').innerHTML='<b>أحسنتن! اكتملت المطابقة.</b>';countChallenge();}}else{lock=true;tone('bad');setTimeout(()=>{[first,btn].forEach(x=>{x.textContent='؟';x.classList.remove('open')});first=null;lock=false;},850);}});}
function reveal(prefix='',correct=true){if(!currentQ)return;$('#answerPanel').innerHTML=`${prefix?`<p>${safeText(prefix)}</p>`:''}<b>الإجابة: ${safeText(currentQ.a)}</b><p>${safeText(currentQ.e)}</p>`;$('#questionStage').classList.add('answer-shown');tone(correct?'good':'bad');countChallenge();}
let countedThisQuestion=false;function countChallenge(){if(countedThisQuestion)return;countedThisQuestion=true;questionCount++;set(K.done,questionCount);updateClosing();}
$('#loadQuestion').onclick=()=>{countedThisQuestion=false;loadQuestion();tone('tap');};$('#nextQuestion').onclick=()=>{countedThisQuestion=false;loadQuestion();tone('tap');};$('#gameCategory').onchange=()=>{countedThisQuestion=false;};$('#level').onchange=()=>{countedThisQuestion=false;};$('#revealAnswer').onclick=()=>reveal();$('#hintButton').onclick=showHint;

// Timer: start, pause and reset, with an audible cue when it ends.
function showTimer(){const mm=Math.floor(seconds/60),ss=seconds%60;$('#timerDisplay').textContent=`${arab(mm).padStart(2,'٠')}:${arab(ss).padStart(2,'٠')}`;}
$('#timerStart').onclick=()=>{if(timer)return;timer=setInterval(()=>{seconds--;showTimer();if(seconds<=0){clearInterval(timer);timer=null;tone('win');burst();toast('انتهى الوقت!');}},1000);tone('tap');};$('#timerPause').onclick=()=>{clearInterval(timer);timer=null;toast('أُوقف المؤقت مؤقتًا.');tone('tap');};$('#timerReset').onclick=()=>{clearInterval(timer);timer=null;seconds=60;showTimer();tone('tap');};showTimer();

// Wheel of language challenges.
let wheelBusy=false;$('#spinWheel').onclick=()=>{if(wheelBusy)return;wheelBusy=true;const i=Math.floor(Math.random()*wheelPrompts.length),rotation=360*6+(360-i*45-22.5);const disc=$('#wheelDisc');disc.style.transform=`rotate(${rotation}deg)`;tone('tap');setTimeout(()=>{wheelBusy=false;$('#wheelPrompt').textContent=wheelPrompts[i];tone('win');burst();questionCount++;set(K.done,questionCount);updateClosing();},4450);};

// Twelve once-per-event surprises.
function renderBoxes(){$('#boxGrid').innerHTML=boxContent.map((_,i)=>`<button class="surprise-box ${boxes.includes(i)?'opened':''}" data-box="${i}" ${boxes.includes(i)?'disabled':''} aria-label="الصندوق ${arab(i+1)}">${boxes.includes(i)?'✦':arab(i+1)}</button>`).join('');$$('[data-box]').forEach(b=>b.onclick=()=>openBox(+b.dataset.box));$('#boxCount').textContent=`${arab(12-boxes.length)} من ١٢ متبقية`;}
function openBox(i){if(boxes.includes(i))return;boxes.push(i);set(K.boxes,boxes);renderBoxes();const [kind,p,a]=boxContent[i];const bonus=kind==='نقاط إضافية'||kind==='مكافأة لغوية';const layer=document.createElement('div');layer.className='surprise-result';layer.innerHTML=`<div class="surprise-card"><small>${kind} • صندوق ${arab(i+1)}</small><h3>${p}</h3><div class="answer-panel" data-box-answer></div>${bonus?`<div class="bonus-controls"><select aria-label="الفريق الحاصل على النقاط">${get(K.teams,initialTeams).map((t,j)=>`<option value="${j}">${safeText(t.name)}</option>`).join('')}</select><button class="button button-blue" data-award>أضيفي النقاط</button></div>`:`<button class="button button-blue" data-reveal>اكشفي الإجابة</button>`} <button class="button button-lime" data-close>أغلقي الصندوق</button></div>`;document.body.append(layer);const show=()=>{const v=$('[data-box-answer]',layer);v.innerHTML=`<b>الإجابة: ${safeText(a)}</b>`;questionCount++;set(K.done,questionCount);updateClosing();tone('good');};if(!bonus)$('[data-reveal]',layer).onclick=()=>{show();$('[data-reveal]',layer).disabled=true;};else $('[data-award]',layer).onclick=()=>{const teams=get(K.teams,initialTeams),i=+$('select',layer).value,points=p.includes('نقطتين')?2:1;teams[i].score+=points;set(K.teams,teams);renderTeams();updateClosing();show();$('[data-award]',layer).disabled=true;toast(`أُضيفت ${arab(points)} نقطة إلى ${teams[i].name}.`);};$('[data-close]',layer).onclick=()=>layer.remove();tone('tap');}
renderBoxes();

// Local wall, no names are collected.
function renderWall(){const entries=get(K.imprints,[]);$('#imprintCount').textContent=arab(entries.length);$('#closingImprints').textContent=arab(entries.length);if(!entries.length){$('#imprintWall').innerHTML='<div class="empty-wall">جدارٌ فارغ ينتظر كلماتكنّ الجميلة<br>ابدأن بإضافة أول بصمة.</div>';}else $('#imprintWall').innerHTML=entries.map(t=>`<article class="imprint-card">${safeText(t)}</article>`).join('');updateClosing();}
$('#imprintText').oninput=e=>$('#charCount').textContent=`${arab(e.target.value.length)} / ١٥٠`;
$('#imprintForm').onsubmit=e=>{e.preventDefault();const text=$('#imprintText').value.trim();if(!text){toast('اكتبي عبارة قبل الإضافة.');return;}const entries=get(K.imprints,[]);entries.unshift(text);set(K.imprints,entries);$('#imprintText').value='';$('#charCount').textContent='٠ / ١٥٠';renderWall();tone('good');toast('أُضيفت البصمة إلى جدار طالبات عسفان.');};
$('#saveWall').onclick=()=>{const entries=get(K.imprints,[]);const c=document.createElement('canvas'),ctx=c.getContext('2d');c.width=1600;c.height=Math.max(760,Math.ceil(entries.length/3)*200+240);ctx.fillStyle='#031a3c';ctx.fillRect(0,0,c.width,c.height);ctx.direction='rtl';ctx.textAlign='center';ctx.fillStyle='#51f631';ctx.font='700 45px "IBM Plex Sans Arabic"';ctx.fillText('بصمات طالبات عسفان',800,85);ctx.fillStyle='#dbe6f7';ctx.font='500 23px "IBM Plex Sans Arabic"';ctx.fillText('اليوم العالمي للغة العربية ٢٠٢٦',800,130);if(!entries.length){ctx.fillStyle='#fff';ctx.font='28px "IBM Plex Sans Arabic"';ctx.fillText('جدارنا ينتظر بصماتكنّ',800,300);}entries.forEach((t,i)=>{const col=i%3,row=Math.floor(i/3),x=70+col*510,y=190+row*180;ctx.fillStyle=['#ffffff','#efffe9','#f2f1ff'][i%3];ctx.fillRect(x,y,470,145);ctx.fillStyle='#3433dc';ctx.fillRect(x,y,470,8);ctx.fillStyle='#031a3c';ctx.font='600 24px "Noto Naskh Arabic"';wrapText(ctx,t,x+235,y+75,420,36);});ctx.fillStyle='#b6c7df';ctx.font='18px "IBM Plex Sans Arabic"';ctx.fillText('متوسطة وثانوية عسفان • لغتي العربية.. هويةٌ وفخرٌ وإبداع',800,c.height-35);c.toBlob(blob=>downloadBlob(blob,'بصمات-طالبات-عسفان.png'),'image/png');tone('good');};
function wrapText(ctx,text,x,y,maxWidth,lineHeight){const words=text.split(' ');let line='',lines=[];for(const word of words){const test=line?`${line} ${word}`:word;if(ctx.measureText(test).width>maxWidth&&line){lines.push(line);line=word;}else line=test;}if(line)lines.push(line);const start=y-(lines.length-1)*lineHeight/2;lines.slice(0,3).forEach((l,i)=>ctx.fillText(l,x,start+i*lineHeight));}
function downloadBlob(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),800);}
renderWall();

// Arabic design laboratory.
const art=$('#artCanvas'),ctx=art.getContext('2d');function drawArt(){const w=art.width,h=art.height,fg=$('#artColor').value,bg=$('#artBg').value,pattern=$('#artPattern').value;ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);ctx.save();ctx.globalAlpha=.19;ctx.strokeStyle=fg;ctx.lineWidth=3;if(pattern==='stars'){for(let y=60;y<h;y+=125)for(let x=60;x<w;x+=125){ctx.save();ctx.translate(x,y);ctx.rotate(Math.PI/4);ctx.strokeRect(-24,-24,48,48);ctx.strokeRect(-12,-12,24,24);ctx.restore();}}else if(pattern==='diamond'){for(let y=40;y<h;y+=110)for(let x=50;x<w;x+=110){ctx.save();ctx.translate(x,y);ctx.rotate(Math.PI/4);ctx.strokeRect(-25,-25,50,50);ctx.restore();}}else if(pattern==='lines'){for(let x=-h;x<w;x+=110){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+h,h);ctx.stroke();}}ctx.restore();ctx.strokeStyle=fg;ctx.globalAlpha=.6;ctx.lineWidth=3;ctx.strokeRect(33,33,w-66,h-66);ctx.globalAlpha=1;const font=$('#artFont').value,text=$('#artText').value||'اكتبي العبارة';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=fg;ctx.shadowColor='#0005';ctx.shadowBlur=18;ctx.font=`700 116px "${font}",serif`;while(ctx.measureText(text).width>w-180&&parseInt(ctx.font)>54)ctx.font=`700 ${parseInt(ctx.font)-4}px "${font}",serif`;ctx.fillText(text,w/2,h/2-25,w-150);ctx.shadowBlur=0;ctx.font='500 28px "IBM Plex Sans Arabic",sans-serif';ctx.fillText('متوسطة وثانوية عسفان • اليوم العالمي للغة العربية ٢٠٢٦',w/2,h-105,w-140);}
['artText','artFont','artColor','artBg','artPattern'].forEach(id=>$('#'+id).addEventListener('input',drawArt));$('#downloadArt').onclick=()=>{document.fonts.ready.then(()=>{drawArt();art.toBlob(blob=>downloadBlob(blob,'إبداع-عربي-عسفان.png'),'image/png');tone('good');toast('حُفظ التصميم بصيغة PNG.');});};

$('#closingCelebrate').onclick=()=>{burst();tone('win');toast('دامت العربية لغة فخرٍ وإبداع!');};
$('#resetEvent').onclick=()=>{if(!confirm('سيؤدي ذلك إلى حذف النقاط والبصمات والصناديق المفتوحة وعدّاد المسابقة من هذا الجهاز. هل تريدين إعادة ضبط الفعالية؟'))return;Object.entries(K).filter(([key])=>key!=='muted').forEach(([,k])=>localStorage.removeItem(k));questionCount=0;boxes=[];seconds=60;clearInterval(timer);timer=null;showTimer();renderTeams();renderBoxes();renderWall();updateClosing();$('#winningTeam').textContent='بانتظار إعلان النتيجة';toast('أُعيد ضبط الفعالية.');tone('tap');};

function updateClosing(){const teams=get(K.teams,initialTeams),total=teams.reduce((n,t)=>n+t.score,0);$('#totalPoints').textContent=arab(total);$('#challengesDone').textContent=arab(questionCount);$('#closingImprints').textContent=arab(get(K.imprints,[]).length);const winner=get(K.winner,'');$('#winningTeam').textContent=winner||'بانتظار إعلان النتيجة';$('#imprintCount').textContent=arab(get(K.imprints,[]).length);}
function renderClosingAtLoad(){updateClosing();$('#soundToggle').title=muted?'تفعيل الصوت':'كتم الصوت';}
renderClosingAtLoad();
document.fonts.ready.then(drawArt);
