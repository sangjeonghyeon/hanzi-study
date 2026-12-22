import{a as e,c as t,d as n,f as r,h as i,i as a,l as o,m as s,n as c,p as l,r as u,s as d,t as f,u as p,v as m,y as h}from"./index-Dygk2BtZ.js";var g=h(),_=c(),v=class e extends Error{constructor(t=`FSRS Error`){super(t),this.name=`FSRSError`,Error.captureStackTrace?.(this,e)}},y=class e extends v{constructor(t){super(t),this.name=`FSRSValidationError`,Error.captureStackTrace?.(this,e)}};function b(e,t,n){return Math.min(Math.max(e,t),n)}function x(e,t){let n=10**t;return Math.round(e*n)/n}function S(e){if(!Array.isArray(e))return!1;for(let t of e)if(typeof t!=`number`||!Number.isFinite(t))return!1;return!0}function C(e){return!!e&&!Array.isArray(e)&&typeof e==`object`}function w(e){return Number.isFinite(e)}Object.freeze(Object.create(null));function T(e){return{"~standard":{version:1,vendor:`@open-spaced-repetition/srs-kit`,validate:e},parse(t){let n=e(t);if(n.issues)throw new E(n.issues);return n.value},safeParse(t){let n=e(t);return n.issues?{success:!1,issues:n.issues}:{success:!0,data:n.value}}}}var E=class e extends Error{issues;constructor(t){super(t.map(e=>e.message).join(`
`)),this.name=`SRSSchemaError`,this.issues=t,Error?.captureStackTrace?.(this,e)}},D=T(e=>{if(!C(e))return{issues:[{message:`Expected fractional days config`}]};let t=e.fractionalDays!==void 0&&e.fractionalDays;return typeof t==`boolean`?{value:{fractionalDays:t}}:{issues:[{message:`Expected fractionalDays to be a boolean`}]}}),O=Object.freeze({Manual:0,Again:1,Hard:2,Good:3,Easy:4});Object.freeze([O.Manual,O.Again,O.Hard,O.Good,O.Easy]),Object.freeze([O.Again,O.Hard,O.Good,O.Easy]);var k=Object.freeze({New:0,Learning:1,Review:2,Relearning:3});Object.freeze([k.New,k.Learning,k.Review,k.Relearning]);var A=T(e=>typeof e==`object`&&e&&w(e.stability)&&w(e.difficulty)?{value:{stability:e.stability,difficulty:e.difficulty}}:{issues:[{message:`Expected FSRS memory state`}]}),j=.5;Object.freeze({sMin:.01,sMax:36500,dMin:1,dMax:10}),Object.freeze([.40255,1.18385,3.173,15.69105,7.1949,.5345,1.4604,.0046,1.54575,.1192,1.01925,1.9395,.11,.29605,2.2698,.2315,2.9898,.51655,.6621]);var M=Object.freeze({sMin:.001,sMax:36500,dMin:1,dMax:10}),N=Object.freeze([.212,1.2931,2.3065,8.2956,6.4133,.8334,3.0194,.001,1.8722,.1666,.796,1.4835,.0614,.2629,1.6483,.6014,1.8729,.5425,.0912,.0658,.1542]),P=(e,t=!0)=>[[M.sMin,100],[M.sMin,100],[M.sMin,100],[M.sMin,100],[M.dMin,M.dMax],[.001,4],[.001,4],[.001,.75],[0,4.5],[0,.8],[.001,3.5],[.001,5],[.001,.25],[.001,.9],[0,4],[0,1],[1,6],[0,e],[0,e],[t?.01:0,.8],[.1,.8]],F=(e,t=0,n=!0)=>{let r=P(2,n).slice(0,e.length);if(Math.max(0,t)>1&&e.length>=19){let n=b(e[11]||0,r[11][0],r[11][1]),i=b(e[13]||0,r[13][0],r[13][1]),a=b(e[14]||0,r[14][0],r[14][1]),o=-(Math.log(n)+Math.log(2**i-1)+a*.3)/t,s=b(x(Math.sqrt(Math.max(o,0)),8),.01,2);r[17]=[r[17][0],s],r[18]=[r[18][0],s]}return r.map(([t,n],r)=>b(e[r]||0,t,n))},I=(e,t=0,n=!0)=>{let r=F(Array.from(e),t,n);if(!(e.length===N.length&&r.every((t,n)=>t===e[n])))throw new y(`Expected FSRS6 weights within model bounds.`);return e},L=e=>{if(!Array.isArray(e)||e.length===0)return[...N];switch(e.length){case 21:return Array.from(e);case 19:return Array.from(e).concat([0,j]);case 17:{let t=Array.from(e);return t[4]=+(t[5]*2+t[4]).toFixed(8),t[5]=+(Math.log(t[5]*3+1)/3).toFixed(8),t[6]=+(t[6]+.5).toFixed(8),t.concat([0,0,0,j])}default:throw new y(`Invalid parameters length "${e.length}", expected 17, 19 or 21.`)}},R=T(e=>C(e)&&S(e.weights)&&typeof e.enableShortTerm==`boolean`&&typeof e.numRelearningSteps==`number`&&Number.isSafeInteger(e.numRelearningSteps)&&e.numRelearningSteps>=0?{value:{weights:e.weights,enableShortTerm:e.enableShortTerm,numRelearningSteps:e.numRelearningSteps}}:{issues:[{message:`Expected FSRS6 config`}]}),z=e=>{let t=typeof e==`number`?-e:-e[20];return{decay:t,factor:x(Math.exp(t**-1*Math.log(.9))-1,8)}},ee=class{weights;enableShortTerm;bounds;decayWeight=NaN;decay=0;factor=0;forgetting_curve;constructor(e,t,n){if(this.weights=e,this.enableShortTerm=t,this.bounds=n,!Array.isArray(e)||e.length!==21)throw new y(`FSRS6Algorithm requires exactly 21 weights, but received ${e?.length}`);this.forgetting_curve=(e,t)=>{let{decay:n,factor:r}=this.getDecayFactor();return x((1+r*e/t)**+n,8)}}getDecayFactor(){let e=this.weights[20];if(e!==this.decayWeight){let{decay:t,factor:n}=z(e);this.decayWeight=e,this.decay=t,this.factor=n}return{decay:this.decay,factor:this.factor}}init_stability(e){return b(this.weights[e-1],this.bounds.sMin,this.bounds.sMax)}init_difficulty(e){let t=this.weights;return x(t[4]-Math.exp((e-1)*t[5])+1,8)}next_interval(e,t){if(!Number.isFinite(t)||t<=0||t>1)throw new y(`Desired retention rate should be in the range (0,1]`);let{decay:n,factor:r}=this.getDecayFactor();return Math.max(Math.round(e/r*(t**(1/n)-1)),1)}linear_damping(e,t){return x(e*(10-t)/9,8)}next_difficulty(e,t){let n=-this.weights[6]*(t-3),r=e+this.linear_damping(n,e);return b(this.mean_reversion(this.init_difficulty(O.Easy),r),1,10)}mean_reversion(e,t){let n=this.weights;return x(n[7]*e+(1-n[7])*t,8)}next_recall_stability(e,t,n,r){let i=this.weights,a=O.Hard===r?i[15]:1,o=O.Easy===r?i[16]:1;return x(b(t*(1+Math.exp(i[8])*(11-e)*t**+-i[9]*(Math.exp((1-n)*i[10])-1)*a*o),this.bounds.sMin,this.bounds.sMax),8)}next_forget_stability(e,t,n){let r=this.weights;return x(b(r[11]*e**+-r[12]*((t+1)**+r[13]-1)*Math.exp((1-n)*r[14]),this.bounds.sMin,this.bounds.sMax),8)}next_short_term_stability(e,t){let n=this.weights,r=e**+-n[19]*Math.exp(n[17]*(t-3+n[18]));return x(b(e*(t>=O.Hard?Math.max(r,1):r),this.bounds.sMin,this.bounds.sMax),8)}next_state(e,t,n,r){let{difficulty:i,stability:a}=e??{difficulty:0,stability:0};if(t<0)throw new y(`Invalid delta_t "${t}"`);if(n<0||n>4)throw new y(`Invalid grade "${n}"`);if(n===O.Manual)return{difficulty:i,stability:a};let o=n;if(i===0&&a===0)return{difficulty:b(this.init_difficulty(o),1,10),stability:this.init_stability(o)};if(i<1||a<this.bounds.sMin)throw new y(`Invalid memory state { difficulty: ${i}, stability: ${a} }`);let s=this.weights,c;if(r=typeof r==`number`?r:this.forgetting_curve(t,a),t===0&&this.enableShortTerm)c=this.next_short_term_stability(a,o);else if(n===1){let e=this.next_forget_stability(i,a,r),[t,n]=[0,0];this.enableShortTerm&&(t=s[17],n=s[18]),c=b(x(a/Math.exp(t*n),8),this.bounds.sMin,e)}else c=this.next_recall_stability(i,a,r,o);return{difficulty:this.next_difficulty(i,o),stability:c}}},B=e=>{let t=M,n=new ee(e.weights,e.enableShortTerm,M),r=({memoryState:e,rating:t,elapsedDays:r,retrievability:i})=>n.next_state(e,r,t,i);return{config:e,bounds:t,algorithm:n,step:r,nextInterval:(e,t)=>n.next_interval(e.stability,t),forgettingCurve:(e,t)=>n.forgetting_curve(t,e.stability),forward:({history:e,initialState:t})=>{let n=[],i=t||null;for(let t of e)i=r({memoryState:i,rating:t.rating,elapsedDays:t.deltaT}),n.push(i);return n}}},te={name:`fsrs-6`,schema:{config:R,memoryState:A},defaultValue:{memoryState(){return{stability:0,difficulty:0}}},create({config:e,migrate:t=!0,clip:n=!0,check:r=!0,bypass:i=!1}){if(i)return B(e);let a=t?L(e.weights):e.weights;n&&Array.isArray(a)&&(a=F(a,e.numRelearningSteps,e.enableShortTerm)),r&&I(a,e.numRelearningSteps,e.enableShortTerm);let o=R.parse({weights:a,enableShortTerm:e.enableShortTerm,numRelearningSteps:e.numRelearningSteps});return B(Object.freeze(o))}};function V(e,t,n,r){let i=0,a=0;for(let{itemId:n,attempts:r,wrong:o}of t)e.has(n)&&r!==0&&(i++,a+=(r-o)/r);return{points:i>0&&n>0&&r!==null?Math.round(a/n*r):null,answeredWords:i}}function ne({goal:e,levels:t,topics:n,onChange:r}){let i=Math.round(e.conversationShare*100),a=t.map(({level:e,words:t,total:n})=>_.jsxs(`option`,{value:e,children:[e,`급`,t<n?` (일부 ${t}/${n})`:``]},e)),o=e.topics??[];return _.jsxs(`section`,{className:`card stack`,"aria-labelledby":`goal-title`,children:[_.jsx(`h2`,{id:`goal-title`,children:`어디까지 배워 볼까요?`}),_.jsxs(`label`,{className:`row`,children:[_.jsx(`span`,{children:`시작 급수`}),_.jsx(`select`,{value:e.startHsk,onChange:t=>{let n=Number(t.target.value);r({...e,startHsk:n,targetHsk:Math.max(n,e.targetHsk)})},children:a})]}),_.jsxs(`label`,{className:`row`,children:[_.jsx(`span`,{children:`목표 급수`}),_.jsx(`select`,{value:e.targetHsk,onChange:t=>{let n=Number(t.target.value);r({...e,targetHsk:n,startHsk:Math.min(e.startHsk,n)})},children:a})]}),_.jsxs(`label`,{children:[_.jsxs(`span`,{className:`row`,children:[_.jsx(`span`,{children:`새 단어 비율`}),_.jsxs(`strong`,{children:[`HSK `,100-i,`% · 회화 `,i,`%`]})]}),_.jsx(`input`,{type:`range`,min:0,max:100,step:10,value:i,"aria-valuetext":`HSK ${100-i}%, 회화 ${i}%`,onChange:t=>r({...e,conversationShare:Number(t.target.value)/100})})]}),_.jsxs(`label`,{className:`row`,children:[_.jsx(`span`,{children:`사자성어·관용구 섞기`}),_.jsxs(`select`,{value:Math.round((e.idiomShare??.1)*100),onChange:t=>r({...e,idiomShare:Number(t.target.value)/100}),children:[_.jsx(`option`,{value:0,children:`끄기`}),_.jsx(`option`,{value:5,children:`조금 (5%)`}),_.jsx(`option`,{value:10,children:`보통 (10%)`}),_.jsx(`option`,{value:20,children:`많이 (20%)`})]})]}),_.jsxs(`fieldset`,{className:`plain`,children:[_.jsxs(`legend`,{children:[`궁금한 회화 주제 `,_.jsx(`span`,{className:`muted`,children:`(고르지 않으면 모두)`})]}),_.jsx(`div`,{className:`chips`,children:n.map(t=>_.jsxs(`label`,{className:`chip`,children:[_.jsx(`input`,{type:`checkbox`,checked:o.includes(t.id),onChange:n=>r({...e,topics:n.target.checked?[...o,t.id]:o.filter(e=>e!==t.id)})}),t.title]},t.id))})]})]})}var re=Array.from({length:24},(e,t)=>t),H=e=>new Date(e).toLocaleString(`ko-KR`,{month:`long`,day:`numeric`,hour:`numeric`,minute:`2-digit`});function ie(){let e=p(),r=n(),{settings:i,permission:a,worksWhenClosed:s,nextAt:c}=g.useSyncExternalStore(e.subscribe,e.getView),{attended:l,percent:u}=g.useSyncExternalStore(r.subscribe,r.getView);g.useEffect(()=>e.start(),[e]);let d=a&&a!==`granted`&&(i.enabled||a!==`prompt`)?o[a]:null;return _.jsxs(`section`,{className:`card stack`,"aria-labelledby":`reminder-title`,children:[_.jsx(`h2`,{id:`reminder-title`,children:`출석 알림`}),_.jsxs(`label`,{className:`option`,children:[_.jsx(`input`,{type:`checkbox`,checked:i.enabled,onChange:t=>void e.setEnabled(t.target.checked)}),`몇 시간마다 학습 권하기`]}),_.jsxs(`label`,{className:`row`,children:[_.jsx(`span`,{children:`간격`}),_.jsx(`select`,{value:i.everyHours,onChange:t=>e.update({everyHours:Number(t.target.value)}),children:t.map(e=>_.jsxs(`option`,{value:e,children:[e,`시간마다`]},e))})]}),_.jsxs(`label`,{className:`row`,children:[_.jsx(`span`,{children:`시작 시각`}),_.jsx(`select`,{value:i.startHour,onChange:t=>e.update({startHour:Number(t.target.value)}),children:re.filter(e=>e<i.endHour).map(e=>_.jsxs(`option`,{value:e,children:[e,`시`]},e))})]}),_.jsxs(`label`,{className:`row`,children:[_.jsx(`span`,{children:`끝 시각`}),_.jsx(`select`,{value:i.endHour,onChange:t=>e.update({endHour:Number(t.target.value)}),children:re.filter(e=>e>i.startHour).map(e=>_.jsxs(`option`,{value:e,children:[e,`시`]},e))})]}),d&&_.jsx(`p`,{role:`alert`,children:d}),_.jsxs(`p`,{className:`muted`,children:[l?`오늘 출석 완료! 오늘은 더 알리지 않아요.`:`오늘 출석 ${u}%`,c!==null&&_.jsxs(_.Fragment,{children:[_.jsx(`br`,{}),`다음 알림: `,H(c)]})]}),_.jsxs(`p`,{className:`muted`,children:[`하루 최대 `,5,`번 보내요.`,` `,s?`앱을 닫아도 울리며, 기기 절전 상태에 따라 조금 늦을 수 있어요. 7일 넘게 앱을 열지 않으면 멈춰요.`:`이 화면(브라우저 탭)이 열려 있을 때만 울려요.`]})]})}var ae=e=>e.map(e=>e.trim()).filter(Boolean).join(`
`),U=ae([`
4/4|爱情|ài qíng|사랑;애정|他们的爱情很美。|tā men de ài qíng hěn měi|그들의 사랑은 아름답다.
4/4|爱心|ài xīn|사랑하는 마음;자애심|她很有爱心。|tā hěn yǒu ài xīn|그녀는 사랑이 많다.
4/4|安检|ān jiǎn|보안 검색|请先过安检。|qǐng xiān guò ān jiǎn|먼저 보안 검색을 받으세요.
4/4|安排|ān pái|일정을 짜다;준비하다;계획|我来安排时间。|wǒ lái ān pái shí jiān|내가 시간을 정할게.
4/4|按|àn|누르다;~에 따라|请按这里。|qǐng àn zhè li|여기를 누르세요.
4/4|按时|àn shí|제때에;시간에 맞춰|请按时吃药。|qǐng àn shí chī yào|약을 제때 드세요.
4/4|按照|àn zhào|~에 따라;~대로|请按照要求做。|qǐng àn zhào yāo qiú zuò|요구대로 하세요.
4/4|白酒|bái jiǔ|백주;고량주|爸爸喜欢喝白酒。|bà ba xǐ huan hē bái jiǔ|아빠는 백주를 좋아한다.
4/4|办公|bàn gōng|사무를 보다;근무하다|他在家办公。|tā zài jiā bàn gōng|그는 집에서 근무한다.
4/4|办理|bàn lǐ|처리하다;수속하다|我要办理入住。|wǒ yào bàn lǐ rù zhù|체크인하려고 합니다.
4/4|办事|bàn shì|일을 처리하다;볼일을 보다|他办事很快。|tā bàn shì hěn kuài|그는 일 처리가 빠르다.
4/4|棒|bàng|훌륭하다;막대기|你真棒！|nǐ zhēn bàng|너 정말 대단해!
4/4|保护|bǎo hù|보호하다|我们要保护环境。|wǒ men yào bǎo hù huán jìng|우리는 환경을 보호해야 한다.
4/4|保证|bǎo zhèng|장담하다;보장하다;약속하다|我保证不迟到。|wǒ bǎo zhèng bù chí dào|늦지 않겠다고 약속해.
4/4|报考|bào kǎo|(시험·학교에) 응시하다;지원하다|他想报考大学。|tā xiǎng bào kǎo dà xué|그는 대학에 지원하려 한다.
4/4|报名|bào míng|신청하다;등록하다|我报名参加比赛。|wǒ bào míng cān jiā bǐ sài|나는 대회 참가를 신청했다.
4/4|抱|bào|안다;품다|妈妈抱着孩子。|mā ma bào zhe hái zi|엄마가 아이를 안고 있다.
4/4|抱歉|bào qiàn|미안하다;죄송하다|很抱歉我来晚了。|hěn bào qiàn wǒ lái wǎn le|늦게 와서 죄송합니다.
4/4|背|bèi|등;외우다|我在背单词。|wǒ zài bèi dān cí|나는 단어를 외우고 있다.
4/4|背包|bēi bāo|배낭|我的背包很重。|wǒ de bēi bāo hěn zhòng|내 배낭은 무겁다.
4/4|北部|běi bù|북부|北部天气很冷。|běi bù tiān qì hěn lěng|북부는 날씨가 춥다.
4/4|倍|bèi|배;곱절|价格高了一倍。|jià gé gāo le yī bèi|가격이 두 배가 되었다.
4/4|本科|běn kē|학부;대학 본과|他本科学中文。|tā běn kē xué Zhōng wén|그는 학부에서 중국어를 전공했다.
4/4|本来|běn lái|원래;본래|我本来想去。|wǒ běn lái xiǎng qù|나는 원래 가려고 했다.
4/4|笨|bèn|어리석다;둔하다|我一点儿也不笨。|wǒ yī diǎnr yě bù bèn|나는 조금도 멍청하지 않아.
4/4|鼻子|bí zi|코|大象的鼻子很长。|dà xiàng de bí zi hěn cháng|코끼리는 코가 길다.
4/4|笔试|bǐ shì|필기시험|明天有笔试。|míng tiān yǒu bǐ shì|내일 필기시험이 있다.
4/4|毕业|bì yè|졸업하다|我明年毕业。|wǒ míng nián bì yè|나는 내년에 졸업한다.
4/4|毕业生|bì yè shēng|졸업생|他是今年的毕业生。|tā shì jīn nián de bì yè shēng|그는 올해 졸업생이다.
4/4|便于|biàn yú|~하기에 편리하다|小包便于带走。|xiǎo bāo biàn yú dài zǒu|작은 가방은 가져가기 편하다.
4/4|标准|biāo zhǔn|표준;기준;표준적이다|你的发音很标准。|nǐ de fā yīn hěn biāo zhǔn|네 발음은 정확하다.
4/4|表|biǎo|표;시계|请填这张表。|qǐng tián zhè zhāng biǎo|이 표를 작성해 주세요.
4/4|表格|biǎo gé|표;서식|请填写表格。|qǐng tián xiě biǎo gé|서식을 작성해 주세요.
4/4|表示|biǎo shì|나타내다;표시하다|他点头表示同意。|tā diǎn tóu biǎo shì tóng yì|그는 고개를 끄덕여 동의를 나타냈다.
4/4|表现|biǎo xiàn|태도;활약;드러내다|他今天表现很好。|tā jīn tiān biǎo xiàn hěn hǎo|그는 오늘 아주 잘했다.
4/4|表扬|biǎo yáng|칭찬하다;표창하다|老师表扬了我。|lǎo shī biǎo yáng le wǒ|선생님이 나를 칭찬했다.
4/4|饼干|bǐng gān|과자;비스킷|我吃了一块饼干。|wǒ chī le yī kuài bǐng gān|나는 과자 한 개를 먹었다.
4/4|并|bìng|결코(~아니다);그리고;또한|我并不知道。|wǒ bìng bù zhī dào|나는 전혀 몰랐다.
4/4|并且|bìng qiě|게다가;그리고|房间很大并且很干净。|fáng jiān hěn dà bìng qiě hěn gān jìng|방이 크고 게다가 아주 깨끗하다.
4/4|播放|bō fàng|방송하다;재생하다|电视在播放新闻。|diàn shì zài bō fàng xīn wén|텔레비전에서 뉴스를 방송한다.
4/4|博士|bó shì|박사|她是医学博士。|tā shì yī xué bó shì|그녀는 의학 박사다.
4/4|不必|bù bì|~할 필요 없다|你不必担心。|nǐ bù bì dān xīn|걱정할 필요 없어.
4/4|不便|bù biàn|불편하다|下雨出门不便。|xià yǔ chū mén bù biàn|비가 오면 외출이 불편하다.
4/4|不得不|bù dé bù|어쩔 수 없이 ~하다|我不得不走了。|wǒ bù dé bù zǒu le|나는 어쩔 수 없이 가야 했다.
4/4|不断|bù duàn|끊임없이|天气不断变化。|tiān qì bù duàn biàn huà|날씨가 계속 변한다.
4/4|不够|bù gòu|부족하다;모자라다|我的钱不够。|wǒ de qián bù gòu|내 돈이 부족하다.
4/4|不管|bù guǎn|~에 상관없이|不管多忙都要吃饭。|bù guǎn duō máng dōu yào chī fàn|아무리 바빠도 밥은 먹어야 한다.
4/4|不光|bù guāng|~뿐만 아니라|他不光会唱歌还会跳舞。|tā bù guāng huì chàng gē hái huì tiào wǔ|그는 노래뿐 아니라 춤도 잘 춘다.
4/4|不过|bù guò|하지만;~에 불과하다|很好，不过有点贵。|hěn hǎo bù guò yǒu diǎn guì|좋지만 조금 비싸다.
4/4|不仅|bù jǐn|~뿐만 아니라|他不仅高而且帅。|tā bù jǐn gāo ér qiě shuài|그는 키가 클 뿐 아니라 잘생겼다.
4/4|不满|bù mǎn|불만;불만스럽다|他对服务很不满。|tā duì fú wù hěn bù mǎn|그는 서비스에 불만이 많다.
4/4|不如|bù rú|~만 못하다;~하는 편이 낫다|坐车不如走路。|zuò chē bù rú zǒu lù|차를 타느니 걷는 게 낫다.
4/4|步|bù|걸음;단계|请向前走一步。|qǐng xiàng qián zǒu yī bù|앞으로 한 걸음 가세요.
4/4|部|bù|부;부서;편(영화를 세는 말)|我看了一部电影。|wǒ kàn le yī bù diàn yǐng|나는 영화 한 편을 봤다.
4/4|部分|bù fen|부분;일부|部分学生没来。|bù fen xué sheng méi lái|일부 학생은 오지 않았다.
4/4|部门|bù mén|부서;부문|你在哪个部门工作？|nǐ zài nǎ ge bù mén gōng zuò|어느 부서에서 일하세요?
4/4|擦|cā|닦다;문지르다|请擦一下桌子。|qǐng cā yī xià zhuō zi|탁자 좀 닦아 주세요.
4/4|材料|cái liào|재료;자료|请准备好材料。|qǐng zhǔn bèi hǎo cái liào|자료를 준비해 주세요.
4/4|参观|cān guān|관람하다;견학하다|我们去参观博物馆。|wǒ men qù cān guān bó wù guǎn|우리는 박물관을 관람하러 간다.
4/4|参赛|cān sài|경기에 참가하다|他第一次参赛。|tā dì yī cì cān sài|그는 처음으로 대회에 나간다.
4/4|餐厅|cān tīng|식당;레스토랑|这家餐厅的菜很好吃。|zhè jiā cān tīng de cài hěn hǎo chī|이 식당 음식은 맛있다.
4/4|操场|cāo chǎng|운동장|学生在操场跑步。|xué sheng zài cāo chǎng pǎo bù|학생들이 운동장에서 달린다.
4/4|厕所|cè suǒ|화장실|请问厕所在哪儿？|qǐng wèn cè suǒ zài nǎr|화장실이 어디예요?
4/4|茶叶|chá yè|찻잎|这种茶叶很香。|zhè zhǒng chá yè hěn xiāng|이 찻잎은 향기롭다.
4/4|查看|chá kàn|살펴보다;확인하다|我查看一下邮件。|wǒ chá kàn yī xià yóu jiàn|메일을 확인해 볼게.
4/4|查找|chá zhǎo|찾다;검색하다|我在网上查找资料。|wǒ zài wǎng shang chá zhǎo zī liào|나는 인터넷에서 자료를 찾는다.
4/4|差点儿|chà diǎnr|하마터면;거의|我差点儿迟到。|wǒ chà diǎnr chí dào|나는 하마터면 늦을 뻔했다.
4/4|产生|chǎn shēng|생기다;발생하다|他对历史产生了兴趣。|tā duì lì shǐ chǎn shēng le xìng qù|그는 역사에 흥미가 생겼다.
4/4|厂|chǎng|공장|他在厂里工作。|tā zài chǎng li gōng zuò|그는 공장에서 일한다.
4/4|场|chǎng|회;번(공연·경기를 세는 말);장소|晚上有一场球赛。|wǎn shang yǒu yī chǎng qiú sài|저녁에 구기 시합이 한 경기 있다.
4/4|超过|chāo guò|초과하다;넘다;추월하다|气温超过三十度。|qì wēn chāo guò sān shí dù|기온이 30도를 넘었다.
4/4|车速|chē sù|차량 속도|车速太快了！|chē sù tài kuài le|차 속도가 너무 빠르다!
4/4|车位|chē wèi|주차 자리|这里没有车位。|zhè li méi yǒu chē wèi|여기에는 주차 자리가 없다.
4/4|成功|chéng gōng|성공하다;성공적이다|我们成功了。|wǒ men chéng gōng le|우리는 성공했다.
4/4|成为|chéng wéi|~이 되다|我想成为医生。|wǒ xiǎng chéng wéi yī shēng|나는 의사가 되고 싶다.
4/4|诚实|chéng shí|정직하다;진실하다|他是个诚实的人。|tā shì ge chéng shí de rén|그는 정직한 사람이다.
4/4|城|chéng|성;도시|我们进城吧。|wǒ men jìn chéng ba|시내에 가자.
4/4|乘|chéng|타다;곱하다|我们乘地铁去。|wǒ men chéng dì tiě qù|우리는 지하철을 타고 간다.
4/4|乘客|chéng kè|승객|车上乘客很多。|chē shang chéng kè hěn duō|차에 승객이 많다.
4/4|乘坐|chéng zuò|(탈것에) 타다|欢迎乘坐本次列车。|huān yíng chéng zuò běn cì liè chē|이 열차에 타신 것을 환영합니다.
4/4|吃惊|chī jīng|놀라다|听了这话我很吃惊。|tīng le zhè huà wǒ hěn chī jīng|이 말을 듣고 나는 놀랐다.
4/4|迟|chí|늦다|对不起我来迟了。|duì bu qǐ wǒ lái chí le|늦어서 미안해.
4/4|重|zhòng|무겁다;심하다|这个箱子很重。|zhè ge xiāng zi hěn zhòng|이 상자는 무겁다.
4/4|重新|chóng xīn|다시;새로|请重新写一次。|qǐng chóng xīn xiě yī cì|다시 한 번 써 주세요.
4/4|出差|chū chāi|출장 가다|爸爸去北京出差了。|bà ba qù Běi jīng chū chāi le|아빠는 베이징에 출장 갔다.
4/4|出口|chū kǒu|출구;수출하다|出口在那边。|chū kǒu zài nà bian|출구는 저쪽이다.
4/4|出现|chū xiàn|나타나다;출현하다|天上出现了彩虹。|tiān shang chū xiàn le cǎi hóng|하늘에 무지개가 나타났다.
4/4|出行|chū xíng|외출하다;나들이하다|今天适合出行。|jīn tiān shì hé chū xíng|오늘은 나들이하기 좋다.
4/4|出租|chū zū|세놓다;임대하다|这间房子出租。|zhè jiān fáng zi chū zū|이 집은 세를 놓는다.
4/4|厨房|chú fáng|주방;부엌|妈妈在厨房做饭。|mā ma zài chú fáng zuò fàn|엄마가 부엌에서 밥을 한다.
4/4|厨师|chú shī|요리사|这位厨师做菜很好吃。|zhè wèi chú shī zuò cài hěn hǎo chī|이 요리사는 음식을 맛있게 만든다.
4/4|窗|chuāng|창;창문|请把窗打开。|qǐng bǎ chuāng dǎ kāi|창문을 열어 주세요.
4/4|窗户|chuāng hu|창문|窗户没关。|chuāng hu méi guān|창문이 안 닫혔다.
4/4|吹|chuī|불다;(바람을) 쐬다|风吹得很大。|fēng chuī de hěn dà|바람이 세게 분다.
4/4|词语|cí yǔ|단어;어휘|请记住这些词语。|qǐng jì zhù zhè xiē cí yǔ|이 단어들을 외우세요.
4/4|此次|cǐ cì|이번|此次活动很成功。|cǐ cì huó dòng hěn chéng gōng|이번 행사는 성공적이었다.
4/4|此外|cǐ wài|이 밖에|此外还要带护照。|cǐ wài hái yào dài hù zhào|이 밖에 여권도 가져가야 한다.
4/4|从此|cóng cǐ|이때부터;그 후로|从此他不再抽烟。|cóng cǐ tā bù zài chōu yān|그 후로 그는 담배를 피우지 않는다.
4/4|从来|cóng lái|지금까지;여태껏|我从来没去过。|wǒ cóng lái méi qù guo|나는 한 번도 가 본 적이 없다.
4/4|从中|cóng zhōng|그 속에서;거기에서|我从中学到很多。|wǒ cóng zhōng xué dào hěn duō|나는 거기서 많이 배웠다.
4/4|粗|cū|굵다;거칠다|这棵树很粗。|zhè kē shù hěn cū|이 나무는 굵다.
4/4|粗心|cū xīn|덜렁대다;부주의하다|你太粗心了！|nǐ tài cū xīn le|너는 너무 덜렁대!
4/4|村|cūn|마을|我们村很安静。|wǒ men cūn hěn ān jìng|우리 마을은 조용하다.
4/4|存|cún|저축하다;보관하다|我去银行存钱。|wǒ qù yín háng cún qián|나는 은행에 예금하러 간다.
4/4|错过|cuò guò|놓치다|我错过了末班车。|wǒ cuò guò le mò bān chē|나는 막차를 놓쳤다.
4/4|错误|cuò wù|잘못;실수|他发现了一个错误。|tā fā xiàn le yī ge cuò wù|그는 잘못 하나를 발견했다.
4/4|答应|dā ying|승낙하다;약속하다;대답하다|他答应帮我。|tā dā ying bāng wǒ|그는 나를 도와주겠다고 했다.
4/4|达到|dá dào|도달하다;달성하다|我达到了目标。|wǒ dá dào le mù biāo|나는 목표를 달성했다.
4/4|答|dá|대답하다|这个问题我会答。|zhè ge wèn tí wǒ huì dá|이 문제는 내가 대답할 수 있다.
4/4|答案|dá àn|답;정답|我不知道答案。|wǒ bù zhī dào dá àn|나는 답을 모른다.
4/4|打败|dǎ bài|이기다;물리치다|我们打败了对手。|wǒ men dǎ bài le duì shǒu|우리는 상대를 이겼다.
4/4|打工|dǎ gōng|아르바이트하다;일하다|我暑假去打工。|wǒ shǔ jià qù dǎ gōng|나는 여름방학에 아르바이트를 한다.
4/4|打扰|dǎ rǎo|방해하다;폐를 끼치다|对不起，打扰一下。|duì bu qǐ dǎ rǎo yī xià|실례합니다.
4/4|打印|dǎ yìn|인쇄하다;프린트하다|请帮我打印一下。|qǐng bāng wǒ dǎ yìn yī xià|프린트해 주세요.
4/4|打印机|dǎ yìn jī|프린터|打印机坏了。|dǎ yìn jī huài le|프린터가 고장 났다.
4/4|打招呼|dǎ zhāo hu|인사하다|他跟我打招呼。|tā gēn wǒ dǎ zhāo hu|그가 나에게 인사했다.
4/4|打折|dǎ zhé|할인하다|今天商店打折。|jīn tiān shāng diàn dǎ zhé|오늘 가게에서 할인한다.
4/4|打针|dǎ zhēn|주사를 맞다;주사를 놓다|孩子怕打针。|hái zi pà dǎ zhēn|아이는 주사를 무서워한다.
4/4|大巴|dà bā|대형 버스|我们坐大巴去。|wǒ men zuò dà bā qù|우리는 버스를 타고 간다.
4/4|大大|dà dà|크게;대단히|速度大大提高了。|sù dù dà dà tí gāo le|속도가 크게 빨라졌다.
4/4|大量|dà liàng|대량의;많은|运动后要喝大量的水。|yùn dòng hòu yào hē dà liàng de shuǐ|운동 후에는 물을 많이 마셔야 한다.
4/4|大赛|dà sài|큰 대회|他参加了唱歌大赛。|tā cān jiā le chàng gē dà sài|그는 노래 대회에 참가했다.
4/4|大厅|dà tīng|홀;로비|我在大厅等你。|wǒ zài dà tīng děng nǐ|로비에서 기다릴게.
4/4|大约|dà yuē|대략;약|大约要一个小时。|dà yuē yào yī ge xiǎo shí|약 한 시간 걸린다.
4/4|大自然|dà zì rán|대자연|周末我们去看看大自然。|zhōu mò wǒ men qù kàn kan dà zì rán|주말에 우리는 자연을 보러 간다.
4/4|待|dāi|머물다|我想在家待一天。|wǒ xiǎng zài jiā dāi yī tiān|나는 집에 하루 있고 싶다.
4/4|大夫|dài fu|의사|大夫让我多休息。|dài fu ràng wǒ duō xiū xi|의사가 나에게 푹 쉬라고 했다.
4/4|袋子|dài zi|주머니;봉투|请给我一个袋子。|qǐng gěi wǒ yī ge dài zi|봉투 하나 주세요.
4/4|单位|dān wèi|직장;기관;단위|我们单位离家很远。|wǒ men dān wèi lí jiā hěn yuǎn|우리 직장은 집에서 멀다.
4/4|当|dāng|~이 되다;(직책을) 맡다;~할 때|我长大想当老师。|wǒ zhǎng dà xiǎng dāng lǎo shī|나는 커서 선생님이 되고 싶다.
4/4|当时|dāng shí|당시;그때|当时我不在家。|dāng shí wǒ bù zài jiā|그때 나는 집에 없었다.
4/4|刀|dāo|칼|这把刀很快。|zhè bǎ dāo hěn kuài|이 칼은 잘 든다.
4/4|导游|dǎo yóu|관광 가이드|导游带我们参观。|dǎo yóu dài wǒ men cān guān|가이드가 우리를 데리고 구경시켜 준다.
4/4|到底|dào dǐ|도대체;끝까지|你到底去不去？|nǐ dào dǐ qù bù qù|너 도대체 갈 거야 말 거야?
4/4|到来|dào lái|도래하다;닥쳐오다|春天到来了。|chūn tiān dào lái le|봄이 왔다.
4/4|倒|dào|따르다(붓다);거꾸로;후진하다|请给我倒杯水。|qǐng gěi wǒ dào bēi shuǐ|물 한 잔 따라 주세요.
4/4|道|dào|길;(문제 등을 세는 말)|这道题很难。|zhè dào tí hěn nán|이 문제는 어렵다.
4/4|道路|dào lù|도로;길|道路很宽。|dào lù hěn kuān|길이 넓다.
4/4|道歉|dào qiàn|사과하다|我向你道歉。|wǒ xiàng nǐ dào qiàn|너에게 사과할게.
4/4|得意|dé yì|의기양양하다;만족스럽다|他考得好很得意。|tā kǎo de hǎo hěn dé yì|그는 시험을 잘 봐서 우쭐해한다.
4/4|登机|dēng jī|비행기에 탑승하다|现在开始登机。|xiàn zài kāi shǐ dēng jī|지금부터 탑승을 시작합니다.
4/4|等到|děng dào|~까지 기다리다;~때가 되면|等到下课再说。|děng dào xià kè zài shuō|수업이 끝난 뒤에 얘기하자.
4/4|低|dī|낮다;숙이다|今天气温很低。|jīn tiān qì wēn hěn dī|오늘은 기온이 낮다.
4/4|低价|dī jià|저가;싼값|他低价买了这辆车。|tā dī jià mǎi le zhè liàng chē|그는 이 차를 싸게 샀다.
4/4|低温|dī wēn|저온|牛奶要低温保存。|niú nǎi yào dī wēn bǎo cún|우유는 저온 보관해야 한다.
4/4|低于|dī yú|~보다 낮다|气温低于零度。|qì wēn dī yú líng dù|기온이 영하다.
4/4|底|dǐ|밑;바닥;말(末)|我年底回国。|wǒ nián dǐ huí guó|나는 연말에 귀국한다.
4/4|底下|dǐ xia|밑;아래|猫在桌子底下。|māo zài zhuō zi dǐ xia|고양이가 탁자 밑에 있다.
4/4|地球|dì qiú|지구|地球是我们的家。|dì qiú shì wǒ men de jiā|지구는 우리의 집이다.
4/4|地址|dì zhǐ|주소|请写下你的地址。|qǐng xiě xià nǐ de dì zhǐ|주소를 적어 주세요.
4/4|点名|diǎn míng|출석을 부르다|老师开始点名了。|lǎo shī kāi shǐ diǎn míng le|선생님이 출석을 부르기 시작했다.
4/4|点头|diǎn tóu|고개를 끄덕이다|他笑着点头。|tā xiào zhe diǎn tóu|그는 웃으며 고개를 끄덕였다.
4/4|电动车|diàn dòng chē|전기 오토바이;전동 자전거;전기차|他骑电动车上班。|tā qí diàn dòng chē shàng bān|그는 전동 스쿠터로 출근한다.
4/4|电视剧|diàn shì jù|드라마|我喜欢看电视剧。|wǒ xǐ huan kàn diàn shì jù|나는 드라마를 즐겨 본다.
4/4|调查|diào chá|조사하다;조사|警察正在调查。|jǐng chá zhèng zài diào chá|경찰이 조사 중이다.
4/4|掉|diào|떨어지다;~해 버리다|我的手机掉了。|wǒ de shǒu jī diào le|내 휴대폰이 떨어졌다.
4/4|订|dìng|예약하다;주문하다|我订了两张票。|wǒ dìng le liǎng zhāng piào|나는 표 두 장을 예매했다.
4/4|定|dìng|정하다|时间定好了吗？|shí jiān dìng hǎo le ma|시간은 정했어?
4/4|东部|dōng bù|동부|上海在中国东部。|Shàng hǎi zài Zhōng guó dōng bù|상하이는 중국 동부에 있다.
4/4|动车|dòng chē|고속 열차(둥처)|我坐动车去上海。|wǒ zuò dòng chē qù Shàng hǎi|나는 고속 열차를 타고 상하이에 간다.
4/4|动作|dòng zuò|동작;움직임|他的动作很快。|tā de dòng zuò hěn kuài|그는 동작이 빠르다.
4/4|读者|dú zhě|독자|这本书的读者很多。|zhè běn shū de dú zhě hěn duō|이 책은 독자가 많다.
4/4|堵车|dǔ chē|차가 막히다|路上堵车了。|lù shang dǔ chē le|길이 막혔다.
4/4|肚子|dù zi|배|我肚子饿了。|wǒ dù zi è le|나는 배가 고파.
4/4|度假|dù jià|휴가를 보내다|他们去海边度假。|tā men qù hǎi biān dù jià|그들은 바닷가로 휴가를 간다.
4/4|短信|duǎn xìn|문자 메시지|我给他发短信。|wǒ gěi tā fā duǎn xìn|나는 그에게 문자를 보낸다.
4/4|队|duì|팀;줄|我们队赢了。|wǒ men duì yíng le|우리 팀이 이겼다.
4/4|队员|duì yuán|팀원;대원|队员们很努力。|duì yuán men hěn nǔ lì|선수들은 열심히 한다.
4/4|队长|duì zhǎng|주장;대장|他是我们的队长。|tā shì wǒ men de duì zhǎng|그는 우리의 주장이다.
4/4|对方|duì fāng|상대방|对方没有回答。|duì fāng méi yǒu huí dá|상대방은 대답하지 않았다.
4/4|对于|duì yú|~에 대해|对于这件事我不太了解。|duì yú zhè jiàn shì wǒ bù tài liǎo jiě|이 일에 대해서는 잘 모른다.
4/4|顿|dùn|끼;번(식사 등을 세는 말)|我请你吃一顿饭。|wǒ qǐng nǐ chī yī dùn fàn|내가 밥 한 끼 살게.
4/4|多么|duō me|얼마나|天气多么好啊！|tiān qì duō me hǎo a|날씨가 얼마나 좋은지!
4/4|多数|duō shù|다수;대부분|多数人同意。|duō shù rén tóng yì|대부분의 사람이 동의한다.
4/4|多样|duō yàng|다양하다|超市的商品种类多样。|chāo shì de shāng pǐn zhǒng lèi duō yàng|마트의 상품 종류가 다양하다.
4/4|儿童|ér tóng|아동;어린이|儿童可以免费进。|ér tóng kě yǐ miǎn fèi jìn|어린이는 무료로 들어갈 수 있다.
4/4|而|ér|그리고;그러나|这个菜便宜而好吃。|zhè ge cài pián yi ér hǎo chī|이 요리는 싸고 맛있다.
4/4|发出|fā chū|내다;보내다|手机发出声音。|shǒu jī fā chū shēng yīn|휴대폰이 소리를 낸다.
4/4|发送|fā sòng|보내다;발송하다|邮件发送成功。|yóu jiàn fā sòng chéng gōng|메일이 성공적으로 전송되었다.
4/4|法|fǎ|방법;법|这个字的写法不对。|zhè ge zì de xiě fǎ bù duì|이 글자는 쓰는 법이 틀렸다.
4/4|法律|fǎ lǜ|법률|我们要遵守法律。|wǒ men yào zūn shǒu fǎ lǜ|우리는 법을 지켜야 한다.
4/4|翻译|fān yì|번역하다;통역하다;번역가|请帮我翻译一下。|qǐng bāng wǒ fān yì yī xià|번역 좀 해 주세요.
4/4|烦|fán|귀찮다;짜증 나다|我最近很烦。|wǒ zuì jìn hěn fán|나는 요즘 짜증이 난다.
4/4|烦恼|fán nǎo|고민;걱정하다|他有很多烦恼。|tā yǒu hěn duō fán nǎo|그는 고민이 많다.
4/4|反对|fǎn duì|반대하다|爸爸反对我抽烟。|bà ba fǎn duì wǒ chōu yān|아빠는 내가 담배 피우는 것을 반대한다.
4/4|方面|fāng miàn|방면;측면|这方面他很懂。|zhè fāng miàn tā hěn dǒng|이 분야는 그가 잘 안다.
4/4|方式|fāng shì|방식;방법|这是我的生活方式。|zhè shì wǒ de shēng huó fāng shì|이것은 나의 생활 방식이다.
4/4|房东|fáng dōng|집주인|房东人很好。|fáng dōng rén hěn hǎo|집주인은 좋은 사람이다.
4/4|房租|fáng zū|집세;방세|这里的房租很贵。|zhè li de fáng zū hěn guì|이곳은 집세가 비싸다.
4/4|放弃|fàng qì|포기하다|你不要放弃。|nǐ bù yào fàng qì|포기하지 마.
4/4|放松|fàng sōng|긴장을 풀다;편히 하다|听音乐可以放松。|tīng yīn yuè kě yǐ fàng sōng|음악을 들으면 긴장이 풀린다.
4/4|费|fèi|비용;요금;(돈·시간이) 들다|学汉语很费时间。|xué Hàn yǔ hěn fèi shí jiān|중국어 공부는 시간이 많이 든다.
4/4|费用|fèi yòng|비용|旅行费用不高。|lǚ xíng fèi yòng bù gāo|여행 비용은 높지 않다.
4/4|分数|fēn shù|점수|我的分数很高。|wǒ de fēn shù hěn gāo|내 점수는 높다.
4/4|分为|fēn wéi|~으로 나뉘다|一年分为四季。|yī nián fēn wéi sì jì|일 년은 사계절로 나뉜다.
4/4|份|fèn|몫;부;인분|请来一份炒饭。|qǐng lái yī fèn chǎo fàn|볶음밥 1인분 주세요.
4/4|丰富|fēng fù|풍부하다|他的经验很丰富。|tā de jīng yàn hěn fēng fù|그는 경험이 풍부하다.
4/4|风景|fēng jǐng|풍경;경치|这里的风景很美。|zhè li de fēng jǐng hěn měi|이곳 경치는 아름답다.
4/4|否则|fǒu zé|그렇지 않으면|快走否则会迟到。|kuài zǒu fǒu zé huì chí dào|빨리 가지 않으면 늦는다.
4/4|符合|fú hé|부합하다;맞다|他符合要求。|tā fú hé yāo qiú|그는 요건에 맞는다.
4/4|幅|fú|폭(그림을 세는 말)|墙上有一幅画。|qiáng shang yǒu yī fú huà|벽에 그림 한 폭이 있다.
4/4|父母|fù mǔ|부모|周末我回家看父母。|zhōu mò wǒ huí jiā kàn fù mǔ|주말에 나는 집에 가서 부모님을 뵙는다.
4/4|父女|fù nǚ|아버지와 딸|他们父女很像。|tā men fù nǚ hěn xiàng|그 부녀는 많이 닮았다.
4/4|父亲|fù qīn|아버지;부친|我父亲是老师。|wǒ fù qīn shì lǎo shī|우리 아버지는 선생님이다.
4/4|父子|fù zǐ|아버지와 아들|父子俩在踢球。|fù zǐ liǎ zài tī qiú|부자가 공을 차고 있다.
4/4|付|fù|지불하다;내다|我来付钱。|wǒ lái fù qián|내가 돈을 낼게.
4/4|负责|fù zé|책임지다;담당하다;책임감 있다|他负责这项工作。|tā fù zé zhè xiàng gōng zuò|그는 이 일을 담당한다.
4/4|负责人|fù zé rén|책임자;담당자|请问负责人在吗？|qǐng wèn fù zé rén zài ma|담당자 계신가요?
4/4|复印|fù yìn|복사하다|请复印两份。|qǐng fù yìn liǎng fèn|두 부 복사해 주세요.
4/4|复杂|fù zá|복잡하다|这个问题很复杂。|zhè ge wèn tí hěn fù zá|이 문제는 복잡하다.
4/4|改|gǎi|고치다;바꾸다|请帮我改一下作业。|qǐng bāng wǒ gǎi yī xià zuò yè|숙제 좀 고쳐 주세요.
4/4|改变|gǎi biàn|바꾸다;변하다|他改变了主意。|tā gǎi biàn le zhǔ yi|그는 생각을 바꿨다.
4/4|干杯|gān bēi|건배하다|为友谊干杯！|wèi yǒu yì gān bēi|우정을 위해 건배!
4/4|赶|gǎn|서두르다;쫓다|我要赶火车。|wǒ yào gǎn huǒ chē|나는 기차 시간에 맞춰 가야 한다.
4/4|赶紧|gǎn jǐn|서둘러;얼른|赶紧走吧。|gǎn jǐn zǒu ba|얼른 가자.
4/4|赶快|gǎn kuài|빨리;어서|赶快起床。|gǎn kuài qǐ chuáng|빨리 일어나.
4/4|赶上|gǎn shàng|따라잡다;시간에 대다|我赶上了公交车。|wǒ gǎn shàng le gōng jiāo chē|나는 버스를 잡아탔다.
4/4|敢|gǎn|감히 ~하다;용기 있게 ~하다|我不敢一个人去。|wǒ bù gǎn yī ge rén qù|나는 혼자 갈 용기가 없다.
4/4|感|gǎn|느낌;감(感)|他很有责任感。|tā hěn yǒu zé rèn gǎn|그는 책임감이 강하다.
4/4|感动|gǎn dòng|감동하다;감동시키다|这部电影让我很感动。|zhè bù diàn yǐng ràng wǒ hěn gǎn dòng|이 영화는 나를 감동시켰다.
4/4|感觉|gǎn jué|느낌;느끼다|我感觉有点冷。|wǒ gǎn jué yǒu diǎn lěng|나는 좀 춥게 느껴진다.
4/4|感情|gǎn qíng|감정;정|他们的感情很好。|tā men de gǎn qíng hěn hǎo|그들은 사이가 좋다.
4/4|感人|gǎn rén|감동적이다|这个故事很感人。|zhè ge gù shi hěn gǎn rén|이 이야기는 감동적이다.
4/4|感受|gǎn shòu|느끼다;느낌|说说你的感受。|shuō shuo nǐ de gǎn shòu|네 느낌을 말해 봐.
4/4|感谢|gǎn xiè|감사하다|感谢你的帮助。|gǎn xiè nǐ de bāng zhù|도와줘서 감사합니다.
4/4|干活儿|gàn huór|일하다|他干活儿很认真。|tā gàn huór hěn rèn zhēn|그는 일을 성실하게 한다.
4/4|钢琴|gāng qín|피아노|她会弹钢琴。|tā huì tán gāng qín|그녀는 피아노를 칠 줄 안다.
4/4|高价|gāo jià|고가;비싼 값|他高价买了一张票。|tā gāo jià mǎi le yī zhāng piào|그는 표를 비싸게 샀다.
4/4|高考|gāo kǎo|중국의 대학 입학시험|他正在准备高考。|tā zhèng zài zhǔn bèi gāo kǎo|그는 대입 시험을 준비하고 있다.
4/4|高速|gāo sù|고속;고속도로|现在经济高速发展。|xiàn zài jīng jì gāo sù fā zhǎn|지금 경제가 빠르게 발전한다.
4/4|高温|gāo wēn|고온|今天是高温天气。|jīn tiān shì gāo wēn tiān qì|오늘은 폭염 날씨다.
4/4|高于|gāo yú|~보다 높다|他的成绩高于平均分。|tā de chéng jì gāo yú píng jūn fēn|그의 성적은 평균보다 높다.
4/4|胳膊|gē bo|팔|我胳膊很疼。|wǒ gē bo hěn téng|나는 팔이 아프다.
4/4|歌声|gē shēng|노랫소리|她的歌声很好听。|tā de gē shēng hěn hǎo tīng|그녀의 노랫소리는 듣기 좋다.
4/4|歌手|gē shǒu|가수|他是有名的歌手。|tā shì yǒu míng de gē shǒu|그는 유명한 가수다.
4/4|各|gè|각;여러|各有各的好处。|gè yǒu gè de hǎo chu|각각 장점이 있다.
4/4|各地|gè dì|각지;여러 곳|游客来自世界各地。|yóu kè lái zì shì jiè gè dì|관광객은 세계 각지에서 온다.
4/4|各个|gè gè|각각의;모든|各个房间都很干净。|gè gè fáng jiān dōu hěn gān jìng|방마다 깨끗하다.
4/4|各位|gè wèi|여러분|各位早上好。|gè wèi zǎo shang hǎo|여러분 좋은 아침입니다.
4/4|各种|gè zhǒng|각종;여러 가지|商店里有各种水果。|shāng diàn li yǒu gè zhǒng shuǐ guǒ|가게에 여러 과일이 있다.
4/4|更加|gèng jiā|더욱;한층|天气更加冷了。|tiān qì gèng jiā lěng le|날씨가 더 추워졌다.
4/4|工厂|gōng chǎng|공장|这家工厂很大。|zhè jiā gōng chǎng hěn dà|이 공장은 크다.
4/4|工人|gōng rén|노동자|工人们正在休息。|gōng rén men zhèng zài xiū xi|노동자들이 쉬고 있다.
4/4|工资|gōng zī|월급;임금|他的工资很高。|tā de gōng zī hěn gāo|그의 월급은 높다.
4/4|公共|gōng gòng|공공의|请爱护公共财物。|qǐng ài hù gōng gòng cái wù|공공 기물을 아껴 주세요.
4/4|公里|gōng lǐ|킬로미터|我每天跑五公里。|wǒ měi tiān pǎo wǔ gōng lǐ|나는 매일 5킬로미터를 달린다.
4/4|公路|gōng lù|도로;국도|汽车在公路上开得很快。|qì chē zài gōng lù shang kāi de hěn kuài|자동차가 도로에서 빠르게 달린다.
4/4|功夫|gōng fu|무술;공력;시간과 노력|他会中国功夫。|tā huì Zhōng guó gōng fu|그는 중국 무술을 할 줄 안다.
4/4|功课|gōng kè|숙제;공부|我做完功课了。|wǒ zuò wán gōng kè le|나는 숙제를 다 했다.
4/4|共|gòng|총;모두;함께|我们班共有三十人。|wǒ men bān gòng yǒu sān shí rén|우리 반은 모두 30명이다.
4/4|共同|gòng tóng|공동의;공통의;함께|我们有共同的爱好。|wǒ men yǒu gòng tóng de ài hào|우리는 공통의 취미가 있다.
4/4|购买|gòu mǎi|구매하다;사다|他在网上购买车票。|tā zài wǎng shang gòu mǎi chē piào|그는 인터넷에서 차표를 산다.
4/4|购物|gòu wù|쇼핑하다|她喜欢网上购物。|tā xǐ huan wǎng shang gòu wù|그녀는 인터넷 쇼핑을 좋아한다.
4/4|够|gòu|충분하다|这些钱够了。|zhè xiē qián gòu le|이 돈이면 충분하다.
4/4|估计|gū jì|추측하다;예상하다|我估计他不来了。|wǒ gū jì tā bù lái le|그는 안 올 것 같아.
4/4|姑娘|gū niang|아가씨;소녀|那个姑娘很漂亮。|nà ge gū niang hěn piào liang|저 아가씨는 예쁘다.
4/4|鼓励|gǔ lì|격려하다|老师鼓励我多说。|lǎo shī gǔ lì wǒ duō shuō|선생님은 많이 말하라고 격려한다.
4/4|故意|gù yì|일부러;고의로|我不是故意的。|wǒ bù shì gù yì de|일부러 그런 게 아니야.
4/4|顾客|gù kè|고객;손님|店里顾客很多。|diàn li gù kè hěn duō|가게에 손님이 많다.
4/4|挂|guà|걸다;(전화를) 끊다|墙上挂着一张地图。|qiáng shang guà zhe yī zhāng dì tú|벽에 지도가 걸려 있다.
4/4|关键|guān jiàn|핵심;관건;매우 중요하다|这是问题的关键。|zhè shì wèn tí de guān jiàn|이것이 문제의 핵심이다.
4/4|观看|guān kàn|관람하다;보다|我们观看了比赛。|wǒ men guān kàn le bǐ sài|우리는 경기를 관람했다.
4/4|观众|guān zhòng|관중;시청자|观众都很高兴。|guān zhòng dōu hěn gāo xìng|관중들은 모두 즐거워한다.
4/4|管|guǎn|관리하다;상관하다|你别管我。|nǐ bié guǎn wǒ|나한테 상관하지 마.
4/4|管理|guǎn lǐ|관리하다;관리|他管理一家公司。|tā guǎn lǐ yī jiā gōng sī|그는 회사를 경영한다.
4/4|光|guāng|빛;오직;다 써 버리다|他光吃肉不吃菜。|tā guāng chī ròu bù chī cài|그는 고기만 먹고 채소는 안 먹는다.
4/4|广播|guǎng bō|방송;방송하다|我每天听广播。|wǒ měi tiān tīng guǎng bō|나는 매일 라디오를 듣는다.
4/4|广告|guǎng gào|광고|电视广告太多了！|diàn shì guǎng gào tài duō le|텔레비전 광고가 너무 많다!
4/4|逛|guàng|거닐다;구경하다|我们去逛街吧。|wǒ men qù guàng jiē ba|거리 구경 가자.
4/4|规定|guī dìng|규정;규정하다|学校规定不能抽烟。|xué xiào guī dìng bù néng chōu yān|학교 규정상 담배를 피울 수 없다.
4/4|国籍|guó jí|국적|你是什么国籍？|nǐ shì shén me guó jí|국적이 어디예요?
4/4|国际|guó jì|국제|他在一家国际公司工作。|tā zài yī jiā guó jì gōng sī gōng zuò|그는 국제적인 회사에서 일한다.
4/4|果汁|guǒ zhī|과일 주스|我要一杯果汁。|wǒ yào yī bēi guǒ zhī|주스 한 잔 주세요.
4/4|过程|guò chéng|과정|学习是一个长期的过程。|xué xí shì yī ge cháng qī de guò chéng|공부는 장기적인 과정이다.
4/4|海洋|hǎi yáng|해양;바다|海洋里有很多鱼。|hǎi yáng li yǒu hěn duō yú|바다에는 물고기가 많다.
4/4|害羞|hài xiū|부끄러워하다;수줍다|这个孩子很害羞。|zhè ge hái zi hěn hài xiū|이 아이는 수줍음이 많다.
4/4|寒假|hán jià|겨울 방학|寒假我回老家。|hán jià wǒ huí lǎo jiā|겨울 방학에 나는 고향에 간다.
4/4|寒冷|hán lěng|춥다;한랭하다|北方的冬天很寒冷。|běi fāng de dōng tiān hěn hán lěng|북쪽의 겨울은 춥다.
4/4|喊|hǎn|외치다;부르다|妈妈喊我吃饭。|mā ma hǎn wǒ chī fàn|엄마가 밥 먹으라고 부른다.
4/4|汗|hàn|땀|他出了很多汗。|tā chū le hěn duō hàn|그는 땀을 많이 흘렸다.
4/4|航班|háng bān|항공편|航班晚点了。|háng bān wǎn diǎn le|항공편이 지연되었다.
4/4|好处|hǎo chu|좋은 점;이익|运动对身体有好处。|yùn dòng duì shēn tǐ yǒu hǎo chu|운동은 몸에 좋다.
4/4|好好|hǎo hǎo|잘;제대로|你好好休息吧。|nǐ hǎo hǎo xiū xi ba|푹 쉬어.
4/4|好笑|hǎo xiào|우습다;웃기다|这个故事很好笑。|zhè ge gù shi hěn hǎo xiào|이 이야기는 웃기다.
4/4|合格|hé gé|합격하다;기준에 맞다|他考试合格了。|tā kǎo shì hé gé le|그는 시험에 합격했다.
4/4|盒子|hé zi|상자;갑|盒子里是什么？|hé zi li shì shén me|상자 안에 뭐가 있어?
4/4|红包|hóng bāo|세뱃돈·축의금 봉투|过年孩子收红包。|guò nián hái zi shōu hóng bāo|설에는 아이들이 세뱃돈을 받는다.
4/4|后悔|hòu huǐ|후회하다|我后悔没去。|wǒ hòu huǐ méi qù|나는 안 간 것을 후회한다.
4/4|厚|hòu|두껍다|这本书很厚。|zhè běn shū hěn hòu|이 책은 두껍다.
4/4|忽然|hū rán|갑자기|忽然下雨了。|hū rán xià yǔ le|갑자기 비가 왔다.
4/4|互联网|hù lián wǎng|인터넷|互联网改变了生活。|hù lián wǎng gǎi biàn le shēng huó|인터넷은 생활을 바꿨다.
4/4|互相|hù xiāng|서로|我们要互相帮助。|wǒ men yào hù xiāng bāng zhù|우리는 서로 도와야 한다.
4/4|护士|hù shi|간호사|姐姐是护士。|jiě jie shì hù shi|언니는 간호사다.
4/4|话剧|huà jù|연극|我们去看话剧。|wǒ men qù kàn huà jù|우리는 연극을 보러 간다.
4/4|怀疑|huái yí|의심하다|我怀疑他说的话。|wǒ huái yí tā shuō de huà|나는 그의 말을 의심한다.
4/4|坏处|huài chu|나쁜 점;해로운 점|抽烟有很多坏处。|chōu yān yǒu hěn duō huài chu|흡연은 해로운 점이 많다.
4/4|环保|huán bǎo|환경 보호;친환경|骑车很环保。|qí chē hěn huán bǎo|자전거 타기는 친환경적이다.
4/4|换乘|huàn chéng|환승하다|请在这里换乘二号线。|qǐng zài zhè li huàn chéng èr hào xiàn|여기서 2호선으로 환승하세요.
4/4|回复|huí fù|답장하다;회신|请尽快回复我。|qǐng jǐn kuài huí fù wǒ|빨리 답장해 주세요.
4/4|回信|huí xìn|답장;답장하다|我收到了他的回信。|wǒ shōu dào le tā de huí xìn|나는 그의 답장을 받았다.
4/4|回忆|huí yì|추억;회상하다|这是美好的回忆。|zhè shì měi hǎo de huí yì|이것은 아름다운 추억이다.
4/4|会员|huì yuán|회원|我是这里的会员。|wǒ shì zhè li de huì yuán|나는 이곳 회원이다.
4/4|活|huó|살다;살아 있다|这条鱼还活着。|zhè tiáo yú hái huó zhe|이 물고기는 아직 살아 있다.
4/4|活动|huó dòng|행사;활동;움직이다|周末学校有活动。|zhōu mò xué xiào yǒu huó dòng|주말에 학교 행사가 있다.
4/4|活泼|huó po|활발하다|她很活泼可爱。|tā hěn huó po kě ài|그녀는 활발하고 귀엽다.
4/4|火|huǒ|불;인기 있다|这首歌很火。|zhè shǒu gē hěn huǒ|이 노래는 인기가 많다.
4/4|货|huò|상품;물품|货已经到了。|huò yǐ jīng dào le|물건이 이미 도착했다.
4/4|获奖|huò jiǎng|상을 받다|她的作品获奖了。|tā de zuò pǐn huò jiǎng le|그녀의 작품이 상을 받았다.
4/4|获取|huò qǔ|얻다;획득하다|我们上网获取信息。|wǒ men shàng wǎng huò qǔ xìn xī|우리는 인터넷에서 정보를 얻는다.
4/4|积极|jī jí|적극적이다;긍정적이다|他工作很积极。|tā gōng zuò hěn jī jí|그는 일에 적극적이다.
4/4|积累|jī lěi|쌓다;축적하다|学习要慢慢积累。|xué xí yào màn màn jī lěi|공부는 천천히 쌓아야 한다.
4/4|基本|jī běn|기본적인;거의|作业基本做完了。|zuò yè jī běn zuò wán le|숙제를 거의 다 했다.
4/4|基本上|jī běn shang|대체로;거의|我基本上听懂了。|wǒ jī běn shang tīng dǒng le|나는 거의 알아들었다.
4/4|基础|jī chǔ|기초;토대|他的汉语基础很好。|tā de Hàn yǔ jī chǔ hěn hǎo|그는 중국어 기초가 탄탄하다.
4/4|激动|jī dòng|감격하다;흥분하다|听到消息他很激动。|tīng dào xiāo xi tā hěn jī dòng|소식을 듣고 그는 매우 흥분했다.
4/4|及时|jí shí|제때에;시기적절하다|你来得很及时。|nǐ lái de hěn jí shí|너 마침 잘 왔어.
4/4|即使|jí shǐ|설령 ~하더라도|即使下雨我也去。|jí shǐ xià yǔ wǒ yě qù|비가 와도 나는 간다.
4/4|计划|jì huà|계획;계획하다|你有什么计划？|nǐ yǒu shén me jì huà|무슨 계획이 있어?
4/4|记者|jì zhě|기자|她是一名记者。|tā shì yī míng jì zhě|그녀는 기자다.
4/4|技术|jì shù|기술|他开车技术很好。|tā kāi chē jì shù hěn hǎo|그는 운전 기술이 좋다.
4/4|既|jì|~할 뿐 아니라;~한 이상|她既漂亮又聪明。|tā jì piào liang yòu cōng ming|그녀는 예쁘고 똑똑하다.
4/4|既然|jì rán|기왕 ~한 바에는|既然来了就多坐会儿。|jì rán lái le jiù duō zuò huìr|기왕 왔으니 더 있다 가.
4/4|继续|jì xù|계속하다;계속해서|请继续说。|qǐng jì xù shuō|계속 말씀하세요.
4/4|寄|jì|(우편으로) 부치다;보내다|我想寄一封信。|wǒ xiǎng jì yī fēng xìn|편지 한 통을 부치고 싶어요.
4/4|加班|jiā bān|야근하다;초과 근무하다|他今天要加班。|tā jīn tiān yào jiā bān|그는 오늘 야근해야 해요.
4/4|加快|jiā kuài|빠르게 하다;속도를 내다|我们要加快速度。|wǒ men yào jiā kuài sù dù|우리는 속도를 높여야 해요.
4/4|加强|jiā qiáng|강화하다|我们要加强练习。|wǒ men yào jiā qiáng liàn xí|우리는 연습을 강화해야 해요.
4/4|加入|jiā rù|가입하다;참가하다;넣다|欢迎你加入我们。|huān yíng nǐ jiā rù wǒ men|우리와 함께하게 된 걸 환영해요.
4/4|加上|jiā shàng|더하다;게다가|再加上一点儿糖。|zài jiā shàng yī diǎnr táng|설탕을 조금 더 넣으세요.
4/4|加油站|jiā yóu zhàn|주유소|前面有一个加油站。|qián miàn yǒu yī ge jiā yóu zhàn|앞에 주유소가 하나 있어요.
4/4|家具|jiā jù|가구|我们买了一些新家具。|wǒ men mǎi le yī xiē xīn jiā jù|우리는 새 가구를 몇 가지 샀어요.
4/4|家庭|jiā tíng|가정;가족|我有一个幸福的家庭。|wǒ yǒu yī ge xìng fú de jiā tíng|저는 행복한 가정이 있어요.
4/4|家乡|jiā xiāng|고향|我的家乡很美。|wǒ de jiā xiāng hěn měi|제 고향은 아름다워요.
4/4|家长|jiā zhǎng|학부모;가장|老师在和家长说话。|lǎo shī zài hé jiā zhǎng shuō huà|선생님이 학부모와 이야기하고 있어요.
4/4|假|jiǎ|거짓의;가짜의|这张钱是假的。|zhè zhāng qián shì jiǎ de|이 지폐는 가짜예요.
4/4|价格|jià gé|가격|这个价格很合适。|zhè ge jià gé hěn hé shì|이 가격은 적당해요.
4/4|价钱|jià qian|가격;값|价钱不贵。|jià qian bù guì|값이 비싸지 않아요.
4/4|假日|jià rì|휴일;휴가일|假日我常去公园。|jià rì wǒ cháng qù gōng yuán|휴일에 저는 자주 공원에 가요.
4/4|减|jiǎn|빼다;줄이다|十减三是七。|shí jiǎn sān shì qī|10 빼기 3은 7이에요.
4/4|减轻|jiǎn qīng|줄이다;덜다|运动能减轻压力。|yùn dòng néng jiǎn qīng yā lì|운동은 스트레스를 덜어 줘요.
4/4|减少|jiǎn shǎo|줄다;줄이다|我们要减少垃圾。|wǒ men yào jiǎn shǎo lā jī|우리는 쓰레기를 줄여야 해요.
4/4|建议|jiàn yì|제안하다;건의하다;제안|我建议你早点儿睡。|wǒ jiàn yì nǐ zǎo diǎnr shuì|일찍 자기를 권해요.
4/4|健身|jiàn shēn|몸을 단련하다;헬스하다|他每天健身。|tā měi tiān jiàn shēn|그는 매일 운동해요.
4/4|健身房|jiàn shēn fáng|헬스장|我下班后去健身房。|wǒ xià bān hòu qù jiàn shēn fáng|저는 퇴근 후 헬스장에 가요.
4/4|江|jiāng|강|这条江很长。|zhè tiáo jiāng hěn cháng|이 강은 길어요.
4/4|将|jiāng|장차 ~할 것이다;~을(를)|会议将在明天举行。|huì yì jiāng zài míng tiān jǔ xíng|회의는 내일 열릴 거예요.
4/4|将来|jiāng lái|장래;미래|你将来想做什么？|nǐ jiāng lái xiǎng zuò shén me|장래에 뭘 하고 싶어요?
4/4|将要|jiāng yào|막 ~하려 하다;~할 것이다|他将要毕业了。|tā jiāng yào bì yè le|그는 곧 졸업해요.
4/4|奖|jiǎng|상;상을 주다|他得了一个大奖。|tā dé le yī ge dà jiǎng|그는 큰 상을 받았어요.
4/4|奖金|jiǎng jīn|상금;보너스|这个月有奖金。|zhè ge yuè yǒu jiǎng jīn|이번 달에는 보너스가 있어요.
4/4|奖学金|jiǎng xué jīn|장학금|她拿到了奖学金。|tā ná dào le jiǎng xué jīn|그녀는 장학금을 받았어요.
4/4|降|jiàng|내리다;떨어지다|气温降了。|qì wēn jiàng le|기온이 떨어졌어요.
4/4|降低|jiàng dī|낮추다;내려가다|请降低声音。|qǐng jiàng dī shēng yīn|소리를 낮춰 주세요.
4/4|降价|jiàng jià|가격을 내리다;할인하다|这件衣服降价了。|zhè jiàn yī fu jiàng jià le|이 옷은 가격이 내렸어요.
4/4|降落|jiàng luò|착륙하다;내려앉다|飞机已经降落了。|fēi jī yǐ jīng jiàng luò le|비행기가 이미 착륙했어요.
4/4|降温|jiàng wēn|기온이 내려가다;온도를 낮추다|明天要降温了。|míng tiān yào jiàng wēn le|내일은 기온이 내려가요.
4/4|交|jiāo|내다;제출하다;사귀다|请交作业。|qǐng jiāo zuò yè|숙제를 제출하세요.
4/4|交警|jiāo jǐng|교통경찰|交警在路口指挥车辆。|jiāo jǐng zài lù kǒu zhǐ huī chē liàng|교통경찰이 교차로에서 차량을 정리해요.
4/4|交流|jiāo liú|교류하다;소통하다|我们常用中文交流。|wǒ men cháng yòng Zhōng wén jiāo liú|우리는 자주 중국어로 소통해요.
4/4|交通|jiāo tōng|교통|这里交通很方便。|zhè li jiāo tōng hěn fāng biàn|여기는 교통이 편리해요.
4/4|郊区|jiāo qū|교외|他住在郊区。|tā zhù zài jiāo qū|그는 교외에 살아요.
4/4|骄傲|jiāo ào|자랑스럽다;거만하다|我为你骄傲。|wǒ wèi nǐ jiāo ào|네가 자랑스러워.
4/4|叫作|jiào zuò|~라고 부르다|这种花叫作玫瑰。|zhè zhǒng huā jiào zuò méi gui|이 꽃은 장미라고 해요.
4/4|教练|jiào liàn|코치;감독|他是足球教练。|tā shì zú qiú jiào liàn|그는 축구 코치예요.
4/4|教师|jiào shī|교사|她是一名教师。|tā shì yī míng jiào shī|그녀는 교사예요.
4/4|教授|jiào shòu|교수|王教授今天没来。|wáng jiào shòu jīn tiān méi lái|왕 교수님은 오늘 안 오셨어요.
4/4|教学|jiào xué|교육;수업|这位老师的教学方法很好。|zhè wèi lǎo shī de jiào xué fāng fǎ hěn hǎo|이 선생님은 가르치는 방법이 좋아요.
4/4|教育|jiào yù|교육;교육하다|父母很关心孩子的教育。|fù mǔ hěn guān xīn hái zi de jiào yù|부모는 아이의 교육에 관심이 많아요.
4/4|接受|jiē shòu|받아들이다;받다|我接受你的建议。|wǒ jiē shòu nǐ de jiàn yì|당신의 조언을 받아들일게요.
4/4|接着|jiē zhe|이어서;잇따라|请接着说。|qǐng jiē zhe shuō|이어서 말씀하세요.
4/4|街道|jiē dào|거리;길|这条街道很干净。|zhè tiáo jiē dào hěn gān jìng|이 거리는 깨끗해요.
4/4|节假日|jié jià rì|명절과 휴일;공휴일|节假日人很多。|jié jià rì rén hěn duō|공휴일에는 사람이 많아요.
4/4|节约|jié yuē|절약하다|我们要节约用水。|wǒ men yào jié yuē yòng shuǐ|우리는 물을 아껴 써야 해요.
4/4|结果|jié guǒ|결과;결국|考试结果出来了。|kǎo shì jié guǒ chū lai le|시험 결과가 나왔어요.
4/4|结账|jié zhàng|계산하다;결제하다|服务员，结账。|fú wù yuán jié zhàng|여기요, 계산할게요.
4/4|解释|jiě shì|설명하다;해명하다|请你解释一下。|qǐng nǐ jiě shì yī xià|설명해 주세요.
4/4|今后|jīn hòu|앞으로;이후|今后我会努力。|jīn hòu wǒ huì nǔ lì|앞으로 노력할게요.
4/4|仅|jǐn|단지;겨우|这次仅来了三个人。|zhè cì jǐn lái le sān ge rén|이번에는 겨우 세 명이 왔어요.
4/4|仅仅|jǐn jǐn|단지;겨우|这仅仅是开始。|zhè jǐn jǐn shì kāi shǐ|이건 단지 시작일 뿐이에요.
4/4|尽管|jǐn guǎn|비록 ~하지만;얼마든지|尽管下雨，他还是来了。|jǐn guǎn xià yǔ tā hái shi lái le|비가 왔지만 그는 왔어요.
4/4|紧张|jǐn zhāng|긴장하다;빠듯하다|考试前我很紧张。|kǎo shì qián wǒ hěn jǐn zhāng|시험 전에 저는 긴장돼요.
4/4|进行|jìn xíng|진행하다;하다|会议正在进行。|huì yì zhèng zài jìn xíng|회의가 진행 중이에요.
4/4|禁止|jìn zhǐ|금지하다|这里禁止抽烟。|zhè li jìn zhǐ chōu yān|여기는 흡연 금지예요.
4/4|京剧|jīng jù|경극|我喜欢看京剧。|wǒ xǐ huan kàn jīng jù|저는 경극 보는 걸 좋아해요.
4/4|经济|jīng jì|경제;경제적이다|中国经济发展很快。|Zhōng guó jīng jì fā zhǎn hěn kuài|중국 경제는 빠르게 발전해요.
4/4|经历|jīng lì|경험;겪다|这是一次难忘的经历。|zhè shì yī cì nán wàng de jīng lì|잊지 못할 경험이에요.
4/4|经验|jīng yàn|경험;노하우|他很有经验。|tā hěn yǒu jīng yàn|그는 경험이 많아요.
4/4|精彩|jīng cǎi|훌륭하다;멋지다|昨天的比赛很精彩。|zuó tiān de bǐ sài hěn jīng cǎi|어제 경기는 멋졌어요.
4/4|景点|jǐng diǎn|명소;관광지|北京有很多景点。|Běi jīng yǒu hěn duō jǐng diǎn|베이징에는 명소가 많아요.
4/4|景区|jǐng qū|관광 지구;명승지|景区里人很多。|jǐng qū li rén hěn duō|관광 지구 안에 사람이 많아요.
4/4|景色|jǐng sè|경치;풍경|这里的景色很美。|zhè li de jǐng sè hěn měi|이곳 경치는 아름다워요.
4/4|竞争|jìng zhēng|경쟁;경쟁하다|现在竞争很大。|xiàn zài jìng zhēng hěn dà|지금은 경쟁이 치열해요.
4/4|竟然|jìng rán|뜻밖에도;놀랍게도|他竟然忘了。|tā jìng rán wàng le|그가 뜻밖에도 잊었어요.
4/4|镜子|jìng zi|거울|她在照镜子。|tā zài zhào jìng zi|그녀는 거울을 보고 있어요.
4/4|究竟|jiū jìng|도대체;결국|你究竟想做什么？|nǐ jiū jìng xiǎng zuò shén me|도대체 뭘 하고 싶은 거예요?
4/4|就是|jiù shì|바로 ~이다;설령 ~라도|这就是我的家。|zhè jiù shì wǒ de jiā|여기가 바로 우리 집이에요.
4/4|举|jǔ|들다;들어 올리다|请举手。|qǐng jǔ shǒu|손을 드세요.
4/4|举办|jǔ bàn|개최하다;열다|学校举办运动会。|xué xiào jǔ bàn yùn dòng huì|학교에서 운동회를 열어요.
4/4|举例|jǔ lì|예를 들다|请举例说明。|qǐng jǔ lì shuō míng|예를 들어 설명해 주세요.
4/4|举行|jǔ xíng|거행하다;열다|明天举行比赛。|míng tiān jǔ xíng bǐ sài|내일 경기가 열려요.
4/4|拒绝|jù jué|거절하다|他拒绝了我。|tā jù jué le wǒ|그는 저를 거절했어요.
4/4|剧院|jù yuàn|극장|我们去剧院看戏。|wǒ men qù jù yuàn kàn xì|우리는 극장에 연극을 보러 가요.
4/4|距离|jù lí|거리;~에서 떨어지다|两地的距离很远。|liǎng dì de jù lí hěn yuǎn|두 곳의 거리는 멀어요.
4/4|聚|jù|모이다|周末我们聚一聚吧。|zhōu mò wǒ men jù yī jù ba|주말에 한번 모여요.
4/4|聚餐|jù cān|회식하다;모여 식사하다|今晚公司聚餐。|jīn wǎn gōng sī jù cān|오늘 저녁에 회사 회식이 있어요.
4/4|聚会|jù huì|모임;파티;모이다|周六有一个聚会。|zhōu liù yǒu yī ge jù huì|토요일에 모임이 있어요.
4/4|开玩笑|kāi wán xiào|농담하다;놀리다|我在开玩笑。|wǒ zài kāi wán xiào|농담이에요.
4/4|看法|kàn fǎ|견해;생각|你有什么看法？|nǐ yǒu shén me kàn fǎ|어떻게 생각하세요?
4/4|考虑|kǎo lǜ|고려하다;생각하다|让我考虑一下。|ràng wǒ kǎo lǜ yī xià|생각 좀 해 볼게요.
4/4|考生|kǎo shēng|수험생|考生不能带手机。|kǎo shēng bù néng dài shǒu jī|수험생은 휴대폰을 가져갈 수 없어요.
4/4|烤|kǎo|굽다|我喜欢吃烤肉。|wǒ xǐ huan chī kǎo ròu|저는 구운 고기를 좋아해요.
4/4|科技|kē jì|과학 기술|科技发展很快。|kē jì fā zhǎn hěn kuài|과학 기술은 빠르게 발전해요.
4/4|科学|kē xué|과학;과학적이다|我喜欢科学。|wǒ xǐ huan kē xué|저는 과학을 좋아해요.
4/4|棵|kē|그루;포기|门口有一棵树。|mén kǒu yǒu yī kē shù|문 앞에 나무 한 그루가 있어요.
4/4|咳嗽|ké sou|기침하다;기침|我有点儿咳嗽。|wǒ yǒu diǎnr ké sou|기침이 좀 나요.
4/4|可惜|kě xī|아쉽다;아깝다|你不能来，太可惜了。|nǐ bù néng lái tài kě xī le|못 온다니 너무 아쉬워요.
4/4|克|kè|그램(g)|请给我五百克牛肉。|qǐng gěi wǒ wǔ bǎi kè niú ròu|소고기 500그램 주세요.
4/4|客气|kè qi|사양하다;예의를 차리다;정중하다|别客气。|bié kè qi|사양하지 마세요.
4/4|客厅|kè tīng|거실|爸爸在客厅看电视。|bà ba zài kè tīng kàn diàn shì|아빠는 거실에서 TV를 봐요.
4/4|课程|kè chéng|교과 과정;수업|这个课程很有用。|zhè ge kè chéng hěn yǒu yòng|이 수업은 유용해요.
4/4|课堂|kè táng|교실;수업 (시간)|课堂上要认真听。|kè táng shang yào rèn zhēn tīng|수업 시간에는 열심히 들어야 해요.
4/4|肯定|kěn dìng|틀림없이;확신하다;긍정하다|他肯定会来。|tā kěn dìng huì lái|그는 틀림없이 올 거예요.
4/4|空|kōng|비어 있다;헛되이|这个房间是空的。|zhè ge fáng jiān shì kōng de|이 방은 비어 있어요.
4/4|空气|kōng qì|공기|这里的空气很好。|zhè li de kōng qì hěn hǎo|이곳은 공기가 좋아요.
4/4|恐怕|kǒng pà|아마 (~일 것 같다)|恐怕要下雨了。|kǒng pà yào xià yǔ le|아무래도 비가 올 것 같아요.
4/4|口语|kǒu yǔ|구어;회화|我想练习口语。|wǒ xiǎng liàn xí kǒu yǔ|회화를 연습하고 싶어요.
4/4|苦|kǔ|쓰다;힘들다|这个药很苦。|zhè ge yào hěn kǔ|이 약은 써요.
4/4|快餐|kuài cān|패스트푸드;간편식|中午我们吃快餐吧。|zhōng wǔ wǒ men chī kuài cān ba|점심에 패스트푸드 먹어요.
4/4|快递|kuài dì|택배;속달|你的快递到了。|nǐ de kuài dì dào le|택배가 도착했어요.
4/4|快速|kuài sù|빠르다;신속하게|城市快速发展。|chéng shì kuài sù fā zhǎn|도시가 빠르게 발전해요.
4/4|困|kùn|졸리다;곤경에 빠지다|我很困。|wǒ hěn kùn|저는 졸려요.
4/4|困难|kùn nan|어려움;어렵다|我们遇到了困难。|wǒ men yù dào le kùn nan|우리는 어려움에 부딪혔어요.
4/4|垃圾|lā jī|쓰레기|别乱扔垃圾。|bié luàn rēng lā jī|쓰레기를 함부로 버리지 마세요.
4/4|拉|lā|끌다;당기다|请把门拉开。|qǐng bǎ mén lā kāi|문을 당겨 여세요.
4/4|来不及|lái bu jí|(시간이 없어) 늦다;~할 겨를이 없다|快走，要来不及了。|kuài zǒu yào lái bu jí le|빨리 가요, 늦겠어요.
4/4|来得及|lái de jí|(시간이) 충분하다;늦지 않다|现在去还来得及。|xiàn zài qù hái lái de jí|지금 가도 늦지 않아요.
4/4|懒|lǎn|게으르다|他很懒，不爱打扫房间。|tā hěn lǎn bù ài dǎ sǎo fáng jiān|그는 게을러서 방 청소를 싫어해요.
4/4|浪费|làng fèi|낭비하다|别浪费时间。|bié làng fèi shí jiān|시간을 낭비하지 마세요.
4/4|浪漫|làng màn|낭만적이다|这个晚上很浪漫。|zhè ge wǎn shang hěn làng màn|오늘 밤은 낭만적이에요.
4/4|老虎|lǎo hǔ|호랑이|动物园里有老虎。|dòng wù yuán li yǒu lǎo hǔ|동물원에 호랑이가 있어요.
4/4|老家|lǎo jiā|고향(집)|过年我回老家。|guò nián wǒ huí lǎo jiā|설에 저는 고향에 가요.
4/4|老年|lǎo nián|노년|老年人要多运动。|lǎo nián rén yào duō yùn dòng|노인은 운동을 많이 해야 해요.
4/4|老是|lǎo shì|늘;자꾸|他老是迟到。|tā lǎo shì chí dào|그는 늘 지각해요.
4/4|冷静|lěng jìng|침착하다;냉정하다|请冷静一下。|qǐng lěng jìng yī xià|좀 진정하세요.
4/4|礼貌|lǐ mào|예의;예의 바르다|这个孩子很有礼貌。|zhè ge hái zi hěn yǒu lǐ mào|이 아이는 예의가 발라요.
4/4|理发|lǐ fà|이발하다;머리를 깎다|我下午去理发。|wǒ xià wǔ qù lǐ fà|오후에 머리 깎으러 가요.
4/4|理解|lǐ jiě|이해하다|我能理解你的心情。|wǒ néng lǐ jiě nǐ de xīn qíng|당신 마음을 이해할 수 있어요.
4/4|理想|lǐ xiǎng|이상;꿈;이상적이다|我的理想是当医生。|wǒ de lǐ xiǎng shì dāng yī shēng|제 꿈은 의사가 되는 거예요.
4/4|力气|lì qi|힘|我没有力气了。|wǒ méi yǒu lì qi le|힘이 없어요.
4/4|厉害|lì hai|대단하다;심하다|你真厉害！|nǐ zhēn lì hai|정말 대단해요!
4/4|例如|lì rú|예를 들면|我喜欢运动，例如游泳。|wǒ xǐ huan yùn dòng lì rú yóu yǒng|저는 운동, 예를 들면 수영을 좋아해요.
4/4|例子|lì zi|예;사례|请举一个例子。|qǐng jǔ yī ge lì zi|예를 하나 들어 주세요.
4/4|俩|liǎ|두 사람;두 개|我们俩是朋友。|wǒ men liǎ shì péng you|우리 둘은 친구예요.
4/4|连|lián|~조차;잇다;연달아|他连饭都没吃。|tā lián fàn dōu méi chī|그는 밥조차 안 먹었어요.
4/4|联系|lián xì|연락하다;관계|到了以后联系我。|dào le yǐ hòu lián xì wǒ|도착하면 연락해 주세요.
4/4|凉|liáng|시원하다;서늘하다;차다|今天天气很凉。|jīn tiān tiān qì hěn liáng|오늘은 날씨가 서늘해요.
4/4|量|liáng|(길이·무게를) 재다|请量一下体温。|qǐng liáng yī xià tǐ wēn|체온을 재 보세요.
4/4|亮|liàng|밝다;빛나다|天亮了。|tiān liàng le|날이 밝았어요.
4/4|列|liè|열;열거하다;(열차를 세는) 편|这列火车去上海。|zhè liè huǒ chē qù Shàng hǎi|이 열차는 상하이에 가요.
4/4|零花钱|líng huā qián|용돈|妈妈给我零花钱。|mā ma gěi wǒ líng huā qián|엄마가 용돈을 주세요.
4/4|零钱|líng qián|잔돈|我没有零钱。|wǒ méi yǒu líng qián|잔돈이 없어요.
4/4|零食|líng shí|간식;군것질거리|她爱吃零食。|tā ài chī líng shí|그녀는 간식을 좋아해요.
4/4|零下|líng xià|영하|今天零下五度。|jīn tiān líng xià wǔ dù|오늘은 영하 5도예요.
4/4|另|lìng|다른;따로|我们另找时间吧。|wǒ men lìng zhǎo shí jiān ba|따로 시간을 잡아요.
4/4|另外|lìng wài|그 밖에;별도의|另外，还有一件事。|lìng wài hái yǒu yī jiàn shì|그리고 한 가지 일이 더 있어요.
4/4|留|liú|남다;남기다|请给我留个座位。|qǐng gěi wǒ liú ge zuò wèi|자리 하나 남겨 주세요.
4/4|留下|liú xià|남기다;남다|请留下电话号码。|qǐng liú xià diàn huà hào mǎ|전화번호를 남겨 주세요.
4/4|流|liú|흐르다|她流下了眼泪。|tā liú xià le yǎn lèi|그녀는 눈물을 흘렸어요.
4/4|流利|liú lì|유창하다|他汉语说得很流利。|tā Hàn yǔ shuō de hěn liú lì|그는 중국어를 유창하게 해요.
4/4|流行|liú xíng|유행하다|这首歌很流行。|zhè shǒu gē hěn liú xíng|이 노래는 유행이에요.
4/4|路过|lù guò|지나가다;거치다|我每天路过那个公园。|wǒ měi tiān lù guò nà ge gōng yuán|저는 매일 그 공원을 지나가요.
4/4|旅馆|lǚ guǎn|여관;호텔|附近有旅馆吗？|fù jìn yǒu lǚ guǎn ma|근처에 여관이 있나요?
4/4|旅客|lǚ kè|여행객;승객|车站里旅客很多。|chē zhàn li lǚ kè hěn duō|역에 승객이 많아요.
4/4|旅行|lǚ xíng|여행하다;여행|我喜欢旅行。|wǒ xǐ huan lǚ xíng|저는 여행을 좋아해요.
4/4|律师|lǜ shī|변호사|他哥哥是律师。|tā gē ge shì lǜ shī|그의 형은 변호사예요.
4/4|乱|luàn|어지럽다;함부로|房间里很乱。|fáng jiān li hěn luàn|방 안이 어지러워요.
4/4|落|luò|떨어지다;(해가) 지다|太阳落山了。|tài yáng luò shān le|해가 졌어요.
4/4|麻烦|má fan|귀찮다;번거롭게 하다;폐|麻烦你帮我一下。|má fan nǐ bāng wǒ yī xià|죄송하지만 좀 도와주세요.
4/4|馒头|mán tou|만터우(속 없는 찐빵)|我早上吃馒头。|wǒ zǎo shang chī mán tou|저는 아침에 만터우를 먹어요.
4/4|满|mǎn|가득하다;만족하다|车上坐满了人。|chē shang zuò mǎn le rén|차에 사람이 꽉 찼어요.
4/4|毛巾|máo jīn|수건|请给我一条毛巾。|qǐng gěi wǒ yī tiáo máo jīn|수건 한 장 주세요.
4/4|毛衣|máo yī|스웨터|这件毛衣很暖和。|zhè jiàn máo yī hěn nuǎn huo|이 스웨터는 따뜻해요.
4/4|帽子|mào zi|모자|他戴着一顶帽子。|tā dài zhe yī dǐng mào zi|그는 모자를 쓰고 있어요.
4/4|美|měi|아름답다;예쁘다|这里的山很美。|zhè li de shān hěn měi|이곳의 산은 아름다워요.
4/4|美好|měi hǎo|아름답다;좋다|祝你有美好的一天。|zhù nǐ yǒu měi hǎo de yī tiān|좋은 하루 보내세요.
4/4|美景|měi jǐng|아름다운 경치|我们在山上看美景。|wǒ men zài shān shang kàn měi jǐng|우리는 산에서 아름다운 경치를 봐요.
4/4|美丽|měi lì|아름답다|这是一座美丽的城市。|zhè shì yī zuò měi lì de chéng shì|이곳은 아름다운 도시예요.
4/4|美食|měi shí|맛있는 음식;미식|中国有很多美食。|Zhōng guó yǒu hěn duō měi shí|중국에는 맛있는 음식이 많아요.
4/4|梦|mèng|꿈;꿈꾸다|我昨晚做了一个梦。|wǒ zuó wǎn zuò le yī ge mèng|어젯밤에 꿈을 꿨어요.
4/4|梦想|mèng xiǎng|꿈;이상;갈망하다|我的梦想是环游世界。|wǒ de mèng xiǎng shì huán yóu shì jiè|제 꿈은 세계 일주예요.
4/4|免费|miǎn fèi|무료이다|这里可以免费上网。|zhè li kě yǐ miǎn fèi shàng wǎng|여기서는 무료로 인터넷을 할 수 있어요.
4/4|面对|miàn duì|마주하다;직면하다|我们要面对问题。|wǒ men yào miàn duì wèn tí|우리는 문제를 직면해야 해요.
4/4|面试|miàn shì|면접;면접을 보다|我明天去面试。|wǒ míng tiān qù miàn shì|저는 내일 면접을 보러 가요.
4/4|秒|miǎo|초(시간 단위)|请等几秒。|qǐng děng jǐ miǎo|몇 초만 기다려 주세요.
4/4|民族|mín zú|민족|中国有很多民族。|Zhōng guó yǒu hěn duō mín zú|중국에는 많은 민족이 있어요.
4/4|末|mò|끝;말|我们月末见。|wǒ men yuè mò jiàn|월말에 만나요.
4/4|母女|mǔ nǚ|모녀|她们母女很像。|tā men mǔ nǚ hěn xiàng|그 모녀는 많이 닮았어요.
4/4|母亲|mǔ qīn|어머니|我母亲是老师。|wǒ mǔ qīn shì lǎo shī|제 어머니는 선생님이에요.
4/4|母子|mǔ zǐ|모자(어머니와 아들)|母子俩都很高兴。|mǔ zǐ liǎ dōu hěn gāo xìng|모자 둘 다 기뻐해요.
4/4|目标|mù biāo|목표|我的目标是考上大学。|wǒ de mù biāo shì kǎo shàng dà xué|제 목표는 대학에 합격하는 거예요.
4/4|目的|mù dì|목적|你来这里的目的是什么？|nǐ lái zhè li de mù dì shì shén me|여기 온 목적이 뭐예요?
4/4|目的地|mù dì dì|목적지|我们到达了目的地。|wǒ men dào dá le mù dì dì|우리는 목적지에 도착했어요.
4/4|目前|mù qián|지금;현재|目前一切都好。|mù qián yī qiè dōu hǎo|지금은 모두 좋아요.
4/4|耐心|nài xīn|인내심;참을성 있다|老师很有耐心。|lǎo shī hěn yǒu nài xīn|선생님은 인내심이 많아요.
4/4|男士|nán shì|남성분;신사|这是男士洗手间。|zhè shì nán shì xǐ shǒu jiān|여기는 남자 화장실이에요.
4/4|男性|nán xìng|남성|这里男性比较多。|zhè li nán xìng bǐ jiào duō|여기는 남성이 비교적 많아요.
4/4|南部|nán bù|남부|他住在中国南部。|tā zhù zài Zhōng guó nán bù|그는 중국 남부에 살아요.
4/4|难道|nán dào|설마 ~란 말인가|难道你不知道吗？|nán dào nǐ bù zhī dào ma|설마 모른단 말이에요?
4/4|难受|nán shòu|(몸이) 불편하다;괴롭다|我肚子很难受。|wǒ dù zi hěn nán shòu|배가 많이 불편해요.
4/4|难忘|nán wàng|잊기 어렵다|那是难忘的一天。|nà shì nán wàng de yī tiān|그날은 잊을 수 없는 하루였어요.
4/4|内|nèi|안;이내|请在三天内回答。|qǐng zài sān tiān nèi huí dá|사흘 안에 답해 주세요.
4/4|内容|nèi róng|내용|这本书的内容很好。|zhè běn shū de nèi róng hěn hǎo|이 책은 내용이 좋아요.
4/4|内心|nèi xīn|마음속;내면|他内心很高兴。|tā nèi xīn hěn gāo xìng|그는 속으로 기뻐해요.
4/4|能否|néng fǒu|~할 수 있는지|你能否帮我一下？|nǐ néng fǒu bāng wǒ yī xià|저를 좀 도와주실 수 있나요?
4/4|能够|néng gòu|~할 수 있다|他能够说三种语言。|tā néng gòu shuō sān zhǒng yǔ yán|그는 세 가지 언어를 할 수 있어요.
4/4|能力|néng lì|능력|她的能力很强。|tā de néng lì hěn qiáng|그녀는 능력이 뛰어나요.
4/4|年底|nián dǐ|연말|年底工作很忙。|nián dǐ gōng zuò hěn máng|연말에는 일이 바빠요.
4/4|年龄|nián líng|나이;연령|请写上你的年龄。|qǐng xiě shàng nǐ de nián líng|나이를 적어 주세요.
4/4|农村|nóng cūn|농촌|爷爷住在农村。|yé ye zhù zài nóng cūn|할아버지는 농촌에 사세요.
4/4|弄|nòng|하다;만지다;~하게 만들다|我把手机弄坏了。|wǒ bǎ shǒu jī nòng huài le|제가 휴대폰을 고장 냈어요.
4/4|女性|nǚ xìng|여성|这本杂志的读者多是女性。|zhè běn zá zhì de dú zhě duō shì nǚ xìng|이 잡지의 독자는 대부분 여성이에요.
4/4|暖和|nuǎn huo|따뜻하다|今天很暖和。|jīn tiān hěn nuǎn huo|오늘은 따뜻해요.
4/4|偶尔|ǒu ěr|가끔;이따금|我偶尔看电影。|wǒ ǒu ěr kàn diàn yǐng|저는 가끔 영화를 봐요.
4/4|拍|pāi|치다;(사진을) 찍다|请帮我拍张照片。|qǐng bāng wǒ pāi zhāng zhào piàn|사진 한 장 찍어 주세요.
4/4|排|pái|줄;열;배열하다|我坐在第三排。|wǒ zuò zài dì sān pái|저는 셋째 줄에 앉아요.
4/4|排队|pái duì|줄을 서다|请大家排队。|qǐng dà jiā pái duì|모두 줄을 서 주세요.
4/4|排球|pái qiú|배구|我们打排球吧。|wǒ men dǎ pái qiú ba|우리 배구해요.
4/4|牌|pái|패;카드;상표|他们在打牌。|tā men zài dǎ pái|그들은 카드놀이를 하고 있어요.
4/4|牌子|pái zi|팻말;상표|这是什么牌子的？|zhè shì shén me pái zi de|이건 무슨 브랜드예요?
4/4|判断|pàn duàn|판단하다;판단|你的判断很对。|nǐ de pàn duàn hěn duì|당신의 판단이 맞아요.
4/4|陪|péi|모시다;함께 있어 주다|我陪你去医院。|wǒ péi nǐ qù yī yuàn|병원에 같이 가 줄게요.
4/4|批评|pī píng|비판하다;꾸짖다|老师批评了他。|lǎo shī pī píng le tā|선생님이 그를 꾸짖었어요.
4/4|皮肤|pí fū|피부|她的皮肤很好。|tā de pí fū hěn hǎo|그녀는 피부가 좋아요.
4/4|皮鞋|pí xié|구두;가죽 신발|他买了一双皮鞋。|tā mǎi le yī shuāng pí xié|그는 구두 한 켤레를 샀어요.
4/4|脾气|pí qi|성격;성질|他脾气很好。|tā pí qi hěn hǎo|그는 성격이 좋아요.
4/4|篇|piān|편(글을 세는 말)|我写了一篇日记。|wǒ xiě le yī piān rì jì|일기 한 편을 썼어요.
4/4|片|piàn|조각;(알약을 세는) 알;편|我吃了两片面包。|wǒ chī le liǎng piàn miàn bāo|빵 두 조각을 먹었어요.
4/4|乒乓球|pīng pāng qiú|탁구;탁구공|他乒乓球打得很好。|tā pīng pāng qiú dǎ de hěn hǎo|그는 탁구를 잘 쳐요.
4/4|平常|píng cháng|평소;보통이다|我平常七点起床。|wǒ píng cháng qī diǎn qǐ chuáng|저는 평소 7시에 일어나요.
4/4|破|pò|깨지다;해지다;낡다|我的鞋破了。|wǒ de xié pò le|제 신발이 해졌어요.
4/4|葡萄|pú tao|포도|这些葡萄很甜。|zhè xiē pú tao hěn tián|이 포도는 달아요.
4/4|葡萄酒|pú tao jiǔ|포도주;와인|他喜欢喝葡萄酒。|tā xǐ huan hē pú tao jiǔ|그는 와인 마시는 걸 좋아해요.
4/4|普遍|pǔ biàn|보편적이다;흔하다|这种现象很普遍。|zhè zhǒng xiàn xiàng hěn pǔ biàn|이런 현상은 흔해요.
4/4|普通|pǔ tōng|보통이다;평범하다|我是一个普通人。|wǒ shì yī ge pǔ tōng rén|저는 평범한 사람이에요.
4/4|普通话|pǔ tōng huà|표준 중국어|你会说普通话吗？|nǐ huì shuō pǔ tōng huà ma|표준어 할 줄 아세요?
4/4|期|qī|기간;(기수·호의) 기|这本杂志每月出一期。|zhè běn zá zhì měi yuè chū yī qī|이 잡지는 매달 한 호씩 나와요.
4/4|期末|qī mò|학기 말;기말|期末考试快到了。|qī mò kǎo shì kuài dào le|기말시험이 다가와요.
4/4|期中|qī zhōng|학기 중간;중간고사 기간|下周是期中考试。|xià zhōu shì qī zhōng kǎo shì|다음 주는 중간고사예요.
4/4|其次|qí cì|그다음;둘째로|首先是健康，其次是工作。|shǒu xiān shì jiàn kāng qí cì shì gōng zuò|첫째는 건강, 그다음은 일이에요.
4/4|其中|qí zhōng|그중|我有三本书，其中一本是中文的。|wǒ yǒu sān běn shū qí zhōng yī běn shì Zhōng wén de|책이 세 권인데 그중 하나는 중국어 책이에요.
4/4|起到|qǐ dào|(역할·작용을) 하다|他起到了很大的作用。|tā qǐ dào le hěn dà de zuò yòng|그는 큰 역할을 했어요.
4/4|气|qì|공기;화내다;화나게 하다|妈妈很生气，我别再气她了。|mā ma hěn shēng qì wǒ bié zài qì tā le|엄마가 화나셨으니 더 화나게 하지 말아야지.
4/4|气候|qì hòu|기후|这里气候很好。|zhè li qì hòu hěn hǎo|이곳은 기후가 좋아요.
4/4|气温|qì wēn|기온|今天气温很高。|jīn tiān qì wēn hěn gāo|오늘은 기온이 높아요.
4/4|汽水|qì shuǐ|탄산음료;사이다|我想喝汽水。|wǒ xiǎng hē qì shuǐ|탄산음료를 마시고 싶어요.
4/4|千克|qiān kè|킬로그램(kg)|这个西瓜有五千克。|zhè ge xī guā yǒu wǔ qiān kè|이 수박은 5킬로그램이에요.
4/4|千万|qiān wàn|부디;절대로;천만|你千万别忘了。|nǐ qiān wàn bié wàng le|절대 잊지 마세요.
4/4|签证|qiān zhèng|비자|我还没办签证。|wǒ hái méi bàn qiān zhèng|아직 비자를 안 만들었어요.
4/4|前方|qián fāng|앞쪽;전방|前方五百米有地铁站。|qián fāng wǔ bǎi mǐ yǒu dì tiě zhàn|앞으로 500미터에 지하철역이 있어요.
4/4|前后|qián hòu|앞뒤;전후|春节前后车票很难买。|Chūn jié qián hòu chē piào hěn nán mǎi|춘절 전후에는 차표를 사기 어려워요.
4/4|强|qiáng|강하다;뛰어나다|他的记忆力很强。|tā de jì yì lì hěn qiáng|그는 기억력이 아주 좋아요.
4/4|敲|qiāo|두드리다;노크하다|有人在敲门。|yǒu rén zài qiāo mén|누가 문을 두드려요.
4/4|桥|qiáo|다리|河上有一座桥。|hé shang yǒu yī zuò qiáo|강 위에 다리가 하나 있어요.
4/4|巧|qiǎo|공교롭다;솜씨가 좋다|真巧，你也在这儿！|zhēn qiǎo nǐ yě zài zhèr|정말 우연이네, 너도 여기 있네!
4/4|巧克力|qiǎo kè lì|초콜릿|我喜欢吃巧克力。|wǒ xǐ huan chī qiǎo kè lì|저는 초콜릿을 좋아해요.
4/4|亲戚|qīn qi|친척|过年我们去看亲戚。|guò nián wǒ men qù kàn qīn qi|설에 우리는 친척을 보러 가요.
4/4|琴|qín|(피아노·바이올린 등의) 악기;거문고류|她每天练琴。|tā měi tiān liàn qín|그녀는 매일 악기를 연습해요.
4/4|青年|qīng nián|청년|他是一个有理想的青年。|tā shì yī ge yǒu lǐ xiǎng de qīng nián|그는 꿈이 있는 청년이에요.
4/4|轻|qīng|가볍다|这个包很轻。|zhè ge bāo hěn qīng|이 가방은 가벼워요.
4/4|轻松|qīng sōng|수월하다;홀가분하다|这个工作很轻松。|zhè ge gōng zuò hěn qīng sōng|이 일은 수월해요.
4/4|情况|qíng kuàng|상황;형편|现在情况怎么样？|xiàn zài qíng kuàng zěn me yàng|지금 상황이 어때요?
4/4|庆祝|qìng zhù|경축하다;축하하다|我们庆祝他的生日。|wǒ men qìng zhù tā de shēng rì|우리는 그의 생일을 축하해요.
4/4|球队|qiú duì|(구기) 팀|我们的球队赢了。|wǒ men de qiú duì yíng le|우리 팀이 이겼어요.
4/4|球迷|qiú mí|구기 팬|他是个足球球迷。|tā shì ge zú qiú qiú mí|그는 축구 팬이에요.
4/4|区|qū|구역;구|我住在朝阳区。|wǒ zhù zài cháo yáng qū|저는 차오양구에 살아요.
4/4|区别|qū bié|차이;구별하다|这两个词有什么区别？|zhè liǎng ge cí yǒu shén me qū bié|이 두 단어는 어떤 차이가 있어요?
4/4|取|qǔ|찾다;가지다|我去银行取钱。|wǒ qù yín háng qǔ qián|은행에 돈을 찾으러 가요.
4/4|取得|qǔ dé|얻다;거두다|他取得了好成绩。|tā qǔ dé le hǎo chéng jì|그는 좋은 성적을 거뒀어요.
4/4|取消|qǔ xiāo|취소하다|航班取消了。|háng bān qǔ xiāo le|항공편이 취소됐어요.
4/4|全|quán|모두;전체의|我们全家都很好。|wǒ men quán jiā dōu hěn hǎo|우리 가족은 모두 잘 지내요.
4/4|全部|quán bù|전부;모두|作业全部做完了。|zuò yè quán bù zuò wán le|숙제를 전부 끝냈어요.
4/4|全都|quán dōu|모두;전부|他们全都来了。|tā men quán dōu lái le|그들은 모두 왔어요.
4/4|全球|quán qiú|전 세계|这是全球性的问题。|zhè shì quán qiú xìng de wèn tí|이건 전 세계적인 문제예요.
4/4|全身|quán shēn|온몸;전신|我全身都疼。|wǒ quán shēn dōu téng|온몸이 아파요.
4/4|缺|quē|모자라다;부족하다|我们缺一个人。|wǒ men quē yī ge rén|우리는 한 명이 모자라요.
4/4|缺点|quē diǎn|단점;결점|每个人都有缺点。|měi ge rén dōu yǒu quē diǎn|누구나 단점이 있어요.
4/4|缺少|quē shǎo|부족하다;모자라다|我们还缺少经验。|wǒ men hái quē shǎo jīng yàn|우리는 아직 경험이 부족해요.
4/4|却|què|오히려;~지만|天很冷，他却穿得很少。|tiān hěn lěng tā què chuān de hěn shǎo|날이 추운데 그는 옷을 얇게 입었어요.
4/4|确实|què shí|확실히;정말로|这确实是个好办法。|zhè què shí shì ge hǎo bàn fǎ|이건 확실히 좋은 방법이에요.
4/4|然而|rán ér|그러나;하지만|他很累，然而没有休息。|tā hěn lèi rán ér méi yǒu xiū xi|그는 피곤했지만 쉬지 않았어요.
4/4|热闹|rè nao|떠들썩하다;붐비다|街上很热闹。|jiē shang hěn rè nao|거리가 떠들썩해요.
4/4|人生|rén shēng|인생|旅行让人生更丰富。|lǚ xíng ràng rén shēng gèng fēng fù|여행은 인생을 더 풍요롭게 해요.
4/4|人数|rén shù|인원수;사람 수|参加的人数很多。|cān jiā de rén shù hěn duō|참가 인원이 많아요.
4/4|人员|rén yuán|인원;요원|请问工作人员在哪儿？|qǐng wèn gōng zuò rén yuán zài nǎr|직원은 어디에 있나요?
4/4|任何|rèn hé|어떠한 (~도)|任何人都可以参加。|rèn hé rén dōu kě yǐ cān jiā|누구든 참가할 수 있어요.
4/4|任务|rèn wu|임무;과제|今天的任务完成了。|jīn tiān de rèn wu wán chéng le|오늘의 과제를 끝냈어요.
4/4|扔|rēng|던지다;버리다|别把垃圾扔在地上。|bié bǎ lā jī rēng zài dì shang|쓰레기를 바닥에 버리지 마세요.
4/4|仍|réng|여전히|问题仍没解决。|wèn tí réng méi jiě jué|문제는 여전히 해결되지 않았어요.
4/4|仍然|réng rán|여전히;아직도|他仍然住在北京。|tā réng rán zhù zài Běi jīng|그는 여전히 베이징에 살아요.
4/4|日常|rì cháng|일상의;일상적인|日常生活中常用这个词。|rì cháng shēng huó zhōng cháng yòng zhè ge cí|일상생활에서 자주 쓰는 단어예요.
4/4|日记|rì jì|일기|我每天写日记。|wǒ měi tiān xiě rì jì|저는 매일 일기를 써요.
4/4|日期|rì qī|날짜|请写上日期。|qǐng xiě shàng rì qī|날짜를 적어 주세요.
4/4|日子|rì zi|날;날짜;생활|今天是个好日子。|jīn tiān shì ge hǎo rì zi|오늘은 좋은 날이에요.
4/4|入|rù|들어가다|请从这里入内。|qǐng cóng zhè li rù nèi|이쪽으로 들어오세요.
4/4|入口|rù kǒu|입구|入口在哪儿？|rù kǒu zài nǎr|입구가 어디예요?
4/4|入学|rù xué|입학하다|他九月入学。|tā jiǔ yuè rù xué|그는 9월에 입학해요.
4/4|入住|rù zhù|체크인하다;입주하다|下午两点可以入住。|xià wǔ liǎng diǎn kě yǐ rù zhù|오후 2시부터 체크인할 수 있어요.
4/4|散步|sàn bù|산책하다|晚饭后我们去散步。|wǎn fàn hòu wǒ men qù sàn bù|저녁 식사 후 우리는 산책해요.
4/4|森林|sēn lín|숲;삼림|森林里有很多动物。|sēn lín li yǒu hěn duō dòng wù|숲에는 동물이 많아요.
4/4|伤心|shāng xīn|상심하다;슬퍼하다|别伤心了。|bié shāng xīn le|슬퍼하지 마세요.
4/4|商量|shāng liang|상의하다;의논하다|我跟家人商量一下。|wǒ gēn jiā rén shāng liang yī xià|가족과 상의해 볼게요.
4/4|商品|shāng pǐn|상품|这些商品很便宜。|zhè xiē shāng pǐn hěn pián yi|이 상품들은 싸요.
4/4|上门|shàng mén|방문하다;찾아가다|师傅明天上门修理。|shī fu míng tiān shàng mén xiū lǐ|기사님이 내일 방문해 수리해요.
4/4|稍|shāo|조금;잠시|请稍等。|qǐng shāo děng|잠시만 기다려 주세요.
4/4|稍微|shāo wēi|조금;약간|今天稍微有点儿冷。|jīn tiān shāo wēi yǒu diǎnr lěng|오늘은 약간 추워요.
4/4|少见|shǎo jiàn|드물다;보기 힘들다|这种花很少见。|zhè zhǒng huā hěn shǎo jiàn|이 꽃은 보기 드물어요.
4/4|少量|shǎo liàng|소량|请加入少量的盐。|qǐng jiā rù shǎo liàng de yán|소금을 조금 넣으세요.
4/4|少数|shǎo shù|소수|只有少数人知道。|zhǐ yǒu shǎo shù rén zhī dào|소수만 알아요.
4/4|少年|shào nián|소년;청소년 (시절)|他是一个聪明的少年。|tā shì yī ge cōng ming de shào nián|그는 똑똑한 소년이에요.
4/4|社会|shè huì|사회|我们生活在社会中。|wǒ men shēng huó zài shè huì zhōng|우리는 사회 속에서 살아요.
4/4|摄氏度|shè shì dù|섭씨(℃)|今天三十摄氏度。|jīn tiān sān shí shè shì dù|오늘은 섭씨 30도예요.
4/4|申请|shēn qǐng|신청하다|我想申请奖学金。|wǒ xiǎng shēn qǐng jiǎng xué jīn|장학금을 신청하고 싶어요.
4/4|身|shēn|몸|他转过身来。|tā zhuǎn guò shēn lái|그는 몸을 돌렸어요.
4/4|身份证|shēn fèn zhèng|신분증|请出示身份证。|qǐng chū shì shēn fèn zhèng|신분증을 보여 주세요.
4/4|深|shēn|깊다;(색이) 짙다|这条河很深。|zhè tiáo hé hěn shēn|이 강은 깊어요.
4/4|甚至|shèn zhì|심지어|他忙得甚至忘了吃饭。|tā máng de shèn zhì wàng le chī fàn|그는 바빠서 밥 먹는 것조차 잊었어요.
4/4|生|shēng|낳다;태어나다;덜 익은|这块肉还是生的。|zhè kuài ròu hái shi shēng de|이 고기는 아직 덜 익었어요.
4/4|生命|shēng mìng|생명;목숨|生命很宝贵。|shēng mìng hěn bǎo guì|생명은 소중해요.
4/4|生意|shēng yi|장사;사업|他的生意很好。|tā de shēng yi hěn hǎo|그의 장사는 잘돼요.
4/4|省|shěng|절약하다;성(省)|坐地铁可以省钱。|zuò dì tiě kě yǐ shěng qián|지하철을 타면 돈을 아낄 수 있어요.
4/4|剩|shèng|남다|只剩一个了。|zhǐ shèng yī ge le|하나만 남았어요.
4/4|失败|shī bài|실패하다;실패|别怕失败。|bié pà shī bài|실패를 두려워하지 마세요.
4/4|失去|shī qù|잃다|我不想失去你。|wǒ bù xiǎng shī qù nǐ|당신을 잃고 싶지 않아요.
4/4|失望|shī wàng|실망하다|妈妈对我很失望。|mā ma duì wǒ hěn shī wàng|엄마는 저에게 실망했어요.
4/4|师傅|shī fu|기사님;사부;장인|师傅，去火车站。|shī fu qù huǒ chē zhàn|기사님, 기차역으로 가 주세요.
4/4|师生|shī shēng|스승과 제자;교사와 학생|全校师生都参加了。|quán xiào shī shēng dōu cān jiā le|전교 교사와 학생이 모두 참가했어요.
4/4|十分|shí fēn|매우;아주|我十分高兴。|wǒ shí fēn gāo xìng|저는 아주 기뻐요.
4/4|十字路口|shí zì lù kǒu|사거리;교차로|在十字路口往右拐。|zài shí zì lù kǒu wǎng yòu guǎi|사거리에서 오른쪽으로 도세요.
4/4|时间表|shí jiān biǎo|시간표;일정표|这是我的时间表。|zhè shì wǒ de shí jiān biǎo|이게 제 일정표예요.
4/4|实际|shí jì|실제;현실적이다|这个办法不实际。|zhè ge bàn fǎ bù shí jì|이 방법은 현실적이지 않아요.
4/4|实际上|shí jì shàng|사실상;실제로|实际上，我不知道。|shí jì shàng wǒ bù zhī dào|사실은 저는 몰라요.
4/4|实在|shí zài|정말;성실하다|我实在太累了。|wǒ shí zài tài lèi le|정말 너무 피곤해요.
4/4|食品|shí pǐn|식품|超市里有很多食品。|chāo shì li yǒu hěn duō shí pǐn|마트에는 식품이 많아요.
4/4|食堂|shí táng|구내식당|我们去食堂吃饭。|wǒ men qù shí táng chī fàn|우리는 구내식당에 밥 먹으러 가요.
4/4|食物|shí wù|음식;먹이|这些食物很新鲜。|zhè xiē shí wù hěn xīn xiān|이 음식들은 신선해요.
4/4|使|shǐ|~하게 하다;사용하다|这个消息使我很高兴。|zhè ge xiāo xi shǐ wǒ hěn gāo xìng|이 소식은 저를 기쁘게 했어요.
4/4|使馆|shǐ guǎn|대사관|我去使馆办签证。|wǒ qù shǐ guǎn bàn qiān zhèng|비자를 받으러 대사관에 가요.
4/4|使用|shǐ yòng|사용하다;쓰다|请使用电梯。|qǐng shǐ yòng diàn tī|엘리베이터를 이용해 주세요.
4/4|世纪|shì jì|세기|现在是二十一世纪。|xiàn zài shì èr shí yī shì jì|지금은 21세기이다.
4/4|市场|shì chǎng|시장|我去市场买菜。|wǒ qù shì chǎng mǎi cài|나는 시장에 채소를 사러 간다.
4/4|市区|shì qū|시내;도심 지역|我家在市区。|wǒ jiā zài shì qū|우리 집은 시내에 있다.
4/4|试题|shì tí|시험 문제|这些试题很难。|zhè xiē shì tí hěn nán|이 시험 문제들은 어렵다.
4/4|视频|shì pín|동영상;영상|我在看视频。|wǒ zài kàn shì pín|나는 동영상을 보고 있다.
4/4|是否|shì fǒu|~인지 아닌지|请问你是否同意？|qǐng wèn nǐ shì fǒu tóng yì|동의하시는지 여쭤봐도 될까요?
4/4|适合|shì hé|알맞다;어울리다|这件衣服很适合你。|zhè jiàn yī fu hěn shì hé nǐ|이 옷은 너에게 잘 어울려.
4/4|适应|shì yìng|적응하다|我适应了新生活。|wǒ shì yìng le xīn shēng huó|나는 새 생활에 적응했다.
4/4|收费|shōu fèi|요금을 받다;요금|这里停车收费。|zhè li tíng chē shōu fèi|여기는 주차가 유료이다.
4/4|收入|shōu rù|수입;소득|他的收入很高。|tā de shōu rù hěn gāo|그의 수입은 높다.
4/4|收拾|shōu shi|정리하다;치우다|我在收拾房间。|wǒ zài shōu shi fáng jiān|나는 방을 치우고 있다.
4/4|收听|shōu tīng|청취하다;듣다|他喜欢收听广播。|tā xǐ huan shōu tīng guǎng bō|그는 라디오 듣기를 좋아한다.
4/4|首|shǒu|(노래·시를 세는) 곡, 수;머리|我唱一首歌。|wǒ chàng yī shǒu gē|나는 노래 한 곡을 부른다.
4/4|首都|shǒu dū|수도|首尔是韩国的首都。|Shǒu ěr shì Hán guó de shǒu dū|서울은 한국의 수도이다.
4/4|首先|shǒu xiān|먼저;우선|首先，请坐下。|shǒu xiān qǐng zuò xià|먼저 앉아 주세요.
4/4|受不了|shòu bù liǎo|견딜 수 없다;참을 수 없다|天气热得受不了。|tiān qì rè de shòu bù liǎo|날씨가 견딜 수 없이 덥다.
4/4|受伤|shòu shāng|다치다;부상을 입다|他的脚受伤了。|tā de jiǎo shòu shāng le|그는 발을 다쳤다.
4/4|售票员|shòu piào yuán|매표원;승무원|售票员给了我一张票。|shòu piào yuán gěi le wǒ yī zhāng piào|매표원이 나에게 표 한 장을 주었다.
4/4|输|shū|지다;패하다;입력하다|我们队输了。|wǒ men duì shū le|우리 팀이 졌다.
4/4|熟|shú|익다;익숙하다|苹果熟了。|píng guǒ shú le|사과가 익었다.
4/4|熟悉|shú xī|익숙하다;잘 알다|我很熟悉这里。|wǒ hěn shú xī zhè li|나는 이곳을 잘 안다.
4/4|暑假|shǔ jià|여름방학|暑假你去哪儿？|shǔ jià nǐ qù nǎr|여름방학에 어디 가니?
4/4|树林|shù lín|숲;수풀|树林里有很多鸟。|shù lín li yǒu hěn duō niǎo|숲속에 새가 많다.
4/4|数|shǔ|세다;(손꼽아) 헤아리다|请数一下钱。|qǐng shù yī xià qián|돈을 세어 보세요.
4/4|数量|shù liàng|수량|数量不够。|shù liàng bù gòu|수량이 부족하다.
4/4|数字|shù zì|숫자|我喜欢数字八。|wǒ xǐ huan shù zì bā|나는 숫자 8을 좋아한다.
4/4|帅|shuài|멋지다;잘생기다|你哥哥很帅。|nǐ gē ge hěn shuài|네 형은 잘생겼다.
4/4|顺便|shùn biàn|~하는 김에|你顺便帮我买水吧。|nǐ shùn biàn bāng wǒ mǎi shuǐ ba|가는 김에 물 좀 사다 줘.
4/4|顺利|shùn lì|순조롭다|考试很顺利。|kǎo shì hěn shùn lì|시험은 순조로웠다.
4/4|顺序|shùn xù|순서|请按顺序进来。|qǐng àn shùn xù jìn lai|순서대로 들어오세요.
4/4|说法|shuō fǎ|말하는 방식;견해|这个说法不对。|zhè ge shuō fǎ bù duì|이 말은 맞지 않다.
4/4|说明|shuō míng|설명하다;설명|请说明一下原因。|qǐng shuō míng yī xià yuán yīn|이유를 설명해 주세요.
4/4|说明书|shuō míng shū|설명서|请先看说明书。|qǐng xiān kàn shuō míng shū|먼저 설명서를 보세요.
4/4|硕士|shuò shì|석사|他正在读硕士。|tā zhèng zài dú shuò shì|그는 석사 과정을 밟고 있다.
4/4|死|sǐ|죽다;~해 죽겠다|我的花死了。|wǒ de huā sǐ le|내 꽃이 죽었다.
4/4|速度|sù dù|속도|车的速度很快。|chē de sù dù hěn kuài|차의 속도가 빠르다.
4/4|塑料|sù liào|플라스틱|这个杯子是塑料的。|zhè ge bēi zi shì sù liào de|이 컵은 플라스틱으로 만든 것이다.
4/4|酸|suān|시다;(몸이) 쑤시다|这个橘子很酸。|zhè ge jú zi hěn suān|이 귤은 매우 시다.
4/4|酸奶|suān nǎi|요구르트|我每天喝酸奶。|wǒ měi tiān hē suān nǎi|나는 매일 요구르트를 마신다.
4/4|算|suàn|계산하다;~인 셈이다|请算一下多少钱。|qǐng suàn yī xià duō shǎo qián|얼마인지 계산해 주세요.
4/4|随便|suí biàn|마음대로;아무렇게나|你随便坐。|nǐ suí biàn zuò|편한 데 앉으세요.
4/4|随着|suí zhe|~함에 따라|随着年龄的增长，他变了。|suí zhe nián líng de zēng zhǎng tā biàn le|나이가 들면서 그는 변했다.
4/4|孙女|sūn nǚ|손녀|奶奶很爱孙女。|nǎi nai hěn ài sūn nǚ|할머니는 손녀를 아주 사랑한다.
4/4|孙子|sūn zi|손자|爷爷带孙子去公园。|yé ye dài sūn zi qù gōng yuán|할아버지가 손자를 데리고 공원에 간다.
4/4|所有|suǒ yǒu|모든;전부의|所有人都来了。|suǒ yǒu rén dōu lái le|모든 사람이 왔다.
4/4|台|tái|(기계를 세는) 대;무대|我买了一台电脑。|wǒ mǎi le yī tái diàn nǎo|나는 컴퓨터 한 대를 샀다.
4/4|抬|tái|들다;들어 올리다|请帮我抬桌子。|qǐng bāng wǒ tái zhuō zi|책상 드는 것 좀 도와주세요.
4/4|抬头|tái tóu|고개를 들다|他抬头看天。|tā tái tóu kàn tiān|그는 고개를 들어 하늘을 본다.
4/4|态度|tài du|태도|他的态度很好。|tā de tài du hěn hǎo|그의 태도는 좋다.
4/4|谈|tán|이야기하다;논의하다|我们谈一谈吧。|wǒ men tán yī tán ba|우리 이야기 좀 하자.
4/4|弹|tán|(악기를) 치다;타다;튕기다|她会弹钢琴。|tā huì tán gāng qín|그녀는 피아노를 칠 줄 안다.
4/4|汤|tāng|국;탕;수프|这个汤很好喝。|zhè ge tāng hěn hǎo hē|이 국은 맛있다.
4/4|躺|tǎng|눕다|他躺在床上。|tā tǎng zài chuáng shang|그는 침대에 누워 있다.
4/4|趟|tàng|(왕복을 세는) 번, 차례|我去了一趟银行。|wǒ qù le yī tàng yín háng|나는 은행에 한 번 다녀왔다.
4/4|讨论|tǎo lùn|토론하다;논의하다|我们在讨论问题。|wǒ men zài tǎo lùn wèn tí|우리는 문제를 토론하고 있다.
4/4|讨厌|tǎo yàn|싫어하다;밉다|我讨厌下雨。|wǒ tǎo yàn xià yǔ|나는 비 오는 것을 싫어한다.
4/4|特点|tè diǎn|특징;특색|这个菜的特点是辣。|zhè ge cài de tè diǎn shì là|이 요리의 특징은 매운 것이다.
4/4|提|tí|들다;제기하다;언급하다|他手里提着一个包。|tā shǒu li tí zhe yī ge bāo|그는 손에 가방을 들고 있다.
4/4|提出|tí chū|제기하다;내놓다|他提出了一个问题。|tā tí chū le yī ge wèn tí|그는 문제 하나를 제기했다.
4/4|提到|tí dào|언급하다|老师提到了你。|lǎo shī tí dào le nǐ|선생님이 너를 언급하셨다.
4/4|提供|tí gōng|제공하다|酒店提供早餐。|jiǔ diàn tí gōng zǎo cān|호텔은 아침 식사를 제공한다.
4/4|提前|tí qián|미리;앞당기다|请提前十分钟到。|qǐng tí qián shí fēn zhōng dào|10분 먼저 도착해 주세요.
4/4|提醒|tí xǐng|일깨우다;알려 주다|请提醒我吃药。|qǐng tí xǐng wǒ chī yào|약 먹으라고 알려 주세요.
4/4|体检|tǐ jiǎn|건강 검진|我明天去体检。|wǒ míng tiān qù tǐ jiǎn|나는 내일 건강 검진을 받으러 간다.
4/4|体温|tǐ wēn|체온|他的体温很高。|tā de tǐ wēn hěn gāo|그의 체온이 높다.
4/4|体重|tǐ zhòng|체중;몸무게|我的体重增加了。|wǒ de tǐ zhòng zēng jiā le|내 체중이 늘었다.
4/4|填写|tián xiě|써넣다;기입하다|请填写这张表。|qǐng tián xiě zhè zhāng biǎo|이 표를 작성해 주세요.
4/4|条件|tiáo jiàn|조건|这里的学习条件很好。|zhè li de xué xí tiáo jiàn hěn hǎo|이곳은 공부할 여건이 좋다.
4/4|听力|tīng lì|듣기 능력;청력|我的听力不太好。|wǒ de tīng lì bù tài hǎo|나는 듣기를 잘 못한다.
4/4|听众|tīng zhòng|청중;청취자|很多听众喜欢这个节目。|hěn duō tīng zhòng xǐ huan zhè ge jié mù|많은 청취자가 이 프로그램을 좋아한다.
4/4|停|tíng|멈추다;세우다|雨停了。|yǔ tíng le|비가 그쳤다.
4/4|停车|tíng chē|주차하다;차를 세우다|这里不能停车。|zhè li bù néng tíng chē|여기에는 주차할 수 없다.
4/4|停车场|tíng chē chǎng|주차장|停车场在楼下。|tíng chē chǎng zài lóu xià|주차장은 아래층에 있다.
4/4|停止|tíng zhǐ|멈추다;중지하다|请停止说话。|qǐng tíng zhǐ shuō huà|말을 멈춰 주세요.
4/4|通|tōng|통하다;(길이) 뚫리다|电话打通了。|diàn huà dǎ tōng le|전화가 연결되었다.
4/4|通过|tōng guò|통과하다;~을 통해|他通过了考试。|tā tōng guò le kǎo shì|그는 시험에 합격했다.
4/4|通知|tōng zhī|통지하다;알리다;통지|请通知大家开会。|qǐng tōng zhī dà jiā kāi huì|모두에게 회의를 알려 주세요.
4/4|同时|tóng shí|동시에;같은 때|我们同时到了。|wǒ men tóng shí dào le|우리는 동시에 도착했다.
4/4|同样|tóng yàng|같다;마찬가지로|我们有同样的爱好。|wǒ men yǒu tóng yàng de ài hào|우리는 취미가 같다.
4/4|童年|tóng nián|어린 시절|我的童年很快乐。|wǒ de tóng nián hěn kuài lè|내 어린 시절은 즐거웠다.
4/4|桶|tǒng|통;들통|桶里有水。|tǒng li yǒu shuǐ|통에 물이 있다.
4/4|痛|tòng|아프다|我的脚很痛。|wǒ de jiǎo hěn tòng|내 발이 아프다.
4/4|头痛|tóu tòng|머리가 아프다;두통|我今天头痛。|wǒ jīn tiān tóu tòng|나는 오늘 머리가 아프다.
4/4|图|tú|그림;도표|请看这张图。|qǐng kàn zhè zhāng tú|이 그림을 보세요.
4/4|图片|tú piàn|그림;사진|这张图片很漂亮。|zhè zhāng tú piàn hěn piào liang|이 사진은 예쁘다.
4/4|土|tǔ|흙;촌스럽다|花盆里有土。|huā pén li yǒu tǔ|화분에 흙이 있다.
4/4|推|tuī|밀다;미루다;추천하다|请推门进来。|qǐng tuī mén jìn lai|문을 밀고 들어오세요.
4/4|推迟|tuī chí|미루다;연기하다|会议推迟了。|huì yì tuī chí le|회의가 연기되었다.
4/4|推出|tuī chū|내놓다;출시하다|公司推出了新手机。|gōng sī tuī chū le xīn shǒu jī|회사가 새 휴대폰을 출시했다.
4/4|脱|tuō|벗다|进门请脱鞋。|jìn mén qǐng tuō xié|들어올 때 신발을 벗어 주세요.
4/4|袜子|wà zi|양말|我买了两双袜子。|wǒ mǎi le liǎng shuāng wà zi|나는 양말 두 켤레를 샀다.
4/4|外出|wài chū|외출하다|经理外出了，下午回来。|jīng lǐ wài chū le xià wǔ huí lai|매니저는 외출했고 오후에 돌아온다.
4/4|外套|wài tào|외투;겉옷|天冷了，穿上外套吧。|tiān lěng le chuān shàng wài tào ba|추워졌으니 외투를 입어.
4/4|完全|wán quán|완전히;전혀|我完全明白了。|wǒ wán quán míng bái le|나는 완전히 이해했다.
4/4|晚餐|wǎn cān|저녁 식사|晚餐很好吃。|wǎn cān hěn hǎo chī|저녁 식사가 맛있다.
4/4|网购|wǎng gòu|인터넷 쇼핑을 하다|我喜欢网购。|wǒ xǐ huan wǎng gòu|나는 인터넷 쇼핑을 좋아한다.
4/4|网页|wǎng yè|웹페이지|这个网页打不开。|zhè ge wǎng yè dǎ bù kāi|이 웹페이지는 열리지 않는다.
4/4|网友|wǎng yǒu|네티즌;인터넷 친구|他是我的网友。|tā shì wǒ de wǎng yǒu|그는 내 인터넷 친구이다.
4/4|往往|wǎng wǎng|흔히;자주|周末他往往在家。|zhōu mò tā wǎng wǎng zài jiā|주말에 그는 흔히 집에 있다.
4/4|危险|wēi xiǎn|위험하다;위험|这里很危险。|zhè li hěn wēi xiǎn|여기는 위험하다.
4/4|卫生|wèi shēng|위생적이다;위생|这家饭店很卫生。|zhè jiā fàn diàn hěn wèi shēng|이 식당은 위생적이다.
4/4|味|wèi|맛;냄새|这个菜没什么味儿。|zhè ge cài méi shén me wèir|이 요리는 별맛이 없다.
4/4|味道|wèi dao|맛;냄새|这碗面的味道很好。|zhè wǎn miàn de wèi dao hěn hǎo|이 국수는 맛이 좋다.
4/4|温度|wēn dù|온도|今天温度很低。|jīn tiān wēn dù hěn dī|오늘은 기온이 낮다.
4/4|文件|wén jiàn|문서;파일|请打开这个文件。|qǐng dǎ kāi zhè ge wén jiàn|이 파일을 열어 주세요.
4/4|文章|wén zhāng|글;문장|我读了一篇有意思的文章。|wǒ dú le yī piān yǒu yì si de wén zhāng|나는 재미있는 글을 한 편 읽었다.
4/4|文字|wén zì|문자;글자|图片上有文字。|tú piàn shang yǒu wén zì|사진에 글자가 있다.
4/4|闻|wén|냄새를 맡다;듣다|你闻一闻这朵花。|nǐ wén yī wén zhè duǒ huā|이 꽃 냄새를 맡아 봐.
4/4|污染|wū rǎn|오염;오염시키다|这里的污染很严重。|zhè li de wū rǎn hěn yán zhòng|이곳의 오염은 심각하다.
4/4|无|wú|없다|房间里空无一人。|fáng jiān li kōng wú yī rén|방 안에는 아무도 없다.
4/4|无法|wú fǎ|~할 방법이 없다;~할 수 없다|我无法回答。|wǒ wú fǎ huí dá|나는 대답할 수 없다.
4/4|无聊|wú liáo|심심하다;지루하다|一个人很无聊。|yī ge rén hěn wú liáo|혼자 있으니 심심하다.
4/4|无论|wú lùn|~에 관계없이|无论多忙，他都运动。|wú lùn duō máng tā dōu yùn dòng|아무리 바빠도 그는 운동한다.
4/4|午餐|wǔ cān|점심 식사|我们一起吃午餐吧。|wǒ men yī qǐ chī wǔ cān ba|우리 같이 점심 먹자.
4/4|误会|wù huì|오해;오해하다|这是一个误会。|zhè shì yī ge wù huì|이것은 오해이다.
4/4|西部|xī bù|서부|中国西部有很多高山。|Zhōng guó xī bù yǒu hěn duō gāo shān|중국 서부에는 높은 산이 많다.
4/4|西红柿|xī hóng shì|토마토|我喜欢吃西红柿。|wǒ xǐ huan chī xī hóng shì|나는 토마토를 좋아한다.
4/4|吸|xī|들이마시다;빨다|请吸一口气。|qǐng xī yī kǒu qì|숨을 한 번 들이쉬세요.
4/4|吸引|xī yǐn|끌다;매료시키다|这本书吸引了我。|zhè běn shū xī yǐn le wǒ|이 책은 나를 사로잡았다.
4/4|细|xì|가늘다;세밀하다|这根线很细。|zhè gēn xiàn hěn xì|이 실은 가늘다.
4/4|细心|xì xīn|세심하다;꼼꼼하다|她做事很细心。|tā zuò shì hěn xì xīn|그녀는 일을 꼼꼼하게 한다.
4/4|下降|xià jiàng|내려가다;떨어지다|气温下降了。|qì wēn xià jiàng le|기온이 내려갔다.
4/4|鲜|xiān|신선하다;(맛이) 좋다|这鱼很鲜。|zhè yú hěn xiān|이 생선은 신선하다.
4/4|鲜花|xiān huā|생화;꽃|他送我一束鲜花。|tā sòng wǒ yī shù xiān huā|그는 나에게 꽃다발을 주었다.
4/4|咸|xián|짜다|这个菜太咸了。|zhè ge cài tài xián le|이 요리는 너무 짜다.
4/4|现有|xiàn yǒu|현재 있는;기존의|现有的房间不够。|xiàn yǒu de fáng jiān bù gòu|현재 있는 방으로는 부족하다.
4/4|线上|xiàn shàng|온라인|我们在线上上课。|wǒ men zài xiàn shàng shàng kè|우리는 온라인으로 수업한다.
4/4|线下|xiàn xià|오프라인|这个活动在线下举行。|zhè ge huó dòng zài xiàn xià jǔ xíng|이 행사는 오프라인으로 열린다.
4/4|羡慕|xiàn mù|부러워하다|我很羡慕你。|wǒ hěn xiàn mù nǐ|나는 네가 정말 부럽다.
4/4|相比|xiāng bǐ|비교하다|和去年相比，今年很热。|hé qù nián xiāng bǐ jīn nián hěn rè|작년에 비해 올해는 덥다.
4/4|相反|xiāng fǎn|상반되다;반대로|我们的看法相反。|wǒ men de kàn fǎ xiāng fǎn|우리의 견해는 반대이다.
4/4|相互|xiāng hù|서로;상호|我们要相互帮助。|wǒ men yào xiāng hù bāng zhù|우리는 서로 도와야 한다.
4/4|相同|xiāng tóng|서로 같다|他们的年龄相同。|tā men de nián líng xiāng tóng|그들은 나이가 같다.
4/4|香|xiāng|향기롭다;맛있다|这朵花很香。|zhè duǒ huā hěn xiāng|이 꽃은 향기롭다.
4/4|详细|xiáng xì|상세하다;자세하다|请说得详细一点。|qǐng shuō de xiáng xì yī diǎn|좀 더 자세히 말해 주세요.
4/4|响|xiǎng|소리가 나다;(소리가) 크다|手机响了。|shǒu jī xiǎng le|휴대폰이 울렸다.
4/4|想法|xiǎng fǎ|생각;의견|我有一个想法。|wǒ yǒu yī ge xiǎng fǎ|나에게 생각이 하나 있다.
4/4|项|xiàng|(항목을 세는) 가지, 건;항목|这是一项重要的工作。|zhè shì yī xiàng zhòng yào de gōng zuò|이것은 중요한 업무이다.
4/4|消息|xiāo xi|소식;정보|我有一个好消息。|wǒ yǒu yī ge hǎo xiāo xi|좋은 소식이 하나 있다.
4/4|小吃|xiǎo chī|간식;간단한 음식|这里的小吃很有名。|zhè li de xiǎo chī hěn yǒu míng|이곳의 간식은 유명하다.
4/4|小伙子|xiǎo huǒ zi|젊은이;청년|那个小伙子很高。|nà ge xiǎo huǒ zi hěn gāo|저 청년은 키가 크다.
4/4|小说|xiǎo shuō|소설|我在看小说。|wǒ zài kàn xiǎo shuō|나는 소설을 읽고 있다.
4/4|小组|xiǎo zǔ|소그룹;조|我们小组有五个人。|wǒ men xiǎo zǔ yǒu wǔ ge rén|우리 조는 다섯 명이다.
4/4|笑话|xiào hua|농담;우스운 이야기;비웃다|他讲了一个笑话。|tā jiǎng le yī ge xiào hua|그는 농담을 하나 했다.
4/4|效果|xiào guǒ|효과|这个药效果很好。|zhè ge yào xiào guǒ hěn hǎo|이 약은 효과가 좋다.
4/4|心|xīn|마음;심장|她的心很好。|tā de xīn hěn hǎo|그녀는 마음씨가 좋다.
4/4|心情|xīn qíng|기분;마음|今天我心情很好。|jīn tiān wǒ xīn qíng hěn hǎo|오늘 나는 기분이 좋다.
4/4|辛苦|xīn kǔ|고생스럽다;수고하다|你辛苦了。|nǐ xīn kǔ le|수고하셨습니다.
4/4|信号|xìn hào|신호|这里手机信号不好。|zhè li shǒu jī xìn hào bù hǎo|여기는 휴대폰 신호가 좋지 않다.
4/4|信息|xìn xī|정보;메시지|我给你发信息。|wǒ gěi nǐ fā xìn xī|너에게 메시지를 보낼게.
4/4|信心|xìn xīn|자신감;확신|我对自己有信心。|wǒ duì zì jǐ yǒu xìn xīn|나는 스스로에게 자신이 있다.
4/4|兴奋|xīng fèn|흥분하다;신나다|孩子们很兴奋。|hái zi men hěn xīng fèn|아이들이 신이 났다.
4/4|星星|xīng xing|별|天上有很多星星。|tiān shang yǒu hěn duō xīng xing|하늘에 별이 많다.
4/4|醒|xǐng|깨다;깨어나다|我早上六点醒了。|wǒ zǎo shang liù diǎn xǐng le|나는 아침 6시에 깼다.
4/4|幸福|xìng fú|행복하다;행복|他们很幸福。|tā men hěn xìng fú|그들은 행복하다.
4/4|性|xìng|~성(性);성질;성별|今天下雨的可能性很大。|jīn tiān xià yǔ de kě néng xìng hěn dà|오늘은 비가 올 가능성이 크다.
4/4|性别|xìng bié|성별|请填写性别。|qǐng tián xiě xìng bié|성별을 적어 주세요.
4/4|性格|xìng gé|성격|她的性格很好。|tā de xìng gé hěn hǎo|그녀는 성격이 좋다.
4/4|兄弟|xiōng dì|형제|他们是兄弟。|tā men shì xiōng dì|그들은 형제이다.
4/4|熊|xióng|곰|动物园里有熊。|dòng wù yuán li yǒu xióng|동물원에 곰이 있다.
4/4|修|xiū|고치다;수리하다|爸爸在修车。|bà ba zài xiū chē|아빠가 차를 고치고 있다.
4/4|修理|xiū lǐ|수리하다|我要修理电脑。|wǒ yào xiū lǐ diàn nǎo|나는 컴퓨터를 수리해야 한다.
4/4|许多|xǔ duō|많은|公园里有许多人。|gōng yuán li yǒu xǔ duō rén|공원에 사람이 많다.
4/4|学费|xué fèi|학비;수업료|今年的学费很贵。|jīn nián de xué fèi hěn guì|올해 학비는 비싸다.
4/4|学院|xué yuàn|단과대학;(전문) 대학|他在音乐学院学习。|tā zài yīn yuè xué yuàn xué xí|그는 음악 대학에서 공부한다.
4/4|压|yā|누르다;압박하다|别压我的包。|bié yā wǒ de bāo|내 가방을 누르지 마.
4/4|压力|yā lì|스트레스;압력|我工作压力很大。|wǒ gōng zuò yā lì hěn dà|나는 업무 스트레스가 크다.
4/4|牙膏|yá gāo|치약|牙膏用完了。|yá gāo yòng wán le|치약을 다 썼다.
4/4|亚洲|Yà zhōu|아시아|韩国在亚洲。|Hán guó zài Yà zhōu|한국은 아시아에 있다.
4/4|烟|yān|담배;연기|他不抽烟。|tā bù chōu yān|그는 담배를 피우지 않는다.
4/4|严格|yán gé|엄격하다|老师很严格。|lǎo shī hěn yán gé|선생님은 엄격하시다.
4/4|严重|yán zhòng|심각하다;위중하다|他的病很严重。|tā de bìng hěn yán zhòng|그의 병은 심각하다.
4/4|研究|yán jiū|연구하다;연구|他研究中国历史。|tā yán jiū Zhōng guó lì shǐ|그는 중국 역사를 연구한다.
4/4|研究生|yán jiū shēng|대학원생|她是研究生。|tā shì yán jiū shēng|그녀는 대학원생이다.
4/4|盐|yán|소금|汤里放点儿盐。|tāng li fàng diǎnr yán|국에 소금을 조금 넣어.
4/4|眼镜|yǎn jìng|안경|我的眼镜在哪儿？|wǒ de yǎn jìng zài nǎr|내 안경 어디 있지?
4/4|眼前|yǎn qián|눈앞;현재|眼前是一片大海。|yǎn qián shì yī piàn dà hǎi|눈앞에 넓은 바다가 있다.
4/4|演|yǎn|공연하다;연기하다|他在电影里演一位老师。|tā zài diàn yǐng li yǎn yī wèi lǎo shī|그는 영화에서 선생님 역을 한다.
4/4|演唱|yǎn chàng|(무대에서) 노래하다;가창하다|她演唱了一首歌。|tā yǎn chàng le yī shǒu gē|그녀는 노래 한 곡을 불렀다.
4/4|演出|yǎn chū|공연;공연하다|今晚有演出。|jīn wǎn yǒu yǎn chū|오늘 밤 공연이 있다.
4/4|演员|yǎn yuán|배우;연기자|他是一名演员。|tā shì yī míng yǎn yuán|그는 배우이다.
4/4|阳光|yáng guāng|햇빛;밝고 명랑하다|今天阳光很好。|jīn tiān yáng guāng hěn hǎo|오늘은 햇살이 좋다.
4/4|养成|yǎng chéng|(습관을) 기르다|要养成好习惯。|yào yǎng chéng hǎo xí guàn|좋은 습관을 길러야 한다.
4/4|样子|yàng zi|모양;모습|这个包的样子很好看。|zhè ge bāo de yàng zi hěn hǎo kàn|이 가방은 모양이 예쁘다.
4/4|邀请|yāo qǐng|초대하다;초청|他邀请我吃饭。|tā yāo qǐng wǒ chī fàn|그는 나를 식사에 초대했다.
4/4|要是|yào shi|만약 ~라면|要是下雨，我就不去。|yào shi xià yǔ wǒ jiù bù qù|비가 오면 나는 안 가.
4/4|钥匙|yào shi|열쇠|我找不到钥匙了。|wǒ zhǎo bù dào yào shi le|열쇠를 못 찾겠다.
4/4|也许|yě xǔ|아마;어쩌면|他也许不来了。|tā yě xǔ bù lái le|그는 아마 안 올 것이다.
4/4|叶子|yè zi|잎;잎사귀|叶子黄了。|yè zi huáng le|잎이 노래졌다.
4/4|夜|yè|밤|昨天夜里下雨了。|zuó tiān yè li xià yǔ le|어젯밤에 비가 왔다.
4/4|夜晚|yè wǎn|밤;야간|夏天的夜晚很安静。|xià tiān de yè wǎn hěn ān jìng|여름밤은 조용하다.
4/4|一切|yī qiè|모든 것;일체|一切都很好。|yī qiè dōu hěn hǎo|모든 것이 다 좋다.
4/4|一生|yī shēng|일생;평생|他一生很幸福。|tā yī shēng hěn xìng fú|그의 일생은 행복했다.
4/4|已|yǐ|이미;벌써|问题已解决。|wèn tí yǐ jiě jué|문제는 이미 해결되었다.
4/4|以内|yǐ nèi|이내|请在三天以内回答。|qǐng zài sān tiān yǐ nèi huí dá|3일 이내에 답해 주세요.
4/4|艺术|yì shù|예술|他对中国艺术很感兴趣。|tā duì Zhōng guó yì shù hěn gǎn xìng qù|그는 중국 예술에 관심이 많다.
4/4|意见|yì jiàn|의견;불만|你有什么意见？|nǐ yǒu shén me yì jiàn|무슨 의견이 있나요?
4/4|因此|yīn cǐ|그러므로;이 때문에|他病了，因此没来。|tā bìng le yīn cǐ méi lái|그는 아파서 오지 않았다.
4/4|引起|yǐn qǐ|일으키다;야기하다|这件事引起了我的注意。|zhè jiàn shì yǐn qǐ le wǒ de zhù yì|이 일은 내 주의를 끌었다.
4/4|印象|yìn xiàng|인상|他给我的印象很好。|tā gěi wǒ de yìn xiàng hěn hǎo|그에 대한 내 인상은 좋았다.
4/4|赢|yíng|이기다|我们赢了。|wǒ men yíng le|우리가 이겼다.
4/4|赢得|yíng dé|얻다;획득하다|他赢得了比赛。|tā yíng dé le bǐ sài|그는 경기에서 이겼다.
4/4|应聘|yìng pìn|(채용에) 지원하다|他去公司应聘。|tā qù gōng sī yìng pìn|그는 회사에 지원하러 갔다.
4/4|永远|yǒng yuǎn|영원히;언제나|我永远记得你。|wǒ yǒng yuǎn jì de nǐ|너를 영원히 기억할게.
4/4|勇敢|yǒng gǎn|용감하다|这个孩子很勇敢。|zhè ge hái zi hěn yǒng gǎn|이 아이는 용감하다.
4/4|用来|yòng lái|~하는 데 쓰다|这个房间用来开会。|zhè ge fáng jiān yòng lái kāi huì|이 방은 회의하는 데 쓴다.
4/4|用于|yòng yú|~에 쓰이다|这些钱用于买书。|zhè xiē qián yòng yú mǎi shū|이 돈은 책을 사는 데 쓰인다.
4/4|优点|yōu diǎn|장점|她有很多优点。|tā yǒu hěn duō yōu diǎn|그녀는 장점이 많다.
4/4|优秀|yōu xiù|우수하다;뛰어나다|他是优秀的学生。|tā shì yōu xiù de xué sheng|그는 우수한 학생이다.
4/4|幽默|yōu mò|유머러스하다;유머|他说话很幽默。|tā shuō huà hěn yōu mò|그는 말을 재미있게 한다.
4/4|尤其|yóu qí|특히|我喜欢水果，尤其是西瓜。|wǒ xǐ huan shuǐ guǒ yóu qí shì xī guā|나는 과일, 특히 수박을 좋아한다.
4/4|由|yóu|~이(가) 맡아;~에서, ~로부터|这件事由我负责。|zhè jiàn shì yóu wǒ fù zé|이 일은 내가 책임진다.
4/4|由于|yóu yú|~때문에;~로 인해|由于下雨，比赛停了。|yóu yú xià yǔ bǐ sài tíng le|비 때문에 경기가 중단되었다.
4/4|油|yóu|기름|菜里油太多了。|cài li yóu tài duō le|요리에 기름이 너무 많다.
4/4|游玩|yóu wán|놀다;유람하다|我们去公园游玩。|wǒ men qù gōng yuán yóu wán|우리는 공원에 놀러 간다.
4/4|友好|yǒu hǎo|우호적이다;친절하다|这里的人很友好。|zhè li de rén hěn yǒu hǎo|이곳 사람들은 친절하다.
4/4|友情|yǒu qíng|우정|友情很重要。|yǒu qíng hěn zhòng yào|우정은 중요하다.
4/4|友谊|yǒu yì|우정;우의|我们的友谊很深。|wǒ men de yǒu yì hěn shēn|우리의 우정은 깊다.
4/4|有趣|yǒu qù|재미있다|这个故事很有趣。|zhè ge gù shi hěn yǒu qù|이 이야기는 재미있다.
4/4|有效|yǒu xiào|유효하다;효과가 있다|这张票今天有效。|zhè zhāng piào jīn tiān yǒu xiào|이 표는 오늘 유효하다.
4/4|有着|yǒu zhe|가지고 있다|这座城市有着很长的历史。|zhè zuò chéng shì yǒu zhe hěn cháng de lì shǐ|이 도시는 긴 역사를 가지고 있다.
4/4|于是|yú shì|그래서;이리하여|天黑了，于是我回家了。|tiān hēi le yú shì wǒ huí jiā le|날이 어두워져서 나는 집에 갔다.
4/4|愉快|yú kuài|유쾌하다;즐겁다|祝你周末愉快！|zhù nǐ zhōu mò yú kuài|즐거운 주말 보내세요!
4/4|与|yǔ|~와(과);그리고|我与他是朋友。|wǒ yǔ tā shì péng you|나는 그와 친구이다.
4/4|语法|yǔ fǎ|문법|汉语语法不太难。|Hàn yǔ yǔ fǎ bù tài nán|중국어 문법은 그리 어렵지 않다.
4/4|预习|yù xí|예습하다|请预习下一课。|qǐng yù xí xià yī kè|다음 과를 예습하세요.
4/4|原来|yuán lái|원래;알고 보니|原来是你啊！|yuán lái shì nǐ a|알고 보니 너였구나!
4/4|原谅|yuán liàng|용서하다;양해하다|请原谅我。|qǐng yuán liàng wǒ|저를 용서해 주세요.
4/4|原因|yuán yīn|원인;이유|你知道原因吗？|nǐ zhī dào yuán yīn ma|이유를 아세요?
4/4|远离|yuǎn lí|멀리하다;멀리 떨어지다|请远离危险的地方。|qǐng yuǎn lí wēi xiǎn de dì fang|위험한 곳을 멀리하세요.
4/4|院长|yuàn zhǎng|원장;학장|院长正在开会。|yuàn zhǎng zhèng zài kāi huì|원장님은 회의 중이다.
4/4|院子|yuàn zi|마당;뜰|院子里有一棵树。|yuàn zi li yǒu yī kē shù|마당에 나무 한 그루가 있다.
4/4|约|yuē|약속하다;대략|我约他明天见面。|wǒ yuē tā míng tiān jiàn miàn|나는 그와 내일 만나기로 약속했다.
4/4|约会|yuē huì|데이트;만날 약속|今晚我有约会。|jīn wǎn wǒ yǒu yuē huì|오늘 밤 나는 약속이 있다.
4/4|月饼|yuè bǐng|월병|中秋节吃月饼。|zhōng qiū jié chī yuè bǐng|추석에는 월병을 먹는다.
4/4|月份|yuè fèn|월;달|你几月份来？|nǐ jǐ yuè fèn lái|몇 월에 오세요?
4/4|阅读|yuè dú|읽다;독해|我每天阅读半小时。|wǒ měi tiān yuè dú bàn xiǎo shí|나는 매일 30분씩 책을 읽는다.
4/4|云|yún|구름|天上有白云。|tiān shang yǒu bái yún|하늘에 흰 구름이 있다.
4/4|允许|yǔn xǔ|허락하다;허가하다|这里不允许抽烟。|zhè li bù yǔn xǔ chōu yān|여기서는 흡연이 허용되지 않는다.
4/4|杂志|zá zhì|잡지|她在看杂志。|tā zài kàn zá zhì|그녀는 잡지를 보고 있다.
4/4|再次|zài cì|다시;재차|欢迎你再次光临。|huān yíng nǐ zài cì guāng lín|다시 방문해 주세요.
4/4|再说|zài shuō|게다가;나중에 다시 말하다|太晚了，再说我也累了。|tài wǎn le zài shuō wǒ yě lèi le|너무 늦었고 게다가 나도 피곤해.
4/4|暂时|zàn shí|잠시;당분간|我暂时住在朋友家。|wǒ zàn shí zhù zài péng you jiā|나는 당분간 친구 집에 산다.
4/4|暂停|zàn tíng|잠시 멈추다;일시 중지|比赛暂停了。|bǐ sài zàn tíng le|경기가 잠시 중단되었다.
4/4|早餐|zǎo cān|아침 식사|你吃早餐了吗？|nǐ chī zǎo cān le ma|아침 먹었어?
4/4|早晨|zǎo chén|아침;새벽|早晨的空气很好。|zǎo chén de kōng qì hěn hǎo|아침 공기가 좋다.
4/4|责任|zé rèn|책임|这是我的责任。|zhè shì wǒ de zé rèn|이것은 내 책임이다.
4/4|增加|zēng jiā|증가하다;늘리다|学生人数增加了。|xué sheng rén shù zēng jiā le|학생 수가 늘었다.
4/4|增长|zēng zhǎng|늘어나다;성장하다|收入增长了。|shōu rù zēng zhǎng le|수입이 늘었다.
4/4|招聘|zhāo pìn|채용하다;모집하다|公司正在招聘。|gōng sī zhèng zài zhāo pìn|회사는 채용 중이다.
4/4|着火|zháo huǒ|불이 나다|房子着火了。|fáng zi zháo huǒ le|집에 불이 났다.
4/4|者|zhě|~하는 사람;~자|他是一位记者。|tā shì yī wèi jì zhě|그는 기자이다.
4/4|真正|zhēn zhèng|진정한;정말로|他是我真正的朋友。|tā shì wǒ zhēn zhèng de péng you|그는 나의 진정한 친구이다.
4/4|整|zhěng|온전하다;정각;정리하다|现在八点整。|xiàn zài bā diǎn zhěng|지금은 8시 정각이다.
4/4|整个|zhěng gè|전체의;온|整个房间很干净。|zhěng gè fáng jiān hěn gān jìng|방 전체가 깨끗하다.
4/4|整理|zhěng lǐ|정리하다|我在整理书桌。|wǒ zài zhěng lǐ shū zhuō|나는 책상을 정리하고 있다.
4/4|正常|zhèng cháng|정상적이다|他的体温很正常。|tā de tǐ wēn hěn zhèng cháng|그의 체온은 정상이다.
4/4|正好|zhèng hǎo|마침;딱 맞다|你来得正好。|nǐ lái de zhèng hǎo|마침 잘 왔어.
4/4|正确|zhèng què|정확하다;맞다|你的回答正确。|nǐ de huí dá zhèng què|네 대답이 맞다.
4/4|正式|zhèng shì|정식의;공식의|我们明天正式开始。|wǒ men míng tiān zhèng shì kāi shǐ|우리는 내일 정식으로 시작한다.
4/4|证|zhèng|증명서;증|请看我的学生证。|qǐng kàn wǒ de xué sheng zhèng|제 학생증을 보세요.
4/4|证件|zhèng jiàn|증명서;신분증|请带好证件。|qǐng dài hǎo zhèng jiàn|신분증을 챙기세요.
4/4|证明|zhèng míng|증명하다;증명서|这证明他是对的。|zhè zhèng míng tā shì duì de|이것은 그가 옳다는 것을 증명한다.
4/4|之|zhī|~의|他是我的好朋友之一。|tā shì wǒ de hǎo péng you zhī yī|그는 내 좋은 친구 중 한 명이다.
4/4|之后|zhī hòu|~한 후;그 뒤|下课之后我们走吧。|xià kè zhī hòu wǒ men zǒu ba|수업이 끝난 후에 가자.
4/4|之间|zhī jiān|~의 사이|我们之间没有问题。|wǒ men zhī jiān méi yǒu wèn tí|우리 사이에는 문제가 없다.
4/4|之前|zhī qián|~하기 전;이전|睡觉之前别喝咖啡。|shuì jiào zhī qián bié hē kā fēi|자기 전에 커피를 마시지 마.
4/4|之中|zhī zhōng|~의 가운데|他在三人之中最高。|tā zài sān rén zhī zhōng zuì gāo|그는 세 사람 중에 키가 가장 크다.
4/4|支持|zhī chí|지지하다;응원하다|我支持你。|wǒ zhī chí nǐ|나는 너를 지지해.
4/4|支付|zhī fù|지불하다;결제하다|可以用手机支付。|kě yǐ yòng shǒu jī zhī fù|휴대폰으로 결제할 수 있다.
4/4|知识|zhī shi|지식|书里有很多知识。|shū li yǒu hěn duō zhī shi|책에는 지식이 많다.
4/4|直接|zhí jiē|직접적이다;바로|你直接问他吧。|nǐ zhí jiē wèn tā ba|그에게 직접 물어봐.
4/4|值|zhí|가치가 있다;값|这本书不值五十块。|zhè běn shū bù zhí wǔ shí kuài|이 책은 50위안의 가치가 없다.
4/4|值得|zhí de|~할 만하다|这个地方值得去。|zhè ge dì fāng zhí de qù|이곳은 가 볼 만하다.
4/4|职业|zhí yè|직업|你的职业是什么？|nǐ de zhí yè shì shén me|직업이 무엇인가요?
4/4|植物|zhí wù|식물|房间里有很多植物。|fáng jiān li yǒu hěn duō zhí wù|방에 식물이 많다.
4/4|只好|zhǐ hǎo|할 수 없이|没有车了，我只好走路。|méi yǒu chē le wǒ zhǐ hǎo zǒu lù|차가 끊겨서 걸을 수밖에 없었다.
4/4|纸巾|zhǐ jīn|티슈;휴지|请给我一张纸巾。|qǐng gěi wǒ yī zhāng zhǐ jīn|휴지 한 장 주세요.
4/4|指|zhǐ|가리키다;손가락|他指着地图。|tā zhǐ zhe dì tú|그는 지도를 가리키고 있다.
4/4|指出|zhǐ chū|지적하다|老师指出了我的错误。|lǎo shī zhǐ chū le wǒ de cuò wù|선생님이 내 실수를 지적하셨다.
4/4|至少|zhì shǎo|적어도;최소한|每天至少睡七个小时。|měi tiān zhì shǎo shuì qī ge xiǎo shí|매일 적어도 7시간은 자라.
4/4|质量|zhì liàng|품질;질|这件衣服质量很好。|zhè jiàn yī fu zhì liàng hěn hǎo|이 옷은 품질이 좋다.
4/4|中餐|zhōng cān|중국 음식|我喜欢吃中餐。|wǒ xǐ huan chī zhōng cān|나는 중국 음식을 좋아한다.
4/4|中年|zhōng nián|중년|他是一个中年人。|tā shì yī ge zhōng nián rén|그는 중년이다.
4/4|重点|zhòng diǎn|중점;핵심|这是学习的重点。|zhè shì xué xí de zhòng diǎn|이것은 학습의 핵심이다.
4/4|重视|zhòng shì|중시하다|他很重视健康。|tā hěn zhòng shì jiàn kāng|그는 건강을 중시한다.
4/4|周围|zhōu wéi|주위;주변|学校周围有很多商店。|xué xiào zhōu wéi yǒu hěn duō shāng diàn|학교 주변에 상점이 많다.
4/4|主意|zhǔ yi|생각;아이디어|这是个好主意。|zhè shì ge hǎo zhǔ yi|좋은 생각이야.
4/4|祝|zhù|빌다;축원하다|祝你生日快乐！|zhù nǐ shēng rì kuài lè|생일 축하해!
4/4|祝贺|zhù hè|축하하다|祝贺你考上大学！|zhù hè nǐ kǎo shàng dà xué|대학 합격 축하해!
4/4|著名|zhù míng|저명하다;유명하다|他是著名作家。|tā shì zhù míng zuò jiā|그는 유명한 작가이다.
4/4|专门|zhuān mén|전문적으로;특별히|我专门来看你。|wǒ zhuān mén lái kàn nǐ|너를 보러 일부러 왔어.
4/4|专业|zhuān yè|전공;전문적이다|你的专业是什么？|nǐ de zhuān yè shì shén me|전공이 무엇인가요?
4/4|转|zhuǎn|돌다;바꾸다;전달하다|到路口向左转。|dào lù kǒu xiàng zuǒ zhuǎn|교차로에서 왼쪽으로 도세요.
4/4|转发|zhuǎn fā|전달하다;공유하다|请转发这条消息。|qǐng zhuǎn fā zhè tiáo xiāo xi|이 메시지를 전달해 주세요.
4/4|转机|zhuǎn jī|환승하다(비행기)|我们在北京转机。|wǒ men zài Běi jīng zhuǎn jī|우리는 베이징에서 환승한다.
4/4|赚|zhuàn|(돈을) 벌다|他赚了很多钱。|tā zhuàn le hěn duō qián|그는 돈을 많이 벌었다.
4/4|装|zhuāng|담다;설치하다;~인 척하다|把书装在包里。|bǎ shū zhuāng zài bāo li|책을 가방에 담아.
4/4|准|zhǔn|정확하다;허락하다|我的手表很准。|wǒ de shǒu biǎo hěn zhǔn|내 손목시계는 정확하다.
4/4|准确|zhǔn què|정확하다|他的回答很准确。|tā de huí dá hěn zhǔn què|그의 대답은 정확하다.
4/4|准时|zhǔn shí|제시간에;정시에|请准时到。|qǐng zhǔn shí dào|제시간에 와 주세요.
4/4|资料|zī liào|자료|我在找资料。|wǒ zài zhǎo zī liào|나는 자료를 찾고 있다.
4/4|仔细|zǐ xì|자세하다;꼼꼼하다|请仔细看一看。|qǐng zǐ xì kàn yī kàn|자세히 보세요.
4/4|自|zì|~로부터;스스로|他来自中国。|tā lái zì Zhōng guó|그는 중국에서 왔다.
4/4|自然|zì rán|자연;자연스럽다;당연히|她笑得很自然。|tā xiào de hěn zì rán|그녀는 자연스럽게 웃는다.
4/4|自习|zì xí|자습하다|我们在教室自习。|wǒ men zài jiào shì zì xí|우리는 교실에서 자습한다.
4/4|自信|zì xìn|자신 있다;자신감|她很自信。|tā hěn zì xìn|그녀는 자신감이 있다.
4/4|自学|zì xué|독학하다|他自学汉语。|tā zì xué Hàn yǔ|그는 중국어를 독학한다.
4/4|总结|zǒng jié|총정리하다;요약하다;총결산|请总结一下今天的课。|qǐng zǒng jié yī xià jīn tiān de kè|오늘 수업을 정리해 주세요.
4/4|租|zū|세내다;빌리다|我想租房子。|wǒ xiǎng zū fáng zi|나는 집을 세 얻고 싶다.
4/4|组|zǔ|조;그룹;조직하다|我们分成两组。|wǒ men fēn chéng liǎng zǔ|우리는 두 조로 나눈다.
4/4|最终|zuì zhōng|최종;결국|他最终成功了。|tā zuì zhōng chéng gōng le|그는 결국 성공했다.
4/4|尊重|zūn zhòng|존중하다|我们应该尊重老人。|wǒ men yīng gāi zūn zhòng lǎo rén|우리는 노인을 존중해야 한다.
4/4|左右|zuǒ yòu|쯤;가량;좌우|他三十岁左右。|tā sān shí suì zuǒ yòu|그는 서른 살 정도이다.
4/4|作家|zuò jiā|작가|她是一位作家。|tā shì yī wèi zuò jiā|그녀는 작가이다.
4/4|作品|zuò pǐn|작품|这是他的新作品。|zhè shì tā de xīn zuò pǐn|이것은 그의 새 작품이다.
4/4|作为|zuò wéi|~로서;~로 삼다;행위|作为学生，要好好学习。|zuò wéi xué sheng yào hǎo hǎo xué xí|학생으로서 열심히 공부해야 한다.
4/4|作文|zuò wén|작문;글짓기|今天要写作文。|jīn tiān yào xiě zuò wén|오늘은 작문을 써야 한다.
4/4|作用|zuò yòng|작용;역할|睡觉对记忆有重要作用。|shuì jiào duì jì yì yǒu zhòng yào zuò yòng|잠은 기억에 중요한 작용을 한다.
4/4|作者|zuò zhě|저자;작가|这本书的作者是谁？|zhè běn shū de zuò zhě shì shuí|이 책의 저자는 누구인가요?
4/4|座|zuò|(산·건물을 세는) 채, 개;자리|前面有一座山。|qián miàn yǒu yī zuò shān|앞에 산이 하나 있다.
4/4|座位|zuò wèi|좌석;자리|这个座位有人吗？|zhè ge zuò wèi yǒu rén ma|이 자리에 사람 있나요?
4/4|做法|zuò fǎ|방법;만드는 법|这个菜的做法很简单。|zhè ge cài de zuò fǎ hěn jiǎn dān|이 요리의 만드는 법은 간단하다.
4/4|做梦|zuò mèng|꿈을 꾸다|昨晚我做梦见到了奶奶。|zuó wǎn wǒ zuò mèng jiàn dào le nǎi nai|어젯밤 꿈에서 할머니를 만났다.
4/4|不论|bù lùn|~을 막론하고;~든 관계없이|不论天气好不好，我都去。|bù lùn tiān qì hǎo bù hǎo wǒ dōu qù|날씨가 좋든 나쁘든 나는 가요.
4/4|猜|cāi|추측하다;알아맞히다|你猜我今年多大？|nǐ cāi wǒ jīn nián duō dà|제가 올해 몇 살인지 맞혀 보세요.
4/4|此|cǐ|이, 이것;이때|会议到此结束。|huì yì dào cǐ jié shù|회의는 이것으로 마칩니다.
4/4|戴|dài|(모자·안경을) 쓰다;(장신구를) 착용하다|他戴着一副眼镜。|tā dài zhe yī fù yǎn jìng|그는 안경을 쓰고 있어요.
4/4|对面|duì miàn|맞은편, 건너편|银行就在超市对面。|yín háng jiù zài chāo shì duì miàn|은행은 바로 마트 맞은편에 있어요.
4/4|获得|huò dé|얻다, 획득하다|她获得了第一名。|tā huò dé le dì yī míng|그녀는 1등을 했어요.
4/4|进入|jìn rù|들어가다;(어떤 시기·상태에) 접어들다|我们进入了新时代。|wǒ men jìn rù le xīn shí dài|우리는 새 시대에 접어들었어요.
4/4|咳|ké|기침하다|他咳了一个晚上。|tā ké le yī ge wǎn shang|그는 밤새 기침했어요.
4/4|嗯|èn|응, 그래 (대답·수긍)|嗯，我知道了。|èn wǒ zhī dào le|응, 알았어.
4/4|网址|wǎng zhǐ|인터넷 주소, URL|请把网址发给我。|qǐng bǎ wǎng zhǐ fā gěi wǒ|인터넷 주소를 보내 주세요.
4/4|血|xiě|피|他的手流血了。|tā de shǒu liú xiě le|그의 손에서 피가 났어요.
`,`
5/5|哎|āi|야;어이;아|哎，你看。|āi nǐ kàn|야, 이것 좀 봐.
5/5|哎呀|āi yā|아이고;어머나|哎呀，我忘了。|āi yā wǒ wàng le|아이고, 깜빡했네.
5/5|唉|ài|에휴;아아|唉，又下雨了。|ài yòu xià yǔ le|에휴, 또 비가 오네.
5/5|爱护|ài hù|아끼고 보호하다|请爱护花草。|qǐng ài hù huā cǎo|화초를 아껴 주세요.
5/5|安|ān|설치하다;편안하다|家里新安了一台空调。|jiā li xīn ān le yī tái kōng tiáo|집에 에어컨을 새로 한 대 설치했다.
5/5|安全带|ān quán dài|안전벨트|请系好安全带。|qǐng xì hǎo ān quán dài|안전벨트를 매 주세요.
5/5|安慰|ān wèi|위로하다;위안|我去安慰她。|wǒ qù ān wèi tā|내가 가서 그녀를 위로할게.
5/5|安装|ān zhuāng|설치하다|我在安装软件。|wǒ zài ān zhuāng ruǎn jiàn|나는 소프트웨어를 설치 중이다.
5/5|暗|àn|어둡다;몰래|房间里很暗。|fáng jiān li hěn àn|방 안이 어둡다.
5/5|熬夜|áo yè|밤을 새우다|别总熬夜。|bié zǒng áo yè|자꾸 밤새우지 마.
5/5|把握|bǎ wò|파악하다;잡다;자신|要把握机会。|yào bǎ wò jī huì|기회를 잡아야 한다.
5/5|白|bái|희다;헛되이|我白跑了一趟。|wǒ bái pǎo le yī tàng|나는 헛걸음했다.
5/5|半夜|bàn yè|한밤중|他半夜才回家。|tā bàn yè cái huí jiā|그는 한밤중에야 귀가했다.
5/5|傍晚|bàng wǎn|저녁 무렵|傍晚我们去散步。|bàng wǎn wǒ men qù sàn bù|저녁 무렵 우리는 산책 간다.
5/5|包裹|bāo guǒ|소포;싸다|我收到一个包裹。|wǒ shōu dào yī ge bāo guǒ|나는 소포를 하나 받았다.
5/5|包含|bāo hán|포함하다;담고 있다|这句话包含深意。|zhè jù huà bāo hán shēn yì|이 말에는 깊은 뜻이 담겨 있다.
5/5|包括|bāo kuò|포함하다|价格包括早餐。|jià gé bāo kuò zǎo cān|가격에 조식이 포함된다.
5/5|包装|bāo zhuāng|포장;포장하다|这个包装很漂亮。|zhè ge bāo zhuāng hěn piào liang|이 포장은 예쁘다.
5/5|薄|báo|얇다|这件衣服太薄了。|zhè jiàn yī fu tài báo le|이 옷은 너무 얇다.
5/5|宝|bǎo|보물;보배|孩子是家里的宝。|hái zi shì jiā li de bǎo|아이는 집안의 보배다.
5/5|宝贝|bǎo bèi|보물;귀염둥이|宝贝，快睡吧。|bǎo bèi kuài shuì ba|아가야, 어서 자.
5/5|宝贵|bǎo guì|귀중하다|时间很宝贵。|shí jiān hěn bǎo guì|시간은 귀중하다.
5/5|保|bǎo|지키다;보증하다|这样才能保平安。|zhè yàng cái néng bǎo píng ān|이래야 평안을 지킬 수 있다.
5/5|保安|bǎo ān|경비원;보안|保安在门口。|bǎo ān zài mén kǒu|경비원이 문 앞에 있다.
5/5|保持|bǎo chí|유지하다|请保持安静。|qǐng bǎo chí ān jìng|조용히 해 주세요.
5/5|保存|bǎo cún|보존하다;저장하다|别忘了保存文件。|bié wàng le bǎo cún wén jiàn|파일 저장을 잊지 마.
5/5|保留|bǎo liú|남겨 두다;보류하다|我保留了这张票。|wǒ bǎo liú le zhè zhāng piào|나는 이 표를 간직했다.
5/5|保险|bǎo xiǎn|보험;안전하다|我买了保险。|wǒ mǎi le bǎo xiǎn|나는 보험에 들었다.
5/5|保质期|bǎo zhì qī|유통기한|牛奶过了保质期。|niú nǎi guò le bǎo zhì qī|우유가 유통기한이 지났다.
5/5|报到|bào dào|도착 신고하다;등록하다|新生明天报到。|xīn shēng míng tiān bào dào|신입생은 내일 등록한다.
5/5|报道|bào dào|보도;보도하다|报纸报道了这件事。|bào zhǐ bào dào le zhè jiàn shì|신문이 이 일을 보도했다.
5/5|报告|bào gào|보고;보고서;보고하다|我在写报告。|wǒ zài xiě bào gào|나는 보고서를 쓰고 있다.
5/5|报警|bào jǐng|경찰에 신고하다|快打电话报警。|kuài dǎ diàn huà bào jǐng|빨리 전화해 경찰에 신고해.
5/5|抱怨|bào yuàn|불평하다;원망하다|他总是抱怨。|tā zǒng shì bào yuàn|그는 늘 불평한다.
5/5|暴雨|bào yǔ|폭우|昨天下了暴雨。|zuó tiān xià le bào yǔ|어제 폭우가 내렸다.
5/5|背后|bèi hòu|뒤;배후|他站在我背后。|tā zhàn zài wǒ bèi hòu|그는 내 뒤에 서 있다.
5/5|背景|bèi jǐng|배경|这张照片背景很美。|zhè zhāng zhào piàn bèi jǐng hěn měi|이 사진은 배경이 아름답다.
5/5|被子|bèi zi|이불|晚上盖好被子。|wǎn shang gài hǎo bèi zi|밤에 이불을 잘 덮어.
5/5|本地|běn dì|이 지역;현지|我是本地人。|wǒ shì běn dì rén|나는 이곳 사람이다.
5/5|本领|běn lǐng|재주;능력|他的本领很大。|tā de běn lǐng hěn dà|그는 재주가 뛰어나다.
5/5|本人|běn rén|본인|请本人签字。|qǐng běn rén qiān zì|본인이 서명해 주세요.
5/5|本质|běn zhì|본질|要看清问题的本质。|yào kàn qīng wèn tí de běn zhì|문제의 본질을 똑똑히 봐야 한다.
5/5|比分|bǐ fēn|경기 점수;스코어|现在比分是二比一。|xiàn zài bǐ fēn shì èr bǐ yī|지금 점수는 2대1이다.
5/5|比例|bǐ lì|비율;비례|男女比例差不多。|nán nǚ bǐ lì chà bù duō|남녀 비율이 비슷하다.
5/5|比喻|bǐ yù|비유;비유하다|他把时间比喻成金钱。|tā bǎ shí jiān bǐ yù chéng jīn qián|그는 시간을 돈에 비유했다.
5/5|彼此|bǐ cǐ|서로|我们要彼此信任。|wǒ men yào bǐ cǐ xìn rèn|우리는 서로 믿어야 한다.
5/5|必|bì|반드시|我明天必到。|wǒ míng tiān bì dào|나는 내일 반드시 간다.
5/5|必然|bì rán|필연적이다;반드시|这是必然的结果。|zhè shì bì rán de jié guǒ|이것은 필연적인 결과다.
5/5|必需|bì xū|꼭 필요하다|水是生活必需品。|shuǐ shì shēng huó bì xū pǐn|물은 생활필수품이다.
5/5|必要|bì yào|필요하다;필요|没有必要着急。|méi yǒu bì yào zháo jí|조급해할 필요 없다.
5/5|毕竟|bì jìng|결국;어디까지나|他毕竟还小。|tā bì jìng hái xiǎo|그는 어디까지나 아직 어리다.
5/5|闭幕式|bì mù shì|폐막식|闭幕式很热闹。|bì mù shì hěn rè nao|폐막식은 떠들썩했다.
5/5|避免|bì miǎn|피하다;방지하다|要避免犯错。|yào bì miǎn fàn cuò|실수를 피해야 한다.
5/5|变动|biàn dòng|변동;변동하다|时间有变动。|shí jiān yǒu biàn dòng|시간에 변동이 있다.
5/5|便|biàn|곧;편리하다|他说完便走了。|tā shuō wán biàn zǒu le|그는 말을 마치고 곧 갔다.
5/5|便利|biàn lì|편리하다|这里交通便利。|zhè li jiāo tōng biàn lì|이곳은 교통이 편리하다.
5/5|便利店|biàn lì diàn|편의점|楼下有便利店。|lóu xià yǒu biàn lì diàn|아래층에 편의점이 있다.
5/5|标题|biāo tí|제목;표제|文章的标题很长。|wén zhāng de biāo tí hěn cháng|글의 제목이 길다.
5/5|标志|biāo zhì|표지;상징;상징하다|这是禁烟标志。|zhè shì jìn yān biāo zhì|이것은 금연 표지다.
5/5|表达|biǎo dá|표현하다|我想表达感谢。|wǒ xiǎng biǎo dá gǎn xiè|감사를 표하고 싶다.
5/5|表面|biǎo miàn|표면;겉|桌子表面很光滑。|zhuō zi biǎo miàn hěn guāng huá|탁자 표면이 매끄럽다.
5/5|表明|biǎo míng|분명히 밝히다|他表明了态度。|tā biǎo míng le tài du|그는 태도를 분명히 밝혔다.
5/5|表情|biǎo qíng|표정|他的表情很严肃。|tā de biǎo qíng hěn yán sù|그의 표정은 엄숙하다.
5/5|饼|bǐng|둥글납작한 떡;전병|妈妈做的饼很香。|mā ma zuò de bǐng hěn xiāng|엄마가 만든 전병은 고소하다.
5/5|病房|bìng fáng|병실|病房里很安静。|bìng fáng li hěn ān jìng|병실 안은 조용하다.
5/5|病情|bìng qíng|병세|他的病情好转了。|tā de bìng qíng hǎo zhuǎn le|그의 병세가 호전되었다.
5/5|拨打|bō dǎ|전화를 걸다|请拨打这个号码。|qǐng bō dǎ zhè ge hào mǎ|이 번호로 전화하세요.
5/5|玻璃|bō li|유리|杯子是玻璃做的。|bēi zi shì bō li zuò de|컵은 유리로 만든 것이다.
5/5|博物馆|bó wù guǎn|박물관|周末我去博物馆。|zhōu mò wǒ qù bó wù guǎn|주말에 박물관에 간다.
5/5|补充|bǔ chōng|보충하다|我补充一点。|wǒ bǔ chōng yī diǎn|한 가지 보충하겠습니다.
5/5|不得了|bù dé liǎo|큰일이다;매우 심하다|今天热得不得了。|jīn tiān rè de bù dé liǎo|오늘은 더워 죽겠다.
5/5|不符|bù fú|맞지 않다|这与事实不符。|zhè yǔ shì shí bù fú|이는 사실과 맞지 않는다.
5/5|不利|bù lì|불리하다|天气对我们不利。|tiān qì duì wǒ men bù lì|날씨가 우리에게 불리하다.
5/5|不良|bù liáng|불량하다;나쁘다|要改掉不良习惯。|yào gǎi diào bù liáng xí guàn|나쁜 습관을 고쳐야 한다.
5/5|不然|bù rán|그렇지 않으면|快走，不然要迟到了。|kuài zǒu bù rán yào chí dào le|빨리 가, 안 그러면 지각해.
5/5|不幸|bù xìng|불행하다;불행히도|他不幸受伤了。|tā bù xìng shòu shāng le|그는 불행히도 다쳤다.
5/5|不要紧|bù yào jǐn|괜찮다;문제없다|迟一点不要紧。|chí yī diǎn bù yào jǐn|조금 늦어도 괜찮다.
5/5|不足|bù zú|부족하다|他经验不足。|tā jīng yàn bù zú|그는 경험이 부족하다.
5/5|步行|bù xíng|걸어가다;보행|步行十分钟就到。|bù xíng shí fēn zhōng jiù dào|걸어서 10분이면 도착한다.
5/5|采访|cǎi fǎng|취재하다;인터뷰하다|记者正在采访他。|jì zhě zhèng zài cǎi fǎng tā|기자가 그를 인터뷰하고 있다.
5/5|采取|cǎi qǔ|취하다;채택하다|我们要采取行动。|wǒ men yào cǎi qǔ xíng dòng|우리는 행동을 취해야 한다.
5/5|采用|cǎi yòng|채용하다;채택하다|公司采用了新方法。|gōng sī cǎi yòng le xīn fāng fǎ|회사는 새 방법을 채택했다.
5/5|彩色|cǎi sè|컬러;여러 색|这是彩色照片。|zhè shì cǎi sè zhào piàn|이것은 컬러 사진이다.
5/5|参考|cān kǎo|참고하다|仅供参考。|jǐn gōng cān kǎo|참고용일 뿐이다.
5/5|参与|cān yù|참여하다|欢迎大家参与。|huān yíng dà jiā cān yù|모두의 참여를 환영합니다.
5/5|餐饮|cān yǐn|요식;음식업|他在餐饮行业工作。|tā zài cān yǐn háng yè gōng zuò|그는 요식업계에서 일한다.
5/5|藏|cáng|숨기다;감추다|猫藏在床下。|māo cáng zài chuáng xià|고양이가 침대 밑에 숨어 있다.
5/5|操作|cāo zuò|조작하다;작업하다|这台机器很好操作。|zhè tái jī qì hěn hǎo cāo zuò|이 기계는 조작하기 쉽다.
5/5|册|cè|권(책을 세는 단위);책|这套书有三册。|zhè tào shū yǒu sān cè|이 책 세트는 세 권이다.
5/5|测|cè|재다;측정하다|我去测体温。|wǒ qù cè tǐ wēn|체온을 재러 간다.
5/5|测试|cè shì|테스트;시험하다|系统正在测试。|xì tǒng zhèng zài cè shì|시스템을 테스트 중이다.
5/5|曾|céng|일찍이;한 적 있다|我曾去过北京。|wǒ céng qù guò Běi jīng|나는 베이징에 간 적이 있다.
5/5|曾经|céng jīng|일찍이;이전에|他曾经是老师。|tā céng jīng shì lǎo shī|그는 전에 선생님이었다.
5/5|叉子|chā zi|포크|请给我一把叉子。|qǐng gěi wǒ yī bǎ chā zi|포크 하나 주세요.
5/5|差别|chā bié|차이|两者差别很大。|liǎng zhě chā bié hěn dà|둘은 차이가 크다.
5/5|差距|chā jù|격차|我们之间有差距。|wǒ men zhī jiān yǒu chā jù|우리 사이에는 격차가 있다.
5/5|插|chā|꽂다;끼워 넣다|把花插进瓶子里。|bǎ huā chā jìn píng zi li|꽃을 병에 꽂아라.
5/5|拆|chāi|뜯다;헐다|他在拆包裹。|tā zài chāi bāo guǒ|그는 소포를 뜯고 있다.
5/5|产|chǎn|생산하다;낳다|这里产茶叶。|zhè li chǎn chá yè|이곳은 찻잎을 생산한다.
5/5|产量|chǎn liàng|생산량|今年产量提高了。|jīn nián chǎn liàng tí gāo le|올해 생산량이 늘었다.
5/5|产品|chǎn pǐn|제품|这款产品很受欢迎。|zhè kuǎn chǎn pǐn hěn shòu huān yíng|이 제품은 인기가 많다.
5/5|产业|chǎn yè|산업|旅游产业发展很快。|lǚ yóu chǎn yè fā zhǎn hěn kuài|관광 산업이 빠르게 발전한다.
5/5|长处|cháng chù|장점|每个人都有长处。|měi ge rén dōu yǒu cháng chù|누구나 장점이 있다.
5/5|长度|cháng dù|길이|量一下桌子的长度。|liáng yī xià zhuō zi de cháng dù|탁자 길이를 재 봐.
5/5|长久|cháng jiǔ|오래가다;장기적이다|这不是长久的办法。|zhè bù shì cháng jiǔ de bàn fǎ|이것은 오래갈 방법이 아니다.
5/5|长期|cháng qī|장기간|长期熬夜对身体不好。|cháng qī áo yè duì shēn tǐ bù hǎo|오랜 밤샘은 몸에 나쁘다.
5/5|长途|cháng tú|장거리|我坐长途汽车。|wǒ zuò cháng tú qì chē|나는 장거리 버스를 탄다.
5/5|长远|cháng yuǎn|장기적이다;원대하다|要有长远打算。|yào yǒu cháng yuǎn dǎ suàn|장기적인 계획이 있어야 한다.
5/5|尝试|cháng shì|시도하다|我想尝试一下。|wǒ xiǎng cháng shì yī xià|한번 시도해 보고 싶다.
5/5|常识|cháng shí|상식|这是生活常识。|zhè shì shēng huó cháng shí|이것은 생활 상식이다.
5/5|场所|chǎng suǒ|장소|公共场所禁止吸烟。|gōng gòng chǎng suǒ jìn zhǐ xī yān|공공장소는 금연이다.
5/5|超|chāo|초과하다;뛰어넘다|行李超重了。|xíng li chāo zhòng le|짐이 중량을 초과했다.
5/5|超出|chāo chū|넘어서다;초과하다|价格超出了预算。|jià gé chāo chū le yù suàn|가격이 예산을 넘었다.
5/5|超级|chāo jí|슈퍼;최고의|这个蛋糕超级好吃。|zhè ge dàn gāo chāo jí hǎo chī|이 케이크는 엄청 맛있다.
5/5|超速|chāo sù|과속하다|开车不要超速。|kāi chē bù yào chāo sù|운전할 때 과속하지 마.
5/5|朝|cháo|향하다;~쪽으로|他朝我笑了笑。|tā cháo wǒ xiào le xiào|그는 나를 향해 웃었다.
5/5|吵|chǎo|시끄럽다;다투다|外面太吵了。|wài miàn tài chǎo le|밖이 너무 시끄럽다.
5/5|炒|chǎo|볶다|妈妈在炒菜。|mā ma zài chǎo cài|엄마가 반찬을 볶고 있다.
5/5|车祸|chē huò|교통사고|他出了车祸。|tā chū le chē huò|그는 교통사고를 당했다.
5/5|车库|chē kù|차고|车停在车库里。|chē tíng zài chē kù li|차는 차고에 세워져 있다.
5/5|车辆|chē liàng|차량|禁止车辆通行。|jìn zhǐ chē liàng tōng xíng|차량 통행 금지.
5/5|车厢|chē xiāng|객차 칸;차량 칸|我在三号车厢。|wǒ zài sān hào chē xiāng|나는 3호차에 있다.
5/5|彻底|chè dǐ|철저하다;완전히|房间要彻底打扫。|fáng jiān yào chè dǐ dǎ sǎo|방은 철저히 청소해야 한다.
5/5|沉|chén|가라앉다;무겁다|这个箱子很沉。|zhè ge xiāng zi hěn chén|이 상자는 무겁다.
5/5|沉默|chén mò|침묵하다|他沉默了很久。|tā chén mò le hěn jiǔ|그는 오랫동안 침묵했다.
5/5|称|chēng|부르다;무게를 달다|请帮我称一下行李。|qǐng bāng wǒ chēng yī xià xíng li|짐 무게 좀 달아 주세요.
5/5|称为|chēng wéi|~라고 부르다|长江被称为母亲河。|Cháng jiāng bèi chēng wéi mǔ qīn hé|장강은 어머니 강이라 불린다.
5/5|称赞|chēng zàn|칭찬하다|老师称赞了他。|lǎo shī chēng zàn le tā|선생님이 그를 칭찬했다.
5/5|成本|chéng běn|원가;비용|生产成本很高。|shēng chǎn chéng běn hěn gāo|생산 원가가 높다.
5/5|成分|chéng fèn|성분|这药的成分是什么？|zhè yào de chéng fèn shì shén me|이 약의 성분은 무엇입니까?
5/5|成果|chéng guǒ|성과|这是努力的成果。|zhè shì nǔ lì de chéng guǒ|이것은 노력의 성과다.
5/5|成就|chéng jiù|성취;업적|他取得了很大成就。|tā qǔ dé le hěn dà chéng jiù|그는 큰 성취를 이뤘다.
5/5|成立|chéng lì|설립하다;성립하다|公司去年成立。|gōng sī qù nián chéng lì|회사는 작년에 설립되었다.
5/5|成年|chéng nián|성년이 되다|他还没成年。|tā hái méi chéng nián|그는 아직 미성년이다.
5/5|成人|chéng rén|성인|成人票五十元。|chéng rén piào wǔ shí yuán|성인표는 50위안이다.
5/5|成熟|chéng shú|성숙하다;익다|苹果成熟了。|píng guǒ chéng shú le|사과가 익었다.
5/5|成员|chéng yuán|구성원|我们团队有五名成员。|wǒ men tuán duì yǒu wǔ míng chéng yuán|우리 팀은 구성원이 다섯 명이다.
5/5|成长|chéng zhǎng|성장하다|孩子健康成长。|hái zi jiàn kāng chéng zhǎng|아이가 건강하게 자란다.
5/5|承担|chéng dān|맡다;부담하다|费用由我承担。|fèi yòng yóu wǒ chéng dān|비용은 내가 부담한다.
5/5|承认|chéng rèn|인정하다;시인하다|他承认了错误。|tā chéng rèn le cuò wù|그는 잘못을 인정했다.
5/5|承受|chéng shòu|감당하다;견디다|她承受着很大压力。|tā chéng shòu zhe hěn dà yā lì|그녀는 큰 압박을 견디고 있다.
5/5|城区|chéng qū|시내 지역|我住在城区。|wǒ zhù zài chéng qū|나는 시내에 산다.
5/5|乘务员|chéng wù yuán|승무원|乘务员正在检查车票。|chéng wù yuán zhèng zài jiǎn chá chē piào|승무원이 차표를 검사하고 있다.
5/5|程度|chéng dù|정도;수준|他的汉语程度很高。|tā de Hàn yǔ chéng dù hěn gāo|그의 중국어 수준은 높다.
5/5|程序|chéng xù|절차;프로그램|请按程序办理。|qǐng àn chéng xù bàn lǐ|절차에 따라 처리하세요.
5/5|橙子|chéng zi|오렌지|这个橙子又甜又多汁。|zhè ge chéng zi yòu tián yòu duō zhī|이 오렌지는 달고 즙이 많다.
5/5|池|chí|못;풀장|池里有很多鱼。|chí li yǒu hěn duō yú|못에 물고기가 많다.
5/5|持续|chí xù|지속하다|雨持续了三天。|yǔ chí xù le sān tiān|비가 사흘간 이어졌다.
5/5|尺子|chǐ zi|자|借我一把尺子。|jiè wǒ yī bǎ chǐ zi|자 하나 빌려줘.
5/5|翅膀|chì bǎng|날개|小鸟张开翅膀。|xiǎo niǎo zhāng kāi chì bǎng|작은 새가 날개를 편다.
5/5|冲|chōng|돌진하다;(물로) 씻어 내다|他冲进了教室。|tā chōng jìn le jiào shì|그는 교실로 뛰어 들어갔다.
5/5|充分|chōng fèn|충분하다|我们准备得很充分。|wǒ men zhǔn bèi de hěn chōng fèn|우리는 충분히 준비했다.
5/5|充满|chōng mǎn|가득 차다|她充满信心。|tā chōng mǎn xìn xīn|그녀는 자신감에 차 있다.
5/5|充值|chōng zhí|충전하다(금액)|我要给手机充值。|wǒ yào gěi shǒu jī chōng zhí|휴대폰 요금을 충전하려 한다.
5/5|充足|chōng zú|충분하다;넉넉하다|这里阳光充足。|zhè li yáng guāng chōng zú|이곳은 햇빛이 충분하다.
5/5|虫子|chóng zi|벌레|菜叶上有虫子。|cài yè shàng yǒu chóng zi|채소 잎에 벌레가 있다.
5/5|重复|chóng fù|반복하다;중복되다|请重复一遍。|qǐng chóng fù yī biàn|한 번 더 반복해 주세요.
5/5|宠物|chǒng wù|반려동물|你养宠物吗？|nǐ yǎng chǒng wù ma|반려동물을 키우니?
5/5|抽|chōu|뽑다;빼다;(담배) 피우다|请抽一张卡。|qǐng chōu yī zhāng kǎ|카드 한 장 뽑으세요.
5/5|丑|chǒu|못생기다;추하다|这只小鸭很丑。|zhè zhī xiǎo yā hěn chǒu|이 새끼 오리는 못생겼다.
5/5|臭|chòu|냄새가 고약하다|这鱼臭了。|zhè yú chòu le|이 생선은 상해서 냄새난다.
5/5|出版|chū bǎn|출판하다|他出版了一本书。|tā chū bǎn le yī běn shū|그는 책 한 권을 출판했다.
5/5|出色|chū sè|뛰어나다|她工作很出色。|tā gōng zuò hěn chū sè|그녀는 일을 아주 잘한다.
5/5|出售|chū shòu|팔다;판매하다|房子正在出售。|fáng zi zhèng zài chū shòu|집을 팔고 있다.
5/5|出席|chū xí|참석하다|他出席了会议。|tā chū xí le huì yì|그는 회의에 참석했다.
5/5|出自|chū zì|~에서 나오다|这句话出自哪本书？|zhè jù huà chū zì nǎ běn shū|이 말은 어느 책에서 나왔니?
5/5|初|chū|처음;초|我下月初回来。|wǒ xià yuè chū huí lai|다음 달 초에 돌아온다.
5/5|初级|chū jí|초급|我上初级班。|wǒ shàng chū jí bān|나는 초급반을 다닌다.
5/5|初期|chū qī|초기|病的初期要注意。|bìng de chū qī yào zhù yì|병 초기에는 주의해야 한다.
5/5|除夕|chú xī|섣달그믐|除夕全家吃饺子。|chú xī quán jiā chī jiǎo zi|섣달그믐에는 온 가족이 만두를 먹는다.
5/5|处|chù|곳;부서|伤口处很疼。|shāng kǒu chù hěn téng|상처 부위가 아프다.
5/5|处理|chǔ lǐ|처리하다|我来处理这件事。|wǒ lái chǔ lǐ zhè jiàn shì|이 일은 내가 처리할게.
5/5|处于|chǔ yú|~에 처하다|公司处于困难时期。|gōng sī chǔ yú kùn nan shí qī|회사는 어려운 시기에 처해 있다.
5/5|传|chuán|전하다;퍼지다|请把书传给他。|qǐng bǎ shū chuán gěi tā|책을 그에게 전해 주세요.
5/5|传播|chuán bō|전파하다;퍼뜨리다|消息传播得很快。|xiāo xi chuán bō de hěn kuài|소식이 빠르게 퍼진다.
5/5|传递|chuán dì|전달하다|请把这个消息传递给大家。|qǐng bǎ zhè ge xiāo xi chuán dì gěi dà jiā|이 소식을 모두에게 전달해 주세요.
5/5|传说|chuán shuō|전설;전해지다|这是一个古老的传说。|zhè shì yī ge gǔ lǎo de chuán shuō|이것은 오래된 전설이다.
5/5|传统|chuán tǒng|전통|贴春联是中国传统。|tiē chūn lián shì Zhōng guó chuán tǒng|춘련 붙이기는 중국의 전통이다.
5/5|窗台|chuāng tái|창턱|花放在窗台上。|huā fàng zài chuāng tái shang|꽃은 창턱에 놓여 있다.
5/5|床单|chuáng dān|침대 시트|该换床单了。|gāi huàn chuáng dān le|침대 시트를 갈 때가 됐다.
5/5|创新|chuàng xīn|혁신하다;창의성|企业需要创新。|qǐ yè xū yào chuàng xīn|기업은 혁신이 필요하다.
5/5|创业|chuàng yè|창업하다|他想自己创业。|tā xiǎng zì jǐ chuàng yè|그는 직접 창업하고 싶어 한다.
5/5|创造|chuàng zào|창조하다;만들어 내다|她创造了新纪录。|tā chuàng zào le xīn jì lù|그녀는 신기록을 세웠다.
5/5|创作|chuàng zuò|창작하다|他在创作小说。|tā zài chuàng zuò xiǎo shuō|그는 소설을 창작하고 있다.
5/5|词汇|cí huì|어휘|我要增加词汇量。|wǒ yào zēng jiā cí huì liàng|어휘량을 늘리려 한다.
5/5|辞职|cí zhí|사직하다|他上个月辞职了。|tā shàng ge yuè cí zhí le|그는 지난달 사직했다.
5/5|此后|cǐ hòu|그 후|此后我们没再见面。|cǐ hòu wǒ men méi zài jiàn miàn|그 후 우리는 다시 만나지 않았다.
5/5|此前|cǐ qián|이전에;그전에|此前我不认识他。|cǐ qián wǒ bù rèn shi tā|그전에는 그를 몰랐다.
5/5|此时|cǐ shí|이때|此时天已经黑了。|cǐ shí tiān yǐ jīng hēi le|이때 날은 이미 어두워졌다.
5/5|刺激|cì jī|자극하다;짜릿하다|坐过山车很刺激。|zuò guò shān chē hěn cì jī|롤러코스터는 짜릿하다.
5/5|从不|cóng bù|결코 ~않다;한 번도 ~않다|我从不喝酒。|wǒ cóng bù hē jiǔ|나는 술을 전혀 안 마신다.
5/5|从而|cóng ér|그리하여;따라서|改进方法，从而提高效率。|gǎi jìn fāng fǎ cóng ér tí gāo xiào lǜ|방법을 개선해 효율을 높인다.
5/5|从前|cóng qián|이전;옛날|从前这里是农村。|cóng qián zhè li shì nóng cūn|예전에 이곳은 농촌이었다.
5/5|从事|cóng shì|종사하다|他从事教育工作。|tā cóng shì jiào yù gōng zuò|그는 교육 일에 종사한다.
5/5|促进|cù jìn|촉진하다|运动能促进健康。|yùn dòng néng cù jìn jiàn kāng|운동은 건강을 증진한다.
5/5|促使|cù shǐ|~하게 하다;~하도록 몰아가다|这件事促使他改变。|zhè jiàn shì cù shǐ tā gǎi biàn|이 일이 그를 변하게 했다.
5/5|促销|cù xiāo|판촉하다|超市在搞促销。|chāo shì zài gǎo cù xiāo|마트에서 판촉 행사를 한다.
5/5|催|cuī|재촉하다|妈妈催我起床。|mā ma cuī wǒ qǐ chuáng|엄마가 일어나라고 재촉한다.
5/5|存放|cún fàng|맡겨 두다;보관하다|行李可以存放在这里。|xíng li kě yǐ cún fàng zài zhè li|짐은 여기 맡길 수 있다.
5/5|存款|cún kuǎn|예금;저금하다|他有一笔存款。|tā yǒu yī bǐ cún kuǎn|그는 예금이 좀 있다.
5/5|存在|cún zài|존재하다|问题仍然存在。|wèn tí réng rán cún zài|문제는 여전히 존재한다.
5/5|措施|cuò shī|조치;대책|政府采取了措施。|zhèng fǔ cǎi qǔ le cuò shī|정부가 조치를 취했다.
5/5|达成|dá chéng|달성하다;합의에 이르다|双方达成了协议。|shuāng fāng dá chéng le xié yì|양측이 합의에 이르렀다.
5/5|打扮|dǎ ban|꾸미다;치장하다|她打扮得很漂亮。|tā dǎ ban de hěn piào liang|그녀는 예쁘게 꾸몄다.
5/5|打断|dǎ duàn|끊다;방해하다|别打断我说话。|bié dǎ duàn wǒ shuō huà|내 말 끊지 마.
5/5|打破|dǎ pò|깨다;타파하다|他打破了纪录。|tā dǎ pò le jì lù|그는 기록을 깼다.
5/5|打听|dǎ ting|알아보다;물어보다|我想打听一件事。|wǒ xiǎng dǎ ting yī jiàn shì|뭐 하나 물어보고 싶어요.
5/5|大胆|dà dǎn|대담하다|你大胆说吧。|nǐ dà dǎn shuō ba|대담하게 말해 봐.
5/5|大多|dà duō|대부분|来的大多是学生。|lái de dà duō shì xué sheng|온 사람은 대부분 학생이다.
5/5|大会|dà huì|대회;총회|大会明天开始。|dà huì míng tiān kāi shǐ|대회는 내일 시작한다.
5/5|大力|dà lì|힘껏;대대적으로|要大力发展教育。|yào dà lì fā zhǎn jiào yù|교육을 적극 발전시켜야 한다.
5/5|大妈|dà mā|아주머니;큰어머니|大妈，请问车站在哪儿？|dà mā qǐng wèn chē zhàn zài nǎr|아주머니, 정류장이 어디예요?
5/5|大米|dà mǐ|쌀|我买了一袋大米。|wǒ mǎi le yī dài dà mǐ|쌀 한 포대를 샀다.
5/5|大脑|dà nǎo|대뇌;두뇌|大脑需要休息。|dà nǎo xū yào xiū xi|뇌는 휴식이 필요하다.
5/5|大批|dà pī|대량의;많은|大批游客来到这里。|dà pī yóu kè lái dào zhè li|많은 관광객이 이곳에 왔다.
5/5|大厦|dà shà|빌딩;큰 건물|公司在那座大厦里。|gōng sī zài nà zuò dà shà li|회사는 저 빌딩 안에 있다.
5/5|大事|dà shì|큰일;중대사|结婚是人生大事。|jié hūn shì rén shēng dà shì|결혼은 인생의 큰일이다.
5/5|大象|dà xiàng|코끼리|大象的鼻子很长。|dà xiàng de bí zi hěn cháng|코끼리 코는 길다.
5/5|大型|dà xíng|대형|这是一家大型超市。|zhè shì yī jiā dà xíng chāo shì|이곳은 대형 마트다.
5/5|大爷|dà ye|할아버지;어르신|大爷，您慢走。|dà ye nín màn zǒu|어르신, 살펴 가세요.
5/5|大于|dà yú|~보다 크다|五大于三。|wǔ dà yú sān|5는 3보다 크다.
5/5|大众|dà zhòng|대중|这个品牌很受大众欢迎。|zhè ge pǐn pái hěn shòu dà zhòng huān yíng|이 브랜드는 대중에게 인기가 많다.
5/5|代|dài|대신하다;세대|请代我问好。|qǐng dài wǒ wèn hǎo|나 대신 안부 전해 주세요.
5/5|代表|dài biǎo|대표;대표하다|他代表公司发言。|tā dài biǎo gōng sī fā yán|그는 회사를 대표해 발언한다.
5/5|代替|dài tì|대신하다|没人能代替你。|méi rén néng dài tì nǐ|누구도 너를 대신할 수 없다.
5/5|带动|dài dòng|이끌다;움직이게 하다|旅游带动了经济。|lǚ yóu dài dòng le jīng jì|관광이 경제를 이끌었다.
5/5|待遇|dài yù|대우;처우|这家公司待遇不错。|zhè jiā gōng sī dài yù bù cuò|이 회사는 대우가 괜찮다.
5/5|担任|dān rèn|맡다;담당하다|她担任班长。|tā dān rèn bān zhǎng|그녀는 반장을 맡고 있다.
5/5|单|dān|전표;명세서;홑의|请在这张单上签字。|qǐng zài zhè zhāng dān shang qiān zì|이 전표에 서명해 주세요.
5/5|单独|dān dú|단독으로;혼자|我想单独和你谈谈。|wǒ xiǎng dān dú hé nǐ tán tan|너와 따로 이야기하고 싶다.
5/5|单一|dān yī|단일하다|菜的品种太单一了。|cài de pǐn zhǒng tài dān yī le|요리 종류가 너무 단조롭다.
5/5|单元|dān yuán|단원;(아파트) 라인|今天学第三单元。|jīn tiān xué dì sān dān yuán|오늘은 3단원을 배운다.
5/5|胆小|dǎn xiǎo|겁이 많다|弟弟很胆小。|dì di hěn dǎn xiǎo|남동생은 겁이 많다.
5/5|淡|dàn|싱겁다;옅다|这汤太淡了。|zhè tāng tài dàn le|이 국은 너무 싱겁다.
5/5|当地|dāng dì|현지|我尝了当地小吃。|wǒ cháng le dāng dì xiǎo chī|현지 간식을 맛봤다.
5/5|当年|dāng nián|그해;그 당시|当年他才十八岁。|dāng nián tā cái shí bā suì|그때 그는 겨우 열여덟 살이었다.
5/5|当前|dāng qián|현재;당면한|这是当前的主要问题。|zhè shì dāng qián de zhǔ yào wèn tí|이것이 현재의 주요 문제다.
5/5|当中|dāng zhōng|~중에;한가운데|学生当中他最高。|xué sheng dāng zhōng tā zuì gāo|학생들 중 그가 가장 크다.
5/5|挡|dǎng|막다;가리다|树挡住了阳光。|shù dǎng zhù le yáng guāng|나무가 햇빛을 가렸다.
5/5|当成|dàng chéng|~로 여기다|我把他当成朋友。|wǒ bǎ tā dàng chéng péng you|나는 그를 친구로 여긴다.
5/5|当作|dàng zuò|~로 삼다;여기다|请把这里当作自己家。|qǐng bǎ zhè li dàng zuò zì jǐ jiā|여기를 내 집처럼 여기세요.
5/5|导演|dǎo yǎn|감독;연출하다|这位导演很有名。|zhè wèi dǎo yǎn hěn yǒu míng|이 감독은 유명하다.
5/5|导致|dǎo zhì|초래하다|大雨导致交通堵塞。|dà yǔ dǎo zhì jiāo tōng dǔ sè|폭우로 교통이 막혔다.
5/5|到达|dào dá|도착하다|火车八点到达。|huǒ chē bā diǎn dào dá|기차는 8시에 도착한다.
5/5|到期|dào qī|만기가 되다|护照快到期了。|hù zhào kuài dào qī le|여권이 곧 만료된다.
5/5|道理|dào li|도리;이치|你说得有道理。|nǐ shuō de yǒu dào li|네 말에 일리가 있다.
5/5|灯光|dēng guāng|불빛;조명|这里的灯光很暗。|zhè li de dēng guāng hěn àn|이곳 조명은 어둡다.
5/5|登|dēng|오르다;싣다|我们登上了山顶。|wǒ men dēng shàng le shān dǐng|우리는 산 정상에 올랐다.
5/5|登记|dēng jì|등록하다;기재하다|请在这里登记。|qǐng zài zhè li dēng jì|여기에 등록해 주세요.
5/5|登录|dēng lù|로그인하다|请先登录账号。|qǐng xiān dēng lù zhàng hào|먼저 계정에 로그인하세요.
5/5|等待|děng dài|기다리다|我们耐心等待。|wǒ men nài xīn děng dài|우리는 참을성 있게 기다린다.
5/5|等候|děng hòu|기다리다|请在门外等候。|qǐng zài mén wài děng hòu|문밖에서 기다려 주세요.
5/5|等于|děng yú|~와 같다|二加三等于五。|èr jiā sān děng yú wǔ|2 더하기 3은 5다.
5/5|低头|dī tóu|고개를 숙이다|他低头看手机。|tā dī tóu kàn shǒu jī|그는 고개를 숙여 휴대폰을 본다.
5/5|的确|dí què|확실히;정말|这里的确很美。|zhè li dí què hěn měi|이곳은 정말 아름답다.
5/5|敌人|dí rén|적|我们打败了敌人。|wǒ men dǎ bài le dí rén|우리는 적을 물리쳤다.
5/5|地理|dì lǐ|지리|地理课上我们学看地图。|dì lǐ kè shàng wǒ men xué kàn dì tú|지리 시간에 우리는 지도 보는 법을 배운다.
5/5|地面|dì miàn|지면;바닥|下雨后地面很滑。|xià yǔ hòu dì miàn hěn huá|비 온 뒤 바닥이 미끄럽다.
5/5|地区|dì qū|지역|这个地区很干燥。|zhè ge dì qū hěn gān zào|이 지역은 건조하다.
5/5|地位|dì wèi|지위|他的社会地位很高。|tā de shè huì dì wèi hěn gāo|그의 사회적 지위는 높다.
5/5|地下|dì xià|지하|停车场在地下。|tíng chē chǎng zài dì xià|주차장은 지하에 있다.
5/5|地震|dì zhèn|지진|昨晚发生了地震。|zuó wǎn fā shēng le dì zhèn|어젯밤 지진이 났다.
5/5|递|dì|건네다|请把盐递给我。|qǐng bǎ yán dì gěi wǒ|소금 좀 건네주세요.
5/5|点心|diǎn xin|간식;과자|下午吃点儿点心。|xià wǔ chī diǎnr diǎn xin|오후에 간식을 좀 먹는다.
5/5|点赞|diǎn zàn|좋아요를 누르다|很多人给他点赞。|hěn duō rén gěi tā diǎn zàn|많은 사람이 그에게 좋아요를 눌렀다.
5/5|电池|diàn chí|전지;배터리|手表没电池了。|shǒu biǎo méi diàn chí le|시계 배터리가 다 됐다.
5/5|电动|diàn dòng|전동의;전기의|他骑电动车上班。|tā qí diàn dòng chē shàng bān|그는 전동 스쿠터로 출근한다.
5/5|电器|diàn qì|전기 기구;가전|商店卖家用电器。|shāng diàn mài jiā yòng diàn qì|가게에서 가전제품을 판다.
5/5|电商|diàn shāng|전자상거래|电商发展很快。|diàn shāng fā zhǎn hěn kuài|전자상거래가 빠르게 발전한다.
5/5|电视台|diàn shì tái|방송국|他在电视台工作。|tā zài diàn shì tái gōng zuò|그는 방송국에서 일한다.
5/5|电子版|diàn zǐ bǎn|전자판|请发给我电子版。|qǐng fā gěi wǒ diàn zǐ bǎn|전자 파일을 보내 주세요.
5/5|调研|diào yán|조사 연구하다|我们去农村调研。|wǒ men qù nóng cūn diào yán|우리는 농촌에 조사를 간다.
5/5|定期|dìng qī|정기적이다|要定期检查身体。|yào dìng qī jiǎn chá shēn tǐ|정기적으로 건강검진을 해야 한다.
5/5|丢失|diū shī|잃어버리다|他丢失了护照。|tā diū shī le hù zhào|그는 여권을 잃어버렸다.
5/5|动画|dòng huà|애니메이션|孩子爱看动画片。|hái zi ài kàn dòng huà piàn|아이는 만화영화를 즐겨 본다.
5/5|动人|dòng rén|감동적이다|这个故事很动人。|zhè ge gù shi hěn dòng rén|이 이야기는 감동적이다.
5/5|动手|dòng shǒu|손을 대다;착수하다|大家一起动手吧。|dà jiā yī qǐ dòng shǒu ba|다 같이 시작하자.
5/5|冻|dòng|얼다;얼리다|我快冻死了。|wǒ kuài dòng sǐ le|얼어 죽겠다.
5/5|洞|dòng|구멍;동굴|衣服上有个洞。|yī fu shang yǒu ge dòng|옷에 구멍이 났다.
5/5|豆腐|dòu fu|두부|我喜欢吃豆腐。|wǒ xǐ huan chī dòu fu|나는 두부를 좋아한다.
5/5|豆浆|dòu jiāng|두유;콩국|早上我喝豆浆。|zǎo shang wǒ hē dòu jiāng|아침에 두유를 마신다.
5/5|独立|dú lì|독립하다|她很早就独立了。|tā hěn zǎo jiù dú lì le|그녀는 일찍 독립했다.
5/5|独特|dú tè|독특하다|这里风景很独特。|zhè li fēng jǐng hěn dú tè|이곳 풍경은 독특하다.
5/5|独自|dú zì|혼자서|他独自去旅行。|tā dú zì qù lǚ xíng|그는 혼자 여행 간다.
5/5|读音|dú yīn|독음;발음|这个字有两个读音。|zhè ge zì yǒu liǎng ge dú yīn|이 글자는 두 가지 발음이 있다.
5/5|堵|dǔ|막히다;막다|路上很堵。|lù shang hěn dǔ|길이 많이 막힌다.
5/5|度|dù|보내다;정도|我们在海边度假。|wǒ men zài hǎi biān dù jià|우리는 바닷가에서 휴가를 보낸다.
5/5|短处|duǎn chù|단점|每个人都有短处。|měi ge rén dōu yǒu duǎn chù|누구나 단점이 있다.
5/5|短期|duǎn qī|단기|我参加短期培训。|wǒ cān jiā duǎn qī péi xùn|단기 교육에 참가한다.
5/5|堆|duī|쌓다;무더기|桌上堆满了书。|zhuō shang duī mǎn le shū|책상에 책이 가득 쌓였다.
5/5|队伍|duì wu|대열;부대;팀|队伍排得很长。|duì wu pái de hěn cháng|줄이 길게 늘어섰다.
5/5|对比|duì bǐ|대비하다;비교|对比一下两个价格。|duì bǐ yī xià liǎng ge jià gé|두 가격을 비교해 봐.
5/5|对待|duì dài|대하다;다루다|要认真对待工作。|yào rèn zhēn duì dài gōng zuò|일을 진지하게 대해야 한다.
5/5|对手|duì shǒu|상대;적수|我们的对手很强。|wǒ men de duì shǒu hěn qiáng|우리 상대는 강하다.
5/5|对象|duì xiàng|대상;결혼 상대|他还没有对象。|tā hái méi yǒu duì xiàng|그는 아직 애인이 없다.
5/5|吨|dūn|톤|这车货重五吨。|zhè chē huò zhòng wǔ dūn|이 차의 화물은 5톤이다.
5/5|朵|duǒ|송이;점(꽃·구름)|天上有几朵白云。|tiān shang yǒu jǐ duǒ bái yún|하늘에 흰 구름 몇 점이 있다.
5/5|躲|duǒ|피하다;숨다|他躲在门后。|tā duǒ zài mén hòu|그는 문 뒤에 숨었다.
5/5|儿女|ér nǚ|아들딸;자녀|他们的儿女都工作了。|tā men de ér nǚ dōu gōng zuò le|그들의 자녀는 모두 일한다.
5/5|二手|èr shǒu|중고의|我买了一辆二手车。|wǒ mǎi le yī liàng èr shǒu chē|중고차를 한 대 샀다.
5/5|二维码|èr wéi mǎ|QR코드|请扫二维码。|qǐng sǎo èr wéi mǎ|QR코드를 스캔하세요.
5/5|发表|fā biǎo|발표하다|他发表了一篇文章。|tā fā biǎo le yī piān wén zhāng|그는 글 한 편을 발표했다.
5/5|发布|fā bù|발표하다;게시하다|公司发布了新产品。|gōng sī fā bù le xīn chǎn pǐn|회사가 신제품을 발표했다.
5/5|发达|fā dá|발달하다|这里交通很发达。|zhè li jiāo tōng hěn fā dá|이곳은 교통이 발달했다.
5/5|发挥|fā huī|발휘하다|他发挥得很好。|tā fā huī de hěn hǎo|그는 실력을 잘 발휘했다.
5/5|发明|fā míng|발명하다|造纸术是中国发明的。|zào zhǐ shù shì Zhōng guó fā míng de|제지술은 중국이 발명했다.
5/5|发起|fā qǐ|발의하다;(활동을) 시작하다|他们发起了一个活动。|tā men fā qǐ le yī ge huó dòng|그들은 행사를 발의했다.
5/5|发言|fā yán|발언하다|请大家积极发言。|qǐng dà jiā jī jí fā yán|모두 적극적으로 발언해 주세요.
5/5|发音|fā yīn|발음;발음하다|你的发音很标准。|nǐ de fā yīn hěn biāo zhǔn|네 발음은 정확하다.
5/5|罚|fá|벌하다|他被罚了二百元。|tā bèi fá le èr bǎi yuán|그는 200위안 벌금을 물었다.
5/5|罚款|fá kuǎn|벌금;벌금을 물리다|违章停车要罚款。|wéi zhāng tíng chē yào fá kuǎn|불법 주차는 벌금을 낸다.
5/5|法院|fǎ yuàn|법원|他去法院起诉。|tā qù fǎ yuàn qǐ sù|그는 법원에 소송을 낸다.
5/5|番茄|fān qié|토마토|番茄炒鸡蛋很好吃。|fān qié chǎo jī dàn hěn hǎo chī|토마토 달걀볶음은 맛있다.
5/5|翻|fān|뒤집다;넘기다|请翻到第十页。|qǐng fān dào dì shí yè|10쪽을 펴세요.
5/5|繁荣|fán róng|번영하다|城市越来越繁荣。|chéng shì yuè lái yuè fán róng|도시가 점점 번영한다.
5/5|反|fǎn|반대의;거꾸로|你把衣服穿反了。|nǐ bǎ yī fu chuān fǎn le|너 옷을 뒤집어 입었어.
5/5|反而|fǎn ér|오히려|吃了药反而更疼了。|chī le yào fǎn ér gèng téng le|약을 먹었는데 오히려 더 아프다.
5/5|反复|fǎn fù|반복해서|我反复看了几遍。|wǒ fǎn fù kàn le jǐ biàn|몇 번이고 반복해서 봤다.
5/5|反应|fǎn yìng|반응;반응하다|他反应很快。|tā fǎn yìng hěn kuài|그는 반응이 빠르다.
5/5|反映|fǎn yìng|반영하다;보고하다|这部电影反映了现实。|zhè bù diàn yǐng fǎn yìng le xiàn shí|이 영화는 현실을 반영한다.
5/5|反正|fǎn zhèng|어쨌든|反正我不去。|fǎn zhèng wǒ bù qù|어쨌든 나는 안 가.
5/5|返回|fǎn huí|돌아가다|他明天返回北京。|tā míng tiān fǎn huí Běi jīng|그는 내일 베이징으로 돌아간다.
5/5|范围|fàn wéi|범위|考试范围很大。|kǎo shì fàn wéi hěn dà|시험 범위가 넓다.
5/5|方|fāng|네모지다;쪽|这张桌子是方的。|zhè zhāng zhuō zi shì fāng de|이 탁자는 네모나다.
5/5|方案|fāng àn|방안|我们制定了新方案。|wǒ men zhì dìng le xīn fāng àn|우리는 새 방안을 세웠다.
5/5|防|fáng|막다;방비하다|这种手表能防水。|zhè zhǒng shǒu biǎo néng fáng shuǐ|이런 시계는 방수가 된다.
5/5|防止|fáng zhǐ|방지하다|要防止感冒。|yào fáng zhǐ gǎn mào|감기를 예방해야 한다.
5/5|房屋|fáng wū|가옥;집|大雨冲坏了房屋。|dà yǔ chōng huài le fáng wū|폭우로 집이 망가졌다.
5/5|仿佛|fǎng fú|마치 ~인 듯하다|我仿佛见过他。|wǒ fǎng fú jiàn guò tā|그를 본 적이 있는 것 같다.
5/5|访问|fǎng wèn|방문하다|总统访问中国。|zǒng tǒng fǎng wèn Zhōng guó|대통령이 중국을 방문한다.
5/5|飞行|fēi xíng|비행하다|飞机在高空飞行。|fēi jī zài gāo kōng fēi xíng|비행기가 높은 하늘을 난다.
5/5|飞行员|fēi xíng yuán|조종사|他想当飞行员。|tā xiǎng dāng fēi xíng yuán|그는 조종사가 되고 싶어 한다.
5/5|非洲|fēi zhōu|아프리카|非洲有很多野生动物。|Fēi zhōu yǒu hěn duō yě shēng dòng wù|아프리카에는 야생동물이 많다.
5/5|分别|fēn bié|헤어지다;각각|我们分别十年了。|wǒ men fēn bié shí nián le|우리가 헤어진 지 10년이다.
5/5|分布|fēn bù|분포하다|人口分布不均。|rén kǒu fēn bù bù jūn|인구 분포가 고르지 않다.
5/5|分类|fēn lèi|분류하다|垃圾要分类。|lā jī yào fēn lèi|쓰레기는 분류해야 한다.
5/5|分离|fēn lí|분리하다;헤어지다|他们分离多年了。|tā men fēn lí duō nián le|그들은 여러 해 떨어져 지냈다.
5/5|分配|fēn pèi|분배하다;배정하다|老师分配了任务。|lǎo shī fēn pèi le rèn wu|선생님이 임무를 배정했다.
5/5|分手|fēn shǒu|헤어지다|他们去年分手了。|tā men qù nián fēn shǒu le|그들은 작년에 헤어졌다.
5/5|分析|fēn xī|분석하다|我们分析一下原因。|wǒ men fēn xī yī xià yuán yīn|원인을 분석해 보자.
5/5|分享|fēn xiǎng|함께 나누다|我想和你分享快乐。|wǒ xiǎng hé nǐ fēn xiǎng kuài lè|너와 기쁨을 나누고 싶다.
5/5|纷纷|fēn fēn|잇달아;너도나도|大家纷纷举手。|dà jiā fēn fēn jǔ shǒu|모두 잇달아 손을 든다.
5/5|奋斗|fèn dòu|분투하다|他为理想而奋斗。|tā wèi lǐ xiǎng ér fèn dòu|그는 이상을 위해 분투한다.
5/5|丰富多彩|fēng fù duō cǎi|풍부하고 다채롭다|大学生活丰富多彩。|dà xué sheng huó fēng fù duō cǎi|대학 생활은 다채롭다.
5/5|风格|fēng gé|스타일;풍격|我喜欢这种风格。|wǒ xǐ huan zhè zhǒng fēng gé|나는 이런 스타일을 좋아한다.
5/5|风俗|fēng sú|풍속|各地风俗不同。|gè dì fēng sú bù tóng|지역마다 풍속이 다르다.
5/5|风险|fēng xiǎn|위험;리스크|投资有风险。|tóu zī yǒu fēng xiǎn|투자에는 위험이 있다.
5/5|疯狂|fēng kuáng|미친 듯하다;열광적이다|球迷们很疯狂。|qiú mí men hěn fēng kuáng|축구 팬들이 열광적이다.
5/5|否定|fǒu dìng|부정하다|他否定了我的看法。|tā fǒu dìng le wǒ de kàn fǎ|그는 내 견해를 부정했다.
5/5|否认|fǒu rèn|부인하다|他否认了这件事。|tā fǒu rèn le zhè jiàn shì|그는 이 일을 부인했다.
5/5|扶|fú|부축하다;짚다|我扶老人过马路。|wǒ fú lǎo rén guò mǎ lù|노인을 부축해 길을 건넌다.
5/5|服装|fú zhuāng|복장;의류|她喜欢服装设计。|tā xǐ huan fú zhuāng shè jì|그녀는 의상 디자인을 좋아한다.
5/5|福|fú|복|新年到，福气到。|xīn nián dào fú qi dào|새해가 오고 복이 온다.
5/5|付出|fù chū|바치다;지불하다|他付出了很多努力。|tā fù chū le hěn duō nǔ lì|그는 많은 노력을 기울였다.
5/5|负担|fù dān|부담;부담하다|不要给孩子太大负担。|bù yào gěi hái zi tài dà fù dān|아이에게 큰 부담을 주지 마.
5/5|妇女|fù nǚ|부녀;여성|今天是妇女节。|jīn tiān shì fù nǚ jié|오늘은 여성의 날이다.
5/5|复制|fù zhì|복제하다;복사하다|请复制这个文件。|qǐng fù zhì zhè ge wén jiàn|이 파일을 복사해 주세요.
5/5|副|fù|부(副);벌·쌍|我买了一副手套。|wǒ mǎi le yī fù shǒu tào|장갑 한 켤레를 샀다.
5/5|富|fù|부유하다|他家很富。|tā jiā hěn fù|그의 집은 부유하다.
5/5|富有|fù yǒu|부유하다;풍부하다|他的文章富有感情。|tā de wén zhāng fù yǒu gǎn qíng|그의 글은 감정이 풍부하다.
5/5|改革|gǎi gé|개혁하다|教育需要改革。|jiào yù xū yào gǎi gé|교육은 개혁이 필요하다.
5/5|改进|gǎi jìn|개선하다|我们要改进服务。|wǒ men yào gǎi jìn fú wù|서비스를 개선해야 한다.
5/5|改善|gǎi shàn|개선하다|生活条件改善了。|shēng huó tiáo jiàn gǎi shàn le|생활 여건이 개선되었다.
5/5|改天|gǎi tiān|다른 날|改天我请你吃饭。|gǎi tiān wǒ qǐng nǐ chī fàn|다음에 밥 살게.
5/5|改正|gǎi zhèng|고치다;시정하다|请改正错误。|qǐng gǎi zhèng cuò wù|틀린 것을 고치세요.
5/5|盖|gài|덮다;(건물을) 짓다|请盖上盖子。|qǐng gài shàng gài zi|뚜껑을 덮어 주세요.
5/5|概括|gài kuò|요약하다;개괄하다|请概括这篇文章。|qǐng gài kuò zhè piān wén zhāng|이 글을 요약해 주세요.
5/5|概念|gài niàn|개념|我不懂这个概念。|wǒ bù dǒng zhè ge gài niàn|이 개념을 모르겠다.
5/5|敢于|gǎn yú|용감하게 ~하다|他敢于说真话。|tā gǎn yú shuō zhēn huà|그는 용기 있게 진실을 말한다.
5/5|刚好|gāng hǎo|마침;꼭 알맞게|这件衣服大小刚好。|zhè jiàn yī fu dà xiǎo gāng hǎo|이 옷은 크기가 딱 맞다.
5/5|高大|gāo dà|높고 크다|门前有一棵高大的树。|mén qián yǒu yī kē gāo dà de shù|문 앞에 큰 나무가 있다.
5/5|高档|gāo dàng|고급의|这是一家高档酒店。|zhè shì yī jiā gāo dàng jiǔ diàn|이곳은 고급 호텔이다.
5/5|高度|gāo dù|높이;고도로|飞机的飞行高度很高。|fēi jī de fēi xíng gāo dù hěn gāo|비행기의 비행 고도가 높다.
5/5|高级|gāo jí|고급의|我在上高级汉语班。|wǒ zài shàng gāo jí Hàn yǔ bān|고급 중국어반에 다닌다.
5/5|高科技|gāo kē jì|첨단 기술|这是高科技产品。|zhè shì gāo kē jì chǎn pǐn|이것은 첨단 기술 제품이다.
5/5|高效|gāo xiào|효율이 높다|他的工作很高效。|tā de gōng zuò hěn gāo xiào|그의 일은 효율이 높다.
5/5|搞|gǎo|하다;처리하다|你在搞什么？|nǐ zài gǎo shén me|너 뭐 하는 거야?
5/5|告别|gào bié|작별하다|我向朋友告别。|wǒ xiàng péng you gào bié|친구에게 작별 인사를 한다.
5/5|歌词|gē cí|가사|这首歌的歌词很美。|zhè shǒu gē de gē cí hěn měi|이 노래는 가사가 아름답다.
5/5|歌曲|gē qǔ|노래|我喜欢中文歌曲。|wǒ xǐ huan Zhōng wén gē qǔ|나는 중국어 노래를 좋아한다.
5/5|格外|gé wài|유난히;특별히|今天天气格外好。|jīn tiān tiān qì gé wài hǎo|오늘 날씨는 유난히 좋다.
5/5|隔|gé|사이를 두다;간격을 두다|两家只隔一条马路。|liǎng jiā zhǐ gé yī tiáo mǎ lù|두 집은 길 하나 사이다.
5/5|个别|gè bié|개별의;극소수의|只有个别人迟到。|zhǐ yǒu gè bié rén chí dào|몇몇 사람만 지각했다.
5/5|个人|gè rén|개인|这是我个人的意见。|zhè shì wǒ gè rén de yì jiàn|이것은 내 개인 의견이다.
5/5|个性|gè xìng|개성|她很有个性。|tā hěn yǒu gè xìng|그녀는 개성이 강하다.
5/5|各行各业|gè háng gè yè|모든 업종;각계각층|各行各业都在发展。|gè háng gè yè dōu zài fā zhǎn|모든 업종이 발전하고 있다.
5/5|各自|gè zì|각자|大家各自回家了。|dà jiā gè zì huí jiā le|모두 각자 집에 갔다.
5/5|根|gēn|뿌리;(가늘고 긴 것을 세는) 개|我早饭吃了一根香蕉。|wǒ zǎo fàn chī le yī gēn xiāng jiāo|나는 아침에 바나나를 한 개 먹었다.
5/5|根本|gēn běn|근본;전혀|我根本不知道。|wǒ gēn běn bù zhī dào|나는 전혀 모른다.
5/5|更换|gēng huàn|교체하다;바꾸다|这个零件需要更换。|zhè ge líng jiàn xū yào gēng huàn|이 부품은 교체해야 한다.
5/5|更新|gēng xīn|갱신하다;업데이트하다|请及时更新手机软件。|qǐng jí shí gēng xīn shǒu jī ruǎn jiàn|휴대폰 소프트웨어를 제때 업데이트하세요.
5/5|工程|gōng chéng|공사;공학|这个工程三年才能完成。|zhè ge gōng chéng sān nián cái néng wán chéng|이 공사는 3년은 걸려야 끝난다.
5/5|工程师|gōng chéng shī|엔지니어;기사|他是一位桥梁工程师。|tā shì yī wèi qiáo liáng gōng chéng shī|그는 교량 엔지니어다.
5/5|工具|gōng jù|도구;수단|地铁是很方便的交通工具。|dì tiě shì hěn fāng biàn de jiāo tōng gōng jù|지하철은 아주 편리한 교통수단이다.
5/5|工业|gōng yè|공업|这个城市的工业很发达。|zhè ge chéng shì de gōng yè hěn fā dá|이 도시는 공업이 매우 발달했다.
5/5|工艺|gōng yì|공예;가공 기술|这种传统工艺很有名。|zhè zhǒng chuán tǒng gōng yì hěn yǒu míng|이 전통 공예는 유명하다.
5/5|公布|gōng bù|공표하다;발표하다|学校明天公布考试结果。|xué xiào míng tiān gōng bù kǎo shì jié guǒ|학교는 내일 시험 결과를 발표한다.
5/5|公平|gōng píng|공평하다|这不公平。|zhè bù gōng píng|이건 불공평하다.
5/5|公务员|gōng wù yuán|공무원|她想当公务员。|tā xiǎng dāng gōng wù yuán|그녀는 공무원이 되고 싶어 한다.
5/5|公寓|gōng yù|아파트|我租了一套小公寓。|wǒ zū le yī tào xiǎo gōng yù|나는 작은 아파트 한 채를 세냈다.
5/5|功能|gōng néng|기능|这款手机功能很多。|zhè kuǎn shǒu jī gōng néng hěn duō|이 휴대폰은 기능이 많다.
5/5|恭喜|gōng xǐ|축하하다|恭喜你找到了工作！|gōng xǐ nǐ zhǎo dào le gōng zuò|취직한 거 축하해!
5/5|共享|gòng xiǎng|함께 누리다;공유하다|我常骑共享单车上班。|wǒ cháng qí gòng xiǎng dān chē shàng bān|나는 자주 공유 자전거를 타고 출근한다.
5/5|贡献|gòng xiàn|공헌하다;기여|他为公司做出了贡献。|tā wèi gōng sī zuò chū le gòng xiàn|그는 회사에 기여했다.
5/5|沟通|gōu tōng|소통하다|有问题要及时沟通。|yǒu wèn tí yào jí shí gōu tōng|문제가 있으면 바로바로 소통해야 한다.
5/5|构成|gòu chéng|구성하다;이루다|构成威胁|gòu chéng wēi xié|위협이 되다
5/5|古代|gǔ dài|고대|他喜欢研究古代历史。|tā xǐ huan yán jiū gǔ dài lì shǐ|그는 고대 역사 연구를 좋아한다.
5/5|古老|gǔ lǎo|오래되다|古老的城市|gǔ lǎo de chéng shì|오래된 도시
5/5|鼓|gǔ|북;북돋우다|他会打鼓。|tā huì dǎ gǔ|그는 북을 칠 줄 안다.
5/5|鼓掌|gǔ zhǎng|박수 치다|大家鼓掌欢迎。|dà jiā gǔ zhǎng huān yíng|모두 박수로 환영한다.
5/5|固定|gù dìng|고정되다;고정하다|我们每周固定时间见面。|wǒ men měi zhōu gù dìng shí jiān jiàn miàn|우리는 매주 정해진 시간에 만난다.
5/5|故乡|gù xiāng|고향|我想念故乡。|wǒ xiǎng niàn gù xiāng|나는 고향이 그립다.
5/5|挂号|guà hào|접수하다;(병원에) 예약 등록하다|先去挂号。|xiān qù guà hào|먼저 접수하러 가라.
5/5|怪|guài|이상하다;탓하다|别怪我。|bié guài wǒ|나를 탓하지 마.
5/5|关闭|guān bì|닫다;폐쇄하다|商店关闭了。|shāng diàn guān bì le|상점이 문을 닫았다.
5/5|观察|guān chá|관찰하다|仔细观察|zǐ xì guān chá|자세히 관찰하다
5/5|观点|guān diǎn|관점;견해|我同意你的观点。|wǒ tóng yì nǐ de guān diǎn|네 견해에 동의한다.
5/5|观念|guān niàn|관념;생각|传统观念正在改变。|chuán tǒng guān niàn zhèng zài gǎi biàn|전통 관념이 변하고 있다.
5/5|冠军|guàn jūn|우승;우승자|中国队获得了冠军。|Zhōng guó duì huò dé le guàn jūn|중국 팀이 우승했다.
5/5|光临|guāng lín|왕림하다;방문하다|欢迎光临。|huān yíng guāng lín|어서 오세요.
5/5|光明|guāng míng|광명;밝다|前途光明。|qián tú guāng míng|앞날이 밝다.
5/5|光线|guāng xiàn|광선;빛|光线太暗。|guāng xiàn tài àn|빛이 너무 어둡다.
5/5|广|guǎng|넓다|他的知识面很广。|tā de zhī shi miàn hěn guǎng|그는 아는 분야가 넓다.
5/5|广场|guǎng chǎng|광장|很多人在广场上跳舞。|hěn duō rén zài guǎng chǎng shang tiào wǔ|많은 사람이 광장에서 춤을 춘다.
5/5|广大|guǎng dà|광대하다;많다|这个节目受到广大观众欢迎。|zhè ge jié mù shòu dào guǎng dà guān zhòng huān yíng|이 프로그램은 많은 시청자에게 사랑받는다.
5/5|广泛|guǎng fàn|광범위하다|兴趣广泛。|xìng qù guǎng fàn|취미가 다양하다.
5/5|规律|guī lǜ|규칙;법칙;규칙적이다|生活很规律。|shēng huó hěn guī lǜ|생활이 규칙적이다.
5/5|规模|guī mó|규모|公司的规模越来越大。|gōng sī de guī mó yuè lái yuè dà|회사 규모가 점점 커진다.
5/5|规则|guī zé|규칙|每个人都要遵守规则。|měi ge rén dōu yào zūn shǒu guī zé|누구나 규칙을 지켜야 한다.
5/5|柜子|guì zi|장;수납장|衣服在柜子里。|yī fu zài guì zi li|옷은 장 안에 있다.
5/5|贵姓|guì xìng|성씨(높임말)|请问您贵姓？|qǐng wèn nín guì xìng|실례지만 성함이 어떻게 되세요?
5/5|滚|gǔn|구르다;끓다;꺼지다|球滚远了。|qiú gǔn yuǎn le|공이 멀리 굴러갔다.
5/5|锅|guō|냄비;솥|锅里正煮着汤。|guō li zhèng zhǔ zhe tāng|냄비에 국이 끓고 있다.
5/5|国画|guó huà|중국화|他会画国画。|tā huì huà guó huà|그는 중국화를 그릴 줄 안다.
5/5|国庆|guó qìng|국경절|国庆放假。|guó qìng fàng jià|국경절에 쉰다.
5/5|果然|guǒ rán|과연;역시|果然下雨了。|guǒ rán xià yǔ le|역시 비가 왔다.
5/5|果实|guǒ shí|과실;성과|我们要珍惜劳动果实。|wǒ men yào zhēn xī láo dòng guǒ shí|우리는 노동의 결실을 소중히 여겨야 한다.
5/5|过度|guò dù|과도하다|过度疲劳对身体不好。|guò dù pí láo duì shēn tǐ bù hǎo|과로는 몸에 좋지 않다.
5/5|过分|guò fèn|지나치다|你太过分了！|nǐ tài guò fèn le|너 너무 지나쳐!
5/5|过期|guò qī|기한이 지나다|牛奶过期了。|niú nǎi guò qī le|우유 유통기한이 지났다.
5/5|过于|guò yú|지나치게|别过于担心。|bié guò yú dān xīn|지나치게 걱정하지 마.
5/5|哈|hā|하하(웃음소리)|他哈哈大笑。|tā hā hā dà xiào|그는 하하 크게 웃었다.
5/5|海关|hǎi guān|세관|我们顺利通过了海关。|wǒ men shùn lì tōng guò le hǎi guān|우리는 순조롭게 세관을 통과했다.
5/5|海外|hǎi wài|해외|他打算去海外留学。|tā dǎ suàn qù hǎi wài liú xué|그는 해외 유학을 갈 계획이다.
5/5|海鲜|hǎi xiān|해산물|我爱吃海鲜。|wǒ ài chī hǎi xiān|나는 해산물을 좋아한다.
5/5|含|hán|머금다;함유하다|她含着眼泪说再见。|tā hán zhe yǎn lèi shuō zài jiàn|그녀는 눈물을 머금고 작별 인사를 했다.
5/5|含量|hán liàng|함량|糖含量很高。|táng hán liàng hěn gāo|당 함량이 높다.
5/5|含有|hán yǒu|함유하다|水果含有很多水分。|shuǐ guǒ hán yǒu hěn duō shuǐ fèn|과일은 수분이 많이 들어 있다.
5/5|汗水|hàn shuǐ|땀|他脸上流下了汗水。|tā liǎn shàng liú xià le hàn shuǐ|그의 얼굴에 땀이 흘러내렸다.
5/5|行业|háng yè|업종;업계|她在服务行业工作。|tā zài fú wù háng yè gōng zuò|그녀는 서비스업에서 일한다.
5/5|好评|hǎo píng|호평|这部电影得到了好评。|zhè bù diàn yǐng dé dào le hǎo píng|이 영화는 호평을 받았다.
5/5|好运|hǎo yùn|행운|祝你好运！|zhù nǐ hǎo yùn|행운을 빌어!
5/5|好转|hǎo zhuǎn|호전되다|病情好转了。|bìng qíng hǎo zhuǎn le|병세가 호전되었다.
5/5|好奇|hào qí|호기심이 많다;궁금하다|孩子对什么都很好奇。|hái zi duì shén me dōu hěn hào qí|아이는 뭐든지 궁금해한다.
5/5|合|hé|합치다;맞다|请大家把书合上。|qǐng dà jiā bǎ shū hé shàng|여러분, 책을 덮으세요.
5/5|合法|hé fǎ|합법적이다|这是他的合法收入。|zhè shì tā de hé fǎ shōu rù|이것은 그의 합법적인 수입이다.
5/5|合理|hé lǐ|합리적이다|价格合理。|jià gé hé lǐ|가격이 합리적이다.
5/5|合同|hé tong|계약;계약서|明天我们去签合同。|míng tiān wǒ men qù qiān hé tong|내일 우리는 계약하러 간다.
5/5|合影|hé yǐng|단체 사진;함께 사진 찍다|我们合影吧。|wǒ men hé yǐng ba|우리 함께 사진 찍자.
5/5|合作|hé zuò|협력하다|合作愉快！|hé zuò yú kuài|즐겁게 협력합시다!
5/5|河流|hé liú|하천;강|这条河流很长。|zhè tiáo hé liú hěn cháng|이 강은 길다.
5/5|盒饭|hé fàn|도시락|中午吃盒饭。|zhōng wǔ chī hé fàn|점심에 도시락을 먹는다.
5/5|黑|hēi|검다;어둡다|天黑了。|tiān hēi le|날이 어두워졌다.
5/5|红|hóng|붉다;빨갛다|脸红了。|liǎn hóng le|얼굴이 빨개졌다.
5/5|猴子|hóu zi|원숭이|猴子爱吃香蕉。|hóu zi ài chī xiāng jiāo|원숭이는 바나나를 좋아한다.
5/5|后果|hòu guǒ|(나쁜) 결과|后果很严重。|hòu guǒ hěn yán zhòng|결과가 심각하다.
5/5|厚度|hòu dù|두께|请量一下这本书的厚度。|qǐng liáng yī xià zhè běn shū de hòu dù|이 책의 두께를 재 보세요.
5/5|呼吸|hū xī|호흡하다;숨 쉬다|请慢慢呼吸。|qǐng màn màn hū xī|천천히 숨을 쉬세요.
5/5|忽视|hū shì|소홀히 하다;무시하다|不能忽视健康。|bù néng hū shì jiàn kāng|건강을 소홀히 해선 안 된다.
5/5|胡同|hú tòng|골목|我喜欢逛北京的胡同。|wǒ xǐ huan guàng Běi jīng de hú tòng|나는 베이징 골목 구경을 좋아한다.
5/5|湖|hú|호수|湖水很清。|hú shuǐ hěn qīng|호수 물이 맑다.
5/5|蝴蝶|hú dié|나비|蝴蝶飞走了。|hú dié fēi zǒu le|나비가 날아갔다.
5/5|互动|hù dòng|상호 작용하다;소통하다|课上师生互动很多。|kè shàng shī shēng hù dòng hěn duō|수업에서 교사와 학생의 소통이 많다.
5/5|户外|hù wài|야외|周末我们去户外运动。|zhōu mò wǒ men qù hù wài yùn dòng|주말에 우리는 야외 운동을 하러 간다.
5/5|花费|huā fèi|쓰다;비용|学汉语要花费很多时间。|xué Hàn yǔ yào huā fèi hěn duō shí jiān|중국어를 배우려면 많은 시간이 든다.
5/5|划|huá|(배를) 젓다;긋다|我们去划船。|wǒ men qù huá chuán|우리 뱃놀이 가자.
5/5|滑|huá|미끄럽다|路很滑。|lù hěn huá|길이 미끄럽다.
5/5|化|huà|녹다;변화하다;~화하다|雪化了。|xuě huà le|눈이 녹았다.
5/5|化学|huà xué|화학|我学化学。|wǒ xué huà xué|나는 화학을 공부한다.
5/5|画面|huà miàn|화면;장면|画面很美。|huà miàn hěn měi|화면이 아름답다.
5/5|话费|huà fèi|통화료|我刚交了手机话费。|wǒ gāng jiāo le shǒu jī huà fèi|나는 방금 휴대폰 요금을 냈다.
5/5|话题|huà tí|화제;주제|换个话题。|huàn ge huà tí|화제를 바꾸자.
5/5|环节|huán jié|부분;단계|重要环节|zhòng yào huán jié|중요한 단계
5/5|缓解|huǎn jiě|완화하다|听音乐可以缓解压力。|tīng yīn yuè kě yǐ huǎn jiě yā lì|음악을 들으면 스트레스를 풀 수 있다.
5/5|缓慢|huǎn màn|느리다|发展缓慢。|fā zhǎn huǎn màn|발전이 느리다.
5/5|黄瓜|huáng guā|오이|这根黄瓜又脆又新鲜。|zhè gēn huáng guā yòu cuì yòu xīn xiān|이 오이는 아삭하고 싱싱하다.
5/5|黄金|huáng jīn|황금;금|黄金价格很高。|huáng jīn jià gé hěn gāo|금값이 비싸다.
5/5|灰|huī|재;먼지;회색의|桌上有灰。|zhuō shang yǒu huī|책상에 먼지가 있다.
5/5|灰色|huī sè|회색|今天的天空是灰色的。|jīn tiān de tiān kōng shì huī sè de|오늘 하늘은 회색이다.
5/5|挥|huī|휘두르다;흔들다|他向我挥手。|tā xiàng wǒ huī shǒu|그가 나에게 손을 흔든다.
5/5|恢复|huī fù|회복하다|身体恢复了。|shēn tǐ huī fù le|몸이 회복되었다.
5/5|回收|huí shōu|회수하다;재활용하다|这家店回收旧电脑。|zhè jiā diàn huí shōu jiù diàn nǎo|이 가게는 중고 컴퓨터를 수거한다.
5/5|汇率|huì lǜ|환율|今天汇率多少？|jīn tiān huì lǜ duō shǎo|오늘 환율이 얼마예요?
5/5|婚礼|hūn lǐ|결혼식|参加婚礼|cān jiā hūn lǐ|결혼식에 참석하다
5/5|火锅|huǒ guō|훠궈;신선로 요리|我们去吃火锅。|wǒ men qù chī huǒ guō|우리 훠궈 먹으러 가자.
5/5|伙|huǒ|무리;패(를 세는 말)|门口来了一伙人。|mén kǒu lái le yī huǒ rén|입구에 한 무리의 사람이 왔다.
5/5|伙伴|huǒ bàn|동료;파트너|他是我们的合作伙伴。|tā shì wǒ men de hé zuò huǒ bàn|그는 우리의 협력 파트너다.
5/5|或是|huò shì|혹은;또는|坐车或是走路都行。|zuò chē huò shì zǒu lù dōu xíng|차를 타든 걷든 다 된다.
5/5|或许|huò xǔ|어쩌면;아마|他或许不来。|tā huò xǔ bù lái|그는 아마 안 올 것이다.
5/5|货物|huò wù|화물;상품|这些货物明天运走。|zhè xiē huò wù míng tiān yùn zǒu|이 화물들은 내일 실어 간다.
5/5|机构|jī gòu|기관;기구|他在政府机构工作。|tā zài zhèng fǔ jī gòu gōng zuò|그는 정부 기관에서 일한다.
5/5|机器|jī qì|기계|机器坏了。|jī qì huài le|기계가 고장 났다.
5/5|机器人|jī qì rén|로봇|机器人会说话。|jī qì rén huì shuō huà|로봇은 말을 할 수 있다.
5/5|肌肉|jī ròu|근육|跑步可以锻炼肌肉。|pǎo bù kě yǐ duàn liàn jī ròu|달리기로 근육을 단련할 수 있다.
5/5|激烈|jī liè|격렬하다;치열하다|竞争很激烈。|jìng zhēng hěn jī liè|경쟁이 치열하다.
5/5|及|jí|및;이르다|老师及学生|lǎo shī jí xué sheng|교사 및 학생
5/5|及格|jí gé|합격하다|考试及格了。|kǎo shì jí gé le|시험에 합격했다.
5/5|级|jí|등급;학년|他比我高一级。|tā bǐ wǒ gāo yī jí|그는 나보다 한 학년 위다.
5/5|极其|jí qí|지극히;몹시|极其重要|jí qí zhòng yào|지극히 중요하다
5/5|即将|jí jiāng|곧 ~하려 하다|比赛即将开始。|bǐ sài jí jiāng kāi shǐ|경기가 곧 시작된다.
5/5|急忙|jí máng|급히;서둘러|他急忙走了。|tā jí máng zǒu le|그는 급히 갔다.
5/5|急需|jí xū|급히 필요로 하다|灾区急需我们的帮助。|zāi qū jí xū wǒ men de bāng zhù|재해 지역은 우리의 도움이 급히 필요하다.
5/5|急诊|jí zhěn|응급 진료|他半夜去医院看急诊。|tā bàn yè qù yī yuàn kàn jí zhěn|그는 한밤중에 병원 응급실에 갔다.
5/5|疾病|jí bìng|질병|运动可以预防疾病。|yùn dòng kě yǐ yù fáng jí bìng|운동은 질병을 예방할 수 있다.
5/5|集|jí|모으다;(작품의) 편;회|这部剧有十集。|zhè bù jù yǒu shí jí|이 드라마는 10부작이다.
5/5|集合|jí hé|집합하다;모이다|八点在门口集合。|bā diǎn zài mén kǒu jí hé|8시에 입구에서 모인다.
5/5|集体|jí tǐ|집단;단체|我喜欢参加集体活动。|wǒ xǐ huan cān jiā jí tǐ huó dòng|나는 단체 활동에 참가하는 것을 좋아한다.
5/5|集中|jí zhōng|집중하다|上课要集中注意力。|shàng kè yào jí zhōng zhù yì lì|수업할 때는 집중해야 한다.
5/5|挤|jǐ|붐비다;밀다;짜다|车上很挤。|chē shang hěn jǐ|차 안이 붐빈다.
5/5|计算|jì suàn|계산하다|计算价格|jì suàn jià gé|가격을 계산하다
5/5|计算机|jì suàn jī|컴퓨터;계산기|他学计算机。|tā xué jì suàn jī|그는 컴퓨터를 전공한다.
5/5|记录|jì lù|기록하다;기록|请记录一下时间。|qǐng jì lù yī xià shí jiān|시간을 기록해 주세요.
5/5|记忆|jì yì|기억|那是一段美好的记忆。|nà shì yī duàn měi hǎo de jì yì|그것은 아름다운 기억이다.
5/5|记载|jì zǎi|기재하다;기록|书上有记载。|shū shang yǒu jì zǎi|책에 기록이 있다.
5/5|纪录|jì lù|(최고) 기록|他打破了世界纪录。|tā dǎ pò le shì jiè jì lù|그는 세계 기록을 깼다.
5/5|纪录片|jì lù piàn|다큐멘터리|我爱看纪录片。|wǒ ài kàn jì lù piàn|나는 다큐멘터리를 즐겨 본다.
5/5|纪念|jì niàn|기념하다;기념|我们拍张照片留个纪念。|wǒ men pāi zhāng zhào piàn liú ge jì niàn|우리 기념으로 사진 한 장 찍자.
5/5|纪念日|jì niàn rì|기념일|今天是我们的结婚纪念日。|jīn tiān shì wǒ men de jié hūn jì niàn rì|오늘은 우리의 결혼기념일이다.
5/5|技能|jì néng|기능;기술|他想学习新技能。|tā xiǎng xué xí xīn jì néng|그는 새 기술을 배우고 싶어 한다.
5/5|季度|jì dù|분기|第一季度的收入增加了。|dì yī jì dù de shōu rù zēng jiā le|1분기 수입이 늘었다.
5/5|加工|jiā gōng|가공하다|这家工厂加工食品。|zhè jiā gōng chǎng jiā gōng shí pǐn|이 공장은 식품을 가공한다.
5/5|加热|jiā rè|가열하다;데우다|把菜加热一下。|bǎ cài jiā rè yī xià|음식을 좀 데워라.
5/5|加深|jiā shēn|깊게 하다;깊어지다|交流可以加深了解。|jiāo liú kě yǐ jiā shēn liǎo jiě|교류는 이해를 깊게 할 수 있다.
5/5|加速|jiā sù|가속하다|汽车加速了。|qì chē jiā sù le|차가 속도를 냈다.
5/5|家电|jiā diàn|가전제품|这家商店卖家电。|zhè jiā shāng diàn mài jiā diàn|이 상점은 가전제품을 판다.
5/5|家务|jiā wù|집안일|我帮妈妈做家务。|wǒ bāng mā ma zuò jiā wù|나는 엄마의 집안일을 돕는다.
5/5|嘉宾|jiā bīn|귀빈;게스트|今天的嘉宾是他。|jīn tiān de jiā bīn shì tā|오늘의 게스트는 바로 그 사람이다.
5/5|甲|jiǎ|갑;첫째|合同有甲方和乙方。|hé tong yǒu jiǎ fāng hé yǐ fāng|계약서에는 갑과 을이 있다.
5/5|假如|jiǎ rú|만약|假如下雨就不去。|jiǎ rú xià yǔ jiù bù qù|만약 비가 오면 가지 않는다.
5/5|价值|jià zhí|가치|这本书很有参考价值。|zhè běn shū hěn yǒu cān kǎo jià zhí|이 책은 참고할 가치가 크다.
5/5|驾驶|jià shǐ|운전하다;조종하다|开车要注意安全驾驶。|kāi chē yào zhù yì ān quán jià shǐ|차를 몰 때는 안전 운전에 주의해야 한다.
5/5|驾照|jià zhào|운전면허증|我拿到驾照了。|wǒ ná dào jià zhào le|나는 면허를 땄다.
5/5|架|jià|선반;(비행기·기계를 세는) 대|天上有一架飞机。|tiān shang yǒu yī jià fēi jī|하늘에 비행기 한 대가 있다.
5/5|坚强|jiān qiáng|굳세다;강인하다|她很坚强。|tā hěn jiān qiáng|그녀는 강인하다.
5/5|艰苦|jiān kǔ|고생스럽다;어렵고 힘들다|生活很艰苦。|shēng huó hěn jiān kǔ|생활이 고생스럽다.
5/5|捡|jiǎn|줍다|我在路上捡到一个钱包。|wǒ zài lù shang jiǎn dào yī ge qián bāo|나는 길에서 지갑을 하나 주웠다.
5/5|减肥|jiǎn féi|다이어트하다;살을 빼다|我在减肥。|wǒ zài jiǎn féi|나는 다이어트 중이다.
5/5|剪|jiǎn|(가위로) 자르다|我下午去剪头发。|wǒ xià wǔ qù jiǎn tóu fa|나는 오후에 머리를 자르러 간다.
5/5|剪刀|jiǎn dāo|가위|借我剪刀。|jiè wǒ jiǎn dāo|가위 좀 빌려줘.
5/5|简历|jiǎn lì|이력서|我给公司投了简历。|wǒ gěi gōng sī tóu le jiǎn lì|나는 회사에 이력서를 냈다.
5/5|简直|jiǎn zhí|그야말로;정말|简直太好了！|jiǎn zhí tài hǎo le|정말 너무 좋다!
5/5|建|jiàn|짓다;세우다|他们在建房子。|tā men zài jiàn fáng zi|그들은 집을 짓고 있다.
5/5|建立|jiàn lì|세우다;맺다|两国建立了友好关系。|liǎng guó jiàn lì le yǒu hǎo guān xi|두 나라는 우호 관계를 맺었다.
5/5|建设|jiàn shè|건설하다|大家一起建设国家。|dà jiā yī qǐ jiàn shè guó jiā|모두 함께 나라를 건설한다.
5/5|建造|jiàn zào|짓다;건조하다|这里要建造一座大桥。|zhè li yào jiàn zào yī zuò dà qiáo|여기에 큰 다리를 지을 것이다.
5/5|建筑|jiàn zhù|건축물;건축하다|我喜欢看古代建筑。|wǒ xǐ huan kàn gǔ dài jiàn zhù|나는 고대 건축물 구경을 좋아한다.
5/5|渐渐|jiàn jiàn|점점|天气渐渐暖了。|tiān qì jiàn jiàn nuǎn le|날씨가 점점 따뜻해졌다.
5/5|键|jiàn|(키보드의) 키|输入后请按回车键。|shū rù hòu qǐng àn huí chē jiàn|입력한 뒤 엔터 키를 누르세요.
5/5|键盘|jiàn pán|키보드;건반|键盘坏了。|jiàn pán huài le|키보드가 고장 났다.
5/5|将近|jiāng jìn|거의;~에 가깝다|来的人将近一百个。|lái de rén jiāng jìn yī bǎi ge|온 사람이 거의 백 명이다.
5/5|讲话|jiǎng huà|말하다;연설|现在请校长讲话。|xiàn zài qǐng xiào zhǎng jiǎng huà|이제 교장 선생님께서 말씀하시겠습니다.
5/5|讲究|jiǎng jiu|중시하다;신경 쓰다|他很讲究卫生。|tā hěn jiǎng jiu wèi shēng|그는 위생에 신경을 쓴다.
5/5|讲述|jiǎng shù|이야기하다;서술하다|老人讲述了过去的故事。|lǎo rén jiǎng shù le guò qù de gù shi|노인은 지난 이야기를 들려주었다.
5/5|讲座|jiǎng zuò|강좌;특강|下午我去听讲座。|xià wǔ wǒ qù tīng jiǎng zuò|오후에 나는 특강을 들으러 간다.
5/5|奖励|jiǎng lì|장려하다;상을 주다|奖励学生|jiǎng lì xué sheng|학생에게 상을 주다
5/5|降水|jiàng shuǐ|강수|今年降水很多。|jīn nián jiàng shuǐ hěn duō|올해는 강수가 많다.
5/5|交换|jiāo huàn|교환하다|交换意见|jiāo huàn yì jiàn|의견을 교환하다
5/5|交往|jiāo wǎng|교제하다;왕래하다|他们在交往。|tā men zài jiāo wǎng|그들은 사귀고 있다.
5/5|交易|jiāo yì|거래;교역하다|双方顺利完成了交易。|shuāng fāng shùn lì wán chéng le jiāo yì|양측은 순조롭게 거래를 마쳤다.
5/5|浇|jiāo|(물을) 뿌리다;주다|她每天给花浇水。|tā měi tiān gěi huā jiāo shuǐ|그녀는 매일 꽃에 물을 준다.
5/5|角度|jiǎo dù|각도;관점|我们换个角度想想吧。|wǒ men huàn ge jiǎo dù xiǎng xiang ba|우리 관점을 바꿔 생각해 봐요.
5/5|脚步|jiǎo bù|발걸음|天黑了，他加快了脚步。|tiān hēi le tā jiā kuài le jiǎo bù|날이 어두워지자 그는 발걸음을 재촉했다.
5/5|较|jiào|비교적|成绩较好。|chéng jì jiào hǎo|성적이 비교적 좋다.
5/5|教材|jiào cái|교재|这本汉语教材很好。|zhè běn Hàn yǔ jiào cái hěn hǎo|이 중국어 교재는 아주 좋다.
5/5|阶段|jiē duàn|단계|现阶段的任务很重。|xiàn jiē duàn de rèn wu hěn zhòng|현 단계의 임무는 막중하다.
5/5|接触|jiē chù|접촉하다;접하다|大学生应该多接触社会。|dà xué sheng yīng gāi duō jiē chù shè huì|대학생은 사회를 많이 접해야 한다.
5/5|接待|jiē dài|접대하다;응대하다|经理在接待客人。|jīng lǐ zài jiē dài kè rén|매니저가 손님을 응대하고 있다.
5/5|接近|jiē jìn|접근하다;가까이하다|我们越来越接近目标了。|wǒ men yuè lái yuè jiē jìn mù biāo le|우리는 목표에 점점 가까워지고 있다.
5/5|接收|jiē shōu|받다;수신하다|我的电脑接收不到邮件。|wǒ de diàn nǎo jiē shōu bù dào yóu jiàn|내 컴퓨터는 메일을 받지 못한다.
5/5|节省|jié shěng|절약하다|坐飞机可以节省时间。|zuò fēi jī kě yǐ jié shěng shí jiān|비행기를 타면 시간을 절약할 수 있다.
5/5|结|jié|맺다;묶다|他们结为夫妻。|tā men jié wéi fū qī|그들은 부부의 연을 맺었다.
5/5|结构|jié gòu|구조|这篇文章结构很清楚。|zhè piān wén zhāng jié gòu hěn qīng chu|이 글은 구조가 아주 분명하다.
5/5|结合|jié hé|결합하다|学习要结合实践。|xué xí yào jié hé shí jiàn|공부는 실천과 결합해야 한다.
5/5|结论|jié lùn|결론|现在还不能得出结论。|xiàn zài hái bù néng dé chū jié lùn|아직은 결론을 내릴 수 없다.
5/5|届|jiè|회;기(를 세는 말)|第一届大会在北京举行。|dì yī jiè dà huì zài Běi jīng jǔ xíng|제1회 대회는 베이징에서 열린다.
5/5|今日|jīn rì|오늘|这是本店的今日特价。|zhè shì běn diàn de jīn rì tè jià|이것은 저희 가게의 오늘의 특가입니다.
5/5|尽快|jǐn kuài|되도록 빨리|请尽快回复。|qǐng jǐn kuài huí fù|빨리 답장해 주세요.
5/5|尽量|jǐn liàng|가능한 한|我尽量早点来。|wǒ jǐn liàng zǎo diǎn lái|가능한 한 일찍 올게.
5/5|紧|jǐn|팽팽하다;꽉 끼다|这件衣服太紧了！|zhè jiàn yī fu tài jǐn le|이 옷은 너무 낀다!
5/5|紧急|jǐn jí|긴급하다|遇到紧急情况要冷静。|yù dào jǐn jí qíng kuàng yào lěng jìng|긴급 상황에서는 침착해야 한다.
5/5|紧密|jǐn mì|긴밀하다|联系紧密。|lián xì jǐn mì|연계가 긴밀하다.
5/5|谨慎|jǐn shèn|신중하다|说话要谨慎。|shuō huà yào jǐn shèn|말은 신중해야 한다.
5/5|尽力|jìn lì|힘을 다하다|我会尽力的。|wǒ huì jìn lì de|최선을 다할게.
5/5|进步|jìn bù|진보하다;발전하다|你进步很大。|nǐ jìn bù hěn dà|너는 많이 늘었다.
5/5|进口|jìn kǒu|수입하다;입구|超市里有很多进口水果。|chāo shì li yǒu hěn duō jìn kǒu shuǐ guǒ|마트에는 수입 과일이 많다.
5/5|进一步|jìn yī bù|한층 더;더 나아가|这个问题要进一步研究。|zhè ge wèn tí yào jìn yī bù yán jiū|이 문제는 더 연구해야 한다.
5/5|近代|jìn dài|근대|他在研究中国近代史。|tā zài yán jiū Zhōng guó jìn dài shǐ|그는 중국 근대사를 연구하고 있다.
5/5|近年来|jìn nián lái|최근 몇 년간|近年来变化很大。|jìn nián lái biàn huà hěn dà|최근 몇 년간 변화가 크다.
5/5|近期|jìn qī|가까운 시기;최근|近期没有计划。|jìn qī méi yǒu jì huà|당분간 계획이 없다.
5/5|近日|jìn rì|최근;근래|近日天气很冷。|jìn rì tiān qì hěn lěng|최근 날씨가 춥다.
5/5|经典|jīng diǎn|고전;전형적이다|这是一部经典电影。|zhè shì yī bù jīng diǎn diàn yǐng|이것은 고전 영화다.
5/5|经营|jīng yíng|경영하다|他父母经营一家饭店。|tā fù mǔ jīng yíng yī jiā fàn diàn|그의 부모님은 식당을 경영한다.
5/5|惊喜|jīng xǐ|놀랍고 기쁘다;서프라이즈|给你一个惊喜。|gěi nǐ yī ge jīng xǐ|너에게 깜짝 선물을 줄게.
5/5|精神|jīng shén|정신|我们要学习他的精神。|wǒ men yào xué xí tā de jīng shén|우리는 그의 정신을 배워야 한다.
5/5|静|jìng|조용하다|请静一静。|qǐng jìng yī jìng|조용히 해 주세요.
5/5|久远|jiǔ yuǎn|아주 오래되다|年代久远。|nián dài jiǔ yuǎn|연대가 오래되다.
5/5|酒吧|jiǔ bā|술집;바|我们晚上去酒吧喝酒。|wǒ men wǎn shang qù jiǔ bā hē jiǔ|우리는 저녁에 바에 가서 술을 마신다.
5/5|救|jiù|구하다|医生救了他。|yī shēng jiù le tā|의사가 그를 구했다.
5/5|救护车|jiù hù chē|구급차|快叫救护车！|kuài jiào jiù hù chē|빨리 구급차를 불러!
5/5|就业|jiù yè|취업하다|就业很难。|jiù yè hěn nán|취업이 어렵다.
5/5|居民|jū mín|주민|小区居民都很热情。|xiǎo qū jū mín dōu hěn rè qíng|단지 주민들은 모두 친절하다.
5/5|居然|jū rán|뜻밖에|他居然忘了。|tā jū rán wàng le|그가 뜻밖에도 잊었다.
5/5|居住|jū zhù|거주하다|他居住在北京。|tā jū zhù zài Běi jīng|그는 베이징에 거주한다.
5/5|橘子|jú zi|귤|橘子很甜。|jú zi hěn tián|귤이 달다.
5/5|巨大|jù dà|거대하다|变化巨大。|biàn huà jù dà|변화가 거대하다.
5/5|具备|jù bèi|갖추다|他具备工作的条件。|tā jù bèi gōng zuò de tiáo jiàn|그는 일할 조건을 갖추었다.
5/5|具体|jù tǐ|구체적이다|你有具体的计划吗？|nǐ yǒu jù tǐ de jì huà ma|너 구체적인 계획이 있니?
5/5|具有|jù yǒu|지니다;가지다|具有重要意义。|jù yǒu zhòng yào yì yì|중요한 의미를 지닌다.
5/5|剧场|jù chǎng|극장|剧场里坐满了观众。|jù chǎng li zuò mǎn le guān zhòng|극장 안이 관객으로 꽉 찼다.
5/5|据|jù|~에 따르면|据我所知，他还没走。|jù wǒ suǒ zhī tā hái méi zǒu|내가 알기로 그는 아직 안 갔다.
5/5|据说|jù shuō|듣자 하니;~라고 한다|据说他走了。|jù shuō tā zǒu le|그가 갔다고 한다.
5/5|距|jù|~로부터 떨어지다|那件事距今一百年了。|nà jiàn shì jù jīn yī bǎi nián le|그 일은 지금으로부터 100년 전이다.
5/5|捐|juān|기부하다|他给学校捐了很多钱。|tā gěi xué xiào juān le hěn duō qián|그는 학교에 많은 돈을 기부했다.
5/5|决赛|jué sài|결승전|我们队进入了决赛。|wǒ men duì jìn rù le jué sài|우리 팀이 결승에 진출했다.
5/5|决心|jué xīn|결심|他下决心好好学习。|tā xià jué xīn hǎo hǎo xué xí|그는 열심히 공부하기로 결심했다.
5/5|角色|jué sè|배역;역할|她在电影里扮演什么角色？|tā zài diàn yǐng li bàn yǎn shén me jué sè|그녀는 영화에서 무슨 배역을 맡았어?
5/5|绝对|jué duì|절대적이다;절대로|我绝对不去。|wǒ jué duì bù qù|나는 절대 안 간다.
5/5|开发|kāi fā|개발하다|公司在开发新产品。|gōng sī zài kāi fā xīn chǎn pǐn|회사는 신제품을 개발하고 있다.
5/5|开放|kāi fàng|개방하다;열다;개방적이다|图书馆周末开放。|tú shū guǎn zhōu mò kāi fàng|도서관은 주말에 개방한다.
5/5|开幕|kāi mù|개막하다|大会今天开幕。|dà huì jīn tiān kāi mù|대회가 오늘 개막한다.
5/5|开幕式|kāi mù shì|개막식|我们在家观看开幕式。|wǒ men zài jiā guān kàn kāi mù shì|우리는 집에서 개막식을 본다.
5/5|开水|kāi shuǐ|끓인 물|请多喝开水。|qǐng duō hē kāi shuǐ|끓인 물을 많이 드세요.
5/5|开通|kāi tōng|개통하다|地铁开通了。|dì tiě kāi tōng le|지하철이 개통되었다.
5/5|开业|kāi yè|개업하다|新店开业。|xīn diàn kāi yè|새 가게가 개업하다.
5/5|开展|kāi zhǎn|전개하다;펼치다|学校开展了读书活动。|xué xiào kāi zhǎn le dú shū huó dòng|학교는 독서 행사를 벌였다.
5/5|看望|kàn wàng|찾아뵙다;방문하다|周末我去看望老人。|zhōu mò wǒ qù kàn wàng lǎo rén|주말에 나는 어르신을 찾아뵈러 간다.
5/5|看作|kàn zuò|~로 여기다|我把他看作朋友。|wǒ bǎ tā kàn zuò péng you|나는 그를 친구로 여긴다.
5/5|靠|kào|기대다;의지하다|他靠在墙上休息。|tā kào zài qiáng shang xiū xi|그는 벽에 기대어 쉬고 있다.
5/5|靠近|kào jìn|가까이 가다;가깝다|别靠近火。|bié kào jìn huǒ|불에 가까이 가지 마.
5/5|科研|kē yán|과학 연구|她从事科研工作。|tā cóng shì kē yán gōng zuò|그녀는 과학 연구 일에 종사한다.
5/5|颗|kē|알(둥글고 작은 것을 세는 말)|一颗星星|yī kē xīng xing|별 하나
5/5|可见|kě jiàn|~임을 알 수 있다;눈에 보이다|可见他很努力。|kě jiàn tā hěn nǔ lì|그가 노력함을 알 수 있다.
5/5|可靠|kě kào|믿을 만하다|这个人很可靠。|zhè ge rén hěn kě kào|이 사람은 믿을 만하다.
5/5|可怕|kě pà|무섭다;두렵다|太可怕了！|tài kě pà le|너무 무섭다!
5/5|克服|kè fú|극복하다|我们一定能克服困难。|wǒ men yī dìng néng kè fú kùn nan|우리는 반드시 어려움을 극복할 수 있다.
5/5|客服|kè fú|고객 서비스;상담원|有问题可以联系客服。|yǒu wèn tí kě yǐ lián xì kè fú|문제가 있으면 고객센터에 연락하면 된다.
5/5|客观|kè guān|객관적이다|请给我一个客观评价。|qǐng gěi wǒ yī ge kè guān píng jià|객관적인 평가를 해 주세요.
5/5|客户|kè hù|고객;거래처|我去见客户。|wǒ qù jiàn kè hù|나는 고객을 만나러 간다.
5/5|空间|kōng jiān|공간|房间空间很大。|fáng jiān kōng jiān hěn dà|방 공간이 넓다.
5/5|空中|kōng zhōng|공중|鸟在空中飞。|niǎo zài kōng zhōng fēi|새가 공중을 난다.
5/5|控制|kòng zhì|통제하다;조절하다|医生让他控制体重。|yī shēng ràng tā kòng zhì tǐ zhòng|의사는 그에게 체중을 조절하라고 했다.
5/5|口袋|kǒu dài|주머니|手机在口袋里。|shǒu jī zài kǒu dài li|휴대폰이 주머니에 있다.
5/5|口味|kǒu wèi|입맛;맛|合我的口味。|hé wǒ de kǒu wèi|내 입맛에 맞다.
5/5|库|kù|창고;저장소|车停在车库。|chē tíng zài chē kù|차를 차고에 세우다.
5/5|宽|kuān|넓다|马路很宽。|mǎ lù hěn kuān|길이 넓다.
5/5|宽度|kuān dù|너비;폭|请量一下桌子的宽度。|qǐng liáng yī xià zhuō zi de kuān dù|탁자의 폭을 재 보세요.
5/5|亏|kuī|손해 보다;밑지다|这次亏了钱。|zhè cì kuī le qián|이번에 돈을 손해 봤다.
5/5|昆虫|kūn chóng|곤충|蝴蝶是一种昆虫。|hú dié shì yī zhǒng kūn chóng|나비는 곤충의 한 종류다.
5/5|扩大|kuò dà|확대하다|公司决定扩大规模。|gōng sī jué dìng kuò dà guī mó|회사는 규모를 확대하기로 했다.
5/5|来源|lái yuán|출처;원천|打工是他的经济来源。|dǎ gōng shì tā de jīng jì lái yuán|아르바이트가 그의 수입원이다.
5/5|劳动|láo dòng|노동;일하다|体力劳动很辛苦。|tǐ lì láo dòng hěn xīn kǔ|육체노동은 매우 고되다.
5/5|老百姓|lǎo bǎi xìng|백성;일반 국민|老百姓的生活越来越好。|lǎo bǎi xìng de shēng huó yuè lái yuè hǎo|서민의 생활이 점점 좋아진다.
5/5|老板|lǎo bǎn|사장;주인|老板不在。|lǎo bǎn bù zài|사장님은 안 계신다.
5/5|老公|lǎo gōng|남편|我老公很忙。|wǒ lǎo gōng hěn máng|내 남편은 바쁘다.
5/5|老婆|lǎo po|아내|他老婆是老师。|tā lǎo po shì lǎo shī|그의 아내는 교사다.
5/5|姥姥|lǎo lao|외할머니|我去看姥姥。|wǒ qù kàn lǎo lao|나는 외할머니를 뵈러 간다.
5/5|姥爷|lǎo ye|외할아버지|姥爷身体很好。|lǎo ye shēn tǐ hěn hǎo|외할아버지는 건강하시다.
5/5|乐观|lè guān|낙관적이다|他很乐观。|tā hěn lè guān|그는 낙관적이다.
5/5|乐趣|lè qù|즐거움;재미|他发现了读书的乐趣。|tā fā xiàn le dú shū de lè qù|그는 독서의 즐거움을 알게 되었다.
5/5|泪|lèi|눈물|她流泪了。|tā liú lèi le|그녀는 눈물을 흘렸다.
5/5|泪水|lèi shuǐ|눈물|她擦干了脸上的泪水。|tā cā gān le liǎn shàng de lèi shuǐ|그녀는 얼굴의 눈물을 닦았다.
5/5|类|lèi|종류;부류|这类问题很常见。|zhè lèi wèn tí hěn cháng jiàn|이런 종류의 문제는 흔하다.
5/5|类似|lèi sì|유사하다;비슷하다|我也遇到过类似的情况。|wǒ yě yù dào guo lèi sì de qíng kuàng|나도 비슷한 상황을 겪은 적이 있다.
5/5|类型|lèi xíng|유형|你喜欢什么电影类型？|nǐ xǐ huan shén me diàn yǐng lèi xíng|어떤 영화 장르를 좋아해?
5/5|厘米|lí mǐ|센티미터|这条鱼长十厘米。|zhè tiáo yú cháng shí lí mǐ|이 물고기는 길이가 10센티미터다.
5/5|离婚|lí hūn|이혼하다|他们离婚了。|tā men lí hūn le|그들은 이혼했다.
5/5|离职|lí zhí|퇴사하다;사직하다|他上个月离职了。|tā shàng ge yuè lí zhí le|그는 지난달 퇴사했다.
5/5|梨|lí|배(과일)|梨很甜。|lí hěn tián|배가 달다.
5/5|里头|lǐ tou|안;속|屋子里头很暖和。|wū zi li tou hěn nuǎn huo|방 안은 아주 따뜻하다.
5/5|理论|lǐ lùn|이론|我们还要学习理论知识。|wǒ men hái yào xué xí lǐ lùn zhī shi|우리는 이론 지식도 배워야 한다.
5/5|理由|lǐ yóu|이유|请说明理由。|qǐng shuō míng lǐ yóu|이유를 설명해 주세요.
5/5|力|lì|힘|他用力推门。|tā yòng lì tuī mén|그는 힘껏 문을 밀었다.
5/5|力量|lì liàng|힘;역량|团结就是力量。|tuán jié jiù shì lì liàng|단결이 곧 힘이다.
5/5|立即|lì jí|즉시|接到电话后他立即出发。|jiē dào diàn huà hòu tā lì jí chū fā|전화를 받고 그는 즉시 출발했다.
5/5|立刻|lì kè|즉시;곧|我立刻就去。|wǒ lì kè jiù qù|나는 바로 갈게.
5/5|利润|lì rùn|이윤|利润很高。|lì rùn hěn gāo|이윤이 높다.
5/5|利益|lì yì|이익|法律保护人们的利益。|fǎ lǜ bǎo hù rén men de lì yì|법률은 사람들의 이익을 보호한다.
5/5|利用|lì yòng|이용하다;활용하다|我们要利用好时间。|wǒ men yào lì yòng hǎo shí jiān|우리는 시간을 잘 활용해야 한다.
5/5|连接|lián jiē|연결하다|手机连接不上网络。|shǒu jī lián jiē bù shàng wǎng luò|휴대폰이 네트워크에 연결되지 않는다.
5/5|连忙|lián máng|얼른;급히|他连忙道歉。|tā lián máng dào qiàn|그는 얼른 사과했다.
5/5|连续|lián xù|연속하다;계속|连续三天下雨。|lián xù sān tiān xià yǔ|사흘 연속 비가 온다.
5/5|联合|lián hé|연합하다;공동의|两所学校联合举办比赛。|liǎng suǒ xué xiào lián hé jǔ bàn bǐ sài|두 학교가 대회를 공동 개최한다.
5/5|脸色|liǎn sè|안색;표정|你脸色不好。|nǐ liǎn sè bù hǎo|너 안색이 안 좋아.
5/5|恋爱|liàn ài|연애|他们正在谈恋爱。|tā men zhèng zài tán liàn ài|그들은 연애 중이다.
5/5|良好|liáng hǎo|양호하다;좋다|关系良好。|guān xi liáng hǎo|관계가 좋다.
5/5|粮食|liáng shi|식량;곡식|节约粮食|jié yuē liáng shi|식량을 아끼다
5/5|了不起|liǎo bu qǐ|대단하다|你真了不起。|nǐ zhēn liǎo bu qǐ|너 정말 대단하다.
5/5|列车|liè chē|열차|列车到站了。|liè chē dào zhàn le|열차가 역에 도착했다.
5/5|临时|lín shí|임시의;갑자기|他临时有事，不来了。|tā lín shí yǒu shì bù lái le|그는 갑자기 일이 생겨서 안 온다.
5/5|灵活|líng huó|민첩하다;융통성이 있다|时间很灵活。|shí jiān hěn líng huó|시간이 유동적이다.
5/5|铃|líng|종;벨|铃响了。|líng xiǎng le|벨이 울렸다.
5/5|领|lǐng|이끌다;받다|我每个月五号领工资。|wǒ měi ge yuè wǔ hào lǐng gōng zī|나는 매달 5일에 급여를 받는다.
5/5|领带|lǐng dài|넥타이|他系着领带。|tā xì zhe lǐng dài|그는 넥타이를 매고 있다.
5/5|领导|lǐng dǎo|지도하다;지도자;상사|公司领导|gōng sī lǐng dǎo|회사 간부
5/5|领取|lǐng qǔ|수령하다|请到前台领取奖品。|qǐng dào qián tái lǐng qǔ jiǎng pǐn|안내 데스크에서 상품을 수령하세요.
5/5|领先|lǐng xiān|앞서다;선두를 달리다|我们队领先。|wǒ men duì lǐng xiān|우리 팀이 앞선다.
5/5|领域|lǐng yù|영역;분야|科学领域|kē xué lǐng yù|과학 분야
5/5|令|lìng|~하게 하다|他的故事令人感动。|tā de gù shi lìng rén gǎn dòng|그의 이야기는 감동을 준다.
5/5|浏览|liú lǎn|훑어보다;둘러보다|我喜欢在网上浏览新闻。|wǒ xǐ huan zài wǎng shang liú lǎn xīn wén|나는 인터넷에서 뉴스를 훑어보는 것을 좋아한다.
5/5|留言|liú yán|메시지를 남기다;메모|给我留言。|gěi wǒ liú yán|나에게 메시지를 남겨.
5/5|流传|liú chuán|전해지다;퍼지다|故事流传很广。|gù shi liú chuán hěn guǎng|이야기가 널리 전해진다.
5/5|流感|liú gǎn|독감|他得了流感。|tā dé le liú gǎn|그는 독감에 걸렸다.
5/5|龙|lóng|용|龙是中国文化的象征。|lóng shì Zhōng guó wén huà de xiàng zhēng|용은 중국 문화의 상징이다.
5/5|漏|lòu|새다;빠뜨리다|水管漏水了。|shuǐ guǎn lòu shuǐ le|수도관에서 물이 샌다.
5/5|陆地|lù dì|육지|船员们终于回到了陆地。|chuán yuán men zhōng yú huí dào le lù dì|선원들은 마침내 육지로 돌아왔다.
5/5|陆续|lù xù|잇따라;속속|客人陆续到了。|kè rén lù xù dào le|손님들이 속속 도착했다.
5/5|录|lù|녹음하다;녹화하다|我用手机录了一段视频。|wǒ yòng shǒu jī lù le yī duàn shì pín|나는 휴대폰으로 영상을 녹화했다.
5/5|录取|lù qǔ|합격시키다;채용하다|他被大学录取了。|tā bèi dà xué lù qǔ le|그는 대학에 합격했다.
5/5|录音|lù yīn|녹음하다;녹음|请听录音回答问题。|qǐng tīng lù yīn huí dá wèn tí|녹음을 듣고 질문에 답하세요.
5/5|路人|lù rén|행인|他向路人问路。|tā xiàng lù rén wèn lù|그는 행인에게 길을 물었다.
5/5|路线|lù xiàn|노선;경로|这条旅游路线很受欢迎。|zhè tiáo lǚ yóu lù xiàn hěn shòu huān yíng|이 여행 코스는 인기가 많다.
5/5|旅行社|lǚ xíng shè|여행사|我在旅行社工作。|wǒ zài lǚ xíng shè gōng zuò|나는 여행사에서 일한다.
5/5|论文|lùn wén|논문|我正在写毕业论文。|wǒ zhèng zài xiě bì yè lùn wén|나는 졸업 논문을 쓰고 있다.
5/5|逻辑|luó ji|논리|没有逻辑。|méi yǒu luó ji|논리가 없다.
5/5|骂|mà|욕하다;꾸짖다|妈妈骂了他。|mā ma mà le tā|엄마가 그를 꾸짖었다.
5/5|买卖|mǎi mai|장사;매매|他在老家做小买卖。|tā zài lǎo jiā zuò xiǎo mǎi mai|그는 고향에서 작은 장사를 한다.
5/5|满足|mǎn zú|만족하다;만족시키다|这个房间能满足我的要求。|zhè ge fáng jiān néng mǎn zú wǒ de yāo qiú|이 방은 내 요구를 충족한다.
5/5|忙碌|máng lù|바쁘다|今天是忙碌的一天。|jīn tiān shì máng lù de yī tiān|오늘은 바쁜 하루다.
5/5|毛笔|máo bǐ|붓|爷爷喜欢用毛笔写字。|yé ye xǐ huan yòng máo bǐ xiě zì|할아버지는 붓글씨 쓰기를 좋아하신다.
5/5|毛病|máo bìng|고장;결점;병|车出毛病了。|chē chū máo bìng le|차가 고장 났다.
5/5|矛盾|máo dùn|모순;갈등|他们之间产生了矛盾。|tā men zhī jiān chǎn shēng le máo dùn|그들 사이에 갈등이 생겼다.
5/5|没法儿|méi fǎr|~할 수 없다;방법이 없다|这事没法儿办。|zhè shì méi fǎr bàn|이 일은 어떻게 할 수가 없다.
5/5|玫瑰|méi gui|장미|他送给她一朵玫瑰。|tā sòng gěi tā yī duǒ méi gui|그는 그녀에게 장미 한 송이를 주었다.
5/5|媒体|méi tǐ|매체;미디어|很多新闻媒体都报道了。|hěn duō xīn wén méi tǐ dōu bào dào le|많은 언론 매체가 보도했다.
5/5|美术|měi shù|미술|我们下午去美术馆。|wǒ men xià wǔ qù měi shù guǎn|우리는 오후에 미술관에 간다.
5/5|美味|měi wèi|맛있다;맛있는 음식|妈妈做了美味的蛋糕。|mā ma zuò le měi wèi de dàn gāo|엄마가 맛있는 케이크를 만들었다.
5/5|魅力|mèi lì|매력|很有魅力。|hěn yǒu mèi lì|매우 매력 있다.
5/5|门诊|mén zhěn|외래 진료|门诊时间是上午八点。|mén zhěn shí jiān shì shàng wǔ bā diǎn|외래 진료 시간은 오전 8시다.
5/5|迷|mí|빠지다;~광|他是个球迷。|tā shì ge qiú mí|그는 축구 팬이다.
5/5|迷路|mí lù|길을 잃다|我迷路了。|wǒ mí lù le|나는 길을 잃었다.
5/5|秘密|mì mì|비밀|你一定要保守秘密。|nǐ yī dìng yào bǎo shǒu mì mì|너 꼭 비밀을 지켜야 해.
5/5|秘书|mì shū|비서|秘书在安排会议时间。|mì shū zài ān pái huì yì shí jiān|비서가 회의 시간을 잡고 있다.
5/5|密切|mì qiè|밀접하다|关系密切。|guān xi mì qiè|관계가 밀접하다.
5/5|面积|miàn jī|면적|房子面积很大。|fáng zi miàn jī hěn dà|집 면적이 넓다.
5/5|面临|miàn lín|직면하다|公司正面临很大的困难。|gōng sī zhèng miàn lín hěn dà de kùn nan|회사는 큰 어려움에 직면해 있다.
5/5|面向|miàn xiàng|~을 향하다;~을 대상으로 하다|面向学生|miàn xiàng xué sheng|학생을 대상으로 하다
5/5|描述|miáo shù|묘사하다;서술하다|请描述一下事情的经过。|qǐng miáo shù yī xià shì qing de jīng guò|일의 경과를 설명해 주세요.
5/5|敏感|mǐn gǎn|민감하다;예민하다|皮肤很敏感。|pí fū hěn mǐn gǎn|피부가 민감하다.
5/5|名称|míng chēng|명칭|请写上商品名称。|qǐng xiě shàng shāng pǐn míng chēng|상품 명칭을 적어 주세요.
5/5|名牌|míng pái|유명 브랜드|她不爱买名牌衣服。|tā bù ài mǎi míng pái yī fu|그녀는 명품 옷 사는 것을 좋아하지 않는다.
5/5|名片|míng piàn|명함|我们交换一下名片吧。|wǒ men jiāo huàn yī xià míng piàn ba|우리 명함을 교환합시다.
5/5|明确|míng què|명확하다;명확히 하다|目标明确。|mù biāo míng què|목표가 명확하다.
5/5|明显|míng xiǎn|뚜렷하다;분명하다|变化很明显。|biàn huà hěn míng xiǎn|변화가 뚜렷하다.
5/5|明星|míng xīng|스타|电影明星|diàn yǐng míng xīng|영화 스타
5/5|命|mìng|목숨;운명|他救了我的命。|tā jiù le wǒ de mìng|그가 내 목숨을 구했다.
5/5|命运|mìng yùn|운명|知识可以改变命运。|zhī shi kě yǐ gǎi biàn mìng yùn|지식은 운명을 바꿀 수 있다.
5/5|摸|mō|만지다;더듬다|别摸它。|bié mō tā|그것을 만지지 마.
5/5|模糊|mó hu|모호하다;흐릿하다|照片很模糊。|zhào piàn hěn mó hu|사진이 흐릿하다.
5/5|模式|mó shì|모델;방식|这种发展模式很成功。|zhè zhǒng fā zhǎn mó shì hěn chéng gōng|이런 발전 모델은 매우 성공적이다.
5/5|陌生|mò shēng|낯설다|不要跟陌生人走。|bù yào gēn mò shēng rén zǒu|낯선 사람을 따라가지 마.
5/5|某|mǒu|어느;아무|他住在南方某个地方。|tā zhù zài nán fāng mǒu ge dì fang|그는 남쪽 어느 곳에 산다.
5/5|木头|mù tou|나무;목재|这张桌子是木头做的。|zhè zhāng zhuō zi shì mù tou zuò de|이 탁자는 나무로 만든 것이다.
5/5|目光|mù guāng|눈길;시선|她的衣服吸引了很多目光。|tā de yī fu xī yǐn le hěn duō mù guāng|그녀의 옷은 많은 시선을 끌었다.
5/5|哪怕|nǎ pà|설령 ~라 해도|哪怕下雨也去。|nǎ pà xià yǔ yě qù|비가 와도 간다.
5/5|男子|nán zǐ|남자|一名男子站在门口。|yī míng nán zǐ zhàn zài mén kǒu|남자 한 명이 입구에 서 있다.
5/5|难得|nán dé|얻기 어렵다;모처럼|机会很难得。|jī huì hěn nán dé|좀처럼 얻기 힘든 기회다.
5/5|难度|nán dù|난이도|难度很大。|nán dù hěn dà|난이도가 높다.
5/5|难以|nán yǐ|~하기 어렵다|这个消息让人难以相信。|zhè ge xiāo xi ràng rén nán yǐ xiāng xìn|이 소식은 믿기 어렵다.
5/5|闹|nào|시끄럽다;소란 피우다|这里太闹了！|zhè li tài nào le|여기는 너무 시끄럽다!
5/5|闹钟|nào zhōng|알람 시계|闹钟响了。|nào zhōng xiǎng le|알람이 울렸다.
5/5|内部|nèi bù|내부|这是公司内部的问题。|zhè shì gōng sī nèi bù de wèn tí|이것은 회사 내부의 문제다.
5/5|能干|néng gàn|유능하다|她很能干，什么事都会做。|tā hěn néng gàn shén me shì dōu huì zuò|그녀는 유능해서 못 하는 일이 없다.
5/5|年初|nián chū|연초|我今年年初换了工作。|wǒ jīn nián nián chū huàn le gōng zuò|나는 올해 초에 직장을 옮겼다.
5/5|年代|nián dài|연대;시대|这是九十年代的歌。|zhè shì jiǔ shí nián dài de gē|이것은 90년대 노래다.
5/5|年纪|nián jì|나이|年纪大了。|nián jì dà le|나이가 많아졌다.
5/5|年夜饭|nián yè fàn|섣달그믐 저녁 식사|一家人吃年夜饭。|yī jiā rén chī nián yè fàn|온 가족이 섣달그믐 저녁을 먹는다.
5/5|念|niàn|소리 내어 읽다;그리워하다|请念课文。|qǐng niàn kè wén|본문을 읽어 주세요.
5/5|牛仔裤|niú zǎi kù|청바지|他穿牛仔裤。|tā chuān niú zǎi kù|그는 청바지를 입는다.
5/5|农民|nóng mín|농민|农民正在地里种菜。|nóng mín zhèng zài dì li zhòng cài|농민이 밭에서 채소를 심고 있다.
5/5|农业|nóng yè|농업|这个地区以农业为主。|zhè ge dì qū yǐ nóng yè wéi zhǔ|이 지역은 농업이 주를 이룬다.
5/5|浓|nóng|진하다;짙다|这茶很浓。|zhè chá hěn nóng|이 차는 진하다.
5/5|女子|nǚ zǐ|여자|她参加女子比赛。|tā cān jiā nǚ zǐ bǐ sài|그녀는 여자 경기에 참가한다.
5/5|哦|ò|아;오|哦，我懂了。|ò wǒ dǒng le|아, 알겠어요.
5/5|欧洲|ōu zhōu|유럽|我想去欧洲。|wǒ xiǎng qù ōu zhōu|나는 유럽에 가고 싶다.
5/5|偶然|ǒu rán|우연히;우연하다|我是偶然知道的。|wǒ shì ǒu rán zhī dào de|나는 우연히 알게 되었다.
5/5|拍摄|pāi shè|촬영하다|他在拍摄电影。|tā zài pāi shè diàn yǐng|그는 영화를 촬영하고 있다.
5/5|排列|pái liè|배열하다;정렬하다|请按顺序排列。|qǐng àn shùn xù pái liè|순서대로 배열하세요.
5/5|派|pài|파견하다;파벌|公司派他去北京。|gōng sī pài tā qù Běi jīng|회사는 그를 베이징에 파견했다.
5/5|派出所|pài chū suǒ|파출소|钱包丢了，快去派出所。|qián bāo diū le kuài qù pài chū suǒ|지갑을 잃어버렸으면 얼른 파출소에 가.
5/5|跑道|pǎo dào|트랙;활주로|他在跑道上跑步。|tā zài pǎo dào shang pǎo bù|그는 트랙에서 달린다.
5/5|陪伴|péi bàn|동반하다;함께하다|谢谢你的陪伴。|xiè xie nǐ de péi bàn|함께해 줘서 고마워.
5/5|培训|péi xùn|훈련하다;교육|新员工要培训。|xīn yuán gōng yào péi xùn|신입 직원은 교육을 받아야 한다.
5/5|培养|péi yǎng|기르다;양성하다|培养好习惯。|péi yǎng hǎo xí guàn|좋은 습관을 기르다.
5/5|赔|péi|배상하다;손해 보다|我赔你一本书。|wǒ péi nǐ yī běn shū|내가 책 한 권을 물어 줄게.
5/5|配|pèi|어울리다;배합하다|红色很配你。|hóng sè hěn pèi nǐ|빨간색이 너에게 잘 어울린다.
5/5|配合|pèi hé|협력하다;호응하다|请配合我们。|qǐng pèi hé wǒ men|저희에게 협조해 주세요.
5/5|配送|pèi sòng|배송하다|配送是免费的。|pèi sòng shì miǎn fèi de|배송은 무료다.
5/5|盆|pén|대야;화분|我买了一盆花。|wǒ mǎi le yī pén huā|나는 꽃 화분 하나를 샀다.
5/5|碰|pèng|부딪치다;만지다|别碰我的东西。|bié pèng wǒ de dōng xi|내 물건 만지지 마.
5/5|碰见|pèng jiàn|우연히 만나다|我碰见了老师。|wǒ pèng jiàn le lǎo shī|나는 선생님을 우연히 만났다.
5/5|批|pī|(사람·물건의) 무리·묶음;비평하다;결재하다|这批货明天就到。|zhè pī huò míng tiān jiù dào|이번 물량은 내일이면 도착한다.
5/5|批准|pī zhǔn|비준하다;허가하다|经理批准了。|jīng lǐ pī zhǔn le|부장님이 허가했다.
5/5|匹|pǐ|필(말을 세는 단위)|我看见一匹马。|wǒ kàn jiàn yī pǐ mǎ|말 한 필이 보인다.
5/5|骗|piàn|속이다|别骗我。|bié piàn wǒ|나를 속이지 마.
5/5|拼|pīn|맞추다;필사적으로 하다|他工作很拼。|tā gōng zuò hěn pīn|그는 일을 필사적으로 한다.
5/5|拼音|pīn yīn|병음|我在学拼音。|wǒ zài xué pīn yīn|나는 병음을 배우고 있다.
5/5|品|pǐn|물품;맛보다|请品一品这茶。|qǐng pǐn yī pǐn zhè chá|이 차를 맛보세요.
5/5|品牌|pǐn pái|브랜드|这个品牌很有名。|zhè ge pǐn pái hěn yǒu míng|이 브랜드는 유명하다.
5/5|品质|pǐn zhì|품질;품성|这家店的东西品质很好。|zhè jiā diàn de dōng xi pǐn zhì hěn hǎo|이 가게 물건은 품질이 좋다.
5/5|品种|pǐn zhǒng|품종|苹果有很多品种。|píng guǒ yǒu hěn duō pǐn zhǒng|사과는 품종이 많다.
5/5|聘请|pìn qǐng|초빙하다|学校聘请了他。|xué xiào pìn qǐng le tā|학교는 그를 초빙했다.
5/5|平|píng|평평하다|这条路很平。|zhè tiáo lù hěn píng|이 길은 평평하다.
5/5|平安|píng ān|평안하다;무사하다|祝你一路平安。|zhù nǐ yī lù píng ān|가는 길이 평안하길 바랍니다.
5/5|平衡|píng héng|균형;균형 잡다|要保持平衡。|yào bǎo chí píng héng|균형을 유지해야 한다.
5/5|平静|píng jìng|평온하다;차분하다|海面很平静。|hǎi miàn hěn píng jìng|바다가 잔잔하다.
5/5|平均|píng jūn|평균;균등하다|平均年龄是二十岁。|píng jūn nián líng shì èr shí suì|평균 나이는 스무 살이다.
5/5|平台|píng tái|플랫폼|我们用这个平台学习。|wǒ men yòng zhè ge píng tái xué xí|우리는 이 플랫폼으로 공부한다.
5/5|评|píng|평하다;평가하다|他被评为好学生。|tā bèi píng wéi hǎo xué sheng|그는 우수 학생으로 뽑혔다.
5/5|评价|píng jià|평가;평가하다|大家评价很高。|dà jiā píng jià hěn gāo|모두의 평가가 높다.
5/5|凭|píng|~을 근거로;~을 가지고;증빙|请凭票入场。|qǐng píng piào rù chǎng|표를 지참하고 입장하세요.
5/5|凭借|píng jiè|~에 의지하여|他凭借努力成功了。|tā píng jiè nǔ lì chéng gōng le|그는 노력으로 성공했다.
5/5|屏幕|píng mù|화면;스크린|手机屏幕坏了。|shǒu jī píng mù huài le|휴대폰 화면이 고장 났다.
5/5|破坏|pò huài|파괴하다;훼손하다|不要破坏环境。|bù yào pò huài huán jìng|환경을 파괴하지 마라.
5/5|普及|pǔ jí|보급하다;보편화되다|手机已经普及了。|shǒu jī yǐ jīng pǔ jí le|휴대폰은 이미 보급되었다.
5/5|期待|qī dài|기대하다|我期待你的回信。|wǒ qī dài nǐ de huí xìn|답장을 기대합니다.
5/5|期间|qī jiān|기간|假期期间很忙。|jià qī qī jiān hěn máng|휴가 기간에는 바쁘다.
5/5|齐|qí|가지런하다;다 갖추다|人都到齐了。|rén dōu dào qí le|사람이 다 왔다.
5/5|其|qí|그;그것의|各有其特点。|gè yǒu qí tè diǎn|각자 그 특징이 있다.
5/5|其余|qí yú|나머지|其余的人回家了。|qí yú de rén huí jiā le|나머지 사람은 집에 갔다.
5/5|奇迹|qí jì|기적|他活下来真是个奇迹。|tā huó xià lai zhēn shì ge qí jì|그가 살아남은 것은 정말 기적이다.
5/5|企业|qǐ yè|기업|这家企业有两千名员工。|zhè jiā qǐ yè yǒu liǎng qiān míng yuán gōng|이 기업은 직원이 2천 명이다.
5/5|气球|qì qiú|풍선|孩子手里拿着一个气球。|hái zi shǒu li ná zhe yī ge qì qiú|아이가 손에 풍선을 들고 있다.
5/5|汽油|qì yóu|휘발유|汽油涨价了。|qì yóu zhǎng jià le|휘발유 값이 올랐다.
5/5|签|qiān|서명하다|请在这里签。|qǐng zài zhè li qiān|여기에 서명하세요.
5/5|签订|qiān dìng|(계약 등을) 체결하다|双方签订了合同。|shuāng fāng qiān dìng le hé tong|양측은 계약을 체결했다.
5/5|签名|qiān míng|서명;서명하다|请在这里签名。|qǐng zài zhè li qiān míng|여기에 서명해 주세요.
5/5|签字|qiān zì|서명하다|他已经签字了。|tā yǐ jīng qiān zì le|그는 이미 서명했다.
5/5|前进|qián jìn|전진하다|我们继续前进。|wǒ men jì xù qián jìn|우리는 계속 전진한다.
5/5|前来|qián lái|(이쪽으로) 오다|欢迎前来参观。|huān yíng qián lái cān guān|오셔서 관람해 주세요.
5/5|前途|qián tú|앞날;전망|他很有前途。|tā hěn yǒu qián tú|그는 전도유망하다.
5/5|前往|qián wǎng|향해 가다|他前往上海。|tā qián wǎng Shàng hǎi|그는 상하이로 향한다.
5/5|浅|qiǎn|얕다;연하다|这条河很浅。|zhè tiáo hé hěn qiǎn|이 강은 얕다.
5/5|欠|qiàn|빚지다;부족하다|我欠他十块钱。|wǒ qiàn tā shí kuài qián|나는 그에게 10위안을 빚졌다.
5/5|强大|qiáng dà|강대하다|这个国家很强大。|zhè ge guó jiā hěn qiáng dà|이 나라는 강대하다.
5/5|强调|qiáng diào|강조하다|老师强调安全。|lǎo shī qiáng diào ān quán|선생님은 안전을 강조한다.
5/5|强度|qiáng dù|강도|运动强度很大。|yùn dòng qiáng dù hěn dà|운동 강도가 높다.
5/5|强烈|qiáng liè|강렬하다|今天阳光强烈。|jīn tiān yáng guāng qiáng liè|오늘은 햇빛이 강렬하다.
5/5|墙|qiáng|벽;담|墙上挂着一幅画。|qiáng shang guà zhe yī fú huà|벽에 그림 한 폭이 걸려 있다.
5/5|抢|qiǎng|빼앗다;앞다투다|他抢了我的书。|tā qiǎng le wǒ de shū|그가 내 책을 빼앗았다.
5/5|抢救|qiǎng jiù|응급 처치하다;구조하다|医生在抢救病人。|yī shēng zài qiǎng jiù bìng rén|의사가 환자를 응급 처치하고 있다.
5/5|悄悄|qiāo qiāo|몰래;조용히|他悄悄地走了。|tā qiāo qiāo de zǒu le|그는 조용히 떠났다.
5/5|切|qiē|자르다;썰다|请帮我切西瓜。|qǐng bāng wǒ qiē xī guā|수박 좀 잘라 주세요.
5/5|亲|qīn|친하다;뽀뽀하다|妈妈亲了亲孩子。|mā ma qīn le qīn hái zi|엄마가 아이에게 뽀뽀했다.
5/5|亲爱|qīn ài|친애하는;사랑하는|亲爱的妈妈，你好。|qīn ài de mā ma nǐ hǎo|사랑하는 엄마, 안녕하세요.
5/5|亲朋好友|qīn péng hǎo yǒu|친척과 친구|他请了亲朋好友。|tā qǐng le qīn péng hǎo yǒu|그는 친척과 친구를 초대했다.
5/5|亲切|qīn qiè|친절하다;친근하다|老师很亲切。|lǎo shī hěn qīn qiè|선생님은 친근하다.
5/5|亲情|qīn qíng|혈육의 정|亲情是钱买不到的。|qīn qíng shì qián mǎi bù dào de|가족의 정은 돈으로 살 수 없다.
5/5|亲人|qīn rén|가족;친지|我很想亲人。|wǒ hěn xiǎng qīn rén|가족이 많이 보고 싶다.
5/5|亲自|qīn zì|직접;몸소|经理亲自来了。|jīng lǐ qīn zì lái le|부장님이 직접 오셨다.
5/5|勤奋|qín fèn|근면하다;부지런하다|他学习很勤奋。|tā xué xí hěn qín fèn|그는 부지런히 공부한다.
5/5|青|qīng|푸르다|春天到了，草又青了。|chūn tiān dào le cǎo yòu qīng le|봄이 와서 풀이 다시 파래졌다.
5/5|轻易|qīng yì|쉽게;함부로|不要轻易放弃。|bù yào qīng yì fàng qì|쉽게 포기하지 마라.
5/5|轻重|qīng zhòng|무게;경중|做事要分轻重。|zuò shì yào fēn qīng zhòng|일은 경중을 가려야 한다.
5/5|情感|qíng gǎn|감정|他的情感很丰富。|tā de qíng gǎn hěn fēng fù|그는 감정이 풍부하다.
5/5|情景|qíng jǐng|광경;정경|我记得那个情景。|wǒ jì de nà ge qíng jǐng|나는 그 광경을 기억한다.
5/5|情绪|qíng xù|기분;정서|她情绪不好。|tā qíng xù bù hǎo|그녀는 기분이 좋지 않다.
5/5|请教|qǐng jiào|가르침을 청하다|我想请教您一个问题。|wǒ xiǎng qǐng jiào nín yī ge wèn tí|여쭤보고 싶은 것이 있습니다.
5/5|请求|qǐng qiú|요청하다;부탁|他请求我帮忙。|tā qǐng qiú wǒ bāng máng|그는 나에게 도움을 요청했다.
5/5|穷|qióng|가난하다|他家以前很穷。|tā jiā yǐ qián hěn qióng|그의 집은 예전에 가난했다.
5/5|区域|qū yù|구역;지역|这个区域禁止停车。|zhè ge qū yù jìn zhǐ tíng chē|이 구역은 주차 금지다.
5/5|趋势|qū shì|추세|房价有上涨的趋势。|fáng jià yǒu shàng zhǎng de qū shì|집값이 오르는 추세다.
5/5|去世|qù shì|세상을 떠나다|他爷爷去世了。|tā yé ye qù shì le|그의 할아버지는 돌아가셨다.
5/5|权|quán|권리;권한|你没有权这样做。|nǐ méi yǒu quán zhè yàng zuò|너는 이렇게 할 권한이 없다.
5/5|权利|quán lì|권리|人人有学习的权利。|rén rén yǒu xué xí de quán lì|누구나 배울 권리가 있다.
5/5|全力|quán lì|전력;온 힘|我们全力支持你。|wǒ men quán lì zhī chí nǐ|우리는 너를 전력으로 지지한다.
5/5|全面|quán miàn|전면적이다;전반적이다|他考虑得很全面。|tā kǎo lǜ de hěn quán miàn|그는 두루 고려한다.
5/5|全体|quán tǐ|전체|全体同学请起立。|quán tǐ tóng xué qǐng qǐ lì|학생 전원 일어서 주세요.
5/5|全新|quán xīn|완전히 새로운|我买了一台全新的电脑。|wǒ mǎi le yī tái quán xīn de diàn nǎo|나는 완전히 새 컴퓨터를 한 대 샀다.
5/5|劝|quàn|권하다;타이르다|我劝他别抽烟。|wǒ quàn tā bié chōu yān|나는 그에게 담배를 피우지 말라고 타일렀다.
5/5|缺乏|quē fá|부족하다;결핍되다|他缺乏经验。|tā quē fá jīng yàn|그는 경험이 부족하다.
5/5|确保|què bǎo|확실히 보장하다;확보하다|要确保安全。|yào què bǎo ān quán|안전을 확실히 해야 한다.
5/5|确定|què dìng|확정하다;확실하다|时间确定了吗？|shí jiān què dìng le ma|시간은 정해졌나요?
5/5|确认|què rèn|확인하다|请确认你的名字。|qǐng què rèn nǐ de míng zi|이름을 확인해 주세요.
5/5|群|qún|무리;떼|天上有一群鸟。|tiān shang yǒu yī qún niǎo|하늘에 새 떼가 있다.
5/5|群体|qún tǐ|집단;단체|老人是特殊群体。|lǎo rén shì tè shū qún tǐ|노인은 특별한 집단이다.
5/5|燃烧|rán shāo|연소하다;타오르다|木头在燃烧。|mù tou zài rán shāo|나무가 타고 있다.
5/5|绕|rào|돌다;우회하다|前面修路，请绕行。|qián miàn xiū lù qǐng rào xíng|앞에 도로 공사 중이니 우회하세요.
5/5|热爱|rè ài|열렬히 사랑하다|他热爱音乐。|tā rè ài yīn yuè|그는 음악을 사랑한다.
5/5|热量|rè liàng|열량|这个蛋糕热量很高。|zhè ge dàn gāo rè liàng hěn gāo|이 케이크는 열량이 높다.
5/5|热烈|rè liè|열렬하다|我们热烈欢迎您。|wǒ men rè liè huān yíng nín|열렬히 환영합니다.
5/5|热心|rè xīn|친절하다;열성적이다|邻居很热心。|lín jū hěn rè xīn|이웃은 친절하다.
5/5|人才|rén cái|인재|公司需要人才。|gōng sī xū yào rén cái|회사는 인재가 필요하다.
5/5|人工|rén gōng|인공;수작업|这是人工湖。|zhè shì rén gōng hú|이것은 인공 호수다.
5/5|人际|rén jì|사람 사이의|人际关系很重要。|rén jì guān xi hěn zhòng yào|인간관계는 중요하다.
5/5|人口|rén kǒu|인구|中国人口很多。|Zhōng guó rén kǒu hěn duō|중국은 인구가 많다.
5/5|人类|rén lèi|인류|人类需要和平。|rén lèi xū yào hé píng|인류는 평화가 필요하다.
5/5|人力|rén lì|인력|我们缺少人力。|wǒ men quē shǎo rén lì|우리는 인력이 부족하다.
5/5|人民|rén mín|국민;인민|政府为人民服务。|zhèng fǔ wèi rén mín fú wù|정부는 국민을 위해 봉사한다.
5/5|人民币|rén mín bì|인민폐;위안화|我想换人民币。|wǒ xiǎng huàn rén mín bì|위안화로 바꾸고 싶어요.
5/5|人群|rén qún|사람들 무리;군중|他走进了人群。|tā zǒu jìn le rén qún|그는 사람들 속으로 걸어 들어갔다.
5/5|人体|rén tǐ|인체|水对人体很重要。|shuǐ duì rén tǐ hěn zhòng yào|물은 인체에 중요하다.
5/5|人物|rén wù|인물|他是历史人物。|tā shì lì shǐ rén wù|그는 역사 인물이다.
5/5|忍|rěn|참다|我忍不住笑了。|wǒ rěn bù zhù xiào le|나는 참지 못하고 웃었다.
5/5|认|rèn|알아보다;인정하다|我认不出他了。|wǒ rèn bù chū tā le|나는 그를 알아보지 못하겠다.
5/5|日历|rì lì|달력|桌上有一本日历。|zhuō shang yǒu yī běn rì lì|책상에 달력이 있다.
5/5|日用品|rì yòng pǐn|일용품;생활용품|我去买日用品。|wǒ qù mǎi rì yòng pǐn|생활용품을 사러 간다.
5/5|如|rú|~와 같다;만약|风景美如画。|fēng jǐng měi rú huà|풍경이 그림처럼 아름답다.
5/5|如此|rú cǐ|이와 같이;이렇게|原来如此。|yuán lái rú cǐ|그런 거였구나.
5/5|如何|rú hé|어떻게;어떠한가|这件事如何处理？|zhè jiàn shì rú hé chǔ lǐ|이 일은 어떻게 처리하나요?
5/5|如今|rú jīn|지금;오늘날|如今生活很方便。|rú jīn shēng huó hěn fāng biàn|지금은 생활이 편리하다.
5/5|如同|rú tóng|마치 ~와 같다|灯光把夜晚照得如同白天。|dēng guāng bǎ yè wǎn zhào de rú tóng bái tiān|불빛이 밤을 대낮처럼 밝혔다.
5/5|如下|rú xià|다음과 같다|具体时间如下。|jù tǐ shí jiān rú xià|구체적인 시간은 다음과 같다.
5/5|软|ruǎn|부드럽다;말랑하다|这个面包很软。|zhè ge miàn bāo hěn ruǎn|이 빵은 부드럽다.
5/5|软件|ruǎn jiàn|소프트웨어|我下载了一个软件。|wǒ xià zài le yī ge ruǎn jiàn|나는 소프트웨어 하나를 내려받았다.
5/5|弱|ruò|약하다|他身体很弱。|tā shēn tǐ hěn ruò|그는 몸이 약하다.
5/5|洒|sǎ|뿌리다;엎지르다|牛奶洒了。|niú nǎi sǎ le|우유를 쏟았다.
5/5|赛场|sài chǎng|경기장|运动员走进赛场。|yùn dòng yuán zǒu jìn sài chǎng|선수들이 경기장에 들어온다.
5/5|色彩|sè cǎi|색채|这幅画色彩很美。|zhè fú huà sè cǎi hěn měi|이 그림은 색채가 아름답다.
5/5|沙漠|shā mò|사막|沙漠里很少下雨。|shā mò li hěn shǎo xià yǔ|사막에는 비가 드물게 온다.
5/5|沙子|shā zi|모래|鞋里有沙子。|xié li yǒu shā zi|신발에 모래가 있다.
5/5|傻|shǎ|어리석다;바보 같다|你别傻了。|nǐ bié shǎ le|바보같이 굴지 마.
5/5|晒|shài|햇볕을 쬐다;말리다|妈妈在晒衣服。|mā ma zài shài yī fu|엄마가 옷을 말리고 있다.
5/5|山区|shān qū|산간 지역|他住在山区。|tā zhù zài shān qū|그는 산간 지역에 산다.
5/5|删|shān|삭제하다;지우다|我把照片删了。|wǒ bǎ zhào piàn shān le|나는 사진을 지웠다.
5/5|删除|shān chú|삭제하다|请删除这个文件。|qǐng shān chú zhè ge wén jiàn|이 파일을 삭제해 주세요.
5/5|扇|shān|부채질하다|他用书扇风。|tā yòng shū shān fēng|그는 책으로 부채질한다.
5/5|扇子|shàn zi|부채|奶奶有一把扇子。|nǎi nai yǒu yī bǎ shàn zi|할머니는 부채 하나가 있다.
5/5|善良|shàn liáng|선량하다;착하다|她很善良。|tā hěn shàn liáng|그녀는 착하다.
5/5|善于|shàn yú|~을 잘하다|他善于交朋友。|tā shàn yú jiāo péng you|그는 친구를 잘 사귄다.
5/5|擅长|shàn cháng|뛰어나다;잘하다|我擅长画画。|wǒ shàn cháng huà huà|나는 그림을 잘 그린다.
5/5|伤|shāng|상처;다치다|他的腿受伤了。|tā de tuǐ shòu shāng le|그는 다리를 다쳤다.
5/5|伤害|shāng hài|해치다;상처 주다|不要伤害别人。|bù yào shāng hài bié ren|남에게 상처 주지 마라.
5/5|商家|shāng jiā|상점;판매자|商家正在打折。|shāng jiā zhèng zài dǎ zhé|상점에서 할인 중이다.
5/5|商人|shāng rén|상인|他爸爸是商人。|tā bà ba shì shāng rén|그의 아버지는 상인이다.
5/5|商务|shāng wù|비즈니스;상업 업무|他去参加商务活动。|tā qù cān jiā shāng wù huó dòng|그는 비즈니스 행사에 간다.
5/5|商业|shāng yè|상업|这里是商业区。|zhè li shì shāng yè qū|여기는 상업 지구다.
5/5|赏|shǎng|감상하다;상을 주다|我们去公园赏花。|wǒ men qù gōng yuán shǎng huā|우리는 공원에 꽃구경을 간다.
5/5|上传|shàng chuán|업로드하다|我上传了照片。|wǒ shàng chuán le zhào piàn|나는 사진을 업로드했다.
5/5|上升|shàng shēng|상승하다;오르다|气温上升了。|qì wēn shàng shēng le|기온이 올랐다.
5/5|上下|shàng xià|위아래;가량|全家上下都很高兴。|quán jiā shàng xià dōu hěn gāo xìng|온 집안이 모두 기뻐한다.
5/5|上涨|shàng zhǎng|(값 등이) 오르다|房价上涨了。|fáng jià shàng zhǎng le|집값이 올랐다.
5/5|烧|shāo|태우다;끓이다;열나다|他发烧了。|tā fā shāo le|그는 열이 난다.
5/5|烧烤|shāo kǎo|바비큐;굽다|周末我们去烧烤。|zhōu mò wǒ men qù shāo kǎo|주말에 바비큐 하러 간다.
5/5|蛇|shé|뱀|我很怕蛇。|wǒ hěn pà shé|나는 뱀이 무섭다.
5/5|舍不得|shě bu de|아쉬워하다;아까워하다|我舍不得离开你。|wǒ shě bu de lí kāi nǐ|너를 떠나기 아쉬워.
5/5|舍得|shě de|아까워하지 않다|他舍得花钱。|tā shě de huā qián|그는 돈을 아끼지 않고 쓴다.
5/5|设备|shè bèi|설비;장비|这里的设备很新。|zhè li de shè bèi hěn xīn|이곳 장비는 새것이다.
5/5|设计|shè jì|설계하다;디자인|这件衣服是她设计的。|zhè jiàn yī fu shì tā shè jì de|이 옷은 그녀가 디자인한 것이다.
5/5|设立|shè lì|설립하다|学校设立了奖学金。|xué xiào shè lì le jiǎng xué jīn|학교는 장학금을 만들었다.
5/5|设施|shè shī|시설|学校的体育设施很全。|xué xiào de tǐ yù shè shī hěn quán|학교는 체육 시설이 잘 갖춰져 있다.
5/5|设置|shè zhì|설치하다;설정하다|请设置密码。|qǐng shè zhì mì mǎ|비밀번호를 설정하세요.
5/5|社区|shè qū|지역 사회;커뮤니티|社区里有个公园。|shè qū li yǒu ge gōng yuán|동네에 공원이 있다.
5/5|摄影|shè yǐng|촬영;사진 찍기|他学过三年摄影。|tā xué guo sān nián shè yǐng|그는 사진 촬영을 3년 배웠다.
5/5|伸|shēn|펴다;뻗다|请伸出手。|qǐng shēn chū shǒu|손을 내밀어 주세요.
5/5|身材|shēn cái|몸매;체격|她身材很好。|tā shēn cái hěn hǎo|그녀는 몸매가 좋다.
5/5|身份|shēn fèn|신분|请说明你的身份。|qǐng shuō míng nǐ de shēn fèn|신분을 밝혀 주세요.
5/5|深度|shēn dù|깊이;심도|湖的深度是十米。|hú de shēn dù shì shí mǐ|호수의 깊이는 10미터다.
5/5|深厚|shēn hòu|두텁다;깊다|他们感情深厚。|tā men gǎn qíng shēn hòu|그들은 정이 깊다.
5/5|深刻|shēn kè|(인상이) 깊다|他给我的印象很深刻。|tā gěi wǒ de yìn xiàng hěn shēn kè|그는 나에게 깊은 인상을 남겼다.
5/5|深入|shēn rù|깊이 들어가다;깊다|我们要深入了解。|wǒ men yào shēn rù liǎo jiě|우리는 깊이 이해해야 한다.
5/5|深远|shēn yuǎn|(영향이) 깊고 크다|这件事影响深远。|zhè jiàn shì yǐng xiǎng shēn yuǎn|이 일은 영향이 크고 깊다.
5/5|神话|shén huà|신화|神话故事里常常有龙。|shén huà gù shi li cháng cháng yǒu lóng|신화 이야기에는 용이 자주 나온다.
5/5|神秘|shén mì|신비하다|他的身份很神秘。|tā de shēn fèn hěn shén mì|그의 신분은 수수께끼에 싸여 있다.
5/5|升|shēng|오르다;리터|太阳升起来了。|tài yáng shēng qǐ lai le|해가 떠올랐다.
5/5|升级|shēng jí|업그레이드하다;승급하다|手机系统升级了。|shǒu jī xì tǒng shēng jí le|휴대폰 시스템이 업그레이드되었다.
5/5|升温|shēng wēn|기온이 오르다;고조되다|明天要升温。|míng tiān yào shēng wēn|내일은 기온이 오른다.
5/5|生产|shēng chǎn|생산하다|这家工厂生产汽车。|zhè jiā gōng chǎng shēng chǎn qì chē|이 공장은 자동차를 생산한다.
5/5|生存|shēng cún|생존하다|鱼离开水不能生存。|yú lí kāi shuǐ bù néng shēng cún|물고기는 물 없이 살 수 없다.
5/5|生动|shēng dòng|생동감 있다|他讲得很生动。|tā jiǎng de hěn shēng dòng|그는 생동감 있게 이야기한다.
5/5|生物|shēng wù|생물|海里有很多生物。|hǎi li yǒu hěn duō shēng wù|바다에는 생물이 많다.
5/5|生肖|shēng xiào|띠|你的生肖是什么？|nǐ de shēng xiào shì shén me|너는 무슨 띠니?
5/5|生长|shēng zhǎng|생장하다;자라다|植物生长很快。|zhí wù shēng zhǎng hěn kuài|식물이 빨리 자란다.
5/5|省份|shěng fèn|성(행정 구역)|你来自哪个省份？|nǐ lái zì nǎ ge shěng fèn|어느 성에서 왔나요?
5/5|省会|shěng huì|성의 행정 중심 도시|广州是广东的省会。|Guǎng zhōu shì Guǎng dōng de shěng huì|광저우는 광둥성의 성도다.
5/5|胜|shèng|이기다|我们队胜了。|wǒ men duì shèng le|우리 팀이 이겼다.
5/5|胜利|shèng lì|승리;승리하다|我们取得了胜利。|wǒ men qǔ dé le shèng lì|우리는 승리를 거두었다.
5/5|失恋|shī liàn|실연하다|他失恋了。|tā shī liàn le|그는 실연했다.
5/5|失眠|shī mián|불면;잠을 못 이루다|我昨晚失眠了。|wǒ zuó wǎn shī mián le|나는 어젯밤 잠을 못 잤다.
5/5|失误|shī wù|실수;실수하다|这是我的失误。|zhè shì wǒ de shī wù|이것은 내 실수다.
5/5|失业|shī yè|실업;실직하다|他去年失业了。|tā qù nián shī yè le|그는 작년에 실직했다.
5/5|诗|shī|시|他写了一首诗。|tā xiě le yī shǒu shī|그는 시 한 수를 썼다.
5/5|诗人|shī rén|시인|李白是诗人。|lǐ bái shì shī rén|이백은 시인이다.
5/5|湿|shī|젖다;습하다|我的衣服湿了。|wǒ de yī fu shī le|내 옷이 젖었다.
5/5|石头|shí tou|돌|路上有块石头。|lù shang yǒu kuài shí tou|길에 돌이 하나 있다.
5/5|时差|shí chā|시차|我还在倒时差。|wǒ hái zài dǎo shí chā|나는 아직 시차 적응 중이다.
5/5|时常|shí cháng|자주;늘|他时常来看我。|tā shí cháng lái kàn wǒ|그는 자주 나를 보러 온다.
5/5|时代|shí dài|시대|时代不同了。|shí dài bù tóng le|시대가 달라졌다.
5/5|时刻|shí kè|시각;항상|我时刻想着你。|wǒ shí kè xiǎng zhe nǐ|나는 늘 너를 생각한다.
5/5|时期|shí qī|시기|现在是重要时期。|xiàn zài shì zhòng yào shí qī|지금은 중요한 시기다.
5/5|实践|shí jiàn|실천;실천하다|理论要结合实践。|lǐ lùn yào jié hé shí jiàn|이론은 실천과 결합해야 한다.
5/5|实力|shí lì|실력|他很有实力。|tā hěn yǒu shí lì|그는 실력이 있다.
5/5|实施|shí shī|실시하다|计划开始实施。|jì huà kāi shǐ shí shī|계획이 실시되기 시작했다.
5/5|实习|shí xí|실습하다;인턴|我在公司实习。|wǒ zài gōng sī shí xí|나는 회사에서 인턴을 한다.
5/5|实现|shí xiàn|실현하다|他实现了梦想。|tā shí xiàn le mèng xiǎng|그는 꿈을 이루었다.
5/5|实行|shí xíng|실행하다|学校实行新规定。|xué xiào shí xíng xīn guī dìng|학교는 새 규정을 시행한다.
5/5|实验|shí yàn|실험|我们在做实验。|wǒ men zài zuò shí yàn|우리는 실험을 하고 있다.
5/5|实验室|shí yàn shì|실험실|他在实验室工作。|tā zài shí yàn shì gōng zuò|그는 실험실에서 일한다.
5/5|实用|shí yòng|실용적이다|这本书很实用。|zhè běn shū hěn shí yòng|이 책은 실용적이다.
5/5|食用|shí yòng|식용하다;먹다|这种花可以食用。|zhè zhǒng huā kě yǐ shí yòng|이 꽃은 먹을 수 있다.
5/5|使得|shǐ de|~하게 하다|天气使得比赛取消。|tiān qì shǐ de bǐ sài qǔ xiāo|날씨 때문에 경기가 취소되었다.
5/5|始终|shǐ zhōng|시종;줄곧|他始终没有放弃。|tā shǐ zhōng méi yǒu fàng qì|그는 끝까지 포기하지 않았다.
5/5|市民|shì mín|시민|市民喜欢这个公园。|shì mín xǐ huan zhè ge gōng yuán|시민들은 이 공원을 좋아한다.
5/5|式|shì|양식;식|这是中式家具。|zhè shì zhōng shì jiā jù|이것은 중국식 가구다.
5/5|似的|shì de|~와 같다|他高兴得像孩子似的。|tā gāo xìng de xiàng hái zi shì de|그는 아이처럼 기뻐했다.
5/5|事故|shì gù|사고|路上出了事故。|lù shang chū le shì gù|길에서 사고가 났다.
5/5|事件|shì jiàn|사건|警察正在调查这个事件。|jǐng chá zhèng zài diào chá zhè ge shì jiàn|경찰이 이 사건을 조사하고 있다.
5/5|事实|shì shí|사실|大家都知道这个事实。|dà jiā dōu zhī dào zhè ge shì shí|모두가 이 사실을 안다.
5/5|事物|shì wù|사물|他喜欢尝试新事物。|tā xǐ huan cháng shì xīn shì wù|그는 새로운 것을 시도하기 좋아한다.
5/5|事先|shì xiān|사전에;미리|请事先通知我。|qǐng shì xiān tōng zhī wǒ|미리 알려 주세요.
5/5|事业|shì yè|사업;일|他的事业很成功。|tā de shì yè hěn chéng gōng|그의 사업은 성공적이다.
5/5|试卷|shì juàn|시험지|请交试卷。|qǐng jiāo shì juàn|시험지를 제출하세요.
5/5|试验|shì yàn|시험하다;실험|他们在试验新药。|tā men zài shì yàn xīn yào|그들은 신약을 시험 중이다.
5/5|试用|shì yòng|시험 삼아 쓰다|你可以免费试用。|nǐ kě yǐ miǎn fèi shì yòng|무료로 사용해 볼 수 있다.
5/5|视为|shì wéi|~로 여기다|我把他视为朋友。|wǒ bǎ tā shì wéi péng you|나는 그를 친구로 여긴다.
5/5|适当|shì dàng|적당하다;적절하다|要适当休息。|yào shì dàng xiū xi|적당히 쉬어야 한다.
5/5|适用|shì yòng|적용되다;적합하게 쓰이다|这个方法不适用于孩子。|zhè ge fāng fǎ bù shì yòng yú hái zi|이 방법은 아이에게는 적용되지 않는다.
5/5|收获|shōu huò|수확;성과|这次旅行收获很大。|zhè cì lǚ xíng shōu huò hěn dà|이번 여행은 얻은 것이 많다.
5/5|收集|shōu jí|수집하다;모으다|他喜欢收集邮票。|tā xǐ huan shōu jí yóu piào|그는 우표 모으기를 좋아한다.
5/5|收看|shōu kàn|시청하다|欢迎收看节目。|huān yíng shōu kàn jié mù|프로그램 시청을 환영합니다.
5/5|手段|shǒu duàn|수단;방법|这只是赚钱的手段。|zhè zhǐ shì zhuàn qián de shǒu duàn|이것은 돈을 버는 수단일 뿐이다.
5/5|手工|shǒu gōng|수공;손으로 만듦|这个包是手工做的。|zhè ge bāo shì shǒu gōng zuò de|이 가방은 손으로 만든 것이다.
5/5|手术|shǒu shù|수술|他做了手术。|tā zuò le shǒu shù|그는 수술을 받았다.
5/5|手套|shǒu tào|장갑|天冷了，戴手套吧。|tiān lěng le dài shǒu tào ba|날이 추우니 장갑을 껴.
5/5|手续|shǒu xù|수속;절차|我在办手续。|wǒ zài bàn shǒu xù|나는 수속을 밟고 있다.
5/5|手指|shǒu zhǐ|손가락|我的手指很疼。|wǒ de shǒu zhǐ hěn téng|손가락이 아프다.
5/5|守|shǒu|지키다|大家要守时间。|dà jiā yào shǒu shí jiān|모두 시간을 지켜야 한다.
5/5|首次|shǒu cì|최초;처음으로|这是他首次参赛。|zhè shì tā shǒu cì cān sài|이번이 그의 첫 출전이다.
5/5|售价|shòu jià|판매 가격|这本书售价十元。|zhè běn shū shòu jià shí yuán|이 책의 판매가는 10위안이다.
5/5|书法|shū fǎ|서예|爷爷喜欢书法。|yé ye xǐ huan shū fǎ|할아버지는 서예를 좋아한다.
5/5|书房|shū fáng|서재|爸爸在书房看书。|bà ba zài shū fáng kàn shū|아버지는 서재에서 책을 읽는다.
5/5|书架|shū jià|책꽂이;책장|书架上有很多书。|shū jià shang yǒu hěn duō shū|책장에 책이 많다.
5/5|舒适|shū shì|편안하다;쾌적하다|这个房间很舒适。|zhè ge fáng jiān hěn shū shì|이 방은 쾌적하다.
5/5|输入|shū rù|입력하다;수입하다|请输入密码。|qǐng shū rù mì mǎ|비밀번호를 입력하세요.
5/5|蔬菜|shū cài|채소|多吃蔬菜。|duō chī shū cài|채소를 많이 먹어라.
5/5|熟练|shú liàn|숙련되다;능숙하다|他开车很熟练。|tā kāi chē hěn shú liàn|그는 운전이 능숙하다.
5/5|熟人|shú rén|잘 아는 사람|我碰见了一个熟人。|wǒ pèng jiàn le yī ge shú rén|나는 아는 사람을 만났다.
5/5|属于|shǔ yú|~에 속하다|胜利属于我们。|shèng lì shǔ yú wǒ men|승리는 우리의 것이다.
5/5|鼠标|shǔ biāo|(컴퓨터) 마우스|我的鼠标坏了。|wǒ de shǔ biāo huài le|내 마우스가 고장 났다.
5/5|束|shù|다발;묶다|他送我一束花。|tā sòng wǒ yī shù huā|그는 나에게 꽃 한 다발을 주었다.
5/5|树木|shù mù|나무;수목|公园里树木很多。|gōng yuán li shù mù hěn duō|공원에 나무가 많다.
5/5|数据|shù jù|데이터;수치|电脑里的数据丢了。|diàn nǎo li de shù jù diū le|컴퓨터의 데이터가 날아갔다.
5/5|摔|shuāi|넘어지다;떨어뜨리다|他摔倒了。|tā shuāi dǎo le|그는 넘어졌다.
5/5|双方|shuāng fāng|쌍방;양측|双方都同意了。|shuāng fāng dōu tóng yì le|양측 모두 동의했다.
5/5|水分|shuǐ fèn|수분|西瓜水分很多。|xī guā shuǐ fèn hěn duō|수박은 수분이 많다.
5/5|税|shuì|세금|我们要交税。|wǒ men yào jiāo shuì|우리는 세금을 내야 한다.
5/5|睡眠|shuì mián|수면|他最近睡眠不足。|tā zuì jìn shuì mián bù zú|그는 요즘 수면이 부족하다.
5/5|顺|shùn|순조롭다;~을 따라|顺着这条路走。|shùn zhe zhè tiáo lù zǒu|이 길을 따라가세요.
5/5|说不定|shuō bu dìng|아마도;~일지도 모른다|说不定他会来。|shuō bu dìng tā huì lái|어쩌면 그가 올지도 모른다.
5/5|说服|shuō fú|설득하다|我说服了妈妈。|wǒ shuō fú le mā ma|나는 엄마를 설득했다.
5/5|私人|sī rén|개인;사적인|这是私人问题。|zhè shì sī rén wèn tí|이것은 사적인 문제다.
5/5|思考|sī kǎo|사고하다;깊이 생각하다|让我思考一下。|ràng wǒ sī kǎo yī xià|생각 좀 해 볼게요.
5/5|思维|sī wéi|사유;사고방식|孩子的思维很活跃。|hái zi de sī wéi hěn huó yuè|아이들은 사고가 활발하다.
5/5|思想|sī xiǎng|사상;생각|他的思想很开放。|tā de sī xiǎng hěn kāi fàng|그는 생각이 개방적이다.
5/5|四处|sì chù|사방;여기저기|他四处找工作。|tā sì chù zhǎo gōng zuò|그는 여기저기 일자리를 찾는다.
5/5|四周|sì zhōu|주위;사방|房子四周都是树。|fáng zi sì zhōu dōu shì shù|집 주위는 온통 나무다.
5/5|似乎|sì hū|마치 ~인 것 같다|他似乎很累。|tā sì hū hěn lèi|그는 피곤한 것 같다.
5/5|搜|sōu|찾다;검색하다|你上网搜一下。|nǐ shàng wǎng sōu yī xià|인터넷에서 검색해 봐.
5/5|搜索|sōu suǒ|검색하다;수색하다|我在网上搜索信息。|wǒ zài wǎng shang sōu suǒ xìn xī|나는 인터넷에서 정보를 검색한다.
5/5|宿舍|sù shè|기숙사|我住在学生宿舍。|wǒ zhù zài xué sheng sù shè|나는 학생 기숙사에 산다.
5/5|酸甜苦辣|suān tián kǔ là|온갖 맛;인생의 고락|他尝过生活的酸甜苦辣。|tā cháng guò shēng huó de suān tián kǔ là|그는 인생의 온갖 고락을 겪었다.
5/5|随|suí|따르다;~대로|去不去随你。|qù bù qù suí nǐ|갈지 말지는 네 마음대로 해.
5/5|随后|suí hòu|뒤이어;곧이어|他随后就到。|tā suí hòu jiù dào|그는 곧 뒤따라 도착한다.
5/5|随时|suí shí|수시로;언제든지|你可以随时打电话。|nǐ kě yǐ suí shí dǎ diàn huà|언제든지 전화해도 돼.
5/5|随手|suí shǒu|~하는 김에;손이 가는 대로|请随手关门。|qǐng suí shǒu guān mén|드나들 때 문을 닫아 주세요.
5/5|随意|suí yì|마음대로;뜻대로|大家请随意。|dà jiā qǐng suí yì|모두 편하게 하세요.
5/5|碎|suì|부서지다;깨지다|杯子碎了。|bēi zi suì le|컵이 깨졌다.
5/5|损害|sǔn hài|손해를 끼치다;해치다|抽烟损害健康。|chōu yān sǔn hài jiàn kāng|흡연은 건강을 해친다.
5/5|损失|sǔn shī|손실;손해 보다|公司损失很大。|gōng sī sǔn shī hěn dà|회사의 손실이 크다.
5/5|缩短|suō duǎn|단축하다;줄이다|假期缩短了。|jià qī suō duǎn le|휴가가 단축되었다.
5/5|缩小|suō xiǎo|축소하다;줄이다|请把图片缩小。|qǐng bǎ tú piàn suō xiǎo|그림을 축소해 주세요.
5/5|所|suǒ|곳;~소(학교 등을 세는 단위)|这里有一所小学。|zhè li yǒu yī suǒ xiǎo xué|여기에 초등학교가 하나 있다.
5/5|锁|suǒ|자물쇠;잠그다|请把门锁上。|qǐng bǎ mén suǒ shàng|문을 잠가 주세요.
5/5|他人|tā rén|타인;남|要尊重他人。|yào zūn zhòng tā rén|남을 존중해야 한다.
5/5|台灯|tái dēng|탁상용 스탠드|桌上有一个台灯。|zhuō shang yǒu yī ge tái dēng|책상에 스탠드가 있다.
5/5|台阶|tái jiē|계단|小心台阶。|xiǎo xīn tái jiē|계단을 조심하세요.
5/5|太太|tài tai|부인;아내|王太太很热情。|wáng tài tai hěn rè qíng|왕 부인은 친절하다.
5/5|谈话|tán huà|이야기하다;대화|老师找我谈话。|lǎo shī zhǎo wǒ tán huà|선생님이 면담하자고 나를 부르셨다.
5/5|桃|táo|복숭아|这个桃很甜。|zhè ge táo hěn tián|이 복숭아는 달다.
5/5|套|tào|세트;벌|我买了一套衣服。|wǒ mǎi le yī tào yī fu|나는 옷 한 벌을 샀다.
5/5|特产|tè chǎn|특산물|这是我们家乡的特产。|zhè shì wǒ men jiā xiāng de tè chǎn|이것은 우리 고향 특산물이다.
5/5|特色|tè sè|특색|这家店很有特色。|zhè jiā diàn hěn yǒu tè sè|이 가게는 특색이 있다.
5/5|特殊|tè shū|특수하다;특별하다|今天情况特殊。|jīn tiān qíng kuàng tè shū|오늘은 상황이 특별하다.
5/5|特有|tè yǒu|특유하다;고유하다|这是中国特有的动物。|zhè shì Zhōng guó tè yǒu de dòng wù|이것은 중국 고유의 동물이다.
5/5|特征|tè zhēng|특징|这种鸟特征明显。|zhè zhǒng niǎo tè zhēng míng xiǎn|이 새는 특징이 뚜렷하다.
5/5|疼痛|téng tòng|아픔;통증|疼痛减轻了。|téng tòng jiǎn qīng le|통증이 줄었다.
5/5|提倡|tí chàng|제창하다;장려하다|我们提倡节约。|wǒ men tí chàng jié yuē|우리는 절약을 장려한다.
5/5|提交|tí jiāo|제출하다|请按时提交作业。|qǐng àn shí tí jiāo zuò yè|제때 숙제를 제출하세요.
5/5|提起|tí qǐ|말을 꺼내다;들어 올리다|他常提起你。|tā cháng tí qǐ nǐ|그는 자주 네 얘기를 한다.
5/5|提升|tí shēng|향상시키다;승진시키다|要提升服务质量。|yào tí shēng fú wù zhì liàng|서비스 품질을 높여야 한다.
5/5|提问|tí wèn|질문하다|欢迎大家提问。|huān yíng dà jiā tí wèn|질문해 주시기 바랍니다.
5/5|题目|tí mù|제목;문제|这个题目很难。|zhè ge tí mù hěn nán|이 문제는 어렵다.
5/5|体会|tǐ huì|몸소 느끼다;체득;느낀 바|我体会到了父母的辛苦。|wǒ tǐ huì dào le fù mǔ de xīn kǔ|나는 부모님의 고생을 몸소 느꼈다.
5/5|体力|tǐ lì|체력|跑步需要体力。|pǎo bù xū yào tǐ lì|달리기는 체력이 필요하다.
5/5|体现|tǐ xiàn|구현하다;드러내다|这体现了他的性格。|zhè tǐ xiàn le tā de xìng gé|이것은 그의 성격을 보여 준다.
5/5|体验|tǐ yàn|체험하다|我想体验一下农村生活。|wǒ xiǎng tǐ yàn yī xià nóng cūn shēng huó|농촌 생활을 한번 체험해 보고 싶다.
5/5|替|tì|대신하다|我替你去。|wǒ tì nǐ qù|내가 너 대신 갈게.
5/5|天空|tiān kōng|하늘|天空很蓝。|tiān kōng hěn lán|하늘이 파랗다.
5/5|天上|tiān shang|하늘(에)|天上有很多星星。|tiān shang yǒu hěn duō xīng xing|하늘에 별이 많다.
5/5|甜品|tián pǐn|디저트|饭后来点儿甜品吧。|fàn hòu lái diǎnr tián pǐn ba|식후에 디저트 좀 먹자.
5/5|填|tián|채우다;기입하다|请填一下表。|qǐng tián yī xià biǎo|표를 작성해 주세요.
5/5|挑|tiāo|고르다|你挑一个吧。|nǐ tiāo yī ge ba|하나 골라 봐.
5/5|挑选|tiāo xuǎn|고르다;선택하다|我在挑选礼物。|wǒ zài tiāo xuǎn lǐ wù|나는 선물을 고르고 있다.
5/5|调皮|tiáo pí|장난이 심하다;개구지다|这孩子很调皮。|zhè hái zi hěn tiáo pí|이 아이는 장난꾸러기다.
5/5|调整|tiáo zhěng|조정하다|我们调整了时间。|wǒ men tiáo zhěng le shí jiān|우리는 시간을 조정했다.
5/5|挑战|tiǎo zhàn|도전하다;도전|我想挑战自己。|wǒ xiǎng tiǎo zhàn zì jǐ|나는 나 자신에게 도전하고 싶다.
5/5|跳高|tiào gāo|높이뛰기|他参加跳高比赛。|tā cān jiā tiào gāo bǐ sài|그는 높이뛰기 경기에 나간다.
5/5|跳远|tiào yuǎn|멀리뛰기|她擅长跳远。|tā shàn cháng tiào yuǎn|그녀는 멀리뛰기를 잘한다.
5/5|贴|tiē|붙이다|墙上贴着一张画。|qiáng shang tiē zhe yī zhāng huà|벽에 그림이 붙어 있다.
5/5|铁路|tiě lù|철도|村子旁边有一条铁路。|cūn zi páng biān yǒu yī tiáo tiě lù|마을 옆에 철길이 하나 있다.
5/5|停留|tíng liú|머무르다|我们在北京停留两天。|wǒ men zài Běi jīng tíng liú liǎng tiān|우리는 베이징에 이틀 머문다.
5/5|通常|tōng cháng|보통;통상|我通常六点起床。|wǒ tōng cháng liù diǎn qǐ chuáng|나는 보통 6시에 일어난다.
5/5|通行|tōng xíng|통행하다;통용되다|这里禁止通行。|zhè li jìn zhǐ tōng xíng|여기는 통행금지다.
5/5|同|tóng|같다;함께|我同他一起去。|wǒ tóng tā yī qǐ qù|나는 그와 함께 간다.
5/5|同情|tóng qíng|동정하다|我很同情他。|wǒ hěn tóng qíng tā|나는 그를 매우 동정한다.
5/5|同一|tóng yī|동일하다|我们在同一个班。|wǒ men zài tóng yī ge bān|우리는 같은 반이다.
5/5|统计|tǒng jì|통계;통계를 내다|请统计一下人数。|qǐng tǒng jì yī xià rén shù|인원수를 집계해 주세요.
5/5|统一|tǒng yī|통일하다;일치된|大家意见不统一。|dà jiā yì jiàn bù tǒng yī|모두의 의견이 일치하지 않는다.
5/5|痛苦|tòng kǔ|고통;괴롭다|他感到很痛苦。|tā gǎn dào hěn tòng kǔ|그는 매우 괴로워한다.
5/5|投|tóu|던지다;넣다|他把球投进了。|tā bǎ qiú tóu jìn le|그는 공을 넣었다.
5/5|投入|tóu rù|투입하다;몰두하다|他工作很投入。|tā gōng zuò hěn tóu rù|그는 일에 몰두한다.
5/5|突出|tū chū|두드러지다;돌출하다|他的成绩很突出。|tā de chéng jì hěn tū chū|그의 성적은 두드러진다.
5/5|图画|tú huà|그림|这本书里有很多图画。|zhè běn shū li yǒu hěn duō tú huà|이 책에는 그림이 많다.
5/5|图书|tú shū|도서;책|图书馆有很多图书。|tú shū guǎn yǒu hěn duō tú shū|도서관에는 책이 많다.
5/5|土地|tǔ dì|토지;땅|农民很爱这块土地。|nóng mín hěn ài zhè kuài tǔ dì|농민은 이 땅을 무척 아낀다.
5/5|土豆|tǔ dòu|감자|土豆可以做很多菜。|tǔ dòu kě yǐ zuò hěn duō cài|감자로는 여러 가지 요리를 만들 수 있다.
5/5|兔子|tù zi|토끼|兔子跑得很快。|tù zi pǎo de hěn kuài|토끼는 빨리 달린다.
5/5|团|tuán|단체;둥근 덩어리|他加入了旅游团。|tā jiā rù le lǚ yóu tuán|그는 여행단에 합류했다.
5/5|团队|tuán duì|팀;단체|我们是一个团队。|wǒ men shì yī ge tuán duì|우리는 한 팀이다.
5/5|推动|tuī dòng|추진하다;밀고 나가다|科技推动社会发展。|kē jì tuī dòng shè huì fā zhǎn|과학 기술은 사회 발전을 이끈다.
5/5|推广|tuī guǎng|널리 보급하다|学校推广普通话。|xué xiào tuī guǎng pǔ tōng huà|학교는 표준어를 보급한다.
5/5|推荐|tuī jiàn|추천하다|请推荐一本书。|qǐng tuī jiàn yī běn shū|책 한 권 추천해 주세요.
5/5|推进|tuī jìn|추진하다|工作正在推进。|gōng zuò zhèng zài tuī jìn|일이 추진되고 있다.
5/5|退|tuì|물러나다;반품하다|我想退这件衣服。|wǒ xiǎng tuì zhè jiàn yī fu|이 옷을 반품하고 싶어요.
5/5|退出|tuì chū|탈퇴하다;퇴장하다|他退出了比赛。|tā tuì chū le bǐ sài|그는 경기에서 기권했다.
5/5|退还|tuì huán|돌려주다;반환하다|押金会退还给你。|yā jīn huì tuì huán gěi nǐ|보증금은 돌려드립니다.
5/5|退休|tuì xiū|퇴직하다;은퇴하다|爷爷退休了。|yé ye tuì xiū le|할아버지는 은퇴하셨다.
5/5|拖鞋|tuō xié|슬리퍼|请换拖鞋。|qǐng huàn tuō xié|슬리퍼로 갈아신으세요.
5/5|外部|wài bù|외부|房子外部很漂亮。|fáng zi wài bù hěn piào liang|집의 외부는 예쁘다.
5/5|外公|wài gōng|외할아버지|外公很喜欢我。|wài gōng hěn xǐ huan wǒ|외할아버지는 나를 아주 좋아하신다.
5/5|外观|wài guān|외관|这辆车外观很漂亮。|zhè liàng chē wài guān hěn piào liang|이 차는 외관이 예쁘다.
5/5|外婆|wài pó|외할머니|我去看外婆。|wǒ qù kàn wài pó|외할머니를 뵈러 간다.
5/5|外形|wài xíng|외형;모양|这个手机外形很好看。|zhè ge shǒu jī wài xíng hěn hǎo kàn|이 휴대폰은 모양이 예쁘다.
5/5|弯|wān|굽다;구부리다|这条路很弯。|zhè tiáo lù hěn wān|이 길은 구불구불하다.
5/5|完美|wán měi|완벽하다|没有人是完美的。|méi yǒu rén shì wán měi de|완벽한 사람은 없다.
5/5|完善|wán shàn|완비되다;보완하다|制度还需要完善。|zhì dù hái xū yào wán shàn|제도는 더 보완해야 한다.
5/5|完整|wán zhěng|온전하다;완전하다|请说一个完整的句子。|qǐng shuō yī ge wán zhěng de jù zi|완전한 문장으로 말해 보세요.
5/5|玩具|wán jù|장난감|弟弟有很多玩具。|dì di yǒu hěn duō wán jù|남동생은 장난감이 많다.
5/5|万一|wàn yī|만일;만에 하나|万一下雨怎么办？|wàn yī xià yǔ zěn me bàn|만약 비가 오면 어쩌지?
5/5|网络|wǎng luò|네트워크;인터넷|这里网络不好。|zhè li wǎng luò bù hǎo|여기는 인터넷이 좋지 않다.
5/5|往返|wǎng fǎn|왕복하다|我买了往返票。|wǒ mǎi le wǎng fǎn piào|나는 왕복표를 샀다.
5/5|危害|wēi hài|해를 끼치다;위해|抽烟危害健康。|chōu yān wēi hài jiàn kāng|흡연은 건강에 해롭다.
5/5|威胁|wēi xié|위협하다;위협|污染威胁着健康。|wū rǎn wēi xié zhe jiàn kāng|오염은 건강을 위협한다.
5/5|微笑|wēi xiào|미소;미소 짓다|她对我微笑。|tā duì wǒ wēi xiào|그녀는 나에게 미소 지었다.
5/5|违法|wéi fǎ|법을 어기다|这样做是违法的。|zhè yàng zuò shì wéi fǎ de|이렇게 하는 것은 불법이다.
5/5|违反|wéi fǎn|위반하다|他违反了规定。|tā wéi fǎn le guī dìng|그는 규정을 위반했다.
5/5|围|wéi|둘러싸다;두르다|大家围着老师。|dà jiā wéi zhe lǎo shī|모두가 선생님을 둘러쌌다.
5/5|围巾|wéi jīn|목도리;스카프|她戴着一条围巾。|tā dài zhe yī tiáo wéi jīn|그녀는 목도리를 하고 있다.
5/5|围绕|wéi rào|둘러싸다;~을 중심으로 하다|地球围绕太阳转。|dì qiú wéi rào tài yáng zhuàn|지구는 태양 주위를 돈다.
5/5|唯一|wéi yī|유일하다|这是唯一的办法。|zhè shì wéi yī de bàn fǎ|이것이 유일한 방법이다.
5/5|维持|wéi chí|유지하다|请维持秩序。|qǐng wéi chí zhì xù|질서를 유지해 주세요.
5/5|维修|wéi xiū|수리하다;정비하다|电梯正在维修。|diàn tī zhèng zài wéi xiū|엘리베이터는 수리 중이다.
5/5|伟大|wěi dà|위대하다|母爱很伟大。|mǔ ài hěn wěi dà|어머니의 사랑은 위대하다.
5/5|尾巴|wěi ba|꼬리|小狗摇尾巴。|xiǎo gǒu yáo wěi ba|강아지가 꼬리를 흔든다.
5/5|未来|wèi lái|미래|未来会更好。|wèi lái huì gèng hǎo|미래는 더 좋아질 것이다.
5/5|位于|wèi yú|~에 위치하다|学校位于市中心。|xué xiào wèi yú shì zhōng xīn|학교는 시내 중심에 있다.
5/5|位置|wèi zhì|위치;자리|请在自己的位置上坐好。|qǐng zài zì jǐ de wèi zhì shàng zuò hǎo|자기 자리에 바르게 앉아 주세요.
5/5|胃|wèi|위(장기)|我胃疼。|wǒ wèi téng|나는 위가 아프다.
5/5|温暖|wēn nuǎn|따뜻하다;온난하다|房间里很温暖。|fáng jiān li hěn wēn nuǎn|방 안이 따뜻하다.
5/5|文学|wén xué|문학|他喜欢中国文学。|tā xǐ huan Zhōng guó wén xué|그는 중국 문학을 좋아한다.
5/5|稳定|wěn dìng|안정되다|他的工作很稳定。|tā de gōng zuò hěn wěn dìng|그의 직업은 안정적이다.
5/5|问卷|wèn juàn|설문지|请填一下问卷。|qǐng tián yī xià wèn juàn|설문지를 작성해 주세요.
5/5|卧室|wò shì|침실|卧室里有一张大床。|wò shì li yǒu yī zhāng dà chuáng|침실에 큰 침대가 하나 있다.
5/5|握|wò|쥐다;잡다|握住我的手。|wò zhù wǒ de shǒu|내 손을 잡아.
5/5|握手|wò shǒu|악수하다|我们握手吧。|wǒ men wò shǒu ba|우리 악수하자.
5/5|无关|wú guān|관계없다;무관하다|这事与我无关。|zhè shì yǔ wǒ wú guān|이 일은 나와 상관없다.
5/5|无奈|wú nài|어쩔 수 없다|他无奈地摇了摇头。|tā wú nài de yáo le yáo tóu|그는 어쩔 수 없다는 듯 고개를 저었다.
5/5|无数|wú shù|무수하다;셀 수 없다|天上有无数星星。|tiān shang yǒu wú shù xīng xing|하늘에 무수한 별이 있다.
5/5|无限|wú xiàn|무한하다|未来有无限可能。|wèi lái yǒu wú xiàn kě néng|미래에는 무한한 가능성이 있다.
5/5|无效|wú xiào|무효이다;효과가 없다|这张票无效。|zhè zhāng piào wú xiào|이 표는 무효이다.
5/5|五颜六色|wǔ yán liù sè|형형색색;여러 가지 빛깔|花园里开着五颜六色的花。|huā yuán li kāi zhe wǔ yán liù sè de huā|정원에 형형색색의 꽃이 피어 있다.
5/5|武术|wǔ shù|무술|他在学武术。|tā zài xué wǔ shù|그는 무술을 배운다.
5/5|舞蹈|wǔ dǎo|무용;춤|她从小学习舞蹈。|tā cóng xiǎo xué xí wǔ dǎo|그녀는 어릴 때부터 무용을 배웠다.
5/5|舞台|wǔ tái|무대|他站在舞台上。|tā zhàn zài wǔ tái shang|그는 무대 위에 서 있다.
5/5|物价|wù jià|물가|物价上涨了。|wù jià shàng zhǎng le|물가가 올랐다.
5/5|物理|wù lǐ|물리|他的物理成绩很好。|tā de wù lǐ chéng jì hěn hǎo|그는 물리 성적이 좋다.
5/5|物品|wù pǐn|물품;물건|请带好个人物品。|qǐng dài hǎo gè rén wù pǐn|개인 물품을 잘 챙기세요.
5/5|物业|wù yè|건물 관리;부동산|我给物业打电话。|wǒ gěi wù yè dǎ diàn huà|나는 관리사무소에 전화한다.
5/5|物质|wù zhì|물질|水是一种物质。|shuǐ shì yī zhǒng wù zhì|물은 일종의 물질이다.
5/5|雾|wù|안개|今天有大雾。|jīn tiān yǒu dà wù|오늘은 안개가 짙다.
5/5|西餐|xī cān|양식;서양 요리|我们去吃西餐。|wǒ men qù chī xī cān|우리는 양식을 먹으러 간다.
5/5|西装|xī zhuāng|양복;정장|他穿着西装。|tā chuān zhe xī zhuāng|그는 양복을 입고 있다.
5/5|吸管|xī guǎn|빨대|请给我一根吸管。|qǐng gěi wǒ yī gēn xī guǎn|빨대 하나 주세요.
5/5|吸收|xī shōu|흡수하다|植物吸收水分。|zhí wù xī shōu shuǐ fèn|식물은 수분을 흡수한다.
5/5|戏|xì|연극;극|这出戏很好看。|zhè chū xì hěn hǎo kàn|이 연극은 재미있다.
5/5|戏剧|xì jù|연극;희곡|她研究戏剧。|tā yán jiū xì jù|그녀는 연극을 연구한다.
5/5|系统|xì tǒng|시스템;체계|系统出问题了。|xì tǒng chū wèn tí le|시스템에 문제가 생겼다.
5/5|细节|xì jié|세부 사항;디테일|请注意细节。|qǐng zhù yì xì jié|세부 사항에 주의하세요.
5/5|下载|xià zài|다운로드하다|这首歌可以免费下载。|zhè shǒu gē kě yǐ miǎn fèi xià zài|이 노래는 무료로 내려받을 수 있다.
5/5|先后|xiān hòu|선후;잇따라|他们先后离开了。|tā men xiān hòu lí kāi le|그들은 잇따라 떠났다.
5/5|先进|xiān jìn|선진적이다|这里的技术很先进。|zhè li de jì shù hěn xiān jìn|이곳의 기술은 선진적이다.
5/5|闲|xián|한가하다|我今天很闲。|wǒ jīn tiān hěn xián|나는 오늘 한가하다.
5/5|显得|xiǎn de|~하게 보이다|她显得很年轻。|tā xiǎn de hěn nián qīng|그녀는 젊어 보인다.
5/5|显然|xiǎn rán|분명히;명백하다|他显然生气了。|tā xiǎn rán shēng qì le|그는 분명히 화가 났다.
5/5|显示|xiǎn shì|보여 주다;표시하다|屏幕显示时间。|píng mù xiǎn shì shí jiān|화면에 시간이 표시된다.
5/5|县|xiàn|현(행정 구역)|他住在一个小县。|tā zhù zài yī ge xiǎo xiàn|그는 작은 현에 산다.
5/5|现场|xiàn chǎng|현장|记者到了现场。|jì zhě dào le xiàn chǎng|기자가 현장에 도착했다.
5/5|现代|xiàn dài|현대|现代生活离不开网络。|xiàn dài shēng huó lí bù kāi wǎng luò|현대 생활은 인터넷을 떼어 놓을 수 없다.
5/5|现代化|xiàn dài huà|현대화;현대적이다|这座城市很现代化。|zhè zuò chéng shì hěn xiàn dài huà|이 도시는 아주 현대적이다.
5/5|现实|xiàn shí|현실;현실적이다|梦想和现实不同。|mèng xiǎng hé xiàn shí bù tóng|꿈과 현실은 다르다.
5/5|现象|xiàn xiàng|현상|下雨是一种自然现象。|xià yǔ shì yī zhǒng zì rán xiàn xiàng|비가 내리는 것은 자연 현상이다.
5/5|现状|xiàn zhuàng|현상;현재 상황|我们要改变现状。|wǒ men yào gǎi biàn xiàn zhuàng|우리는 현 상황을 바꿔야 한다.
5/5|限制|xiàn zhì|제한하다;제한|这里限制车速。|zhè li xiàn zhì chē sù|여기는 차량 속도를 제한한다.
5/5|线路|xiàn lù|노선;선로|这条公交线路很长。|zhè tiáo gōng jiāo xiàn lù hěn cháng|이 버스 노선은 길다.
5/5|乡|xiāng|시골;고향|他回乡了。|tā huí xiāng le|그는 고향으로 돌아갔다.
5/5|乡村|xiāng cūn|농촌;시골|乡村很安静。|xiāng cūn hěn ān jìng|시골은 조용하다.
5/5|相处|xiāng chǔ|함께 지내다|我们相处得很好。|wǒ men xiāng chǔ de hěn hǎo|우리는 잘 지낸다.
5/5|相当|xiāng dāng|상당히;맞먹다|今天相当冷。|jīn tiān xiāng dāng lěng|오늘은 상당히 춥다.
5/5|相对|xiāng duì|상대적으로;마주하다|这里相对安全。|zhè li xiāng duì ān quán|이곳은 비교적 안전하다.
5/5|相关|xiāng guān|관련되다|请看相关资料。|qǐng kàn xiāng guān zī liào|관련 자료를 보세요.
5/5|相似|xiāng sì|비슷하다|他们的性格很相似。|tā men de xìng gé hěn xiāng sì|그들의 성격은 비슷하다.
5/5|享受|xiǎng shòu|누리다;즐기다|我们享受假期。|wǒ men xiǎng shòu jià qī|우리는 휴가를 즐긴다.
5/5|响声|xiǎng shēng|소리;울림|外面传来很大的响声。|wài miàn chuán lái hěn dà de xiǎng shēng|밖에서 큰 소리가 들려왔다.
5/5|想念|xiǎng niàn|그리워하다|我很想念家人。|wǒ hěn xiǎng niàn jiā rén|나는 가족이 무척 그립다.
5/5|想象|xiǎng xiàng|상상하다;상상|很难想象那种生活。|hěn nán xiǎng xiàng nà zhǒng shēng huó|그런 생활은 상상하기 어렵다.
5/5|向上|xiàng shàng|위로;향상하다|请向上看。|qǐng xiàng shàng kàn|위를 보세요.
5/5|项目|xiàng mù|프로젝트;항목|这个项目很重要。|zhè ge xiàng mù hěn zhòng yào|이 프로젝트는 중요하다.
5/5|相册|xiàng cè|앨범;사진첩|我在看相册。|wǒ zài kàn xiàng cè|나는 앨범을 보고 있다.
5/5|象征|xiàng zhēng|상징하다;상징|鸽子象征和平。|gē zi xiàng zhēng hé píng|비둘기는 평화를 상징한다.
5/5|橡皮|xiàng pí|지우개|借我用一下橡皮。|jiè wǒ yòng yī xià xiàng pí|지우개 좀 빌려줘.
5/5|消费|xiāo fèi|소비하다;소비|这里消费很高。|zhè li xiāo fèi hěn gāo|여기는 소비 비용이 높다.
5/5|消费者|xiāo fèi zhě|소비자|商店要保护消费者。|shāng diàn yào bǎo hù xiāo fèi zhě|상점은 소비자를 보호해야 한다.
5/5|消化|xiāo huà|소화하다|这种食物不好消化。|zhè zhǒng shí wù bù hǎo xiāo huà|이런 음식은 소화가 잘 안 된다.
5/5|消极|xiāo jí|소극적이다;부정적이다|别这么消极。|bié zhè me xiāo jí|그렇게 부정적으로 굴지 마.
5/5|消失|xiāo shī|사라지다|他突然消失了。|tā tū rán xiāo shī le|그는 갑자기 사라졌다.
5/5|销量|xiāo liàng|판매량|今年销量增加了。|jīn nián xiāo liàng zēng jiā le|올해 판매량이 늘었다.
5/5|销售|xiāo shòu|판매하다;판매|他负责销售汽车。|tā fù zé xiāo shòu qì chē|그는 자동차 판매를 담당한다.
5/5|小型|xiǎo xíng|소형|这是一家小型公司。|zhè shì yī jiā xiǎo xíng gōng sī|이곳은 소형 회사이다.
5/5|小于|xiǎo yú|~보다 작다|三小于五。|sān xiǎo yú wǔ|3은 5보다 작다.
5/5|效率|xiào lǜ|효율|他的工作效率很高。|tā de gōng zuò xiào lǜ hěn gāo|그의 업무 효율은 높다.
5/5|协议|xié yì|협의;합의서|双方签了协议。|shuāng fāng qiān le xié yì|양측이 합의서에 서명했다.
5/5|斜|xié|비스듬하다;기울다|这条线是斜的。|zhè tiáo xiàn shì xié de|이 선은 비스듬하다.
5/5|写作|xiě zuò|글쓰기;글을 쓰다|他每天练习写作。|tā měi tiān liàn xí xiě zuò|그는 매일 글쓰기를 연습한다.
5/5|心理|xīn lǐ|심리|他学习心理学。|tā xué xí xīn lǐ xué|그는 심리학을 공부한다.
5/5|心态|xīn tài|마음가짐;심리 상태|保持好心态。|bǎo chí hǎo xīn tài|좋은 마음가짐을 유지해라.
5/5|欣赏|xīn shǎng|감상하다;높이 평가하다|我们欣赏风景。|wǒ men xīn shǎng fēng jǐng|우리는 풍경을 감상한다.
5/5|新郎|xīn láng|신랑|新郎很帅。|xīn láng hěn shuài|신랑이 잘생겼다.
5/5|新娘|xīn niáng|신부|新娘很漂亮。|xīn niáng hěn piào liang|신부가 예쁘다.
5/5|新人|xīn rén|신인;신랑 신부|他是公司的新人。|tā shì gōng sī de xīn rén|그는 회사의 신입이다.
5/5|新型|xīn xíng|신형;새로운 유형|公司推出了一款新型手机。|gōng sī tuī chū le yī kuǎn xīn xíng shǒu jī|회사는 신형 휴대폰을 출시했다.
5/5|信封|xìn fēng|편지 봉투|他把信装进了信封。|tā bǎ xìn zhuāng jìn le xìn fēng|그는 편지를 봉투에 넣었다.
5/5|信任|xìn rèn|신임하다;신뢰|我很信任他。|wǒ hěn xìn rèn tā|나는 그를 매우 신뢰한다.
5/5|信用|xìn yòng|신용|他很讲信用。|tā hěn jiǎng xìn yòng|그는 신용을 잘 지킨다.
5/5|行程|xíng chéng|여정;일정|行程安排好了。|xíng chéng ān pái hǎo le|일정을 다 짰다.
5/5|行动|xíng dòng|행동하다;행동|我们马上行动。|wǒ men mǎ shàng xíng dòng|우리는 바로 행동한다.
5/5|行人|xíng rén|행인;보행자|路上行人很多。|lù shang xíng rén hěn duō|길에 행인이 많다.
5/5|行驶|xíng shǐ|(차량이) 달리다;운행하다|汽车正在行驶。|qì chē zhèng zài xíng shǐ|차가 달리고 있다.
5/5|行为|xíng wéi|행위;행동|这种行为不好。|zhè zhǒng xíng wéi bù hǎo|이런 행위는 좋지 않다.
5/5|行走|xíng zǒu|걷다|老人行走很慢。|lǎo rén xíng zǒu hěn màn|노인은 걸음이 느리다.
5/5|形成|xíng chéng|형성하다;이루다|他形成了好习惯。|tā xíng chéng le hǎo xí guàn|그는 좋은 습관을 들였다.
5/5|形容|xíng róng|형용하다;묘사하다|这种美无法形容。|zhè zhǒng měi wú fǎ xíng róng|이 아름다움은 형용할 수 없다.
5/5|形式|xíng shì|형식|考试形式变了。|kǎo shì xíng shì biàn le|시험 형식이 바뀌었다.
5/5|形势|xíng shì|형세;정세|现在形势很好。|xiàn zài xíng shì hěn hǎo|지금은 정세가 좋다.
5/5|形象|xíng xiàng|이미지;형상|公司很重视形象。|gōng sī hěn zhòng shì xíng xiàng|회사는 이미지를 중시한다.
5/5|形状|xíng zhuàng|모양;형태|月亮的形状变了。|yuè liang de xíng zhuàng biàn le|달의 모양이 변했다.
5/5|幸运|xìng yùn|행운이다;운이 좋다|我很幸运。|wǒ hěn xìng yùn|나는 운이 좋다.
5/5|性质|xìng zhì|성질;성격|这两件事性质不同。|zhè liǎng jiàn shì xìng zhì bù tóng|이 두 일은 성격이 다르다.
5/5|休闲|xiū xián|여가;한가롭게 보내다|周末适合休闲。|zhōu mò shì hé xiū xián|주말은 여가를 보내기 좋다.
5/5|修改|xiū gǎi|수정하다;고치다|请修改这篇作文。|qǐng xiū gǎi zhè piān zuò wén|이 작문을 고쳐 주세요.
5/5|修建|xiū jiàn|건설하다;짓다|这里要修建一座桥。|zhè li yào xiū jiàn yī zuò qiáo|여기에 다리를 건설하려 한다.
5/5|虚心|xū xīn|겸손하다;겸허하다|他虚心向别人学习。|tā xū xīn xiàng bié ren xué xí|그는 겸손하게 남에게 배운다.
5/5|需|xū|필요하다;요구되다|入场需买票。|rù chǎng xū mǎi piào|입장하려면 표를 사야 한다.
5/5|需求|xū qiú|수요;요구|市场需求很大。|shì chǎng xū qiú hěn dà|시장 수요가 크다.
5/5|宣布|xuān bù|선포하다;발표하다|老师宣布了结果。|lǎo shī xuān bù le jié guǒ|선생님이 결과를 발표했다.
5/5|宣传|xuān chuán|홍보하다;선전|他们在宣传新产品。|tā men zài xuān chuán xīn chǎn pǐn|그들은 신제품을 홍보하고 있다.
5/5|选手|xuǎn shǒu|선수;참가자|每个选手都很努力。|měi ge xuǎn shǒu dōu hěn nǔ lì|모든 선수가 열심히 한다.
5/5|学分|xué fēn|학점|这门课有三个学分。|zhè mén kè yǒu sān ge xué fēn|이 과목은 3학점이다.
5/5|学科|xué kē|학과;학문 분야|数学是重要的学科。|shù xué shì zhòng yào de xué kē|수학은 중요한 학문 분야이다.
5/5|学历|xué lì|학력|他的学历很高。|tā de xué lì hěn gāo|그는 학력이 높다.
5/5|学年|xué nián|학년도|新学年开始了。|xīn xué nián kāi shǐ le|새 학년이 시작되었다.
5/5|学术|xué shù|학술|他参加学术会议。|tā cān jiā xué shù huì yì|그는 학술 회의에 참석한다.
5/5|学者|xué zhě|학자|他是一位有名的学者。|tā shì yī wèi yǒu míng de xué zhě|그는 유명한 학자이다.
5/5|雪糕|xuě gāo|아이스크림 바;하드|天太热了，吃根雪糕吧。|tiān tài rè le chī gēn xuě gāo ba|날이 너무 더우니 아이스바 하나 먹자.
5/5|寻找|xún zhǎo|찾다|他在寻找工作。|tā zài xún zhǎo gōng zuò|그는 일자리를 찾고 있다.
5/5|询问|xún wèn|문의하다;묻다|我向他询问价格。|wǒ xiàng tā xún wèn jià gé|나는 그에게 가격을 물었다.
5/5|训练|xùn liàn|훈련하다;훈련|运动员每天训练。|yùn dòng yuán měi tiān xùn liàn|운동선수는 매일 훈련한다.
5/5|迅速|xùn sù|신속하다;빠르다|天气迅速变冷。|tiān qì xùn sù biàn lěng|날씨가 빠르게 추워진다.
5/5|压岁钱|yā suì qián|세뱃돈|孩子收到了压岁钱。|hái zi shōu dào le yā suì qián|아이가 세뱃돈을 받았다.
5/5|呀|ya|(감탄·어기 조사) 아, 야|是你呀！|shì nǐ ya|너였구나!
5/5|押金|yā jīn|보증금|住酒店要交押金。|zhù jiǔ diàn yào jiāo yā jīn|호텔에 묵으려면 보증금을 내야 한다.
5/5|鸭子|yā zi|오리|河里有鸭子。|hé li yǒu yā zi|강에 오리가 있다.
5/5|牙齿|yá chǐ|치아;이|要保护牙齿。|yào bǎo hù yá chǐ|치아를 보호해야 한다.
5/5|延长|yán cháng|연장하다|假期延长了两天。|jià qī yán cháng le liǎng tiān|휴가가 이틀 연장되었다.
5/5|严肃|yán sù|엄숙하다;진지하다|他的表情很严肃。|tā de biǎo qíng hěn yán sù|그의 표정은 진지하다.
5/5|沿|yán|~을 따라|我们沿河边走。|wǒ men yán hé biān zǒu|우리는 강가를 따라 걷는다.
5/5|研发|yán fā|연구 개발하다|公司在研发新药。|gōng sī zài yán fā xīn yào|회사는 신약을 개발하고 있다.
5/5|研制|yán zhì|연구 제작하다;개발하다|他们研制出一种新机器。|tā men yán zhì chū yī zhǒng xīn jī qì|그들은 새 기계를 개발해 냈다.
5/5|眼|yǎn|눈;(눈길) 한 번|他看了我一眼。|tā kàn le wǒ yī yǎn|그는 나를 한 번 쳐다보았다.
5/5|眼泪|yǎn lèi|눈물|她流下了眼泪。|tā liú xià le yǎn lèi|그녀는 눈물을 흘렸다.
5/5|演讲|yǎn jiǎng|연설하다;강연|他正在演讲。|tā zhèng zài yǎn jiǎng|그는 연설 중이다.
5/5|阳台|yáng tái|베란다;발코니|阳台上有很多花。|yáng tái shang yǒu hěn duō huā|베란다에 꽃이 많다.
5/5|样式|yàng shì|양식;스타일|这件衣服样式很新。|zhè jiàn yī fu yàng shì hěn xīn|이 옷은 스타일이 새롭다.
5/5|腰|yāo|허리|我腰疼。|wǒ yāo téng|나는 허리가 아프다.
5/5|摇|yáo|흔들다|他摇了摇头。|tā yáo le yáo tóu|그는 고개를 저었다.
5/5|咬|yǎo|물다;깨물다|小狗咬了我。|xiǎo gǒu yǎo le wǒ|강아지가 나를 물었다.
5/5|药品|yào pǐn|약품|药品要放好。|yào pǐn yào fàng hǎo|약품은 잘 보관해야 한다.
5/5|药物|yào wù|약물|这种药物很有效。|zhè zhǒng yào wù hěn yǒu xiào|이 약물은 효과가 좋다.
5/5|要不|yào bù|아니면;그렇지 않으면|要不我们明天去吧。|yào bù wǒ men míng tiān qù ba|아니면 우리 내일 가자.
5/5|要不是|yào bu shì|~이 아니었다면|要不是你，我就迟到了。|yào bu shì nǐ wǒ jiù chí dào le|네가 아니었다면 나는 지각했을 거야.
5/5|业务|yè wù|업무;사업|公司业务很多。|gōng sī yè wù hěn duō|회사 업무가 많다.
5/5|业余|yè yú|여가의;아마추어|他业余时间学画画。|tā yè yú shí jiān xué huà huà|그는 여가 시간에 그림을 배운다.
5/5|夜间|yè jiān|야간|夜间请小声说话。|yè jiān qǐng xiǎo shēng shuō huà|야간에는 작은 소리로 말하세요.
5/5|夜市|yè shì|야시장|我们去逛夜市。|wǒ men qù guàng yè shì|우리는 야시장을 구경하러 간다.
5/5|一次性|yī cì xìng|일회용;한 번에|别用一次性杯子。|bié yòng yī cì xìng bēi zi|일회용 컵을 쓰지 마.
5/5|一代|yī dài|한 세대|年轻一代喜欢上网。|nián qīng yī dài xǐ huan shàng wǎng|젊은 세대는 인터넷을 좋아한다.
5/5|一旦|yī dàn|일단 ~하면|一旦决定，就别后悔。|yī dàn jué dìng jiù bié hòu huǐ|일단 결정하면 후회하지 마.
5/5|一路|yī lù|가는 내내;도중|一路上我们很开心。|yī lù shang wǒ men hěn kāi xīn|가는 내내 우리는 즐거웠다.
5/5|一路顺风|yī lù shùn fēng|가는 길이 순조롭길 빌다|祝你一路顺风。|zhù nǐ yī lù shùn fēng|잘 다녀오길 바라.
5/5|一致|yī zhì|일치하다;한결같이|大家意见一致。|dà jiā yì jiàn yī zhì|모두의 의견이 일치한다.
5/5|医疗|yī liáo|의료|这里的医疗条件很好。|zhè li de yī liáo tiáo jiàn hěn hǎo|이곳의 의료 여건은 좋다.
5/5|医学|yī xué|의학|她学医学。|tā xué yī xué|그녀는 의학을 공부한다.
5/5|依据|yī jù|근거;~에 의거하여|你的依据是什么？|nǐ de yī jù shì shén me|너의 근거는 무엇이니?
5/5|依靠|yī kào|의지하다|他依靠父母生活。|tā yī kào fù mǔ shēng huó|그는 부모에게 의지해 산다.
5/5|依然|yī rán|여전히|他依然很年轻。|tā yī rán hěn nián qīng|그는 여전히 젊다.
5/5|移|yí|옮기다|请把桌子移一下。|qǐng bǎ zhuō zi yí yī xià|탁자를 좀 옮겨 주세요.
5/5|移动|yí dòng|이동하다;움직이다|请不要移动。|qǐng bù yào yí dòng|움직이지 마세요.
5/5|遗憾|yí hàn|유감이다;아쉽다|很遗憾你不能来。|hěn yí hàn nǐ bù néng lái|네가 못 온다니 아쉽다.
5/5|疑问|yí wèn|의문|你还有疑问吗？|nǐ hái yǒu yí wèn ma|아직 의문이 있니?
5/5|乙|yǐ|을(천간의 둘째);두 번째|甲方和乙方签了字。|jiǎ fāng hé yǐ fāng qiān le zì|갑과 을이 서명했다.
5/5|以|yǐ|~으로써;~하기 위해|他以工作为乐。|tā yǐ gōng zuò wéi lè|그는 일을 낙으로 삼는다.
5/5|以来|yǐ lái|이래;~부터 지금까지|今年以来天气很好。|jīn nián yǐ lái tiān qì hěn hǎo|올해 들어 날씨가 좋다.
5/5|亿|yì|억|中国有十四亿人。|Zhōng guó yǒu shí sì yì rén|중국에는 14억 명이 있다.
5/5|义务|yì wù|의무;무료 봉사의|保护环境是我们的义务。|bǎo hù huán jìng shì wǒ men de yì wù|환경 보호는 우리의 의무이다.
5/5|意识|yì shí|의식;깨닫다|我意识到自己错了。|wǒ yì shí dào zì jǐ cuò le|나는 내가 틀렸음을 깨달았다.
5/5|意外|yì wài|뜻밖이다;사고|这个结果很意外。|zhè ge jié guǒ hěn yì wài|이 결과는 뜻밖이다.
5/5|意味着|yì wèi zhe|의미하다;뜻하다|沉默不意味着同意。|chén mò bù yì wèi zhe tóng yì|침묵이 동의를 뜻하지는 않는다.
5/5|意义|yì yì|의의;의미|这件事很有意义。|zhè jiàn shì hěn yǒu yì yì|이 일은 의미가 있다.
5/5|因而|yīn ér|그러므로;따라서|他病了，因而没来。|tā bìng le yīn ér méi lái|그는 아파서 오지 못했다.
5/5|因素|yīn sù|요소;요인|天气是一个重要因素。|tiān qì shì yī ge zhòng yào yīn sù|날씨는 중요한 요인이다.
5/5|音量|yīn liàng|음량|请把音量调小。|qǐng bǎ yīn liàng tiáo xiǎo|음량을 줄여 주세요.
5/5|引进|yǐn jìn|도입하다;들여오다|工厂引进了新设备。|gōng chǎng yǐn jìn le xīn shè bèi|공장은 새 설비를 도입했다.
5/5|饮食|yǐn shí|음식;식습관|要注意饮食健康。|yào zhù yì yǐn shí jiàn kāng|식생활 건강에 주의해야 한다.
5/5|印刷|yìn shuā|인쇄하다|这本书印刷得很好。|zhè běn shū yìn shuā de hěn hǎo|이 책은 인쇄가 잘 되었다.
5/5|应当|yīng dāng|마땅히 ~해야 한다|我们应当遵守法律。|wǒ men yīng dāng zūn shǒu fǎ lǜ|우리는 법을 지켜야 한다.
5/5|迎|yíng|맞이하다;마주하다|他出门迎客人。|tā chū mén yíng kè rén|그는 나가서 손님을 맞았다.
5/5|迎接|yíng jiē|영접하다;맞이하다|我们迎接新年。|wǒ men yíng jiē xīn nián|우리는 새해를 맞이한다.
5/5|营养|yíng yǎng|영양|牛奶很有营养。|niú nǎi hěn yǒu yíng yǎng|우유는 영양가가 높다.
5/5|营业|yíng yè|영업하다|商店九点开始营业。|shāng diàn jiǔ diǎn kāi shǐ yíng yè|상점은 9시에 영업을 시작한다.
5/5|影片|yǐng piàn|영화|这部影片很感人。|zhè bù yǐng piàn hěn gǎn rén|이 영화는 감동적이다.
5/5|影视|yǐng shì|영화와 텔레비전|他在影视公司工作。|tā zài yǐng shì gōng sī gōng zuò|그는 영상 회사에서 일한다.
5/5|应对|yìng duì|대응하다;대처하다|我们要应对困难。|wǒ men yào yìng duì kùn nan|우리는 어려움에 대처해야 한다.
5/5|应用|yìng yòng|응용하다;앱|这项技术应用很广。|zhè xiàng jì shù yìng yòng hěn guǎng|이 기술은 널리 응용된다.
5/5|硬|yìng|딱딱하다;억지로|这个面包太硬了。|zhè ge miàn bāo tài yìng le|이 빵은 너무 딱딱하다.
5/5|硬件|yìng jiàn|하드웨어;시설|电脑硬件坏了。|diàn nǎo yìng jiàn huài le|컴퓨터 하드웨어가 고장 났다.
5/5|拥抱|yōng bào|포옹하다;안다|他们拥抱在一起。|tā men yōng bào zài yī qǐ|그들은 서로 껴안았다.
5/5|拥有|yōng yǒu|보유하다;가지다|他拥有一家公司。|tā yōng yǒu yī jiā gōng sī|그는 회사를 하나 가지고 있다.
5/5|勇气|yǒng qì|용기|我没有勇气告诉他。|wǒ méi yǒu yǒng qì gào sù tā|나는 그에게 말할 용기가 없다.
5/5|用法|yòng fǎ|용법;사용법|请看用法说明。|qǐng kàn yòng fǎ shuō míng|사용법 설명을 보세요.
5/5|用户|yòng hù|사용자|这个应用有很多用户。|zhè ge yìng yòng yǒu hěn duō yòng hù|이 앱은 사용자가 많다.
5/5|用力|yòng lì|힘을 주다;힘껏|请用力推门。|qǐng yòng lì tuī mén|문을 힘껏 미세요.
5/5|用品|yòng pǐn|용품|超市里有很多厨房用品。|chāo shì li yǒu hěn duō chú fáng yòng pǐn|마트에 주방용품이 많다.
5/5|用途|yòng tú|용도|这个东西用途很多。|zhè ge dōng xi yòng tú hěn duō|이 물건은 용도가 많다.
5/5|优惠|yōu huì|우대;할인 혜택|学生买票有优惠。|xué sheng mǎi piào yǒu yōu huì|학생은 표를 살 때 할인이 있다.
5/5|优良|yōu liáng|우량하다;훌륭하다|他成绩优良。|tā chéng jì yōu liáng|그는 성적이 우수하다.
5/5|优美|yōu měi|아름답다;우아하다|这里风景优美。|zhè li fēng jǐng yōu měi|이곳은 풍경이 아름답다.
5/5|优势|yōu shì|우세;강점|他有语言优势。|tā yǒu yǔ yán yōu shì|그는 언어 면에서 강점이 있다.
5/5|优质|yōu zhì|양질의;품질이 좋은|他们提供优质服务。|tā men tí gōng yōu zhì fú wù|그들은 양질의 서비스를 제공한다.
5/5|悠久|yōu jiǔ|유구하다;오래되다|中国历史悠久。|Zhōng guó lì shǐ yōu jiǔ|중국은 역사가 유구하다.
5/5|由此|yóu cǐ|이로부터;이로 인해|由此可见，他很努力。|yóu cǐ kě jiàn tā hěn nǔ lì|이를 보면 그가 아주 열심히 노력한다는 것을 알 수 있다.
5/5|邮寄|yóu jì|우편으로 보내다|我把书邮寄给他。|wǒ bǎ shū yóu jì gěi tā|나는 책을 그에게 우편으로 보냈다.
5/5|邮局|yóu jú|우체국|邮局在哪儿？|yóu jú zài nǎr|우체국은 어디에 있나요?
5/5|邮票|yóu piào|우표|寄信要贴邮票。|jì xìn yào tiē yóu piào|편지를 부치려면 우표를 붙여야 한다.
5/5|犹豫|yóu yù|망설이다|别犹豫了。|bié yóu yù le|망설이지 마.
5/5|油条|yóu tiáo|유탸오(기름에 튀긴 빵)|很多人早饭吃油条喝豆浆。|hěn duō rén zǎo fàn chī yóu tiáo hē dòu jiāng|많은 사람이 아침으로 유탸오에 두유를 먹는다.
5/5|游览|yóu lǎn|유람하다;관광하다|我们游览了长城。|wǒ men yóu lǎn le Cháng chéng|우리는 만리장성을 관광했다.
5/5|有害|yǒu hài|해롭다|吸烟对身体有害。|xī yān duì shēn tǐ yǒu hài|흡연은 몸에 해롭다.
5/5|有力|yǒu lì|힘 있다;유력하다|他的话很有力。|tā de huà hěn yǒu lì|그의 말은 힘이 있다.
5/5|有利|yǒu lì|유리하다|运动有利于健康。|yùn dòng yǒu lì yú jiàn kāng|운동은 건강에 이롭다.
5/5|有限|yǒu xiàn|유한하다;제한적이다|时间有限。|shí jiān yǒu xiàn|시간이 한정되어 있다.
5/5|有益|yǒu yì|유익하다|读书对人有益。|dú shū duì rén yǒu yì|독서는 사람에게 유익하다.
5/5|有助于|yǒu zhù yú|~에 도움이 되다|喝水有助于健康。|hē shuǐ yǒu zhù yú jiàn kāng|물을 마시면 건강에 도움이 된다.
5/5|幼儿园|yòu ér yuán|유치원|弟弟上幼儿园。|dì di shàng yòu ér yuán|남동생은 유치원에 다닌다.
5/5|娱乐|yú lè|오락;즐거움|唱歌是他最喜欢的娱乐。|chàng gē shì tā zuì xǐ huan de yú lè|노래 부르기는 그가 가장 좋아하는 오락이다.
5/5|雨水|yǔ shuǐ|빗물;강우|今年雨水很多。|jīn nián yǔ shuǐ hěn duō|올해는 비가 많이 온다.
5/5|语气|yǔ qì|말투;어조|他说话的语气很客气。|tā shuō huà de yǔ qì hěn kè qi|그의 말투는 아주 공손하다.
5/5|语文|yǔ wén|국어;어문|孩子的语文成绩很好。|hái zi de yǔ wén chéng jì hěn hǎo|아이는 국어 성적이 좋다.
5/5|语音|yǔ yīn|음성;말소리|我给你发语音。|wǒ gěi nǐ fā yǔ yīn|너에게 음성 메시지를 보낼게.
5/5|玉米|yù mǐ|옥수수|煮玉米又香又甜。|zhǔ yù mǐ yòu xiāng yòu tián|삶은 옥수수는 고소하고 달다.
5/5|预报|yù bào|예보하다;예보|天气预报说有雨。|tiān qì yù bào shuō yǒu yǔ|일기 예보에서 비가 온다고 한다.
5/5|预测|yù cè|예측하다|很难预测结果。|hěn nán yù cè jié guǒ|결과를 예측하기 어렵다.
5/5|预订|yù dìng|예약하다;예약 주문하다|我预订了房间。|wǒ yù dìng le fáng jiān|나는 방을 예약했다.
5/5|预防|yù fáng|예방하다|要预防感冒。|yào yù fáng gǎn mào|감기를 예방해야 한다.
5/5|预计|yù jì|예상하다|预计明天到达。|yù jì míng tiān dào dá|내일 도착할 것으로 예상된다.
5/5|预约|yù yuē|예약하다|看病要先预约。|kàn bìng yào xiān yù yuē|진료는 먼저 예약해야 한다.
5/5|元旦|yuán dàn|새해 첫날;양력설|元旦我们放假。|yuán dàn wǒ men fàng jià|새해 첫날에 우리는 쉰다.
5/5|员工|yuán gōng|직원|公司有很多员工。|gōng sī yǒu hěn duō yuán gōng|회사에 직원이 많다.
5/5|原|yuán|원래의;본래|会议按原计划进行。|huì yì àn yuán jì huà jìn xíng|회의는 원래 계획대로 진행된다.
5/5|原有|yuán yǒu|원래 있던;기존의|我们保留原有的房子。|wǒ men bǎo liú yuán yǒu de fáng zi|우리는 원래 있던 집을 보존한다.
5/5|原则|yuán zé|원칙|他做事有原则。|tā zuò shì yǒu yuán zé|그는 일할 때 원칙이 있다.
5/5|圆|yuán|둥글다;원|月亮很圆。|yuè liàng hěn yuán|달이 둥글다.
5/5|愿|yuàn|바라다;원하다|愿你幸福。|yuàn nǐ xìng fú|네가 행복하길 바라.
5/5|愿望|yuàn wàng|소원;바람|我的愿望实现了。|wǒ de yuàn wàng shí xiàn le|내 소원이 이루어졌다.
5/5|约定|yuē dìng|약속하다;약속|我们约定明天见面。|wǒ men yuē dìng míng tiān jiàn miàn|우리는 내일 만나기로 약속했다.
5/5|运|yùn|운반하다;운|货物用船运。|huò wù yòng chuán yùn|화물은 배로 운반한다.
5/5|运费|yùn fèi|운임;배송비|网上买东西要付运费。|wǎng shang mǎi dōng xi yào fù yùn fèi|온라인 구매는 배송비를 내야 한다.
5/5|运气|yùn qi|운;운수|今天运气很好。|jīn tiān yùn qi hěn hǎo|오늘은 운이 좋다.
5/5|运输|yùn shū|운송하다;수송|铁路运输很方便。|tiě lù yùn shū hěn fāng biàn|철도 수송은 편리하다.
5/5|运用|yùn yòng|운용하다;활용하다|要学会运用知识。|yào xué huì yùn yòng zhī shi|지식을 활용할 줄 알아야 한다.
5/5|在场|zài chǎng|그 자리에 있다|事发时他也在场。|shì fā shí tā yě zài chǎng|사건 당시 그도 그 자리에 있었다.
5/5|在乎|zài hu|신경 쓰다;마음에 두다|我不在乎别人的看法。|wǒ bù zài hu bié ren de kàn fǎ|나는 남의 생각에 신경 쓰지 않는다.
5/5|在内|zài nèi|~을 포함하여|包括我在内一共五人。|bāo kuò wǒ zài nèi yī gòng wǔ rén|나를 포함해 모두 다섯 명이다.
5/5|在线|zài xiàn|온라인의|我在线学习汉语。|wǒ zài xiàn xué xí Hàn yǔ|나는 온라인으로 중국어를 배운다.
5/5|在于|zài yú|~에 있다;~에 달려 있다|成功在于坚持。|chéng gōng zài yú jiān chí|성공은 끈기에 달려 있다.
5/5|赞成|zàn chéng|찬성하다|我赞成你的意见。|wǒ zàn chéng nǐ de yì jiàn|나는 네 의견에 찬성한다.
5/5|糟|zāo|나쁘다;엉망이다|情况很糟。|qíng kuàng hěn zāo|상황이 아주 나쁘다.
5/5|糟糕|zāo gāo|엉망이다;큰일이다|糟糕，我忘带钥匙了。|zāo gāo wǒ wàng dài yào shi le|큰일이다, 열쇠를 안 가져왔다.
5/5|早期|zǎo qī|초기|这是他的早期作品。|zhè shì tā de zǎo qī zuò pǐn|이것은 그의 초기 작품이다.
5/5|早晚|zǎo wǎn|아침저녁;조만간|他早晚会明白的。|tā zǎo wǎn huì míng bái de|그는 조만간 알게 될 것이다.
5/5|早已|zǎo yǐ|이미 오래전에|他早已离开了。|tā zǎo yǐ lí kāi le|그는 벌써 떠났다.
5/5|造|zào|만들다;짓다|他们在造船。|tā men zài zào chuán|그들은 배를 만들고 있다.
5/5|造成|zào chéng|초래하다;야기하다|大雨造成了堵车。|dà yǔ zào chéng le dǔ chē|폭우로 교통 체증이 생겼다.
5/5|增|zēng|늘다;증가하다|人数增了一倍。|rén shù zēng le yī bèi|인원이 두 배로 늘었다.
5/5|增进|zēng jìn|증진하다|交流能增进了解。|jiāo liú néng zēng jìn liǎo jiě|교류는 이해를 증진할 수 있다.
5/5|增强|zēng qiáng|강화하다;높이다|运动能增强体质。|yùn dòng néng zēng qiáng tǐ zhì|운동은 체력을 강화할 수 있다.
5/5|赠|zèng|증정하다;선물하다|他赠我一本书。|tā zèng wǒ yī běn shū|그는 내게 책 한 권을 선물했다.
5/5|赠送|zèng sòng|증정하다;선사하다|买一个赠送一个。|mǎi yī ge zèng sòng yī ge|하나 사면 하나를 증정한다.
5/5|炸|zhá|튀기다|妈妈在炸鸡。|mā ma zài zhá jī|엄마가 닭을 튀기고 있다.
5/5|摘|zhāi|따다;벗다|请不要摘花。|qǐng bù yào zhāi huā|꽃을 꺾지 마세요.
5/5|窄|zhǎi|좁다|这条路很窄。|zhè tiáo lù hěn zhǎi|이 길은 좁다.
5/5|展出|zhǎn chū|전시하다;출품하다|博物馆展出很多画。|bó wù guǎn zhǎn chū hěn duō huà|박물관은 많은 그림을 전시한다.
5/5|展开|zhǎn kāi|펼치다;전개하다|他展开地图。|tā zhǎn kāi dì tú|그는 지도를 펼쳤다.
5/5|展览|zhǎn lǎn|전람하다;전시회|我们去看展览。|wǒ men qù kàn zhǎn lǎn|우리는 전시회를 보러 간다.
5/5|展示|zhǎn shì|전시하다;보여 주다|他向大家展示作品。|tā xiàng dà jiā zhǎn shì zuò pǐn|그는 모두에게 작품을 보여 준다.
5/5|展现|zhǎn xiàn|드러내다;펼쳐 보이다|比赛展现了他的实力。|bǐ sài zhǎn xiàn le tā de shí lì|경기는 그의 실력을 드러냈다.
5/5|占|zhàn|차지하다;점하다|女生占一半。|nǚ shēng zhàn yī bàn|여학생이 절반을 차지한다.
5/5|占线|zhàn xiàn|통화 중이다|他的电话占线。|tā de diàn huà zhàn xiàn|그의 전화는 통화 중이다.
5/5|站台|zhàn tái|플랫폼;승강장|我在站台等你。|wǒ zài zhàn tái děng nǐ|승강장에서 너를 기다릴게.
5/5|涨|zhǎng|(값·수위가) 오르다|油价又涨了。|yóu jià yòu zhǎng le|기름값이 또 올랐다.
5/5|涨价|zhǎng jià|값이 오르다;값을 올리다|蔬菜涨价了。|shū cài zhǎng jià le|채소 값이 올랐다.
5/5|掌声|zhǎng shēng|박수 소리|台下响起掌声。|tái xià xiǎng qǐ zhǎng shēng|무대 아래에서 박수가 터졌다.
5/5|掌握|zhǎng wò|숙달하다;장악하다|他掌握了两门外语。|tā zhǎng wò le liǎng mén wài yǔ|그는 두 개의 외국어를 익혔다.
5/5|账号|zhàng hào|계정;계좌 번호|我忘了账号密码。|wǒ wàng le zhàng hào mì mǎ|나는 계정 비밀번호를 잊었다.
5/5|账户|zhàng hù|계좌;계정|钱已转到你的账户。|qián yǐ zhuǎn dào nǐ de zhàng hù|돈이 네 계좌로 이체되었다.
5/5|着凉|zháo liáng|감기에 걸리다;한기가 들다|多穿点儿，别着凉。|duō chuān diǎnr bié zháo liáng|옷을 더 입어, 감기 걸리지 않게.
5/5|召开|zhào kāi|(회의를) 열다;소집하다|公司明天召开会议。|gōng sī míng tiān zhào kāi huì yì|회사는 내일 회의를 연다.
5/5|折扣|zhé kòu|할인|今天商品有折扣。|jīn tiān shāng pǐn yǒu zhé kòu|오늘은 상품 할인이 있다.
5/5|哲学|zhé xué|철학|他在大学学哲学。|tā zài dà xué xué zhé xué|그는 대학에서 철학을 공부한다.
5/5|针对|zhēn duì|겨냥하다;~에 대하여|我不是针对你。|wǒ bù shì zhēn duì nǐ|너를 겨냥한 게 아니야.
5/5|珍贵|zhēn guì|귀중하다|这张照片很珍贵。|zhè zhāng zhào piàn hěn zhēn guì|이 사진은 귀중하다.
5/5|珍惜|zhēn xī|소중히 여기다|我们要珍惜时间。|wǒ men yào zhēn xī shí jiān|우리는 시간을 소중히 여겨야 한다.
5/5|真诚|zhēn chéng|진실하다;진심 어리다|他的态度很真诚。|tā de tài du hěn zhēn chéng|그의 태도는 진실하다.
5/5|真实|zhēn shí|진실하다;사실의|这是真实的故事。|zhè shì zhēn shí de gù shi|이것은 실화이다.
5/5|诊断|zhěn duàn|진단하다;진단|医生诊断他得了感冒。|yī shēng zhěn duàn tā dé le gǎn mào|의사는 그를 감기로 진단했다.
5/5|阵|zhèn|한바탕;차례|刚才下了一阵雨。|gāng cái xià le yī zhèn yǔ|방금 비가 한바탕 왔다.
5/5|争|zhēng|다투다;쟁취하다|他们争着付钱。|tā men zhēng zhe fù qián|그들은 서로 돈을 내려고 한다.
5/5|争取|zhēng qǔ|쟁취하다;~하려고 힘쓰다|我争取早点儿回来。|wǒ zhēng qǔ zǎo diǎnr huí lai|되도록 일찍 돌아올게.
5/5|整齐|zhěng qí|가지런하다;단정하다|房间很整齐。|fáng jiān hěn zhěng qí|방이 잘 정돈되어 있다.
5/5|整体|zhěng tǐ|전체|整体情况不错。|zhěng tǐ qíng kuàng bù cuò|전체 상황은 괜찮다.
5/5|整整|zhěng zhěng|꼬박;온전히|我等了整整一天。|wǒ děng le zhěng zhěng yī tiān|나는 꼬박 하루를 기다렸다.
5/5|正如|zhèng rú|바로 ~와 같다|正如你所说，天气变了。|zhèng rú nǐ suǒ shuō tiān qì biàn le|네 말대로 날씨가 변했다.
5/5|证据|zhèng jù|증거|你有证据吗？|nǐ yǒu zhèng jù ma|증거가 있니?
5/5|证书|zhèng shū|증서;자격증|他拿到了汉语证书。|tā ná dào le Hàn yǔ zhèng shū|그는 중국어 자격증을 받았다.
5/5|政府|zhèng fǔ|정부|政府发布了新规定。|zhèng fǔ fā bù le xīn guī dìng|정부가 새 규정을 발표했다.
5/5|政治|zhèng zhì|정치|他对政治很感兴趣。|tā duì zhèng zhì hěn gǎn xìng qù|그는 정치에 관심이 많다.
5/5|挣|zhèng|(돈을) 벌다|他打工挣钱。|tā dǎ gōng zhèng qián|그는 아르바이트로 돈을 번다.
5/5|支|zhī|자루(양사);지지하다|桌上有两支铅笔。|zhuō shang yǒu liǎng zhī qiān bǐ|책상에 연필 두 자루가 있다.
5/5|知名|zhī míng|유명하다;이름난|她是知名作家。|tā shì zhī míng zuò jiā|그녀는 유명한 작가이다.
5/5|执行|zhí xíng|집행하다;실행하다|大家要执行这个计划。|dà jiā yào zhí xíng zhè ge jì huà|모두 이 계획을 실행해야 한다.
5/5|直|zhí|곧다;곧장|这条路又直又宽。|zhè tiáo lù yòu zhí yòu kuān|이 길은 곧고 넓다.
5/5|直播|zhí bō|생중계하다;라이브 방송|电视正在直播比赛。|diàn shì zhèng zài zhí bō bǐ sài|TV에서 경기를 생중계하고 있다.
5/5|职场|zhí chǎng|직장;직업 세계|他刚进入职场。|tā gāng jìn rù zhí chǎng|그는 막 직장 생활을 시작했다.
5/5|职工|zhí gōng|직원;노동자|工厂有两百名职工。|gōng chǎng yǒu liǎng bǎi míng zhí gōng|공장에 직원이 200명 있다.
5/5|止|zhǐ|멈추다;그치다|他止住了哭声。|tā zhǐ zhù le kū shēng|그는 울음을 그쳤다.
5/5|指导|zhǐ dǎo|지도하다;지도|老师指导我写论文。|lǎo shī zhǐ dǎo wǒ xiě lùn wén|선생님이 내 논문 작성을 지도한다.
5/5|至|zhì|~까지;이르다|营业时间九点至六点。|yíng yè shí jiān jiǔ diǎn zhì liù diǎn|영업시간은 9시부터 6시까지이다.
5/5|至今|zhì jīn|지금까지|我至今记得他。|wǒ zhì jīn jì de tā|나는 지금까지 그를 기억한다.
5/5|志愿者|zhì yuàn zhě|자원봉사자|我当过志愿者。|wǒ dāng guò zhì yuàn zhě|나는 자원봉사를 한 적이 있다.
5/5|制订|zhì dìng|제정하다;(계획을) 세우다|我们制订学习计划。|wǒ men zhì dìng xué xí jì huà|우리는 학습 계획을 세운다.
5/5|制定|zhì dìng|제정하다;만들다|学校制定了新规定。|xué xiào zhì dìng le xīn guī dìng|학교는 새 규정을 만들었다.
5/5|制度|zhì dù|제도|公司有请假制度。|gōng sī yǒu qǐng jià zhì dù|회사에는 휴가 신청 제도가 있다.
5/5|制造|zhì zào|제조하다;만들다|这家工厂制造汽车。|zhè jiā gōng chǎng zhì zào qì chē|이 공장은 자동차를 만든다.
5/5|制作|zhì zuò|제작하다;만들다|他会制作蛋糕。|tā huì zhì zuò dàn gāo|그는 케이크를 만들 줄 안다.
5/5|治|zhì|치료하다;다스리다|医生治好了他的病。|yī shēng zhì hǎo le tā de bìng|의사가 그의 병을 고쳤다.
5/5|治疗|zhì liáo|치료하다;치료|他正在医院治疗。|tā zhèng zài yī yuàn zhì liáo|그는 병원에서 치료 중이다.
5/5|智慧|zhì huì|지혜|老人很有智慧。|lǎo rén hěn yǒu zhì huì|노인은 지혜롭다.
5/5|智能|zhì néng|지능;스마트|我买了一块智能手表。|wǒ mǎi le yī kuài zhì néng shǒu biǎo|나는 스마트워치를 하나 샀다.
5/5|中华|zhōng huá|중화;중국|中华文化历史很长。|zhōng huá wén huà lì shǐ hěn cháng|중화 문화는 역사가 길다.
5/5|中华民族|zhōng huá mín zú|중화 민족|春节是中华民族的节日。|chūn jié shì zhōng huá mín zú de jié rì|춘절은 중화 민족의 명절이다.
5/5|中级|zhōng jí|중급|我在上中级班。|wǒ zài shàng zhōng jí bān|나는 중급반에 다닌다.
5/5|中介|zhōng jiè|중개;중개업체|我通过中介租房子。|wǒ tōng guò zhōng jiè zū fáng zi|나는 중개업체를 통해 집을 빌린다.
5/5|中期|zhōng qī|중기|现在是学期中期。|xiàn zài shì xué qī zhōng qī|지금은 학기 중반이다.
5/5|中外|zhōng wài|중국과 외국;국내외|这本书中外闻名。|zhè běn shū zhōng wài wén míng|이 책은 국내외에 이름나 있다.
5/5|中心|zhōng xīn|중심;센터|我家在市中心。|wǒ jiā zài shì zhōng xīn|우리 집은 시내 중심에 있다.
5/5|中药|zhōng yào|중약;한약|他在喝中药。|tā zài hē zhōng yào|그는 한약을 먹고 있다.
5/5|中医|zhōng yī|중의학;중의사|她相信中医。|tā xiāng xìn zhōng yī|그녀는 중의학을 믿는다.
5/5|种类|zhǒng lèi|종류|这里水果种类很多。|zhè li shuǐ guǒ zhǒng lèi hěn duō|이곳은 과일 종류가 많다.
5/5|种子|zhǒng zi|씨앗;종자|春天种下种子。|chūn tiān zhòng xià zhǒng zi|봄에 씨앗을 심는다.
5/5|众多|zhòng duō|매우 많다|中国人口众多。|Zhōng guó rén kǒu zhòng duō|중국은 인구가 많다.
5/5|种植|zhòng zhí|심다;재배하다|农民种植玉米。|nóng mín zhòng zhí yù mǐ|농민이 옥수수를 재배한다.
5/5|重大|zhòng dà|중대하다|这是一个重大决定。|zhè shì yī ge zhòng dà jué dìng|이것은 중대한 결정이다.
5/5|重量|zhòng liàng|중량;무게|请量一下行李的重量。|qǐng liáng yī xià xíng li de zhòng liàng|짐 무게를 재 주세요.
5/5|周年|zhōu nián|주년|今天是公司十周年。|jīn tiān shì gōng sī shí zhōu nián|오늘은 회사 10주년이다.
5/5|猪|zhū|돼지|农场里有很多猪。|nóng chǎng li yǒu hěn duō zhū|농장에 돼지가 많다.
5/5|竹子|zhú zi|대나무|熊猫喜欢吃竹子。|xióng māo xǐ huan chī zhú zi|판다는 대나무를 즐겨 먹는다.
5/5|逐步|zhú bù|점차;한 걸음씩|情况逐步好转。|qíng kuàng zhú bù hǎo zhuǎn|상황이 점차 호전된다.
5/5|逐渐|zhú jiàn|점점;점차|天气逐渐暖和了。|tiān qì zhú jiàn nuǎn huo le|날씨가 점점 따뜻해졌다.
5/5|主持|zhǔ chí|진행하다;주관하다|他主持今天的会议。|tā zhǔ chí jīn tiān de huì yì|그가 오늘 회의를 진행한다.
5/5|主动|zhǔ dòng|주동적이다;자발적이다|她主动帮助别人。|tā zhǔ dòng bāng zhù bié ren|그녀는 자발적으로 남을 돕는다.
5/5|主观|zhǔ guān|주관적이다|这个看法太主观了。|zhè ge kàn fǎ tài zhǔ guān le|이 견해는 너무 주관적이다.
5/5|主人|zhǔ rén|주인|小狗在等主人。|xiǎo gǒu zài děng zhǔ rén|강아지가 주인을 기다린다.
5/5|主任|zhǔ rèn|주임;책임자|办公室主任不在。|bàn gōng shì zhǔ rèn bù zài|사무실 주임은 자리에 없다.
5/5|主食|zhǔ shí|주식|米饭是我们的主食。|mǐ fàn shì wǒ men de zhǔ shí|쌀밥은 우리의 주식이다.
5/5|主题|zhǔ tí|주제|今天的主题是环保。|jīn tiān de zhǔ tí shì huán bǎo|오늘의 주제는 환경 보호이다.
5/5|主席|zhǔ xí|주석;의장|他当选为学生会主席。|tā dāng xuǎn wèi xué sheng huì zhǔ xí|그는 학생회장에 당선되었다.
5/5|煮|zhǔ|삶다;끓이다|我在煮面条。|wǒ zài zhǔ miàn tiáo|나는 국수를 삶고 있다.
5/5|住房|zhù fáng|주택;주거|城市住房很贵。|chéng shì zhù fáng hěn guì|도시의 주택은 비싸다.
5/5|住宿|zhù sù|숙박하다;숙식|学校提供住宿。|xué xiào tí gōng zhù sù|학교는 기숙을 제공한다.
5/5|住址|zhù zhǐ|주소;거주지|请写下你的住址。|qǐng xiě xià nǐ de zhù zhǐ|주소를 적어 주세요.
5/5|注册|zhù cè|등록하다;가입하다|我注册了一个账号。|wǒ zhù cè le yī ge zhàng hào|나는 계정을 하나 만들었다.
5/5|注重|zhù zhòng|중시하다|他很注重健康。|tā hěn zhù zhòng jiàn kāng|그는 건강을 중시한다.
5/5|抓|zhuā|잡다;쥐다|警察抓住了小偷。|jǐng chá zhuā zhù le xiǎo tōu|경찰이 도둑을 잡았다.
5/5|抓紧|zhuā jǐn|꽉 잡다;서두르다|请抓紧时间。|qǐng zhuā jǐn shí jiān|서둘러 주세요.
5/5|专家|zhuān jiā|전문가|他是电脑专家。|tā shì diàn nǎo zhuān jiā|그는 컴퓨터 전문가이다.
5/5|专心|zhuān xīn|전념하다;집중하다|上课要专心。|shàng kè yào zhuān xīn|수업 때는 집중해야 한다.
5/5|转变|zhuǎn biàn|바뀌다;전환하다|他的态度转变了。|tā de tài du zhuǎn biàn le|그의 태도가 바뀌었다.
5/5|转告|zhuǎn gào|전해 알리다|请转告他明天开会。|qǐng zhuǎn gào tā míng tiān kāi huì|내일 회의한다고 그에게 전해 주세요.
5/5|装饰|zhuāng shì|장식하다;장식|我们用花装饰房间。|wǒ men yòng huā zhuāng shì fáng jiān|우리는 꽃으로 방을 꾸민다.
5/5|装修|zhuāng xiū|인테리어 공사를 하다|我家正在装修。|wǒ jiā zhèng zài zhuāng xiū|우리 집은 인테리어 공사 중이다.
5/5|状况|zhuàng kuàng|상황;상태|他的身体状况很好。|tā de shēn tǐ zhuàng kuàng hěn hǎo|그의 건강 상태는 좋다.
5/5|状态|zhuàng tài|상태;컨디션|我今天状态不错。|wǒ jīn tiān zhuàng tài bù cuò|나는 오늘 컨디션이 좋다.
5/5|撞|zhuàng|부딪치다|汽车撞到了树。|qì chē zhuàng dào le shù|차가 나무에 부딪쳤다.
5/5|追|zhuī|쫓다;뒤따르다|小狗在追球。|xiǎo gǒu zài zhuī qiú|강아지가 공을 쫓는다.
5/5|追求|zhuī qiú|추구하다;구애하다|他追求自己的梦想。|tā zhuī qiú zì jǐ de mèng xiǎng|그는 자신의 꿈을 추구한다.
5/5|咨询|zī xún|자문하다;상담하다|我想咨询一个问题。|wǒ xiǎng zī xún yī ge wèn tí|한 가지 상담하고 싶습니다.
5/5|姿势|zī shì|자세|这个姿势很舒服。|zhè ge zī shì hěn shū fu|이 자세는 편하다.
5/5|资格|zī gé|자격|他有参加比赛的资格。|tā yǒu cān jiā bǐ sài de zī gé|그는 대회에 참가할 자격이 있다.
5/5|资金|zī jīn|자금|公司缺少资金。|gōng sī quē shǎo zī jīn|회사는 자금이 부족하다.
5/5|资源|zī yuán|자원|我们要节约水资源。|wǒ men yào jié yuē shuǐ zī yuán|우리는 수자원을 아껴야 한다.
5/5|子女|zǐ nǚ|자녀|父母很关心子女。|fù mǔ hěn guān xīn zǐ nǚ|부모는 자녀를 무척 걱정한다.
5/5|紫|zǐ|자주색;보라색|这些葡萄紫得发亮。|zhè xiē pú tao zǐ de fā liàng|이 포도는 보랏빛으로 윤이 난다.
5/5|自从|zì cóng|~한 이래;~부터|自从来到这里，我很忙。|zì cóng lái dào zhè li wǒ hěn máng|이곳에 온 이후로 나는 바쁘다.
5/5|自动|zì dòng|자동이다;저절로|门会自动打开。|mén huì zì dòng dǎ kāi|문은 자동으로 열린다.
5/5|自觉|zì jué|자각하다;자발적이다|请自觉排队。|qǐng zì jué pái duì|자발적으로 줄을 서 주세요.
5/5|自身|zì shēn|자신;자기|要注意自身安全。|yào zhù yì zì shēn ān quán|자신의 안전에 주의해야 한다.
5/5|自由|zì yóu|자유;자유롭다|这里可以自由拍照。|zhè li kě yǐ zì yóu pāi zhào|여기서는 자유롭게 사진을 찍을 수 있다.
5/5|字母|zì mǔ|자모;알파벳|英语有二十六个字母。|Yīng yǔ yǒu èr shí liù ge zì mǔ|영어에는 26개의 알파벳이 있다.
5/5|综合|zōng hé|종합하다;종합적인|这是一家综合医院。|zhè shì yī jiā zōng hé yī yuàn|이곳은 종합 병원이다.
5/5|总部|zǒng bù|본부;본사|公司总部在北京。|gōng sī zǒng bù zài Běi jīng|회사 본사는 베이징에 있다.
5/5|总共|zǒng gòng|모두;합쳐서|总共一百块。|zǒng gòng yī bǎi kuài|모두 합쳐 100위안이다.
5/5|总数|zǒng shù|총수;합계|请算一下总数。|qǐng suàn yī xià zǒng shù|합계를 계산해 주세요.
5/5|总体|zǒng tǐ|총체;전반적으로|总体上我很满意。|zǒng tǐ shàng wǒ hěn mǎn yì|전반적으로 나는 만족한다.
5/5|总统|zǒng tǒng|대통령|总统发表了讲话。|zǒng tǒng fā biǎo le jiǎng huà|대통령이 연설을 했다.
5/5|总之|zǒng zhī|요컨대;어쨌든|总之，你要小心。|zǒng zhī nǐ yào xiǎo xīn|어쨌든 너는 조심해야 해.
5/5|租金|zū jīn|임대료;집세|房子的租金很贵。|fáng zi de zū jīn hěn guì|집세가 비싸다.
5/5|足够|zú gòu|충분하다|时间足够了。|shí jiān zú gòu le|시간은 충분하다.
5/5|族|zú|민족;~족|他是满族人。|tā shì mǎn zú rén|그는 만주족이다.
5/5|阻止|zǔ zhǐ|저지하다;막다|没人能阻止他。|méi rén néng zǔ zhǐ tā|아무도 그를 막을 수 없다.
5/5|组成|zǔ chéng|구성하다;이루다|五个人组成一个小组。|wǔ ge rén zǔ chéng yī ge xiǎo zǔ|다섯 명이 한 조를 이룬다.
5/5|组合|zǔ hé|조합하다;조합|这两种颜色组合很好看。|zhè liǎng zhǒng yán sè zǔ hé hěn hǎo kàn|이 두 색의 조합은 예쁘다.
5/5|组织|zǔ zhī|조직하다;조직|学校组织我们去旅行。|xué xiào zǔ zhī wǒ men qù lǚ xíng|학교가 우리의 여행을 마련했다.
5/5|嘴巴|zuǐ ba|입|请张开嘴巴。|qǐng zhāng kāi zuǐ ba|입을 벌려 주세요.
5/5|最初|zuì chū|최초;처음|最初我不喜欢这里。|zuì chū wǒ bù xǐ huan zhè li|처음에 나는 이곳을 좋아하지 않았다.
5/5|最佳|zuì jiā|가장 좋다;최적의|现在是最佳时间。|xiàn zài shì zuì jiā shí jiān|지금이 가장 좋은 때이다.
5/5|醉|zuì|취하다|他喝醉了。|tā hē zuì le|그는 술에 취했다.
5/5|尊敬|zūn jìng|존경하다|我们很尊敬老师。|wǒ men hěn zūn jìng lǎo shī|우리는 선생님을 존경한다.
5/5|遵守|zūn shǒu|준수하다;지키다|请遵守交通规则。|qǐng zūn shǒu jiāo tōng guī zé|교통 규칙을 지켜 주세요.
5/5|作出|zuò chū|(결정·공헌 등을) 하다;내리다|他作出了决定。|tā zuò chū le jué dìng|그는 결정을 내렸다.
5/5|裁判|cái pàn|심판;심판을 보다|裁判说这个球不算。|cái pàn shuō zhè ge qiú bù suàn|심판은 이 골이 인정되지 않는다고 했어요.
5/5|车主|chē zhǔ|차 주인;차주|请车主马上把车开走。|qǐng chē zhǔ mǎ shàng bǎ chē kāi zǒu|차주께서는 바로 차를 빼 주세요.
5/5|调|tiáo|조절하다;(diào) 전근시키다, 옮기다|请把空调调低一点儿。|qǐng bǎ kōng tiáo tiáo dī yī diǎnr|에어컨 온도를 좀 낮춰 주세요.
5/5|断|duàn|끊다;끊어지다|她不小心把线弄断了。|tā bù xiǎo xīn bǎ xiàn nòng duàn le|그녀는 실수로 실을 끊었어요.
5/5|夫妇|fū fù|부부|那对夫妇结婚五十年了。|nà duì fū fù jié hūn wǔ shí nián le|그 부부는 결혼한 지 50년이 됐어요.
5/5|古|gǔ|옛날의;오래되다|这座古城很有名。|zhè zuò gǔ chéng hěn yǒu míng|이 옛 성은 아주 유명해요.
5/5|系|xì|학과;계통;(jì) 매다|他是中文系的学生。|tā shì Zhōng wén xì de xué sheng|그는 중문과 학생이에요.
5/5|精力|jīng lì|기력;정력|老人的精力不如年轻人。|lǎo rén de jīng lì bù rú nián qīng rén|노인의 기력은 젊은이만 못해요.
`,`
6/6|岸|àn|물가;기슭|船靠岸了。|chuán kào àn le|배가 물가에 닿았다.
6/6|按摩|àn mó|안마;마사지|他给我按摩。|tā gěi wǒ àn mó|그가 나에게 안마해 준다.
6/6|案例|àn lì|사례|老师分析了一个案例。|lǎo shī fēn xī le yī ge àn lì|선생님이 사례 하나를 분석했다.
6/6|暗示|àn shì|암시하다;암시|他暗示我离开。|tā àn shì wǒ lí kāi|그는 나에게 떠나라고 암시했다.
6/6|昂贵|áng guì|비싸다|价格很昂贵。|jià gé hěn áng guì|가격이 아주 비싸다.
6/6|白白|bái bái|헛되이;공연히|别白白浪费时间。|bié bái bái làng fèi shí jiān|시간을 헛되이 낭비하지 마라.
6/6|白领|bái lǐng|화이트칼라;사무직|他是在大公司上班的白领。|tā shì zài dà gōng sī shàng bān de bái lǐng|그는 대기업에 다니는 사무직이다.
6/6|百分点|bǎi fēn diǎn|퍼센트포인트|增长了两个百分点。|zēng zhǎng le liǎng ge bǎi fēn diǎn|2퍼센트포인트 늘었다.
6/6|百货|bǎi huò|잡화;여러 가지 상품|我去百货商店。|wǒ qù bǎi huò shāng diàn|나는 백화점에 간다.
6/6|摆|bǎi|놓다;흔들다|把花摆在桌上。|bǎ huā bǎi zài zhuō shang|꽃을 탁자에 놓아라.
6/6|摆放|bǎi fàng|진열하다;놓다|书摆放得很整齐。|shū bǎi fàng de hěn zhěng qí|책이 가지런히 놓여 있다.
6/6|摆脱|bǎi tuō|벗어나다|他摆脱了困境。|tā bǎi tuō le kùn jìng|그는 곤경에서 벗어났다.
6/6|败|bài|지다;패하다|我们队败了。|wǒ men duì bài le|우리 팀이 졌다.
6/6|拜访|bài fǎng|방문하다;찾아뵙다|我去拜访老师。|wǒ qù bài fǎng lǎo shī|나는 선생님을 찾아뵈러 간다.
6/6|拜年|bài nián|새해 인사를 하다|我给您拜年。|wǒ gěi nín bài nián|새해 인사 드립니다.
6/6|版|bǎn|판;인쇄판|这本词典出了新版。|zhè běn cí diǎn chū le xīn bǎn|이 사전은 새 판이 나왔다.
6/6|版本|bǎn běn|버전;판본|软件有新版本。|ruǎn jiàn yǒu xīn bǎn běn|소프트웨어에 새 버전이 있다.
6/6|扮演|bàn yǎn|역을 맡다;연기하다|他在电影里扮演医生。|tā zài diàn yǐng li bàn yǎn yī shēng|그는 영화에서 의사 역을 맡았다.
6/6|伴随|bàn suí|동반하다;따르다|音乐伴随着我长大。|yīn yuè bàn suí zhe wǒ zhǎng dà|나는 음악과 함께 자랐다.
6/6|榜样|bǎng yàng|본보기;모범|他是我的榜样。|tā shì wǒ de bǎng yàng|그는 나의 본보기다.
6/6|棒球|bàng qiú|야구|我喜欢打棒球。|wǒ xǐ huan dǎ bàng qiú|나는 야구 하는 것을 좋아한다.
6/6|保管|bǎo guǎn|보관하다|请保管好钥匙。|qǐng bǎo guǎn hǎo yào shi|열쇠를 잘 보관하세요.
6/6|保健|bǎo jiàn|보건;건강 관리|老人注意保健。|lǎo rén zhù yì bǎo jiàn|노인은 건강 관리에 신경 쓴다.
6/6|保暖|bǎo nuǎn|보온하다;보온이 잘되다|这件衣服很保暖。|zhè jiàn yī fu hěn bǎo nuǎn|이 옷은 아주 따뜻하다.
6/6|保修|bǎo xiū|무상 수리를 보증하다|手机保修一年。|shǒu jī bǎo xiū yī nián|휴대폰은 1년 보증 수리된다.
6/6|保障|bǎo zhàng|보장하다;보장|法律保障人民的安全。|fǎ lǜ bǎo zhàng rén mín de ān quán|법은 국민의 안전을 보장한다.
6/6|报刊|bào kān|신문과 잡지;간행물|图书馆里有很多报刊。|tú shū guǎn li yǒu hěn duō bào kān|도서관에는 신문과 잡지가 많다.
6/6|报社|bào shè|신문사|他在报社工作。|tā zài bào shè gōng zuò|그는 신문사에서 일한다.
6/6|暴力|bào lì|폭력|我们反对暴力。|wǒ men fǎn duì bào lì|우리는 폭력에 반대한다.
6/6|暴露|bào lù|폭로하다;드러내다|问题暴露出来了。|wèn tí bào lù chū lai le|문제가 드러났다.
6/6|爆发|bào fā|폭발하다;발발하다|火山爆发了。|huǒ shān bào fā le|화산이 폭발했다.
6/6|爆炸|bào zhà|폭발하다|工厂发生爆炸。|gōng chǎng fā shēng bào zhà|공장에서 폭발이 일어났다.
6/6|悲观|bēi guān|비관적이다|你不要太悲观。|nǐ bù yào tài bēi guān|너무 비관하지 마라.
6/6|悲剧|bēi jù|비극|故事的结局是个悲剧。|gù shi de jié jú shì ge bēi jù|이야기의 결말은 비극이다.
6/6|悲伤|bēi shāng|슬프다;비통하다|她感到很悲伤。|tā gǎn dào hěn bēi shāng|그녀는 매우 슬펐다.
6/6|北极|běi jí|북극|北极非常冷。|běi jí fēi cháng lěng|북극은 매우 춥다.
6/6|北美洲|běi měi zhōu|북아메리카|加拿大在北美洲。|jiā ná dà zài běi měi zhōu|캐나다는 북미에 있다.
6/6|备用|bèi yòng|예비의;예비로 두다|我有备用钥匙。|wǒ yǒu bèi yòng yào shi|나는 예비 열쇠가 있다.
6/6|背心|bèi xīn|조끼;러닝셔츠|他穿着一件背心。|tā chuān zhe yī jiàn bèi xīn|그는 조끼를 입고 있다.
6/6|倍增|bèi zēng|배로 늘다|他的信心倍增。|tā de xìn xīn bèi zēng|그의 자신감이 배로 늘었다.
6/6|被动|bèi dòng|수동적이다|他工作很被动。|tā gōng zuò hěn bèi dòng|그는 일하는 것이 수동적이다.
6/6|被迫|bèi pò|어쩔 수 없이 ~하다;강요당하다|他被迫离开家乡。|tā bèi pò lí kāi jiā xiāng|그는 어쩔 수 없이 고향을 떠났다.
6/6|奔跑|bēn pǎo|달리다;뛰어다니다|马在草原上奔跑。|mǎ zài cǎo yuán shang bēn pǎo|말이 초원에서 달린다.
6/6|本能|běn néng|본능|害怕危险是人的本能。|hài pà wēi xiǎn shì rén de běn néng|위험을 두려워하는 것은 사람의 본능이다.
6/6|本身|běn shēn|그 자체;자신|问题本身不难。|wèn tí běn shēn bù nán|문제 자체는 어렵지 않다.
6/6|本土|běn tǔ|본토;자기 나라|这是本土品牌。|zhè shì běn tǔ pǐn pái|이것은 자국 브랜드다.
6/6|逼|bī|강요하다;몰아붙이다|别逼我喝酒。|bié bī wǒ hē jiǔ|나에게 술을 강요하지 마.
6/6|比方|bǐ fang|비유;예를 들면|打个比方吧。|dǎ ge bǐ fang ba|비유를 들어 보자.
6/6|比重|bǐ zhòng|비중|服务业比重增加。|fú wù yè bǐ zhòng zēng jiā|서비스업의 비중이 늘었다.
6/6|必修|bì xiū|필수 이수의|数学是我们的必修课。|shù xué shì wǒ men de bì xiū kè|수학은 우리의 필수 과목이다.
6/6|闭|bì|닫다;감다|请闭上眼睛。|qǐng bì shàng yǎn jing|눈을 감으세요.
6/6|避|bì|피하다|我们进去避雨。|wǒ men jìn qu bì yǔ|들어가서 비를 피하자.
6/6|编|biān|엮다;편집하다|她在编一本词典。|tā zài biān yī běn cí diǎn|그녀는 사전을 편찬하고 있다.
6/6|编辑|biān jí|편집하다;편집자|他是杂志编辑。|tā shì zá zhì biān jí|그는 잡지 편집자다.
6/6|编写|biān xiě|집필하다;작성하다|老师编写教材。|lǎo shī biān xiě jiào cái|선생님이 교재를 집필한다.
6/6|变质|biàn zhì|변질되다;상하다|牛奶变质了。|niú nǎi biàn zhì le|우유가 상했다.
6/6|便捷|biàn jié|간편하고 빠르다|网上支付很便捷。|wǎng shang zhī fù hěn biàn jié|온라인 결제는 편리하다.
6/6|遍地|biàn dì|도처;곳곳에|山上遍地是花。|shān shang biàn dì shì huā|산 곳곳이 꽃이다.
6/6|兵|bīng|병사;군인|他当过兵。|tā dāng guò bīng|그는 군 복무를 한 적이 있다.
6/6|病毒|bìng dú|바이러스|电脑中病毒了。|diàn nǎo zhòng bìng dú le|컴퓨터가 바이러스에 걸렸다.
6/6|播|bō|방송하다;씨 뿌리다|电视正在播新闻。|diàn shì zhèng zài bō xīn wén|텔레비전에서 뉴스를 방송 중이다.
6/6|播种|bō zhǒng|파종하다|农民春天播种。|nóng mín chūn tiān bō zhǒng|농부는 봄에 파종한다.
6/6|脖子|bó zi|목|我脖子很疼。|wǒ bó zi hěn téng|나는 목이 아프다.
6/6|博览会|bó lǎn huì|박람회|我们参观博览会。|wǒ men cān guān bó lǎn huì|우리는 박람회를 관람한다.
6/6|薄弱|bó ruò|취약하다|我的基础很薄弱。|wǒ de jī chǔ hěn bó ruò|나는 기초가 약하다.
6/6|补|bǔ|보충하다;깁다|妈妈在补衣服。|mā ma zài bǔ yī fu|엄마가 옷을 깁고 있다.
6/6|补偿|bǔ cháng|보상하다|公司补偿了损失。|gōng sī bǔ cháng le sǔn shī|회사가 손실을 보상했다.
6/6|补课|bǔ kè|보충 수업을 하다|老师给我补课。|lǎo shī gěi wǒ bǔ kè|선생님이 나에게 보충 수업을 해 준다.
6/6|补贴|bǔ tiē|보조금;보조하다|政府给农民补贴。|zhèng fǔ gěi nóng mín bǔ tiē|정부가 농민에게 보조금을 준다.
6/6|补习|bǔ xí|과외 공부를 하다|他周末补习数学。|tā zhōu mò bǔ xí shù xué|그는 주말에 수학 과외를 받는다.
6/6|不安|bù ān|불안하다|我心里很不安。|wǒ xīn li hěn bù ān|마음이 불안하다.
6/6|不曾|bù céng|일찍이 ~한 적 없다|我不曾见过他。|wǒ bù céng jiàn guò tā|나는 그를 본 적이 없다.
6/6|不成|bù chéng|안 된다|这样做可不成。|zhè yàng zuò kě bù chéng|이렇게 하면 안 된다.
6/6|不得|bù dé|~해서는 안 된다|室内不得吸烟。|shì nèi bù dé xī yān|실내에서 흡연하면 안 된다.
6/6|不顾|bù gù|돌보지 않다;아랑곳하지 않다|他不顾危险救人。|tā bù gù wēi xiǎn jiù rén|그는 위험을 무릅쓰고 사람을 구했다.
6/6|不禁|bù jīn|자기도 모르게;참지 못하고|我不禁笑了。|wǒ bù jīn xiào le|나는 나도 모르게 웃었다.
6/6|不料|bù liào|뜻밖에|不料下起了大雨。|bù liào xià qǐ le dà yǔ|뜻밖에 큰비가 내렸다.
6/6|不耐烦|bù nài fán|귀찮아하다;참지 못하다|他听得不耐烦了。|tā tīng de bù nài fán le|그는 듣기가 짜증났다.
6/6|不时|bù shí|때때로;자주|他不时看手表。|tā bù shí kàn shǒu biǎo|그는 자꾸 시계를 본다.
6/6|不适|bù shì|불편하다;몸이 안 좋다|我感到身体不适。|wǒ gǎn dào shēn tǐ bù shì|몸이 불편하다.
6/6|不许|bù xǔ|허락하지 않다;~하면 안 된다|这里不许停车。|zhè li bù xǔ tíng chē|여기에 주차하면 안 된다.
6/6|不宜|bù yí|~하기에 적합하지 않다|病人不宜喝酒。|bìng rén bù yí hē jiǔ|환자는 술을 마시면 좋지 않다.
6/6|不止|bù zhǐ|~에 그치지 않다;멈추지 않다|他不止来过一次。|tā bù zhǐ lái guò yī cì|그는 한 번만 온 게 아니다.
6/6|不至于|bù zhì yú|~할 정도는 아니다|他不至于生气吧。|tā bù zhì yú shēng qì ba|그가 화낼 정도는 아니겠지.
6/6|布|bù|천;베|这块布很软。|zhè kuài bù hěn ruǎn|이 천은 부드럽다.
6/6|布置|bù zhì|꾸미다;배치하다|我们布置教室。|wǒ men bù zhì jiào shì|우리는 교실을 꾸민다.
6/6|步骤|bù zhòu|순서;절차|请按步骤操作。|qǐng àn bù zhòu cāo zuò|순서대로 조작하세요.
6/6|部队|bù duì|부대|他在部队工作。|tā zài bù duì gōng zuò|그는 부대에서 일한다.
6/6|部位|bù wèi|부위|受伤部位很疼。|shòu shāng bù wèi hěn téng|다친 부위가 아프다.
6/6|猜测|cāi cè|추측하다|这只是我的猜测。|zhè zhǐ shì wǒ de cāi cè|이것은 내 추측일 뿐이다.
6/6|才华|cái huá|재능|她很有才华。|tā hěn yǒu cái huá|그녀는 재능이 많다.
6/6|才能|cái néng|재능;능력|他有音乐才能。|tā yǒu yīn yuè cái néng|그는 음악적 재능이 있다.
6/6|材质|cái zhì|재질|这件衣服的材质很软。|zhè jiàn yī fu de cái zhì hěn ruǎn|이 옷은 소재가 부드럽다.
6/6|财产|cái chǎn|재산|法律保护个人财产。|fǎ lǜ bǎo hù gè rén cái chǎn|법률은 개인 재산을 보호한다.
6/6|财富|cái fù|부;재산|健康是最大的财富。|jiàn kāng shì zuì dà de cái fù|건강은 가장 큰 재산이다.
6/6|财务|cái wù|재무|他负责财务工作。|tā fù zé cái wù gōng zuò|그는 재무 업무를 맡는다.
6/6|财物|cái wù|재물;금품|请看好个人财物。|qǐng kān hǎo gè rén cái wù|개인 소지품을 잘 챙기세요.
6/6|采购|cǎi gòu|구매하다;조달하다|公司采购新设备。|gōng sī cǎi gòu xīn shè bèi|회사가 새 설비를 구매한다.
6/6|采集|cǎi jí|채집하다;수집하다|学生采集植物。|xué sheng cǎi jí zhí wù|학생이 식물을 채집한다.
6/6|采纳|cǎi nà|받아들이다;채택하다|经理采纳了意见。|jīng lǐ cǎi nà le yì jiàn|매니저가 의견을 받아들였다.
6/6|彩虹|cǎi hóng|무지개|雨后天上出现了彩虹。|yǔ hòu tiān shang chū xiàn le cǎi hóng|비가 온 뒤 하늘에 무지개가 떴다.
6/6|彩票|cǎi piào|복권|他买了一张彩票。|tā mǎi le yī zhāng cǎi piào|그는 복권 한 장을 샀다.
6/6|踩|cǎi|밟다|你踩到我的脚了。|nǐ cǎi dào wǒ de jiǎo le|네가 내 발을 밟았어.
6/6|参展|cān zhǎn|전시회에 참가하다|很多公司来参展。|hěn duō gōng sī lái cān zhǎn|많은 회사가 전시에 참가한다.
6/6|残疾|cán jí|장애;장애가 있다|我们应该帮助残疾人。|wǒ men yīng gāi bāng zhù cán jí rén|우리는 장애인을 도와야 한다.
6/6|仓库|cāng kù|창고|货物在仓库里。|huò wù zài cāng kù li|화물은 창고 안에 있다.
6/6|草原|cǎo yuán|초원|草原上有很多牛羊。|cǎo yuán shang yǒu hěn duō niú yáng|초원에 소와 양이 많다.
6/6|侧|cè|옆;측면|车停在左侧。|chē tíng zài zuǒ cè|차는 왼쪽에 세워져 있다.
6/6|测量|cè liáng|측량하다;재다|我们测量身高。|wǒ men cè liáng shēn gāo|우리는 키를 잰다.
6/6|策划|cè huà|기획하다|他策划了活动。|tā cè huà le huó dòng|그가 행사를 기획했다.
6/6|策略|cè lüè|책략;전략|我们改变策略。|wǒ men gǎi biàn cè lüè|우리는 전략을 바꾼다.
6/6|层次|céng cì|단계;층;수준|文章层次清楚。|wén zhāng céng cì qīng chǔ|글의 구성이 분명하다.
6/6|层面|céng miàn|측면;차원|我们要从经济层面考虑。|wǒ men yào cóng jīng jì céng miàn kǎo lǜ|우리는 경제적 측면에서 고려해야 한다.
6/6|叉|chā|포크;교차하다|请给我一把叉子。|qǐng gěi wǒ yī bǎ chā zi|포크 하나 주세요.
6/6|差异|chā yì|차이|两国文化有差异。|liǎng guó wén huà yǒu chā yì|두 나라 문화에는 차이가 있다.
6/6|插座|chā zuò|콘센트|这个房间没有插座。|zhè ge fáng jiān méi yǒu chā zuò|이 방에는 콘센트가 없다.
6/6|查询|chá xún|조회하다;문의하다|我在网上查询。|wǒ zài wǎng shang chá xún|나는 인터넷에서 조회한다.
6/6|拆除|chāi chú|철거하다|旧房子被拆除了。|jiù fáng zi bèi chāi chú le|낡은 집이 철거되었다.
6/6|产出|chǎn chū|산출하다;생산량|投入少产出多。|tóu rù shǎo chǎn chū duō|투입은 적고 산출은 많다.
6/6|产地|chǎn dì|산지;원산지|这茶的产地是哪里？|zhè chá de chǎn dì shì nǎ li|이 차의 산지는 어디입니까?
6/6|长短|cháng duǎn|길이|裤子长短合适。|kù zi cháng duǎn hé shì|바지 길이가 알맞다.
6/6|长寿|cháng shòu|장수하다|祝您健康长寿。|zhù nín jiàn kāng cháng shòu|건강하게 장수하세요.
6/6|肠|cháng|창자;장|鱼肠不能吃。|yú cháng bù néng chī|생선 창자는 먹으면 안 된다.
6/6|常规|cháng guī|관례;일반적인|这是常规检查。|zhè shì cháng guī jiǎn chá|이것은 정기 검사다.
6/6|常年|cháng nián|일 년 내내;오랫동안|他常年在外工作。|tā cháng nián zài wài gōng zuò|그는 오랫동안 외지에서 일한다.
6/6|常温|cháng wēn|상온|牛奶不能常温保存。|niú nǎi bù néng cháng wēn bǎo cún|우유는 상온 보관하면 안 된다.
6/6|厂家|chǎng jiā|제조업체;공장|请联系厂家。|qǐng lián xì chǎng jiā|제조업체에 연락하세요.
6/6|厂商|chǎng shāng|제조업체;업체|很多厂商参加。|hěn duō chǎng shāng cān jiā|많은 업체가 참가한다.
6/6|场次|chǎng cì|상연 횟수;회차|电影场次很多。|diàn yǐng chǎng cì hěn duō|영화 상영 회차가 많다.
6/6|场地|chǎng dì|장소;부지|比赛场地很大。|bǐ sài chǎng dì hěn dà|경기 장소가 넓다.
6/6|场馆|chǎng guǎn|경기장;전시관|体育场馆开放了。|tǐ yù chǎng guǎn kāi fàng le|체육관이 개방되었다.
6/6|场合|chǎng hé|(특정한) 자리;경우|正式场合要穿西装。|zhèng shì chǎng hé yào chuān xī zhuāng|공식 석상에서는 정장을 입어야 한다.
6/6|场景|chǎng jǐng|장면;정경|这个场景很感人。|zhè ge chǎng jǐng hěn gǎn rén|이 장면은 감동적이다.
6/6|场面|chǎng miàn|장면;광경|场面十分热闹。|chǎng miàn shí fēn rè nao|광경이 무척 떠들썩하다.
6/6|畅通|chàng tōng|원활하다;막힘없다|道路很畅通。|dào lù hěn chàng tōng|도로가 원활하다.
6/6|畅销|chàng xiāo|잘 팔리다|这本书很畅销。|zhè běn shū hěn chàng xiāo|이 책은 잘 팔린다.
6/6|抄|chāo|베끼다|不要抄作业。|bù yào chāo zuò yè|숙제를 베끼지 마라.
6/6|超越|chāo yuè|뛰어넘다;초월하다|我们要超越自己。|wǒ men yào chāo yuè zì jǐ|우리는 자신을 뛰어넘어야 한다.
6/6|朝代|cháo dài|왕조;시대|中国有很多朝代。|Zhōng guó yǒu hěn duō cháo dài|중국에는 왕조가 많다.
6/6|嘲笑|cháo xiào|비웃다|别嘲笑别人。|bié cháo xiào bié ren|남을 비웃지 마라.
6/6|潮流|cháo liú|조류;유행|她喜欢追潮流。|tā xǐ huan zhuī cháo liú|그녀는 유행 좇기를 좋아한다.
6/6|潮湿|cháo shī|습하다;축축하다|南方天气潮湿。|nán fāng tiān qì cháo shī|남쪽 날씨는 습하다.
6/6|吵架|chǎo jià|말다툼하다|他们又吵架了。|tā men yòu chǎo jià le|그들은 또 다퉜다.
6/6|炒股|chǎo gǔ|주식 투자를 하다|他爸爸喜欢炒股。|tā bà ba xǐ huan chǎo gǔ|그의 아버지는 주식 투자를 좋아한다.
6/6|撤回|chè huí|철회하다;회수하다|他撤回了消息。|tā chè huí le xiāo xi|그는 메시지를 회수했다.
6/6|撤销|chè xiāo|취소하다;철회하다|公司撤销了决定。|gōng sī chè xiāo le jué dìng|회사가 결정을 취소했다.
6/6|沉重|chén zhòng|무겁다|我心情很沉重。|wǒ xīn qíng hěn chén zhòng|마음이 무겁다.
6/6|趁|chèn|~을 틈타;~할 때|趁热吃吧。|chèn rè chī ba|따뜻할 때 드세요.
6/6|称号|chēng hào|칭호|他获得了冠军称号。|tā huò dé le guàn jūn chēng hào|그는 챔피언 칭호를 얻었다.
6/6|称呼|chēng hu|부르다;호칭|请问怎么称呼您？|qǐng wèn zěn me chēng hu nín|어떻게 불러 드릴까요?
6/6|称作|chēng zuò|~라고 부르다|熊猫被称作国宝。|xióng māo bèi chēng zuò guó bǎo|판다는 국보라고 불린다.
6/6|撑|chēng|버티다;받치다;(우산을) 펴다|我快撑不住了。|wǒ kuài chēng bù zhù le|나는 곧 못 버티겠다.
6/6|成|chéng|~이 되다;이루다;좋다(된다)|他成了医生。|tā chéng le yī shēng|그는 의사가 되었다.
6/6|成交|chéng jiāo|거래가 성립하다|这个价格可以成交。|zhè ge jià gé kě yǐ chéng jiāo|이 가격이면 거래할 수 있다.
6/6|成千上万|chéng qiān shàng wàn|수천수만|成千上万的人来了。|chéng qiān shàng wàn de rén lái le|수많은 사람이 왔다.
6/6|成效|chéng xiào|효과;성과|改革取得了成效。|gǎi gé qǔ dé le chéng xiào|개혁이 성과를 거두었다.
6/6|成语|chéng yǔ|성어|我在学成语。|wǒ zài xué chéng yǔ|나는 성어를 배우고 있다.
6/6|呈现|chéng xiàn|나타나다;드러내다|春天呈现新气象。|chūn tiān chéng xiàn xīn qì xiàng|봄은 새로운 모습을 드러낸다.
6/6|诚信|chéng xìn|성실과 신용|做生意要讲诚信。|zuò shēng yì yào jiǎng chéng xìn|장사는 신용을 중시해야 한다.
6/6|承办|chéng bàn|맡아 처리하다;주관하다|北京承办这次会议。|Běi jīng chéng bàn zhè cì huì yì|베이징이 이번 회의를 주관한다.
6/6|承诺|chéng nuò|약속하다;약속|他遵守了承诺。|tā zūn shǒu le chéng nuò|그는 약속을 지켰다.
6/6|城镇|chéng zhèn|도시와 읍|城镇人口增加了。|chéng zhèn rén kǒu zēng jiā le|도시 인구가 늘었다.
6/6|惩罚|chéng fá|징벌하다;벌|他受到了惩罚。|tā shòu dào le chéng fá|그는 벌을 받았다.
6/6|持久|chí jiǔ|오래 지속되다|这种香味很持久。|zhè zhǒng xiāng wèi hěn chí jiǔ|이 향기는 오래간다.
6/6|持有|chí yǒu|소지하다;보유하다|他持有公司股票。|tā chí yǒu gōng sī gǔ piào|그는 회사 주식을 보유한다.
6/6|尺|chǐ|자;척|我用尺量一下。|wǒ yòng chǐ liáng yī xià|내가 자로 재 볼게.
6/6|尺寸|chǐ cun|치수;사이즈|衣服尺寸不合适。|yī fu chǐ cun bù hé shì|옷 치수가 맞지 않다.
6/6|冲动|chōng dòng|충동;충동적이다|别太冲动。|bié tài chōng dòng|너무 충동적으로 굴지 마.
6/6|冲击|chōng jī|충격;세차게 부딪치다|海浪冲击着岸边。|hǎi làng chōng jī zhe àn biān|파도가 해안에 부딪친다.
6/6|冲突|chōng tū|충돌하다;갈등;(일정이) 겹치다|两个会议时间冲突。|liǎng ge huì yì shí jiān chōng tū|두 회의 시간이 겹친다.
6/6|充实|chōng shí|충실하다;알차다|我的生活很充实。|wǒ de shēng huó hěn chōng shí|내 생활은 알차다.
6/6|重建|chóng jiàn|재건하다|灾区正在重建。|zāi qū zhèng zài chóng jiàn|재해 지역은 재건 중이다.
6/6|崇拜|chóng bài|숭배하다|他崇拜这位球星。|tā chóng bài zhè wèi qiú xīng|그는 이 스타 선수를 숭배한다.
6/6|抽奖|chōu jiǎng|추첨하다|晚会上有抽奖。|wǎn huì shang yǒu chōu jiǎng|파티에 추첨이 있다.
6/6|抽象|chōu xiàng|추상적이다|这个概念很抽象。|zhè ge gài niàn hěn chōu xiàng|이 개념은 추상적이다.
6/6|愁|chóu|걱정하다|他为工作发愁。|tā wèi gōng zuò fā chóu|그는 일 때문에 걱정한다.
6/6|筹备|chóu bèi|기획하여 준비하다|我们在筹备婚礼。|wǒ men zài chóu bèi hūn lǐ|우리는 결혼식을 준비 중이다.
6/6|出场|chū chǎng|(무대·경기에) 나오다;등장하다|运动员出场了。|yùn dòng yuán chū chǎng le|선수가 등장했다.
6/6|出境|chū jìng|출국하다|出境要带护照。|chū jìng yào dài hù zhào|출국할 때는 여권을 가져가야 한다.
6/6|出力|chū lì|힘을 쓰다;힘을 보태다|大家都出力帮忙。|dà jiā dōu chū lì bāng máng|모두 힘을 보태 돕는다.
6/6|出名|chū míng|유명해지다|他因这首歌出名。|tā yīn zhè shǒu gē chū míng|그는 이 노래로 유명해졌다.
6/6|出入|chū rù|출입하다;차이|出入请关门。|chū rù qǐng guān mén|출입 시 문을 닫아 주세요.
6/6|出示|chū shì|내보이다;제시하다|请出示证件。|qǐng chū shì zhèng jiàn|증명서를 제시해 주세요.
6/6|出游|chū yóu|나들이 가다;여행하다|假期很多人出游。|jià qī hěn duō rén chū yóu|휴가 때 많은 사람이 여행한다.
6/6|出于|chū yú|~에서 비롯되다|我是出于好心。|wǒ shì chū yú hǎo xīn|나는 좋은 마음에서 그랬다.
6/6|初步|chū bù|초보적이다;일차적|这是初步计划。|zhè shì chū bù jì huà|이것은 초기 계획이다.
6/6|初等|chū děng|초등의;초급의|他受过初等教育。|tā shòu guò chū děng jiào yù|그는 초등 교육을 받았다.
6/6|除|chú|제외하다;제거하다|除了他都来了。|chú le tā dōu lái le|그를 빼고 모두 왔다.
6/6|除非|chú fēi|~해야만;~하지 않는 한|除非下雨否则我会去。|chú fēi xià yǔ fǒu zé wǒ huì qù|비가 오지 않는 한 나는 갈 것이다.
6/6|处罚|chǔ fá|처벌하다|违法要受处罚。|wéi fǎ yào shòu chǔ fá|법을 어기면 처벌을 받는다.
6/6|储存|chǔ cún|저장하다;비축하다|冰箱可以储存食物。|bīng xiāng kě yǐ chǔ cún shí wù|냉장고에 음식을 저장할 수 있다.
6/6|储蓄|chǔ xù|저축하다;저금|他有储蓄的习惯。|tā yǒu chǔ xù de xí guàn|그는 저축하는 습관이 있다.
6/6|处处|chù chù|곳곳에;어디나|公园里处处是花。|gōng yuán li chù chù shì huā|공원 곳곳이 꽃이다.
6/6|穿过|chuān guò|통과하다;가로지르다|我们穿过马路。|wǒ men chuān guò mǎ lù|우리는 길을 건넌다.
6/6|传承|chuán chéng|전승하다;계승하다|我们要传承传统文化。|wǒ men yào chuán chéng chuán tǒng wén huà|우리는 전통문화를 계승해야 한다.
6/6|传达|chuán dá|전달하다|请传达我的问候。|qǐng chuán dá wǒ de wèn hòu|내 안부를 전해 주세요.
6/6|传染|chuán rǎn|전염되다;옮기다|感冒会传染。|gǎn mào huì chuán rǎn|감기는 옮는다.
6/6|传染病|chuán rǎn bìng|전염병|要预防传染病。|yào yù fáng chuán rǎn bìng|전염병을 예방해야 한다.
6/6|传授|chuán shòu|전수하다|师傅传授技术。|shī fu chuán shòu jì shù|스승이 기술을 전수한다.
6/6|传输|chuán shū|전송하다|文件正在传输。|wén jiàn zhèng zài chuán shū|파일이 전송 중이다.
6/6|传真|chuán zhēn|팩스|请发传真给我。|qǐng fā chuán zhēn gěi wǒ|저에게 팩스를 보내 주세요.
6/6|船只|chuán zhī|선박|港口有很多船只。|gǎng kǒu yǒu hěn duō chuán zhī|항구에 선박이 많다.
6/6|串|chuàn|꿰다;꿰미;꼬치 등을 세는 양사|我要三串羊肉。|wǒ yào sān chuàn yáng ròu|양꼬치 세 개 주세요.
6/6|窗口|chuāng kǒu|창구;창문|请到三号窗口。|qǐng dào sān hào chuāng kǒu|3번 창구로 가세요.
6/6|闯|chuǎng|뛰어들다;돌진하다;(신호를) 무시하고 지나가다|他开车闯红灯。|tā kāi chē chuǎng hóng dēng|그는 운전하다 빨간불을 무시했다.
6/6|创办|chuàng bàn|창립하다;창설하다|他创办了一所学校。|tā chuàng bàn le yī suǒ xué xiào|그는 학교를 세웠다.
6/6|创建|chuàng jiàn|창건하다;만들다|请创建一个账号。|qǐng chuàng jiàn yī ge zhàng hào|계정을 만드세요.
6/6|创立|chuàng lì|창립하다|公司创立于去年。|gōng sī chuàng lì yú qù nián|회사는 작년에 창립되었다.
6/6|创意|chuàng yì|창의적인 생각;아이디어|这个创意很好。|zhè ge chuàng yì hěn hǎo|이 아이디어는 좋다.
6/6|垂直|chuí zhí|수직이다|两条线互相垂直。|liǎng tiáo xiàn hù xiāng chuí zhí|두 선은 서로 수직이다.
6/6|纯|chún|순수하다|这是纯牛奶。|zhè shì chún niú nǎi|이것은 순우유다.
6/6|瓷器|cí qì|도자기|中国瓷器很有名。|Zhōng guó cí qì hěn yǒu míng|중국 도자기는 유명하다.
6/6|此刻|cǐ kè|이 순간;지금|此刻我很高兴。|cǐ kè wǒ hěn gāo xìng|지금 나는 기쁘다.
6/6|次数|cì shù|횟수|迟到次数太多。|chí dào cì shù tài duō|지각 횟수가 너무 많다.
6/6|刺|cì|가시;찌르다|鱼刺卡住了。|yú cì kǎ zhù le|생선 가시가 걸렸다.
6/6|匆匆|cōng cōng|총총히;바쁘게|他匆匆走了。|tā cōng cōng zǒu le|그는 급히 떠났다.
6/6|匆忙|cōng máng|매우 바쁘다;분주하다|我走得很匆忙。|wǒ zǒu de hěn cōng máng|나는 급하게 떠났다.
6/6|从未|cóng wèi|지금까지 ~한 적 없다|我从未去过北京。|wǒ cóng wèi qù guò Běi jīng|나는 베이징에 가 본 적이 없다.
6/6|从业|cóng yè|업계에 종사하다|他从业十年了。|tā cóng yè shí nián le|그는 이 업에 10년째 종사한다.
6/6|脆|cuì|바삭하다;아삭하다;부서지기 쉽다|苹果又脆又甜。|píng guǒ yòu cuì yòu tián|사과가 아삭하고 달다.
6/6|脆弱|cuì ruò|연약하다;취약하다|他的内心很脆弱。|tā de nèi xīn hěn cuì ruò|그의 마음은 여리다.
6/6|村庄|cūn zhuāng|마을;촌락|山下有个村庄。|shān xià yǒu ge cūn zhuāng|산 아래에 마을이 있다.
6/6|存储|cún chǔ|저장하다|手机存储空间不够。|shǒu jī cún chǔ kōng jiān bù gòu|휴대폰 저장 공간이 부족하다.
6/6|寸|cùn|촌;치(길이 단위)|这条鱼有三寸长。|zhè tiáo yú yǒu sān cùn cháng|이 물고기는 세 치 길이다.
6/6|挫折|cuò zhé|좌절;실패|他遇到了挫折。|tā yù dào le cuò zhé|그는 좌절을 겪었다.
6/6|搭|dā|타다;세우다;걸치다|我搭公交车上班。|wǒ dā gōng jiāo chē shàng bān|나는 버스를 타고 출근한다.
6/6|搭配|dā pèi|배합하다;어울리게 맞추다|这两种颜色很搭配。|zhè liǎng zhǒng yán sè hěn dā pèi|이 두 색은 잘 어울린다.
6/6|答复|dá fù|회답하다;답변|请尽快给我答复。|qǐng jǐn kuài gěi wǒ dá fù|빨리 답변해 주세요.
6/6|打动|dǎ dòng|감동시키다|她的话打动了我。|tā de huà dǎ dòng le wǒ|그녀의 말이 나를 감동시켰다.
6/6|打击|dǎ jī|타격;타격을 주다|失业对他打击很大。|shī yè duì tā dǎ jī hěn dà|실직은 그에게 큰 타격이었다.
6/6|打架|dǎ jià|싸우다|孩子们别打架。|hái zi men bié dǎ jià|얘들아 싸우지 마.
6/6|打交道|dǎ jiāo dào|왕래하다;상대하다|我常和客户打交道。|wǒ cháng hé kè hù dǎ jiāo dào|나는 자주 고객을 상대한다.
6/6|打卡|dǎ kǎ|출퇴근 기록을 찍다;인증하다|上班别忘了打卡。|shàng bān bié wàng le dǎ kǎ|출근하면 기록 찍는 것을 잊지 마.
6/6|打雷|dǎ léi|천둥 치다|外面打雷了。|wài miàn dǎ léi le|밖에 천둥이 친다.
6/6|打造|dǎ zào|만들다;조성하다|我们打造自己的品牌。|wǒ men dǎ zào zì jǐ de pǐn pái|우리는 자체 브랜드를 만든다.
6/6|打仗|dǎ zhàng|전쟁하다;싸우다|两国曾经打仗。|liǎng guó céng jīng dǎ zhàng|두 나라는 전쟁을 한 적이 있다.
6/6|大臣|dà chén|대신|国王召见大臣。|guó wáng zhào jiàn dà chén|국왕이 대신을 부른다.
6/6|大吃一惊|dà chī yī jīng|깜짝 놀라다|听了消息他大吃一惊。|tīng le xiāo xi tā dà chī yī jīng|소식을 듣고 그는 깜짝 놀랐다.
6/6|大地|dà dì|대지|春天回到大地。|chūn tiān huí dào dà dì|봄이 대지에 돌아왔다.
6/6|大都|dà dōu|대부분|学生大都回家了。|xué sheng dà dōu huí jiā le|학생들은 대부분 집에 갔다.
6/6|大方|dà fang|인색하지 않다;시원스럽다;(태도가) 자연스럽다|他对朋友很大方。|tā duì péng you hěn dà fang|그는 친구에게 인색하지 않다.
6/6|大幅|dà fú|대폭|价格大幅下降。|jià gé dà fú xià jiàng|가격이 대폭 내렸다.
6/6|大师|dà shī|거장;대가|他是书法大师。|tā shì shū fǎ dà shī|그는 서예의 대가다.
6/6|大致|dà zhì|대체로;대략|情况大致如此。|qíng kuàng dà zhì rú cǐ|상황은 대체로 이렇다.
6/6|呆|dāi|멍하다;머무르다|他呆呆地看着窗外。|tā dāi dāi de kàn zhe chuāng wài|그는 멍하니 창밖을 본다.
6/6|代价|dài jià|대가|成功要付出代价。|chéng gōng yào fù chū dài jià|성공하려면 대가를 치러야 한다.
6/6|代理|dài lǐ|대리하다;대행|他代理经理的工作。|tā dài lǐ jīng lǐ de gōng zuò|그는 매니저 업무를 대행한다.
6/6|带领|dài lǐng|인솔하다;이끌다|老师带领学生参观。|lǎo shī dài lǐng xué sheng cān guān|선생님이 학생들을 인솔해 견학한다.
6/6|贷款|dài kuǎn|대출;대출하다|他贷款买房。|tā dài kuǎn mǎi fáng|그는 대출을 받아 집을 산다.
6/6|担忧|dān yōu|걱정하다|父母担忧他的健康。|fù mǔ dān yōu tā de jiàn kāng|부모는 그의 건강을 걱정한다.
6/6|单纯|dān chún|단순하다;순진하다;단지|她是个单纯的人。|tā shì ge dān chún de rén|그녀는 순진한 사람이다.
6/6|单调|dān diào|단조롭다|生活很单调。|shēng huó hěn dān diào|생활이 단조롭다.
6/6|耽误|dān wu|지체시키다;(지체해서) 그르치다|堵车耽误了时间。|dǔ chē dān wu le shí jiān|길이 막혀 시간이 지체되었다.
6/6|诞生|dàn shēng|탄생하다|一个新生命诞生了。|yī ge xīn shēng mìng dàn shēng le|새 생명이 태어났다.
6/6|蛋白质|dàn bái zhì|단백질|鸡蛋富含蛋白质。|jī dàn fù hán dàn bái zhì|달걀은 단백질이 풍부하다.
6/6|当场|dāng chǎng|그 자리에서;현장에서|小偷当场被抓。|xiǎo tōu dāng chǎng bèi zhuā|도둑은 현장에서 잡혔다.
6/6|当初|dāng chū|당초;그때|当初我不该走。|dāng chū wǒ bù gāi zǒu|그때 나는 떠나지 말았어야 했다.
6/6|当代|dāng dài|당대;현대|他研究当代文学。|tā yán jiū dāng dài wén xué|그는 현대 문학을 연구한다.
6/6|当今|dāng jīn|오늘날|当今社会变化很快。|dāng jīn shè huì biàn huà hěn kuài|오늘날 사회는 빨리 변한다.
6/6|当面|dāng miàn|마주 보고;직접|我们当面谈吧。|wǒ men dāng miàn tán ba|직접 만나 이야기하자.
6/6|当下|dāng xià|지금;현재|要珍惜当下。|yào zhēn xī dāng xià|지금을 소중히 여겨야 한다.
6/6|当选|dāng xuǎn|당선되다|他当选为班长。|tā dāng xuǎn wéi bān zhǎng|그는 반장으로 당선되었다.
6/6|当天|dàng tiān|그날;당일|我当天就回来了。|wǒ dàng tiān jiù huí lai le|나는 당일에 돌아왔다.
6/6|档案|dàng àn|기록 문서;파일|公司保存员工档案。|gōng sī bǎo cún yuán gōng dàng àn|회사는 직원 기록을 보관한다.
6/6|导师|dǎo shī|지도 교수;스승|他是我的导师。|tā shì wǒ de dǎo shī|그분은 내 지도 교수다.
6/6|岛|dǎo|섬|我们去岛上玩。|wǒ men qù dǎo shang wán|우리는 섬에 놀러 간다.
6/6|倒闭|dǎo bì|도산하다;폐업하다|那家公司倒闭了。|nà jiā gōng sī dǎo bì le|그 회사는 도산했다.
6/6|倒车|dào chē|차를 후진하다|倒车时要小心。|dào chē shí yào xiǎo xīn|후진할 때는 조심해야 한다.
6/6|倒是|dào shì|오히려;~이긴 한데|这件衣服倒是便宜。|zhè jiàn yī fu dào shì pián yi|이 옷은 싸긴 싸다.
6/6|道德|dào dé|도덕|这样做不道德。|zhè yàng zuò bù dào dé|이렇게 하는 것은 비도덕적이다.
6/6|得了|dé le|됐다;그만하자|得了，别说了。|dé le bié shuō le|됐어 그만 말해.
6/6|得以|dé yǐ|~할 수 있게 되다|问题得以解决。|wèn tí dé yǐ jiě jué|문제가 해결될 수 있었다.
6/6|得知|dé zhī|알게 되다|我得知他病了。|wǒ dé zhī tā bìng le|나는 그가 아프다는 것을 알게 되었다.
6/6|灯笼|dēng long|등롱;초롱|门口挂着红灯笼。|mén kǒu guà zhe hóng dēng long|문 앞에 붉은 등이 걸려 있다.
6/6|等级|děng jí|등급|考试分为六个等级。|kǎo shì fēn wéi liù ge děng jí|시험은 여섯 등급으로 나뉜다.
6/6|低碳|dī tàn|저탄소|我们提倡低碳生活。|wǒ men tí chàng dī tàn shēng huó|우리는 저탄소 생활을 권장한다.
6/6|滴|dī|방울;떨어지다|一滴水也没有。|yī dī shuǐ yě méi yǒu|물 한 방울도 없다.
6/6|抵达|dǐ dá|도착하다|飞机已经抵达北京。|fēi jī yǐ jīng dǐ dá Běi jīng|비행기가 이미 베이징에 도착했다.
6/6|抵抗|dǐ kàng|저항하다|身体抵抗病毒。|shēn tǐ dǐ kàng bìng dú|몸이 바이러스에 저항한다.
6/6|地道|dì dao|본고장의;정통이다|他说一口地道的汉语。|tā shuō yī kǒu dì dao de Hàn yǔ|그는 정통 중국어를 구사한다.
6/6|地形|dì xíng|지형|这里地形很复杂。|zhè li dì xíng hěn fù zá|이곳은 지형이 복잡하다.
6/6|地域|dì yù|지역|饮食有地域差别。|yǐn shí yǒu dì yù chā bié|음식은 지역 차이가 있다.
6/6|地质|dì zhì|지질|他学习地质学。|tā xué xí dì zhì xué|그는 지질학을 배운다.
6/6|典礼|diǎn lǐ|의식;식전|毕业典礼开始了。|bì yè diǎn lǐ kāi shǐ le|졸업식이 시작되었다.
6/6|典型|diǎn xíng|전형;전형적이다|这是一个典型例子。|zhè shì yī ge diǎn xíng lì zi|이것은 전형적인 예다.
6/6|点击|diǎn jī|클릭하다|请点击这里。|qǐng diǎn jī zhè li|여기를 클릭하세요.
6/6|电饭锅|diàn fàn guō|전기밥솥|电饭锅坏了。|diàn fàn guō huài le|전기밥솥이 고장 났다.
6/6|电力|diàn lì|전력|夏天电力不足。|xià tiān diàn lì bù zú|여름에는 전력이 부족하다.
6/6|电源|diàn yuán|전원|请关掉电源。|qǐng guān diào diàn yuán|전원을 끄세요.
6/6|店铺|diàn pù|점포;가게|街上有很多店铺。|jiē shang yǒu hěn duō diàn pù|거리에 가게가 많다.
6/6|钓鱼|diào yú|낚시하다|爷爷喜欢钓鱼。|yé ye xǐ huan diào yú|할아버지는 낚시를 좋아한다.
6/6|调动|diào dòng|이동시키다;동원하다|要调动大家的积极性。|yào diào dòng dà jiā de jī jí xìng|모두의 적극성을 끌어내야 한다.
6/6|跌|diē|넘어지다;(가격이) 떨어지다|股票价格跌了。|gǔ piào jià gé diē le|주가가 떨어졌다.
6/6|顶|dǐng|꼭대기;머리에 이다|我们爬到了山顶。|wǒ men pá dào le shān dǐng|우리는 산꼭대기까지 올랐다.
6/6|订单|dìng dān|주문서;주문|请查看您的订单。|qǐng chá kàn nín de dìng dān|주문 내역을 확인하세요.
6/6|订婚|dìng hūn|약혼하다|他们上个月订婚了。|tā men shàng ge yuè dìng hūn le|그들은 지난달 약혼했다.
6/6|定价|dìng jià|가격을 정하다;정가|这个产品定价太高。|zhè ge chǎn pǐn dìng jià tài gāo|이 제품은 가격이 너무 높게 책정됐다.
6/6|定时|dìng shí|정해진 시간에|吃饭要定时。|chī fàn yào dìng shí|식사는 제때 해야 한다.
6/6|定位|dìng wèi|위치를 정하다;위치 확인|手机可以定位。|shǒu jī kě yǐ dìng wèi|휴대폰으로 위치를 확인할 수 있다.
6/6|定义|dìng yì|정의;정의하다|请给这个词下定义。|qǐng gěi zhè ge cí xià dìng yì|이 단어를 정의해 보세요.
6/6|定制|dìng zhì|주문 제작하다|这套衣服是定制的。|zhè tào yī fu shì dìng zhì de|이 옷은 맞춤 제작한 것이다.
6/6|动机|dòng jī|동기|他的学习动机很强。|tā de xué xí dòng jī hěn qiáng|그는 학습 동기가 강하다.
6/6|动力|dòng lì|동력;원동력|兴趣是学习的动力。|xìng qù shì xué xí de dòng lì|흥미는 학습의 원동력이다.
6/6|动漫|dòng màn|애니메이션과 만화|他喜欢看动漫。|tā xǐ huan kàn dòng màn|그는 애니메이션을 즐겨 본다.
6/6|动态|dòng tài|동향;동태|他关注行业动态。|tā guān zhù háng yè dòng tài|그는 업계 동향을 주시한다.
6/6|动听|dòng tīng|듣기 좋다|她的歌声很动听。|tā de gē shēng hěn dòng tīng|그녀의 노랫소리는 듣기 좋다.
6/6|栋|dòng|동;채(건물을 세는 말)|这栋楼很高。|zhè dòng lóu hěn gāo|이 건물은 높다.
6/6|斗争|dòu zhēng|투쟁하다|他和疾病作斗争。|tā hé jí bìng zuò dòu zhēng|그는 질병과 싸운다.
6/6|逗|dòu|놀리다;어르다;웃기다|爸爸在逗孩子。|bà ba zài dòu hái zi|아빠가 아이를 어르고 있다.
6/6|都市|dū shì|대도시|她喜欢都市生活。|tā xǐ huan dū shì shēng huó|그녀는 도시 생활을 좋아한다.
6/6|渡|dù|건너다|我们坐船渡河。|wǒ men zuò chuán dù hé|우리는 배를 타고 강을 건넌다.
6/6|端|duān|(두 손으로) 받쳐 들다;끝|服务员端来一盘菜。|fú wù yuán duān lái yī pán cài|종업원이 요리 한 접시를 들고 왔다.
6/6|短缺|duǎn quē|부족하다;결핍|这里水资源短缺。|zhè li shuǐ zī yuán duǎn quē|이곳은 수자원이 부족하다.
6/6|对称|duì chèn|대칭이다|这座建筑左右对称。|zhè zuò jiàn zhù zuǒ yòu duì chèn|이 건물은 좌우 대칭이다.
6/6|对接|duì jiē|도킹하다;연결하다|两个系统已经对接。|liǎng ge xì tǒng yǐ jīng duì jiē|두 시스템이 연동되었다.
6/6|对抗|duì kàng|대항하다|他们和敌人对抗。|tā men hé dí rén duì kàng|그들은 적과 맞선다.
6/6|对立|duì lì|대립하다|双方意见对立。|shuāng fāng yì jiàn duì lì|양측의 의견이 대립한다.
6/6|对应|duì yìng|대응하다|这两个词意思对应。|zhè liǎng ge cí yì si duì yìng|이 두 단어는 뜻이 대응한다.
6/6|蹲|dūn|쪼그려 앉다|他蹲在地上。|tā dūn zài dì shang|그는 땅에 쪼그려 앉아 있다.
6/6|顿时|dùn shí|즉시;갑자기|教室顿时安静了。|jiào shì dùn shí ān jìng le|교실이 갑자기 조용해졌다.
6/6|多才多艺|duō cái duō yì|다재다능하다|她多才多艺。|tā duō cái duō yì|그녀는 다재다능하다.
6/6|多亏|duō kuī|덕분에|多亏你帮忙。|duō kuī nǐ bāng máng|네가 도와준 덕분이다.
6/6|多媒体|duō méi tǐ|멀티미디어|教室有多媒体设备。|jiào shì yǒu duō méi tǐ shè bèi|교실에 멀티미디어 설비가 있다.
6/6|多余|duō yú|여분의;쓸데없다|你的担心是多余的。|nǐ de dān xīn shì duō yú de|네 걱정은 쓸데없다.
6/6|多元|duō yuán|다원적이다;다양하다|这是一个多元社会。|zhè shì yī ge duō yuán shè huì|이곳은 다원 사회다.
6/6|夺|duó|빼앗다;쟁취하다|他夺了第一名。|tā duó le dì yī míng|그는 1등을 차지했다.
6/6|夺取|duó qǔ|탈취하다;쟁취하다|我们要夺取胜利。|wǒ men yào duó qǔ shèng lì|우리는 승리를 쟁취해야 한다.
6/6|躲避|duǒ bì|피하다|他在躲避我。|tā zài duǒ bì wǒ|그는 나를 피하고 있다.
6/6|恶心|ě xin|메스껍다;역겹다|我闻到这味道就恶心。|wǒ wén dào zhè wèi dao jiù ě xin|나는 이 냄새를 맡으면 메스껍다.
6/6|恶劣|è liè|열악하다;아주 나쁘다|天气非常恶劣。|tiān qì fēi cháng è liè|날씨가 매우 나쁘다.
6/6|儿科|ér kē|소아과|孩子去看儿科。|hái zi qù kàn ér kē|아이가 소아과에 간다.
6/6|耳环|ěr huán|귀걸이|她戴着一对耳环。|tā dài zhe yī duì ěr huán|그녀는 귀걸이를 하고 있다.
6/6|二氧化碳|èr yǎng huà tàn|이산화탄소|植物吸收二氧化碳。|zhí wù xī shōu èr yǎng huà tàn|식물은 이산화탄소를 흡수한다.
6/6|发病|fā bìng|발병하다|这种病发病很快。|zhè zhǒng bìng fā bìng hěn kuài|이 병은 빠르게 발병한다.
6/6|发愁|fā chóu|걱정하다;근심하다|别为钱发愁。|bié wèi qián fā chóu|돈 때문에 걱정하지 마.
6/6|发电|fā diàn|발전하다|风可以用来发电。|fēng kě yǐ yòng lái fā diàn|바람은 발전에 쓸 수 있다.
6/6|发动|fā dòng|시동을 걸다;일으키다;동원하다|汽车发动不了了。|qì chē fā dòng bù liǎo le|차 시동이 걸리지 않는다.
6/6|发放|fā fàng|지급하다;나눠 주다|公司发放奖金。|gōng sī fā fàng jiǎng jīn|회사가 상여금을 지급한다.
6/6|发光|fā guāng|빛을 내다|星星在发光。|xīng xing zài fā guāng|별이 빛난다.
6/6|发票|fā piào|영수증;세금 계산서|请给我开发票。|qǐng gěi wǒ kāi fā piào|영수증을 발급해 주세요.
6/6|发行|fā xíng|발행하다;발매하다;배급하다|银行发行了新货币。|yín háng fā xíng le xīn huò bì|은행이 새 화폐를 발행했다.
6/6|发炎|fā yán|염증이 생기다|我的嗓子发炎了。|wǒ de sǎng zi fā yán le|목에 염증이 생겼다.
6/6|发育|fā yù|발육하다;성장하다|孩子发育很好。|hái zi fā yù hěn hǎo|아이가 잘 자란다.
6/6|法定|fǎ dìng|법정의|今天是法定假日。|jīn tiān shì fǎ dìng jià rì|오늘은 법정 공휴일이다.
6/6|法官|fǎ guān|법관;판사|他是一名法官。|tā shì yī míng fǎ guān|그는 판사다.
6/6|法规|fǎ guī|법규|要遵守交通法规。|yào zūn shǒu jiāo tōng fǎ guī|교통 법규를 지켜야 한다.
6/6|番|fān|번;차례|他认真想了一番。|tā rèn zhēn xiǎng le yī fān|그는 한참 진지하게 생각했다.
6/6|凡是|fán shì|무릇;모든|凡是学生都可以参加。|fán shì xué sheng dōu kě yǐ cān jiā|학생이면 누구나 참가할 수 있다.
6/6|繁忙|fán máng|바쁘다|他工作很繁忙。|tā gōng zuò hěn fán máng|그는 일이 바쁘다.
6/6|繁殖|fán zhí|번식하다|细菌繁殖得很快。|xì jūn fán zhí de hěn kuài|세균은 빨리 번식한다.
6/6|反馈|fǎn kuì|피드백;피드백하다|请给我们反馈意见。|qǐng gěi wǒ men fǎn kuì yì jiàn|의견을 피드백해 주세요.
6/6|反思|fǎn sī|반성하다;돌이켜 보다|我们应该反思。|wǒ men yīng gāi fǎn sī|우리는 돌이켜 봐야 한다.
6/6|犯|fàn|저지르다;범하다|他犯了一个错误。|tā fàn le yī ge cuò wù|그는 잘못을 저질렀다.
6/6|方方面面|fāng fāng miàn miàn|각 방면;여러 면|要考虑方方面面。|yào kǎo lǜ fāng fāng miàn miàn|여러 면을 고려해야 한다.
6/6|方位|fāng wèi|방위;방향|我分不清方位。|wǒ fēn bù qīng fāng wèi|나는 방향을 분간하지 못한다.
6/6|方言|fāng yán|방언;사투리|他会说方言。|tā huì shuō fāng yán|그는 사투리를 할 줄 안다.
6/6|防治|fáng zhì|예방하고 치료하다|要加强疾病防治。|yào jiā qiáng jí bìng fáng zhì|질병의 예방과 치료를 강화해야 한다.
6/6|妨碍|fáng ài|방해하다|别妨碍他学习。|bié fáng ài tā xué xí|그의 공부를 방해하지 마.
6/6|房价|fáng jià|집값|这里房价很高。|zhè li fáng jià hěn gāo|이곳은 집값이 비싸다.
6/6|访谈|fǎng tán|인터뷰하다|记者对他进行访谈。|jì zhě duì tā jìn xíng fǎng tán|기자가 그를 인터뷰한다.
6/6|放大|fàng dà|확대하다|请把照片放大。|qǐng bǎ zhào piàn fàng dà|사진을 확대해 주세요.
6/6|放飞|fàng fēi|날려 보내다|孩子们放飞气球。|hái zi men fàng fēi qì qiú|아이들이 풍선을 날린다.
6/6|飞速|fēi sù|매우 빠르게|科技飞速发展。|kē jì fēi sù fā zhǎn|과학 기술이 빠르게 발전한다.
6/6|肥|féi|살지다;기름지다;(옷이) 헐렁하다|这块肉太肥了！|zhè kuài ròu tài féi le|이 고기는 비계가 너무 많다!
6/6|肥胖|féi pàng|비만이다;뚱뚱하다|肥胖影响健康。|féi pàng yǐng xiǎng jiàn kāng|비만은 건강에 영향을 준다.
6/6|肥沃|féi wò|비옥하다|这里土地肥沃。|zhè li tǔ dì féi wò|이곳은 땅이 비옥하다.
6/6|肺|fèi|폐|吸烟伤肺。|xī yān shāng fèi|흡연은 폐를 상하게 한다.
6/6|肺炎|fèi yán|폐렴|他得了肺炎。|tā dé le fèi yán|그는 폐렴에 걸렸다.
6/6|分工|fēn gōng|분업하다;일을 나누다|我们分工合作。|wǒ men fēn gōng hé zuò|우리는 일을 나눠 협력한다.
6/6|分级|fēn jí|등급을 나누다|电影实行分级。|diàn yǐng shí xíng fēn jí|영화는 등급제를 실시한다.
6/6|分期|fēn qī|할부하다;기간을 나누다|我分期付款买车。|wǒ fēn qī fù kuǎn mǎi chē|나는 할부로 차를 산다.
6/6|分散|fēn sàn|분산하다;흩어지다|别分散注意力。|bié fēn sàn zhù yì lì|주의력을 흩뜨리지 마.
6/6|氛围|fēn wéi|분위기|这里学习氛围很好。|zhè li xué xí fēn wéi hěn hǎo|이곳은 학습 분위기가 좋다.
6/6|粉|fěn|가루;분홍색|她喜欢粉色。|tā xǐ huan fěn sè|그녀는 분홍색을 좋아한다.
6/6|愤怒|fèn nù|분노하다|他感到很愤怒。|tā gǎn dào hěn fèn nù|그는 몹시 화가 났다.
6/6|丰收|fēng shōu|풍작;풍년이 들다|今年水果丰收了。|jīn nián shuǐ guǒ fēng shōu le|올해는 과일이 풍작이다.
6/6|风光|fēng guāng|풍경;경치|海边风光很美。|hǎi biān fēng guāng hěn měi|바닷가 풍경이 아름답다.
6/6|风力|fēng lì|풍력;바람의 세기|今天风力很大。|jīn tiān fēng lì hěn dà|오늘은 바람이 세다.
6/6|风雨|fēng yǔ|비바람;시련|他们经历了很多风雨。|tā men jīng lì le hěn duō fēng yǔ|그들은 많은 시련을 겪었다.
6/6|封闭|fēng bì|폐쇄하다;닫다|道路暂时封闭。|dào lù zàn shí fēng bì|도로가 임시 폐쇄되었다.
6/6|奉献|fèng xiàn|바치다;헌신하다|他为教育奉献一生。|tā wèi jiào yù fèng xiàn yī shēng|그는 교육에 평생을 바쳤다.
6/6|夫人|fū rén|부인|这位是王夫人。|zhè wèi shì wáng fū rén|이분은 왕 부인이다.
6/6|服|fú|복용하다;따르다;옷|这药一天服两次。|zhè yào yī tiān fú liǎng cì|이 약은 하루 두 번 먹는다.
6/6|服从|fú cóng|복종하다;따르다|士兵服从命令。|shì bīng fú cóng mìng lìng|병사는 명령에 따른다.
6/6|服用|fú yòng|복용하다|请按时服用药物。|qǐng àn shí fú yòng yào wù|제때 약을 복용하세요.
6/6|浮|fú|뜨다|木头浮在水上。|mù tou fú zài shuǐ shang|나무가 물 위에 떠 있다.
6/6|符号|fú hào|부호;기호|这个符号是什么意思？|zhè ge fú hào shì shén me yì si|이 기호는 무슨 뜻입니까?
6/6|幅度|fú dù|폭;정도|价格上涨幅度很大。|jià gé shàng zhǎng fú dù hěn dà|가격 상승 폭이 크다.
6/6|福利|fú lì|복지|这家公司福利很好。|zhè jiā gōng sī fú lì hěn hǎo|이 회사는 복지가 좋다.
6/6|辅导|fǔ dǎo|지도하다;과외하다|老师辅导我写作。|lǎo shī fǔ dǎo wǒ xiě zuò|선생님이 작문을 지도해 준다.
6/6|辅助|fǔ zhù|보조하다|这只是辅助工具。|zhè zhǐ shì fǔ zhù gōng jù|이것은 보조 도구일 뿐이다.
6/6|负面|fù miàn|부정적인 면|这件事有负面影响。|zhè jiàn shì yǒu fù miàn yǐng xiǎng|이 일은 부정적 영향이 있다.
6/6|附件|fù jiàn|첨부 파일;부속품|请查看邮件附件。|qǐng chá kàn yóu jiàn fù jiàn|메일 첨부 파일을 확인하세요.
6/6|赋予|fù yǔ|부여하다|法律赋予我们权利。|fǎ lǜ fù yǔ wǒ men quán lì|법은 우리에게 권리를 부여한다.
6/6|富裕|fù yù|부유하다|他家很富裕。|tā jiā hěn fù yù|그의 집은 부유하다.
6/6|覆盖|fù gài|덮다|大雪覆盖了地面。|dà xuě fù gài le dì miàn|큰눈이 땅을 덮었다.
6/6|改编|gǎi biān|각색하다;개편하다|电影改编自小说。|diàn yǐng gǎi biān zì xiǎo shuō|영화는 소설을 각색한 것이다.
6/6|改造|gǎi zào|개조하다|政府改造旧城区。|zhèng fǔ gǎi zào jiù chéng qū|정부가 구도심을 개조한다.
6/6|概率|gài lǜ|확률|下雨的概率很大。|xià yǔ de gài lǜ hěn dà|비 올 확률이 높다.
6/6|干脆|gān cuì|아예;차라리;시원스럽다|干脆我们走吧。|gān cuì wǒ men zǒu ba|아예 우리 가자.
6/6|干旱|gān hàn|가뭄;가물다|今年夏天很干旱。|jīn nián xià tiān hěn gān hàn|올여름은 가물다.
6/6|干扰|gān rǎo|방해하다;교란하다|噪音干扰我睡觉。|zào yīn gān rǎo wǒ shuì jiào|소음이 내 잠을 방해한다.
6/6|干燥|gān zào|건조하다|北京冬天很干燥。|Běi jīng dōng tiān hěn gān zào|베이징의 겨울은 건조하다.
6/6|肝|gān|간|喝酒伤肝。|hē jiǔ shāng gān|음주는 간을 상하게 한다.
6/6|尴尬|gān gà|난처하다;어색하다|当时的气氛很尴尬。|dāng shí de qì fēn hěn gān gà|당시 분위기가 어색했다.
6/6|赶忙|gǎn máng|서둘러;급히|他赶忙道歉。|tā gǎn máng dào qiàn|그는 급히 사과했다.
6/6|感激|gǎn jī|감사하다;고맙게 여기다|我非常感激你。|wǒ fēi cháng gǎn jī nǐ|너에게 정말 고맙다.
6/6|感染|gǎn rǎn|감염되다;감동시키다|伤口感染了。|shāng kǒu gǎn rǎn le|상처가 감염되었다.
6/6|感想|gǎn xiǎng|감상;소감|请谈谈你的感想。|qǐng tán tan nǐ de gǎn xiǎng|소감을 말해 주세요.
6/6|钢笔|gāng bǐ|만년필|他用钢笔写字。|tā yòng gāng bǐ xiě zì|그는 만년필로 글을 쓴다.
6/6|岗位|gǎng wèi|직책;일자리|他在岗位上很认真。|tā zài gǎng wèi shang hěn rèn zhēn|그는 맡은 자리에서 성실하다.
6/6|港口|gǎng kǒu|항구|船进了港口。|chuán jìn le gǎng kǒu|배가 항구에 들어왔다.
6/6|高层|gāo céng|고층;고위층|我住在高层。|wǒ zhù zài gāo céng|나는 고층에 산다.
6/6|高超|gāo chāo|뛰어나다|他技术高超。|tā jì shù gāo chāo|그는 기술이 뛰어나다.
6/6|高等|gāo děng|고등의|他接受过高等教育。|tā jiē shòu guò gāo děng jiào yù|그는 고등 교육을 받았다.
6/6|高端|gāo duān|고급의;최첨단의|这是高端产品。|zhè shì gāo duān chǎn pǐn|이것은 고급 제품이다.
6/6|高峰|gāo fēng|절정;피크;높은 봉우리|上下班高峰经常堵车。|shàng xià bān gāo fēng jīng cháng dǔ chē|출퇴근 피크 시간에는 길이 자주 막힌다.
6/6|高尚|gāo shàng|고상하다|他品德高尚。|tā pǐn dé gāo shàng|그는 품성이 고상하다.
6/6|高手|gāo shǒu|고수|他是下棋高手。|tā shì xià qí gāo shǒu|그는 바둑의 고수다.
6/6|高新技术|gāo xīn jì shù|첨단 기술|公司发展高新技术。|gōng sī fā zhǎn gāo xīn jì shù|회사는 첨단 기술을 발전시킨다.
6/6|高原|gāo yuán|고원|西藏在高原上。|xī zàng zài gāo yuán shang|티베트는 고원에 있다.
6/6|稿件|gǎo jiàn|원고|编辑收到了稿件。|biān jí shōu dào le gǎo jiàn|편집자가 원고를 받았다.
6/6|稿子|gǎo zi|원고;초고|我的稿子写完了。|wǒ de gǎo zi xiě wán le|내 원고를 다 썼다.
6/6|割|gē|베다;자르다|农民在割草。|nóng mín zài gē cǎo|농부가 풀을 베고 있다.
6/6|歌唱|gē chàng|노래하다|他们歌唱祖国。|tā men gē chàng zǔ guó|그들은 조국을 노래한다.
6/6|革命|gé mìng|혁명|工业革命改变了世界。|gōng yè gé mìng gǎi biàn le shì jiè|산업 혁명이 세상을 바꾸었다.
6/6|隔壁|gé bì|옆집;옆방|他住在我隔壁。|tā zhù zài wǒ gé bì|그는 내 옆집에 산다.
6/6|个体|gè tǐ|개체;개인|每个个体都不同。|měi gè gè tǐ dōu bù tóng|모든 개체는 다르다.
6/6|跟前|gēn qián|곁;앞|请到我跟前来。|qǐng dào wǒ gēn qián lái|내 앞으로 와요.
6/6|跟随|gēn suí|뒤따르다|小狗跟随着主人。|xiǎo gǒu gēn suí zhe zhǔ rén|강아지가 주인을 따라간다.
6/6|跟踪|gēn zōng|미행하다;추적하다|有人在跟踪他。|yǒu rén zài gēn zōng tā|누군가 그를 미행하고 있다.
6/6|工地|gōng dì|공사 현장|工人在工地干活。|gōng rén zài gōng dì gàn huó|노동자가 공사장에서 일한다.
6/6|工夫|gōng fu|시간;틈;공(들이는 노력)|学汉语要下工夫。|xué Hàn yǔ yào xià gōng fu|중국어를 배우려면 공을 들여야 한다.
6/6|工序|gōng xù|공정;작업 순서|这道工序很重要。|zhè dào gōng xù hěn zhòng yào|이 공정은 중요하다.
6/6|公|gōng|공적인;공평한|这样做对大家不公。|zhè yàng zuò duì dà jiā bù gōng|이렇게 하면 모두에게 불공평하다.
6/6|公安|gōng ān|공안;경찰|公安正在调查这件事。|gōng ān zhèng zài diào chá zhè jiàn shì|공안이 이 일을 조사 중이다.
6/6|公告|gōng gào|공고|学校发布了公告。|xué xiào fā bù le gōng gào|학교가 공고를 냈다.
6/6|公开|gōng kāi|공개하다;공개적인|公司公开了结果。|gōng sī gōng kāi le jié guǒ|회사가 결과를 공개했다.
6/6|公民|gōng mín|공민;시민|每个公民都要守法。|měi ge gōng mín dōu yào shǒu fǎ|모든 시민은 법을 지켜야 한다.
6/6|公认|gōng rèn|공인하다;모두가 인정하다|他是公认的好老师。|tā shì gōng rèn de hǎo lǎo shī|그는 모두가 인정하는 좋은 선생님이다.
6/6|公益|gōng yì|공익|他常参加公益活动。|tā cháng cān jiā gōng yì huó dòng|그는 자주 공익 활동에 참여한다.
6/6|公元|gōng yuán|서기|这是公元前的故事。|zhè shì gōng yuán qián de gù shi|이것은 기원전의 이야기다.
6/6|公正|gōng zhèng|공정하다|法官判决很公正。|fǎ guān pàn jué hěn gōng zhèng|판사의 판결은 공정하다.
6/6|公众|gōng zhòng|대중|公众很关心这个问题。|gōng zhòng hěn guān xīn zhè ge wèn tí|대중은 이 문제에 관심이 많다.
6/6|公主|gōng zhǔ|공주|她像公主一样漂亮。|tā xiàng gōng zhǔ yī yàng piào liang|그녀는 공주처럼 예쁘다.
6/6|功效|gōng xiào|효능;효과|这种药功效很好。|zhè zhǒng yào gōng xiào hěn hǎo|이 약은 효능이 좋다.
6/6|攻击|gōng jī|공격하다;비난하다|敌人开始攻击了。|dí rén kāi shǐ gōng jī le|적이 공격을 시작했다.
6/6|供给|gōng jǐ|공급;공급하다|市场供给很充足。|shì chǎng gōng jǐ hěn chōng zú|시장 공급이 충분하다.
6/6|供应|gōng yìng|공급하다|商店供应新鲜水果。|shāng diàn gōng yìng xīn xiān shuǐ guǒ|가게는 신선한 과일을 공급한다.
6/6|宫|gōng|궁전;궁|以前皇帝住在宫里。|yǐ qián huáng dì zhù zài gōng li|예전에 황제는 궁 안에 살았다.
6/6|巩固|gǒng gù|공고히 하다;다지다|复习可以巩固知识。|fù xí kě yǐ gǒng gù zhī shi|복습하면 지식을 다질 수 있다.
6/6|共计|gòng jì|합계하다;총|费用共计一百元。|fèi yòng gòng jì yī bǎi yuán|비용은 총 100위안이다.
6/6|沟|gōu|도랑;골|路边有一条水沟。|lù biān yǒu yī tiáo shuǐ gōu|길가에 도랑이 하나 있다.
6/6|构造|gòu zào|구조;구성하다|这台机器构造简单。|zhè tái jī qì gòu zào jiǎn dān|이 기계는 구조가 간단하다.
6/6|孤独|gū dú|고독하다;외롭다|老人感到很孤独。|lǎo rén gǎn dào hěn gū dú|노인은 무척 외로움을 느낀다.
6/6|姑姑|gū gu|고모|姑姑给我买了书。|gū gu gěi wǒ mǎi le shū|고모가 나에게 책을 사 주었다.
6/6|古典|gǔ diǎn|고전의;고전적인|我喜欢古典音乐。|wǒ xǐ huan gǔ diǎn yīn yuè|나는 고전 음악을 좋아한다.
6/6|古迹|gǔ jì|고적;유적|西安有很多古迹。|Xī ān yǒu hěn duō gǔ jì|시안에는 유적이 많다.
6/6|古人|gǔ rén|옛사람|古人很重视读书。|gǔ rén hěn zhòng shì dú shū|옛사람들은 공부를 중시했다.
6/6|股票|gǔ piào|주식|他买了很多股票。|tā mǎi le hěn duō gǔ piào|그는 주식을 많이 샀다.
6/6|股市|gǔ shì|주식 시장|今天股市上涨了。|jīn tiān gǔ shì shàng zhǎng le|오늘 주식 시장이 올랐다.
6/6|鼓舞|gǔ wǔ|격려하다;고무하다|这个消息鼓舞了大家。|zhè ge xiāo xi gǔ wǔ le dà jiā|이 소식은 모두를 고무했다.
6/6|固体|gù tǐ|고체|冰是一种固体。|bīng shì yī zhǒng gù tǐ|얼음은 고체의 하나다.
6/6|故障|gù zhàng|고장|电梯出了故障。|diàn tī chū le gù zhàng|엘리베이터가 고장 났다.
6/6|顾|gù|돌보다;신경 쓰다|他忙得顾不上吃饭。|tā máng de gù bù shàng chī fàn|그는 바빠서 밥 먹을 겨를도 없다.
6/6|顾问|gù wèn|고문;컨설턴트|他是公司的法律顾问。|tā shì gōng sī de fǎ lǜ gù wèn|그는 회사의 법률 고문이다.
6/6|拐|guǎi|방향을 꺾다;유괴하다|到路口往左拐。|dào lù kǒu wǎng zuǒ guǎi|교차로에서 왼쪽으로 꺾으세요.
6/6|拐弯|guǎi wān|모퉁이를 돌다;방향을 틀다|车在前面拐弯了。|chē zài qián miàn guǎi wān le|차가 앞에서 방향을 틀었다.
6/6|关爱|guān ài|관심과 사랑;보살피다|我们应该关爱老人。|wǒ men yīng gāi guān ài lǎo rén|우리는 노인을 보살펴야 한다.
6/6|关怀|guān huái|관심을 갖고 보살피다|感谢您的关怀。|gǎn xiè nín de guān huái|보살펴 주셔서 감사합니다.
6/6|关联|guān lián|관련;연관되다|这两件事没有关联。|zhè liǎng jiàn shì méi yǒu guān lián|이 두 일은 관련이 없다.
6/6|观光|guān guāng|관광하다|很多人来这里观光。|hěn duō rén lái zhè li guān guāng|많은 사람이 이곳에 관광을 온다.
6/6|观赏|guān shǎng|감상하다;구경하다|我们在公园观赏花。|wǒ men zài gōng yuán guān shǎng huā|우리는 공원에서 꽃을 감상한다.
6/6|官|guān|관리;벼슬아치|他当过大官。|tā dāng guò dà guān|그는 고위 관리를 지냈다.
6/6|官方|guān fāng|정부 측;공식적인|官方还没有回应。|guān fāng hái méi yǒu huí yìng|당국은 아직 답이 없다.
6/6|官员|guān yuán|관원;공무원|政府官员出席了会议。|zhèng fǔ guān yuán chū xí le huì yì|정부 관리가 회의에 참석했다.
6/6|管道|guǎn dào|파이프;배관|厨房的管道坏了。|chú fáng de guǎn dào huài le|주방 배관이 고장 났다.
6/6|罐|guàn|통;캔;항아리|我买了一罐可乐。|wǒ mǎi le yī guàn kě lè|나는 콜라 한 캔을 샀다.
6/6|广阔|guǎng kuò|광활하다;넓다|草原非常广阔。|cǎo yuán fēi cháng guǎng kuò|초원은 매우 광활하다.
6/6|归|guī|돌아가다;~에 속하다|这本书归你了。|zhè běn shū guī nǐ le|이 책은 네 것이 되었다.
6/6|归还|guī huán|돌려주다;반납하다|请按时归还图书。|qǐng àn shí guī huán tú shū|제때 도서를 반납해 주세요.
6/6|规范|guī fàn|규범;규범에 맞다|他的发音很规范。|tā de fā yīn hěn guī fàn|그의 발음은 표준에 맞는다.
6/6|规划|guī huà|계획;기획하다|我们要规划未来。|wǒ men yào guī huà wèi lái|우리는 미래를 계획해야 한다.
6/6|规矩|guī ju|규칙;예의;단정하다|每个地方都有规矩。|měi ge dì fāng dōu yǒu guī ju|어느 곳이나 규칙이 있다.
6/6|轨道|guǐ dào|궤도;선로|卫星进入了轨道。|wèi xīng jìn rù le guǐ dào|위성이 궤도에 진입했다.
6/6|贵重|guì zhòng|귀중하다|请保管好贵重物品。|qǐng bǎo guǎn hǎo guì zhòng wù pǐn|귀중품을 잘 보관하세요.
6/6|跪|guì|무릎 꿇다|他跪在地上。|tā guì zài dì shang|그는 땅에 무릎을 꿇었다.
6/6|棍|gùn|막대기;몽둥이|他手里拿着一根棍子。|tā shǒu li ná zhe yī gēn gùn zi|그는 손에 막대기를 들고 있다.
6/6|国宝|guó bǎo|국보|大熊猫是中国的国宝。|dà xióng māo shì Zhōng guó de guó bǎo|판다는 중국의 국보다.
6/6|国产|guó chǎn|국산의|这是国产汽车。|zhè shì guó chǎn qì chē|이것은 국산 자동차다.
6/6|国歌|guó gē|국가(애국가)|大家起立唱国歌。|dà jiā qǐ lì chàng guó gē|모두 일어나 국가를 부른다.
6/6|国旗|guó qí|국기|广场上挂着国旗。|guǎng chǎng shang guà zhe guó qí|광장에 국기가 걸려 있다.
6/6|国情|guó qíng|나라의 사정|各国国情不同。|gè guó guó qíng bù tóng|나라마다 사정이 다르다.
6/6|国王|guó wáng|국왕|国王住在宫里。|guó wáng zhù zài gōng li|국왕은 궁에 산다.
6/6|过渡|guò dù|과도;넘어가다|现在是过渡时期。|xiàn zài shì guò dù shí qī|지금은 과도기다.
6/6|过后|guò hòu|그 후;나중에|这件事过后再说。|zhè jiàn shì guò hòu zài shuō|이 일은 나중에 다시 얘기하자.
6/6|过时|guò shí|시대에 뒤지다;유행이 지나다|这种样式过时了。|zhè zhǒng yàng shì guò shí le|이런 스타일은 유행이 지났다.
6/6|海岸|hǎi àn|해안|我们沿着海岸散步。|wǒ men yán zhe hǎi àn sàn bù|우리는 해안을 따라 산책한다.
6/6|海拔|hǎi bá|해발|这座山海拔很高。|zhè zuò shān hǎi bá hěn gāo|이 산은 해발이 높다.
6/6|海面|hǎi miàn|해수면;바다 위|海面很平静。|hǎi miàn hěn píng jìng|바다는 잔잔하다.
6/6|海内外|hǎi nèi wài|국내외|这个品牌海内外有名。|zhè ge pǐn pái hǎi nèi wài yǒu míng|이 브랜드는 국내외에서 유명하다.
6/6|海域|hǎi yù|해역|这片海域鱼很多。|zhè piàn hǎi yù yú hěn duō|이 해역에는 물고기가 많다.
6/6|害|hài|해치다;해;손해|吸烟害人害己。|xī yān hài rén hài jǐ|흡연은 남과 자신을 해친다.
6/6|含义|hán yì|함의;담긴 뜻|你懂这个词的含义吗？|nǐ dǒng zhè ge cí de hán yì ma|이 단어의 뜻을 아니?
6/6|寒冬|hán dōng|추운 겨울|寒冬终于过去了。|hán dōng zhōng yú guò qu le|추운 겨울이 마침내 지나갔다.
6/6|罕见|hǎn jiàn|보기 드물다|这是一种罕见的鸟。|zhè shì yī zhǒng hǎn jiàn de niǎo|이것은 보기 드문 새다.
6/6|旱灾|hàn zāi|가뭄 피해|今年发生了旱灾。|jīn nián fā shēng le hàn zāi|올해 가뭄이 발생했다.
6/6|航空|háng kōng|항공|他在航空公司工作。|tā zài háng kōng gōng sī gōng zuò|그는 항공사에서 일한다.
6/6|毫不|háo bù|조금도 ~않다|他毫不在乎。|tā háo bù zài hu|그는 전혀 개의치 않는다.
6/6|毫米|háo mǐ|밀리미터|这张纸厚一毫米。|zhè zhāng zhǐ hòu yī háo mǐ|이 종이는 두께가 1밀리미터다.
6/6|毫升|háo shēng|밀리리터|这瓶水有五百毫升。|zhè píng shuǐ yǒu wǔ bǎi háo shēng|이 물은 500밀리리터다.
6/6|毫无|háo wú|조금도 ~없다|我对此毫无兴趣。|wǒ duì cǐ háo wú xìng qù|나는 이것에 전혀 흥미가 없다.
6/6|好不|hǎo bù|매우;얼마나 ~한지|街上好不热闹。|jiē shang hǎo bù rè nao|거리가 아주 떠들썩하다.
6/6|好感|hǎo gǎn|호감|我对他很有好感。|wǒ duì tā hěn yǒu hǎo gǎn|나는 그에게 호감이 있다.
6/6|好容易|hǎo róng yì|겨우;가까스로|我好容易才找到你。|wǒ hǎo róng yì cái zhǎo dào nǐ|겨우 너를 찾았다.
6/6|号召|hào zhào|호소하다;부름|学校号召大家节约用水。|xué xiào hào zhào dà jiā jié yuē yòng shuǐ|학교는 물 절약을 호소했다.
6/6|好客|hào kè|손님 접대를 좋아하다|这里的人很好客。|zhè li de rén hěn hào kè|이곳 사람들은 손님을 반긴다.
6/6|好学|hào xué|배우기를 좋아하다|她是个好学的孩子。|tā shì ge hào xué de hái zi|그녀는 배우기를 좋아하는 아이다.
6/6|合并|hé bìng|합병하다;합치다|两家公司合并了。|liǎng jiā gōng sī hé bìng le|두 회사가 합병했다.
6/6|合成|hé chéng|합성하다|这张照片是合成的。|zhè zhāng zhào piàn shì hé chéng de|이 사진은 합성한 것이다.
6/6|和平|hé píng|평화|人们都热爱和平。|rén men dōu rè ài hé píng|사람들은 모두 평화를 사랑한다.
6/6|和谐|hé xié|조화롭다;화목하다|邻居关系很和谐。|lín jū guān xi hěn hé xié|이웃 관계가 화목하다.
6/6|核心|hé xīn|핵심|这是问题的核心。|zhè shì wèn tí de hé xīn|이것이 문제의 핵심이다.
6/6|黑暗|hēi àn|어둡다;암흑|房间里一片黑暗。|fáng jiān li yī piàn hēi àn|방 안이 온통 어둡다.
6/6|嘿|hēi|어이;야|嘿，你去哪儿？|hēi nǐ qù nǎr|야, 너 어디 가?
6/6|痕迹|hén jì|흔적|墙上有水的痕迹。|qiáng shang yǒu shuǐ de hén jì|벽에 물 흔적이 있다.
6/6|狠|hěn|모질다;독하다|他对自己很狠。|tā duì zì jǐ hěn hěn|그는 자신에게 독하다.
6/6|恨|hèn|미워하다;원망하다|我不恨任何人。|wǒ bù hèn rèn hé rén|나는 누구도 미워하지 않는다.
6/6|横|héng|가로의;가로놓다|一棵树横在路上。|yī kē shù héng zài lù shang|나무 한 그루가 길에 가로놓여 있다.
6/6|衡量|héng liáng|가늠하다;평가하다|钱不能衡量一切。|qián bù néng héng liáng yī qiè|돈으로 모든 것을 가늠할 수 없다.
6/6|宏大|hóng dà|웅대하다|这个计划很宏大。|zhè ge jì huà hěn hóng dà|이 계획은 웅대하다.
6/6|洪水|hóng shuǐ|홍수|洪水冲走了房子。|hóng shuǐ chōng zǒu le fáng zi|홍수가 집을 떠내려 보냈다.
6/6|后代|hòu dài|후손;후대|我们要为后代着想。|wǒ men yào wèi hòu dài zhuó xiǎng|우리는 후손을 생각해야 한다.
6/6|后期|hòu qī|후기;후반|比赛后期他很累。|bǐ sài hòu qī tā hěn lèi|경기 후반에 그는 지쳤다.
6/6|后人|hòu rén|후세 사람;후손|他的故事被后人记住。|tā de gù shi bèi hòu rén jì zhù|그의 이야기는 후세에 기억된다.
6/6|后退|hòu tuì|후퇴하다;물러서다|请大家后退一步。|qǐng dà jiā hòu tuì yī bù|모두 한 걸음 물러나 주세요.
6/6|后者|hòu zhě|후자|两个办法中我选后者。|liǎng ge bàn fǎ zhōng wǒ xuǎn hòu zhě|두 방법 중 나는 후자를 고른다.
6/6|忽略|hū lüè|소홀히 하다;무시하다|不要忽略细节。|bù yào hū lüè xì jié|세부 사항을 소홀히 하지 마라.
6/6|胡子|hú zi|수염|爸爸每天刮胡子。|bà ba měi tiān guā hú zi|아빠는 매일 면도한다.
6/6|壶|hú|주전자;병|请给我一壶茶。|qǐng gěi wǒ yī hú chá|차 한 주전자 주세요.
6/6|互助|hù zhù|서로 돕다|同学之间要互助。|tóng xué zhī jiān yào hù zhù|학우끼리는 서로 도와야 한다.
6/6|户|hù|가구;집|这栋楼住着十户人家。|zhè dòng lóu zhù zhe shí hù rén jiā|이 건물에는 열 가구가 산다.
6/6|花朵|huā duǒ|꽃;꽃송이|花园里开满了花朵。|huā yuán li kāi mǎn le huā duǒ|정원에 꽃이 가득 피었다.
6/6|花生|huā shēng|땅콩|我对花生过敏。|wǒ duì huā shēng guò mǐn|나는 땅콩 알레르기가 있다.
6/6|滑冰|huá bīng|스케이트를 타다|冬天我们去滑冰。|dōng tiān wǒ men qù huá bīng|겨울에 우리는 스케이트를 타러 간다.
6/6|滑行|huá xíng|미끄러져 가다;활주하다|飞机在跑道上滑行。|fēi jī zài pǎo dào shang huá xíng|비행기가 활주로에서 이동한다.
6/6|滑雪|huá xuě|스키를 타다|他滑雪滑得很好。|tā huá xuě huá de hěn hǎo|그는 스키를 잘 탄다.
6/6|化石|huà shí|화석|这是恐龙化石。|zhè shì kǒng lóng huà shí|이것은 공룡 화석이다.
6/6|化妆|huà zhuāng|화장하다|她每天化妆上班。|tā měi tiān huà zhuāng shàng bān|그녀는 매일 화장하고 출근한다.
6/6|划分|huà fēn|나누다;구분하다|我们把任务划分好了。|wǒ men bǎ rèn wu huà fēn hǎo le|우리는 임무를 나누었다.
6/6|话筒|huà tǒng|마이크;수화기|他拿起话筒开始唱歌。|tā ná qǐ huà tǒng kāi shǐ chàng gē|그는 마이크를 들고 노래를 시작했다.
6/6|怀|huái|품;품다|孩子在妈妈怀里睡着了。|hái zi zài mā ma huái li shuì zháo le|아이가 엄마 품에서 잠들었다.
6/6|怀念|huái niàn|그리워하다|我很怀念童年。|wǒ hěn huái niàn tóng nián|나는 어린 시절이 그립다.
6/6|怀孕|huái yùn|임신하다|我姐姐怀孕了。|wǒ jiě jie huái yùn le|언니가 임신했다.
6/6|欢乐|huān lè|즐겁다;즐거움|节日里充满欢乐。|jié rì li chōng mǎn huān lè|명절에는 즐거움이 가득하다.
6/6|还原|huán yuán|복원하다;되돌리다|专家还原了现场。|zhuān jiā huán yuán le xiàn chǎng|전문가가 현장을 재현했다.
6/6|环|huán|고리;(일의) 한 부분;둘러싸다|门上有一个铁环。|mén shang yǒu yī ge tiě huán|문에 쇠고리가 하나 있다.
6/6|幻想|huàn xiǎng|환상;공상하다|别总是幻想。|bié zǒng shì huàn xiǎng|늘 공상만 하지 마라.
6/6|患|huàn|병을 앓다;걱정|他患了重病。|tā huàn le zhòng bìng|그는 중병에 걸렸다.
6/6|患者|huàn zhě|환자|医生正在照顾患者。|yī shēng zhèng zài zhào gù huàn zhě|의사가 환자를 돌보고 있다.
6/6|皇帝|huáng dì|황제|中国古代有很多皇帝。|Zhōng guó gǔ dài yǒu hěn duō huáng dì|중국 고대에는 황제가 많았다.
6/6|黄|huáng|노랗다;노란색|秋天树叶黄了。|qiū tiān shù yè huáng le|가을에 나뭇잎이 노래졌다.
6/6|灰尘|huī chén|먼지|桌子上有很多灰尘。|zhuō zi shang yǒu hěn duō huī chén|책상에 먼지가 많다.
6/6|灰心|huī xīn|낙심하다|失败了也别灰心。|shī bài le yě bié huī xīn|실패해도 낙심하지 마.
6/6|回报|huí bào|보답하다;보답|我想回报父母。|wǒ xiǎng huí bào fù mǔ|나는 부모님께 보답하고 싶다.
6/6|回顾|huí gù|회고하다;돌아보다|我们回顾一下过去。|wǒ men huí gù yī xià guò qù|지난날을 돌아보자.
6/6|回头|huí tóu|고개를 돌리다;나중에|我回头给你打电话。|wǒ huí tóu gěi nǐ dǎ diàn huà|나중에 전화할게.
6/6|汇|huì|송금하다;모이다|我给家里汇了钱。|wǒ gěi jiā li huì le qián|나는 집에 돈을 부쳤다.
6/6|汇报|huì bào|보고하다|他向经理汇报工作。|tā xiàng jīng lǐ huì bào gōng zuò|그는 팀장에게 업무를 보고한다.
6/6|汇款|huì kuǎn|송금하다;송금액|我去银行汇款。|wǒ qù yín háng huì kuǎn|나는 은행에 송금하러 간다.
6/6|会见|huì jiàn|회견하다;접견하다|总统会见了客人。|zǒng tǒng huì jiàn le kè rén|대통령이 손님을 접견했다.
6/6|绘画|huì huà|그림;그림을 그리다|她从小喜欢绘画。|tā cóng xiǎo xǐ huan huì huà|그녀는 어려서부터 그림을 좋아했다.
6/6|婚姻|hūn yīn|혼인;결혼|他们的婚姻很幸福。|tā men de hūn yīn hěn xìng fú|그들의 결혼 생활은 행복하다.
6/6|混|hùn|섞다;속여 넘기다;그럭저럭 지내다|别把它们混在一起。|bié bǎ tā men hùn zài yī qǐ|그것들을 섞지 마.
6/6|混合|hùn hé|혼합하다|把牛奶和面粉混合。|bǎ niú nǎi hé miàn fěn hùn hé|우유와 밀가루를 섞으세요.
6/6|混乱|hùn luàn|혼란스럽다|现场非常混乱。|xiàn chǎng fēi cháng hùn luàn|현장은 매우 혼란스럽다.
6/6|活力|huó lì|활력|年轻人充满活力。|nián qīng rén chōng mǎn huó lì|젊은이들은 활력이 넘친다.
6/6|活跃|huó yuè|활발하다;활기차다|课堂气氛很活跃。|kè táng qì fēn hěn huó yuè|교실 분위기가 활발하다.
6/6|火灾|huǒ zāi|화재|昨天发生了火灾。|zuó tiān fā shēng le huǒ zāi|어제 화재가 났다.
6/6|货币|huò bì|화폐|人民币是中国的货币。|rén mín bì shì Zhōng guó de huò bì|위안화는 중국의 화폐다.
6/6|货车|huò chē|화물차;트럭|路上有很多货车。|lù shang yǒu hěn duō huò chē|길에 화물차가 많다.
6/6|击败|jī bài|물리치다;이기다|我们击败了对手。|wǒ men jī bài le duì shǒu|우리는 상대를 이겼다.
6/6|饥饿|jī è|굶주림;배고프다|很多人还在忍受饥饿。|hěn duō rén hái zài rěn shòu jī è|많은 사람이 아직 굶주림을 겪는다.
6/6|机动车|jī dòng chē|자동차;동력 차량|这里禁止机动车通行。|zhè li jìn zhǐ jī dòng chē tōng xíng|이곳은 차량 통행 금지다.
6/6|机械|jī xiè|기계;기계적인|他学的是机械专业。|tā xué de shì jī xiè zhuān yè|그의 전공은 기계다.
6/6|机遇|jī yù|기회|这是难得的机遇。|zhè shì nán dé de jī yù|이것은 얻기 힘든 기회다.
6/6|机制|jī zhì|메커니즘;제도|公司建立了奖励机制。|gōng sī jiàn lì le jiǎng lì jī zhì|회사는 보상 제도를 만들었다.
6/6|基地|jī dì|기지|这里是训练基地。|zhè li shì xùn liàn jī dì|이곳은 훈련 기지다.
6/6|基金|jī jīn|기금;펀드|他买了一些基金。|tā mǎi le yī xiē jī jīn|그는 펀드를 좀 샀다.
6/6|基因|jī yīn|유전자|身高和基因有关。|shēn gāo hé jī yīn yǒu guān|키는 유전자와 관련 있다.
6/6|激发|jī fā|불러일으키다|游戏能激发兴趣。|yóu xì néng jī fā xìng qù|게임은 흥미를 불러일으킬 수 있다.
6/6|激励|jī lì|격려하다;북돋우다|老师的话激励了我。|lǎo shī de huà jī lì le wǒ|선생님의 말씀이 나를 북돋웠다.
6/6|激情|jī qíng|열정|他对工作充满激情。|tā duì gōng zuò chōng mǎn jī qíng|그는 일에 열정이 넘친다.
6/6|吉祥|jí xiáng|길하다;상서롭다|红色代表吉祥。|hóng sè dài biǎo jí xiáng|빨간색은 길함을 뜻한다.
6/6|极端|jí duān|극단;극단적인|他的想法太极端了。|tā de xiǎng fǎ tài jí duān le|그의 생각은 너무 극단적이다.
6/6|极为|jí wéi|매우;극히|这件事极为重要。|zhè jiàn shì jí wéi zhòng yào|이 일은 극히 중요하다.
6/6|即便|jí biàn|설령 ~하더라도|即便下雨，我也去。|jí biàn xià yǔ wǒ yě qù|비가 와도 나는 간다.
6/6|急救|jí jiù|응급 처치;응급 구조|他学过急救知识。|tā xué guò jí jiù zhī shi|그는 응급 처치를 배웠다.
6/6|急切|jí qiè|절박하다;간절하다|她急切地想知道结果。|tā jí qiè de xiǎng zhī dào jié guǒ|그녀는 결과를 간절히 알고 싶어 한다.
6/6|集团|jí tuán|그룹;집단|他在一家大集团工作。|tā zài yī jiā dà jí tuán gōng zuò|그는 대기업 그룹에서 일한다.
6/6|给予|jǐ yǔ|주다;베풀다|感谢你给予的帮助。|gǎn xiè nǐ jǐ yǔ de bāng zhù|베풀어 준 도움에 감사합니다.
6/6|纪律|jì lǜ|규율;기율|学生要遵守纪律。|xué sheng yào zūn shǒu jì lǜ|학생은 규율을 지켜야 한다.
6/6|技巧|jì qiǎo|기교;요령|学习语言需要技巧。|xué xí yǔ yán xū yào jì qiǎo|언어 학습에는 요령이 필요하다.
6/6|技艺|jì yì|기예;솜씨|他的技艺很高超。|tā de jì yì hěn gāo chāo|그의 솜씨는 뛰어나다.
6/6|季军|jì jūn|3위|我们队得了季军。|wǒ men duì dé le jì jūn|우리 팀은 3위를 했다.
6/6|继承|jì chéng|상속하다;계승하다|他继承了父亲的公司。|tā jì chéng le fù qīn de gōng sī|그는 아버지의 회사를 물려받았다.
6/6|寂寞|jì mò|외롭다;적막하다|一个人住有点寂寞。|yī ge rén zhù yǒu diǎn jì mò|혼자 사니 좀 외롭다.
6/6|加倍|jiā bèi|배가하다;갑절로|我们要加倍努力。|wǒ men yào jiā bèi nǔ lì|우리는 갑절로 노력해야 한다.
6/6|加剧|jiā jù|심해지다;격화시키다|两国的矛盾加剧了。|liǎng guó de máo dùn jiā jù le|양국의 갈등이 심해졌다.
6/6|加以|jiā yǐ|~을 가하다;게다가|这个问题需要加以研究。|zhè ge wèn tí xū yào jiā yǐ yán jiū|이 문제는 연구가 필요하다.
6/6|加重|jiā zhòng|무거워지다;가중하다|他的病情加重了。|tā de bìng qíng jiā zhòng le|그의 병세가 심해졌다.
6/6|夹|jiā|끼우다;집다|他用筷子夹菜。|tā yòng kuài zi jiā cài|그는 젓가락으로 음식을 집는다.
6/6|家常|jiā cháng|일상적인 일;가정식|我喜欢吃家常菜。|wǒ xǐ huan chī jiā cháng cài|나는 가정식을 좋아한다.
6/6|家家户户|jiā jiā hù hù|집집마다|过年时家家户户贴春联。|guò nián shí jiā jiā hù hù tiē chūn lián|설에는 집집마다 춘련을 붙인다.
6/6|家居|jiā jū|가정생활;주거|这家店卖家居用品。|zhè jiā diàn mài jiā jū yòng pǐn|이 가게는 생활용품을 판다.
6/6|家属|jiā shǔ|가족;식솔|病人家属在外面等。|bìng rén jiā shǔ zài wài miàn děng|환자 가족이 밖에서 기다린다.
6/6|家园|jiā yuán|가정;고향;터전|我们要保护美丽的家园。|wǒ men yào bǎo hù měi lì de jiā yuán|우리는 아름다운 터전을 지켜야 한다.
6/6|假设|jiǎ shè|가정하다;가설|假设你是老板，你怎么办？|jiǎ shè nǐ shì lǎo bǎn nǐ zěn me bàn|네가 사장이라면 어떻게 하겠니?
6/6|嫁|jià|시집가다|她嫁给了一位医生。|tā jià gěi le yī wèi yī shēng|그녀는 의사에게 시집갔다.
6/6|尖|jiān|뾰족하다;끝|这支铅笔很尖。|zhè zhī qiān bǐ hěn jiān|이 연필은 뾰족하다.
6/6|坚定|jiān dìng|확고하다;굳히다|他的态度很坚定。|tā de tài du hěn jiān dìng|그의 태도는 확고하다.
6/6|坚固|jiān gù|견고하다;튼튼하다|这座桥很坚固。|zhè zuò qiáo hěn jiān gù|이 다리는 튼튼하다.
6/6|坚决|jiān jué|단호하다|我坚决反对。|wǒ jiān jué fǎn duì|나는 단호히 반대한다.
6/6|坚硬|jiān yìng|단단하다|石头很坚硬。|shí tou hěn jiān yìng|돌은 단단하다.
6/6|肩膀|jiān bǎng|어깨|他拍了拍我的肩膀。|tā pāi le pāi wǒ de jiān bǎng|그는 내 어깨를 두드렸다.
6/6|艰难|jiān nán|어렵다;힘들다|那是一段艰难的日子。|nà shì yī duàn jiān nán de rì zi|그때는 힘든 시절이었다.
6/6|艰辛|jiān xīn|고생스럽다;고생|创业过程很艰辛。|chuàng yè guò chéng hěn jiān xīn|창업 과정은 고생스럽다.
6/6|监测|jiān cè|모니터링하다;관측하다|他们监测空气质量。|tā men jiān cè kōng qì zhì liàng|그들은 공기 질을 관측한다.
6/6|监督|jiān dū|감독하다|妈妈监督我写作业。|mā ma jiān dū wǒ xiě zuò yè|엄마는 내가 숙제하는 것을 감독한다.
6/6|兼职|jiān zhí|겸직;아르바이트하다|他周末做兼职。|tā zhōu mò zuò jiān zhí|그는 주말에 아르바이트를 한다.
6/6|检测|jiǎn cè|검사하다;측정하다|工厂每天检测产品。|gōng chǎng měi tiān jiǎn cè chǎn pǐn|공장은 매일 제품을 검사한다.
6/6|检验|jiǎn yàn|검증하다;검사하다|时间会检验一切。|shí jiān huì jiǎn yàn yī qiè|시간이 모든 것을 검증할 것이다.
6/6|减弱|jiǎn ruò|약해지다|风力减弱了。|fēng lì jiǎn ruò le|바람이 약해졌다.
6/6|减压|jiǎn yā|스트레스를 풀다;감압하다|运动可以减压。|yùn dòng kě yǐ jiǎn yā|운동은 스트레스를 풀어 준다.
6/6|简化|jiǎn huà|간소화하다|我们简化了手续。|wǒ men jiǎn huà le shǒu xù|우리는 절차를 간소화했다.
6/6|简介|jiǎn jiè|간단한 소개|请看公司简介。|qǐng kàn gōng sī jiǎn jiè|회사 소개를 보세요.
6/6|间隔|jiàn gé|간격;사이를 두다|两班车间隔十分钟。|liǎng bān chē jiàn gé shí fēn zhōng|두 차의 간격은 10분이다.
6/6|间接|jiàn jiē|간접적인|我间接知道了这件事。|wǒ jiàn jiē zhī dào le zhè jiàn shì|나는 이 일을 간접적으로 알게 되었다.
6/6|建筑物|jiàn zhù wù|건축물;건물|这个建筑物很高。|zhè ge jiàn zhù wù hěn gāo|이 건물은 높다.
6/6|剑|jiàn|검;칼|他手里拿着一把剑。|tā shǒu li ná zhe yī bǎ jiàn|그는 손에 검을 들고 있다.
6/6|健全|jiàn quán|온전하다;잘 갖추어져 있다;완비하다|这个制度还不健全。|zhè ge zhì dù hái bù jiàn quán|이 제도는 아직 완전하지 않다.
6/6|鉴定|jiàn dìng|감정하다;감정|专家鉴定了这幅画。|zhuān jiā jiàn dìng le zhè fú huà|전문가가 이 그림을 감정했다.
6/6|箭|jiàn|화살|时间像箭一样快。|shí jiān xiàng jiàn yī yàng kuài|시간은 화살처럼 빠르다.
6/6|将军|jiāng jūn|장군|那位将军很勇敢。|nà wèi jiāng jūn hěn yǒng gǎn|그 장군은 용감하다.
6/6|讲解|jiǎng jiě|설명하다;해설하다|老师讲解语法。|lǎo shī jiǎng jiě yǔ fǎ|선생님이 문법을 설명한다.
6/6|奖牌|jiǎng pái|메달|他得了三块奖牌。|tā dé le sān kuài jiǎng pái|그는 메달 세 개를 땄다.
6/6|奖品|jiǎng pǐn|상품;경품|第一名有奖品。|dì yī míng yǒu jiǎng pǐn|1등에게는 상품이 있다.
6/6|酱油|jiàng yóu|간장|菜里放点酱油。|cài li fàng diǎn jiàng yóu|음식에 간장을 좀 넣는다.
6/6|交际|jiāo jì|교제;사교|她很会交际。|tā hěn huì jiāo jì|그녀는 사교에 능하다.
6/6|交谈|jiāo tán|이야기를 나누다|我们用汉语交谈。|wǒ men yòng Hàn yǔ jiāo tán|우리는 중국어로 대화한다.
6/6|郊外|jiāo wài|교외|周末我们去郊外玩。|zhōu mò wǒ men qù jiāo wài wán|주말에 우리는 교외로 놀러 간다.
6/6|胶带|jiāo dài|테이프;접착테이프|请给我一卷胶带。|qǐng gěi wǒ yī juàn jiāo dài|테이프 한 롤 주세요.
6/6|焦点|jiāo diǎn|초점;쟁점|这个问题是大家的焦点。|zhè ge wèn tí shì dà jiā de jiāo diǎn|이 문제는 모두의 관심의 초점이다.
6/6|焦虑|jiāo lǜ|초조하다;불안|考试让他很焦虑。|kǎo shì ràng tā hěn jiāo lǜ|시험 때문에 그는 몹시 불안하다.
6/6|角落|jiǎo luò|구석|猫躲在角落里。|māo duǒ zài jiǎo luò li|고양이가 구석에 숨어 있다.
6/6|脚印|jiǎo yìn|발자국|雪地上有脚印。|xuě dì shang yǒu jiǎo yìn|눈밭에 발자국이 있다.
6/6|较为|jiào wéi|비교적|这里交通较为方便。|zhè li jiāo tōng jiào wéi fāng biàn|이곳은 교통이 비교적 편리하다.
6/6|教训|jiào xun|교훈;타이르다|我们要吸取教训。|wǒ men yào xī qǔ jiào xun|우리는 교훈을 얻어야 한다.
6/6|结实|jiē shi|튼튼하다;단단하다|这张桌子很结实。|zhè zhāng zhuō zi hěn jiē shi|이 책상은 튼튼하다.
6/6|接连|jiē lián|연이어;잇따라|他接连赢了三次。|tā jiē lián yíng le sān cì|그는 연달아 세 번 이겼다.
6/6|街头|jiē tóu|길거리|街头有很多小吃。|jiē tóu yǒu hěn duō xiǎo chī|길거리에 먹거리가 많다.
6/6|节能|jié néng|에너지를 절약하다|这种灯很节能。|zhè zhǒng dēng hěn jié néng|이런 등은 에너지를 절약한다.
6/6|节奏|jié zòu|리듬;박자|这首歌节奏很快。|zhè shǒu gē jié zòu hěn kuài|이 노래는 박자가 빠르다.
6/6|杰出|jié chū|걸출하다;뛰어나다|她是杰出的科学家。|tā shì jié chū de kē xué jiā|그녀는 뛰어난 과학자다.
6/6|结尾|jié wěi|결말;끝부분|故事的结尾很感人。|gù shi de jié wěi hěn gǎn rén|이야기의 결말이 감동적이다.
6/6|截止|jié zhǐ|마감하다|报名明天截止。|bào míng míng tiān jié zhǐ|신청은 내일 마감된다.
6/6|截至|jié zhì|~까지|截至昨天，已有百人报名。|jié zhì zuó tiān yǐ yǒu bǎi rén bào míng|어제까지 100명이 신청했다.
6/6|解|jiě|풀다;해결하다;이해하다|我解不开这道题。|wǒ jiě bù kāi zhè dào tí|나는 이 문제를 못 풀겠다.
6/6|解答|jiě dá|해답하다;풀이|老师解答了我的问题。|lǎo shī jiě dá le wǒ de wèn tí|선생님이 내 질문에 답해 주었다.
6/6|解读|jiě dú|해석하다;분석하다|专家解读了新政策。|zhuān jiā jiě dú le xīn zhèng cè|전문가가 새 정책을 해석했다.
6/6|解放|jiě fàng|해방하다|机器解放了双手。|jī qì jiě fàng le shuāng shǒu|기계가 두 손을 해방시켰다.
6/6|解说|jiě shuō|해설하다|他在解说足球比赛。|tā zài jiě shuō zú qiú bǐ sài|그는 축구 경기를 해설하고 있다.
6/6|戒指|jiè zhi|반지|她手上戴着戒指。|tā shǒu shang dài zhe jiè zhi|그녀는 손에 반지를 끼고 있다.
6/6|借鉴|jiè jiàn|본보기로 삼다;참고하다|我们可以借鉴他的经验。|wǒ men kě yǐ jiè jiàn tā de jīng yàn|우리는 그의 경험을 참고할 수 있다.
6/6|借助|jiè zhù|~의 도움을 빌리다|借助地图，我们找到了路。|jiè zhù dì tú wǒ men zhǎo dào le lù|지도의 도움으로 길을 찾았다.
6/6|金额|jīn é|금액|请确认付款金额。|qǐng què rèn fù kuǎn jīn é|결제 금액을 확인하세요.
6/6|金牌|jīn pái|금메달|她得了一块金牌。|tā dé le yī kuài jīn pái|그녀는 금메달 하나를 땄다.
6/6|金钱|jīn qián|금전;돈|金钱不是万能的。|jīn qián bù shì wàn néng de|돈이 만능은 아니다.
6/6|金融|jīn róng|금융|他学的是金融专业。|tā xué de shì jīn róng zhuān yè|그의 전공은 금융이다.
6/6|金属|jīn shǔ|금속|铁是一种金属。|tiě shì yī zhǒng jīn shǔ|철은 금속의 하나다.
6/6|金子|jīn zi|금|是金子总会发光。|shì jīn zi zǒng huì fā guāng|금은 언젠가 빛나기 마련이다.
6/6|尽|jìn|다하다;모두|我会尽力帮你。|wǒ huì jìn lì bāng nǐ|힘껏 도와줄게.
6/6|进度|jìn dù|진도|工作进度很快。|gōng zuò jìn dù hěn kuài|업무 진도가 빠르다.
6/6|进而|jìn ér|나아가;더 나아가|先学汉字，进而学句子。|xiān xué Hàn zì jìn ér xué jù zi|먼저 한자를 배우고 나아가 문장을 배운다.
6/6|进化|jìn huà|진화하다|生物在不断进化。|shēng wù zài bù duàn jìn huà|생물은 끊임없이 진화한다.
6/6|进展|jìn zhǎn|진전;진척되다|研究进展很顺利。|yán jiū jìn zhǎn hěn shùn lì|연구가 순조롭게 진척된다.
6/6|近来|jìn lái|근래;요즘|你近来身体好吗？|nǐ jìn lái shēn tǐ hǎo ma|요즘 건강은 어떠세요?
6/6|近视|jìn shì|근시|他近视了，要戴眼镜。|tā jìn shì le yào dài yǎn jìng|그는 근시라서 안경을 써야 한다.
6/6|经商|jīng shāng|장사하다|他父亲在南方经商。|tā fù qīn zài nán fāng jīng shāng|그의 아버지는 남쪽에서 장사를 한다.
6/6|惊人|jīng rén|놀랍다|他进步的速度惊人。|tā jìn bù de sù dù jīng rén|그의 발전 속도는 놀랍다.
6/6|惊讶|jīng yà|놀라다;의아하다|听到消息，我很惊讶。|tīng dào xiāo xi wǒ hěn jīng yà|소식을 듣고 나는 놀랐다.
6/6|精美|jīng měi|정교하고 아름답다|这个礼物很精美。|zhè ge lǐ wù hěn jīng měi|이 선물은 정교하고 아름답다.
6/6|精确|jīng què|정밀하고 정확하다|请给我精确的数字。|qǐng gěi wǒ jīng què de shù zì|정확한 숫자를 주세요.
6/6|精通|jīng tōng|정통하다|她精通三种语言。|tā jīng tōng sān zhǒng yǔ yán|그녀는 세 가지 언어에 정통하다.
6/6|精心|jīng xīn|정성을 들이다|妈妈精心准备了晚饭。|mā ma jīng xīn zhǔn bèi le wǎn fàn|엄마가 정성껏 저녁을 준비했다.
6/6|精致|jīng zhì|정교하다;섬세하다|这个杯子很精致。|zhè ge bēi zi hěn jīng zhì|이 컵은 정교하다.
6/6|精准|jīng zhǔn|정확하다;정밀하다|他的判断很精准。|tā de pàn duàn hěn jīng zhǔn|그의 판단은 정확하다.
6/6|井|jǐng|우물|村里有一口井。|cūn li yǒu yī kǒu jǐng|마을에 우물 하나가 있다.
6/6|颈椎|jǐng zhuī|경추;목뼈|长时间看手机伤颈椎。|cháng shí jiān kàn shǒu jī shāng jǐng zhuī|오래 휴대폰을 보면 목뼈가 상한다.
6/6|景观|jǐng guān|경관|这里的自然景观很美。|zhè li de zì rán jǐng guān hěn měi|이곳의 자연 경관은 아름답다.
6/6|景象|jǐng xiàng|광경;모습|到处是热闹的景象。|dào chù shì rè nao de jǐng xiàng|곳곳이 떠들썩한 모습이다.
6/6|警告|jǐng gào|경고하다;경고|医生警告他不要喝酒。|yī shēng jǐng gào tā bù yào hē jiǔ|의사는 그에게 술을 마시지 말라고 경고했다.
6/6|净|jìng|깨끗하다;순|请把手洗净。|qǐng bǎ shǒu xǐ jìng|손을 깨끗이 씻으세요.
6/6|竞赛|jìng sài|경기;경쟁 대회|他参加了数学竞赛。|tā cān jiā le shù xué jìng sài|그는 수학 경시대회에 참가했다.
6/6|镜头|jìng tóu|렌즈;장면|请看镜头笑一笑。|qǐng kàn jìng tóu xiào yī xiào|렌즈를 보고 웃으세요.
6/6|纠纷|jiū fēn|분쟁;다툼|他们之间发生了纠纷。|tā men zhī jiān fā shēng le jiū fēn|그들 사이에 분쟁이 생겼다.
6/6|纠正|jiū zhèng|바로잡다;교정하다|老师纠正我的发音。|lǎo shī jiū zhèng wǒ de fā yīn|선생님이 내 발음을 교정해 준다.
6/6|酒精|jiǔ jīng|알코올|这种饮料不含酒精。|zhè zhǒng yǐn liào bù hán jiǔ jīng|이 음료는 알코올이 없다.
6/6|酒水|jiǔ shuǐ|술과 음료|酒水要另外付钱。|jiǔ shuǐ yào lìng wài fù qián|술과 음료는 따로 계산해야 한다.
6/6|救援|jiù yuán|구원하다;구조|救援人员马上到了。|jiù yuán rén yuán mǎ shàng dào le|구조 대원이 곧 도착했다.
6/6|救灾|jiù zāi|재해를 구제하다|军队赶去救灾。|jūn duì gǎn qù jiù zāi|군대가 재해 구조를 위해 달려갔다.
6/6|救助|jiù zhù|구조하다;도와주다|我们救助了一只小狗。|wǒ men jiù zhù le yī zhī xiǎo gǒu|우리는 강아지 한 마리를 구조했다.
6/6|就读|jiù dú|학교에 다니다|他在北京大学就读。|tā zài Běi jīng dà xué jiù dú|그는 베이징대학에 다닌다.
6/6|就算|jiù suàn|설령 ~라도|就算很忙，也要吃饭。|jiù suàn hěn máng yě yào chī fàn|아무리 바빠도 밥은 먹어야 한다.
6/6|舅舅|jiù jiu|외삼촌|舅舅住在上海。|jiù jiu zhù zài Shàng hǎi|외삼촌은 상하이에 산다.
6/6|局|jú|국;판(게임)|我们下了一局棋。|wǒ men xià le yī jú qí|우리는 장기 한 판을 두었다.
6/6|局面|jú miàn|국면;상황|比赛的局面变了。|bǐ sài de jú miàn biàn le|경기의 국면이 바뀌었다.
6/6|局限|jú xiàn|국한하다;한계|这个方法有局限。|zhè ge fāng fǎ yǒu jú xiàn|이 방법에는 한계가 있다.
6/6|菊花|jú huā|국화|秋天菊花开了。|qiū tiān jú huā kāi le|가을에 국화가 피었다.
6/6|举动|jǔ dòng|행동;거동|他的举动很奇怪。|tā de jǔ dòng hěn qí guài|그의 행동이 이상하다.
6/6|俱乐部|jù lè bù|클럽;동호회|我加入了足球俱乐部。|wǒ jiā rù le zú qiú jù lè bù|나는 축구 클럽에 가입했다.
6/6|剧本|jù běn|극본;대본|他在写剧本。|tā zài xiě jù běn|그는 대본을 쓰고 있다.
6/6|剧烈|jù liè|격렬하다|饭后不要剧烈运动。|fàn hòu bù yào jù liè yùn dòng|식후에 격한 운동을 하지 마라.
6/6|聚集|jù jí|모이다;집결하다|人们聚集在广场上。|rén men jù jí zài guǎng chǎng shang|사람들이 광장에 모였다.
6/6|捐款|juān kuǎn|기부하다;기부금|大家为灾区捐款。|dà jiā wèi zāi qū juān kuǎn|모두 재해 지역을 위해 기부한다.
6/6|捐赠|juān zèng|기증하다|他向学校捐赠图书。|tā xiàng xué xiào juān zèng tú shū|그는 학교에 도서를 기증한다.
6/6|卷|juǎn|말다;두루마리|他把画卷起来。|tā bǎ huà juǎn qǐ lai|그는 그림을 말았다.
6/6|决策|jué cè|정책을 결정하다;결정|这是正确的决策。|zhè shì zhèng què de jué cè|이것은 올바른 결정이다.
6/6|绝望|jué wàng|절망하다|他从来没有绝望过。|tā cóng lái méi yǒu jué wàng guò|그는 절망한 적이 없다.
6/6|军队|jūn duì|군대|军队帮助了灾民。|jūn duì bāng zhù le zāi mín|군대가 이재민을 도왔다.
6/6|军人|jūn rén|군인|他的爷爷是军人。|tā de yé ye shì jūn rén|그의 할아버지는 군인이다.
6/6|均匀|jūn yún|균일하다;고르다|把盐撒均匀。|bǎ yán sǎ jūn yún|소금을 고르게 뿌리세요.
6/6|卡片|kǎ piàn|카드|我把生词写在卡片上。|wǒ bǎ shēng cí xiě zài kǎ piàn shang|나는 새 단어를 카드에 쓴다.
6/6|开创|kāi chuàng|창설하다;개척하다|他开创了新的事业。|tā kāi chuàng le xīn de shì yè|그는 새 사업을 개척했다.
6/6|开关|kāi guān|스위치|开关在门旁边。|kāi guān zài mén páng biān|스위치는 문 옆에 있다.
6/6|开启|kāi qǐ|열다;켜다|请开启手机的定位。|qǐng kāi qǐ shǒu jī de dìng wèi|휴대폰 위치 기능을 켜 주세요.
6/6|开设|kāi shè|개설하다|学校开设了汉语课。|xué xiào kāi shè le Hàn yǔ kè|학교는 중국어 수업을 개설했다.
6/6|开头|kāi tóu|처음;시작|这本书的开头很有意思。|zhè běn shū de kāi tóu hěn yǒu yì si|이 책의 첫머리는 재미있다.
6/6|砍|kǎn|베다;찍다|他在砍树。|tā zài kǎn shù|그는 나무를 베고 있다.
6/6|看不起|kàn bu qǐ|깔보다;얕보다|不要看不起别人。|bù yào kàn bu qǐ bié ren|남을 깔보지 마라.
6/6|看待|kàn dài|대하다;간주하다|你怎么看待这件事？|nǐ zěn me kàn dài zhè jiàn shì|이 일을 어떻게 보세요?
6/6|看得起|kàn de qǐ|존중하다;중시하다|谢谢你看得起我。|xiè xie nǐ kàn de qǐ wǒ|저를 좋게 봐 주셔서 감사합니다.
6/6|看好|kàn hǎo|전망을 좋게 보다|大家都看好这支球队。|dà jiā dōu kàn hǎo zhè zhī qiú duì|모두가 이 팀의 전망을 좋게 본다.
6/6|看似|kàn sì|겉보기에 ~같다|这道题看似简单。|zhè dào tí kàn sì jiǎn dān|이 문제는 겉보기에 간단하다.
6/6|看中|kàn zhòng|마음에 들다;점찍다|我看中了那件衣服。|wǒ kàn zhòng le nà jiàn yī fu|나는 그 옷이 마음에 들었다.
6/6|看重|kàn zhòng|중시하다|公司很看重经验。|gōng sī hěn kàn zhòng jīng yàn|회사는 경험을 중시한다.
6/6|康复|kāng fù|건강을 회복하다|祝你早日康复。|zhù nǐ zǎo rì kāng fù|하루빨리 회복하길 바랍니다.
6/6|考察|kǎo chá|시찰하다;고찰하다|他们去工厂考察。|tā men qù gōng chǎng kǎo chá|그들은 공장을 시찰하러 간다.
6/6|考古|kǎo gǔ|고고학;고고학 연구를 하다|他喜欢考古。|tā xǐ huan kǎo gǔ|그는 고고학을 좋아한다.
6/6|考核|kǎo hé|심사하다;평가|公司每年考核员工。|gōng sī měi nián kǎo hé yuán gōng|회사는 매년 직원을 평가한다.
6/6|考验|kǎo yàn|시련;시험하다|困难是对我们的考验。|kùn nan shì duì wǒ men de kǎo yàn|어려움은 우리에게 하나의 시련이다.
6/6|科|kē|과;분야|妈妈在内科工作。|mā ma zài nèi kē gōng zuò|엄마는 내과에서 일한다.
6/6|科幻|kē huàn|공상 과학|我爱看科幻电影。|wǒ ài kàn kē huàn diàn yǐng|나는 SF 영화를 즐겨 본다.
6/6|科目|kē mù|과목|考试有几个科目？|kǎo shì yǒu jǐ ge kē mù|시험 과목은 몇 개인가요?
6/6|科普|kē pǔ|과학 보급|这是一本科普书。|zhè shì yī běn kē pǔ shū|이것은 과학 교양서다.
6/6|可口|kě kǒu|맛있다;입에 맞다|今天的菜很可口。|jīn tiān de cài hěn kě kǒu|오늘 음식은 맛있다.
6/6|可怜|kě lián|불쌍하다;가엾게 여기다|这只小猫很可怜。|zhè zhī xiǎo māo hěn kě lián|이 새끼 고양이는 불쌍하다.
6/6|可行|kě xíng|실행 가능하다|这个计划可行。|zhè ge jì huà kě xíng|이 계획은 실행 가능하다.
6/6|渴望|kě wàng|갈망하다|他渴望得到认可。|tā kě wàng dé dào rèn kě|그는 인정받기를 갈망한다.
6/6|客车|kè chē|여객 차량;버스|这辆客车开往北京。|zhè liàng kè chē kāi wǎng Běi jīng|이 버스는 베이징행이다.
6/6|课题|kè tí|과제;연구 주제|他在研究一个新课题。|tā zài yán jiū yī ge xīn kè tí|그는 새 과제를 연구 중이다.
6/6|肯|kěn|(기꺼이) ~하려 하다;동의하다|他不肯告诉我。|tā bù kěn gào su wǒ|그는 내게 말하려 하지 않는다.
6/6|恐惧|kǒng jù|두려워하다;공포|她对黑暗感到恐惧。|tā duì hēi àn gǎn dào kǒng jù|그녀는 어둠에 공포를 느낀다.
6/6|空地|kòng dì|빈터;공터|孩子们在空地上玩。|hái zi men zài kòng dì shang wán|아이들이 공터에서 논다.
6/6|空闲|kòng xián|한가하다;여가|空闲时我喜欢看书。|kòng xián shí wǒ xǐ huan kàn shū|한가할 때 나는 책 읽기를 좋아한다.
6/6|口感|kǒu gǎn|식감;입맛|这种面包口感很好。|zhè zhǒng miàn bāo kǒu gǎn hěn hǎo|이 빵은 식감이 좋다.
6/6|口号|kǒu hào|구호;슬로건|大家一起喊口号。|dà jiā yī qǐ hǎn kǒu hào|모두 함께 구호를 외친다.
6/6|口腔|kǒu qiāng|구강|要注意口腔卫生。|yào zhù yì kǒu qiāng wèi shēng|구강 위생에 주의해야 한다.
6/6|口头|kǒu tóu|구두의;말로|他只是口头答应了。|tā zhǐ shì kǒu tóu dā ying le|그는 말로만 승낙했다.
6/6|扣|kòu|(단추·벨트를) 채우다;공제하다;단추|请扣好安全带。|qǐng kòu hǎo ān quán dài|안전벨트를 매 주세요.
6/6|枯燥|kū zào|지루하다;무미건조하다|这本书很枯燥。|zhè běn shū hěn kū zào|이 책은 지루하다.
6/6|酷|kù|멋지다;쿨하다|你的新车真酷。|nǐ de xīn chē zhēn kù|네 새 차 정말 멋지다.
6/6|夸|kuā|칭찬하다;과장하다|老师夸我进步了。|lǎo shī kuā wǒ jìn bù le|선생님이 내가 늘었다고 칭찬했다.
6/6|夸奖|kuā jiǎng|칭찬하다|妈妈夸奖了弟弟。|mā ma kuā jiǎng le dì di|엄마가 남동생을 칭찬했다.
6/6|夸张|kuā zhāng|과장하다|你说得太夸张了。|nǐ shuō de tài kuā zhāng le|너 말이 너무 과장됐어.
6/6|会计|kuài jì|회계;회계원|她是公司的会计。|tā shì gōng sī de kuài jì|그녀는 회사의 회계 담당이다.
6/6|快捷|kuài jié|빠르고 편리하다|网上支付很快捷。|wǎng shang zhī fù hěn kuài jié|온라인 결제는 빠르고 편리하다.
6/6|款|kuǎn|모델·종류를 세는 양사;금액;양식|这款手机很受欢迎。|zhè kuǎn shǒu jī hěn shòu huān yíng|이 모델 휴대폰은 인기가 많다.
6/6|款式|kuǎn shì|디자인;스타일|这件衣服款式很新。|zhè jiàn yī fu kuǎn shì hěn xīn|이 옷은 디자인이 새롭다.
6/6|亏损|kuī sǔn|적자가 나다;손실|公司今年亏损了。|gōng sī jīn nián kuī sǔn le|회사는 올해 적자를 냈다.
6/6|困扰|kùn rǎo|괴롭히다;고민거리|失眠一直困扰着他。|shī mián yī zhí kùn rǎo zhe tā|불면증이 줄곧 그를 괴롭힌다.
6/6|扩展|kuò zhǎn|확장하다|公司想扩展业务。|gōng sī xiǎng kuò zhǎn yè wù|회사는 업무를 확장하려 한다.
6/6|辣椒|là jiāo|고추|这个辣椒很辣。|zhè ge là jiāo hěn là|이 고추는 맵다.
6/6|啦|la|감탄·변화의 어기조사|我们赢啦！|wǒ men yíng la|우리가 이겼어!
6/6|来临|lái lín|다가오다;도래하다|春节即将来临。|chūn jié jí jiāng lái lín|설이 곧 다가온다.
6/6|来往|lái wǎng|왕래하다|我们两家常来往。|wǒ men liǎng jiā cháng lái wǎng|우리 두 집은 자주 왕래한다.
6/6|赖|lài|탓하다;발뺌하다;의지하다|这件事不能赖我。|zhè jiàn shì bù néng lài wǒ|이 일은 내 탓으로 돌리면 안 돼.
6/6|兰花|lán huā|난초|爷爷喜欢养兰花。|yé ye xǐ huan yǎng lán huā|할아버지는 난초 기르기를 좋아한다.
6/6|拦|lán|가로막다|他拦住了一辆出租车。|tā lán zhù le yī liàng chū zū chē|그는 택시 한 대를 세웠다.
6/6|栏|lán|(표의) 칸, (신문의) 난;난간|请在这一栏签名。|qǐng zài zhè yī lán qiān míng|이 칸에 서명해 주세요.
6/6|烂|làn|썩다;엉망이다|这个苹果烂了。|zhè ge píng guǒ làn le|이 사과는 썩었다.
6/6|狼|láng|늑대|山里有狼。|shān li yǒu láng|산에는 늑대가 있다.
6/6|朗读|lǎng dú|낭독하다|请大声朗读课文。|qǐng dà shēng lǎng dú kè wén|본문을 큰 소리로 낭독하세요.
6/6|劳动力|láo dòng lì|노동력|农村缺少劳动力。|nóng cūn quē shǎo láo dòng lì|농촌은 노동력이 부족하다.
6/6|老实|lǎo shi|성실하다;솔직하다;얌전하다|他是个老实人。|tā shì ge lǎo shi rén|그는 성실한 사람이다.
6/6|老鼠|lǎo shǔ|쥐|猫在抓老鼠。|māo zài zhuā lǎo shǔ|고양이가 쥐를 잡는다.
6/6|老太太|lǎo tài tai|할머니;노부인|那位老太太很和气。|nà wèi lǎo tài tai hěn hé qi|그 할머니는 상냥하다.
6/6|乐于|lè yú|기꺼이 ~하다|他乐于帮助别人。|tā lè yú bāng zhù bié ren|그는 남을 기꺼이 돕는다.
6/6|雷|léi|천둥;우레|昨晚打雷了。|zuó wǎn dǎ léi le|어젯밤에 천둥이 쳤다.
6/6|类别|lèi bié|종류;분류|请选择商品类别。|qǐng xuǎn zé shāng pǐn lèi bié|상품 종류를 선택하세요.
6/6|理|lǐ|이치;상대하다;관리하다|他生气了，不理我。|tā shēng qì le bù lǐ wǒ|그는 화가 나서 나를 상대하지 않는다.
6/6|理财|lǐ cái|재테크;재산을 관리하다|年轻人要学会理财。|nián qīng rén yào xué huì lǐ cái|젊은이는 재산 관리를 배워야 한다.
6/6|理科|lǐ kē|이과|他理科成绩很好。|tā lǐ kē chéng jì hěn hǎo|그는 이과 성적이 좋다.
6/6|理念|lǐ niàn|이념;신념|我们的经营理念不同。|wǒ men de jīng yíng lǐ niàn bù tóng|우리는 경영 이념이 다르다.
6/6|理性|lǐ xìng|이성;이성적이다|消费要理性。|xiāo fèi yào lǐ xìng|소비는 이성적이어야 한다.
6/6|力度|lì dù|힘의 세기;강도|政府加大了支持力度。|zhèng fǔ jiā dà le zhī chí lì dù|정부는 지원 강도를 높였다.
6/6|历经|lì jīng|두루 겪다|他历经困难终于成功。|tā lì jīng kùn nan zhōng yú chéng gōng|그는 어려움을 겪고 마침내 성공했다.
6/6|历年|lì nián|역대;지난 여러 해|这是历年的考试题。|zhè shì lì nián de kǎo shì tí|이것은 역대 시험 문제다.
6/6|立|lì|서다;세우다|门口立着一块牌子。|mén kǒu lì zhe yī kuài pái zi|입구에 팻말이 서 있다.
6/6|立场|lì chǎng|입장|请站在我的立场想想。|qǐng zhàn zài wǒ de lì chǎng xiǎng xiang|내 입장에서 생각해 보세요.
6/6|利息|lì xī|이자|银行的利息很低。|yín háng de lì xī hěn dī|은행 이자가 낮다.
6/6|例外|lì wài|예외|谁都不能例外。|shuí dōu bù néng lì wài|누구도 예외일 수 없다.
6/6|粒|lì|알;톨|每一粒米都很宝贵。|měi yī lì mǐ dōu hěn bǎo guì|쌀 한 톨 한 톨이 소중하다.
6/6|联合国|lián hé guó|유엔;국제 연합|他在联合国工作。|tā zài lián hé guó gōng zuò|그는 유엔에서 일한다.
6/6|联网|lián wǎng|네트워크에 연결하다|这台电脑没有联网。|zhè tái diàn nǎo méi yǒu lián wǎng|이 컴퓨터는 인터넷에 연결되지 않았다.
6/6|联想|lián xiǎng|연상하다|看到雪，我联想到家乡。|kàn dào xuě wǒ lián xiǎng dào jiā xiāng|눈을 보면 고향이 떠오른다.
6/6|链接|liàn jiē|링크;연결하다|请点击这个链接。|qǐng diǎn jī zhè ge liàn jiē|이 링크를 클릭하세요.
6/6|两岸|liǎng àn|양안;(강) 양쪽 기슭|河两岸都是树。|hé liǎng àn dōu shì shù|강 양쪽 기슭이 온통 나무다.
6/6|两极|liǎng jí|양극|大家的评价两极分化。|dà jiā de píng jià liǎng jí fēn huà|사람들의 평가가 양극으로 갈린다.
6/6|晾|liàng|널어 말리다|妈妈在阳台上晾衣服。|mā ma zài yáng tái shang liàng yī fu|엄마가 베란다에 빨래를 넌다.
6/6|料|liào|재료;예상하다|没料到他会来。|méi liào dào tā huì lái|그가 올 줄 예상 못 했다.
6/6|淋|lín|(비를) 맞다;적시다|他淋了雨，感冒了。|tā lín le yǔ gǎn mào le|그는 비를 맞고 감기에 걸렸다.
6/6|凌晨|líng chén|새벽|飞机凌晨两点到。|fēi jī líng chén liǎng diǎn dào|비행기는 새벽 2시에 도착한다.
6/6|浏览器|liú lǎn qì|브라우저|请换一个浏览器试试。|qǐng huàn yī ge liú lǎn qì shì shi|다른 브라우저로 시도해 보세요.
6/6|流程|liú chéng|절차;과정|办理流程很简单。|bàn lǐ liú chéng hěn jiǎn dān|처리 절차가 간단하다.
6/6|流动|liú dòng|흐르다;유동하다|河水在慢慢流动。|hé shuǐ zài màn màn liú dòng|강물이 천천히 흐른다.
6/6|流量|liú liàng|유량;(데이터) 트래픽|我的手机流量用完了。|wǒ de shǒu jī liú liàng yòng wán le|내 휴대폰 데이터를 다 썼다.
6/6|流入|liú rù|유입되다|大量资金流入市场。|dà liàng zī jīn liú rù shì chǎng|대량의 자금이 시장에 유입된다.
6/6|流通|liú tōng|유통하다;통하다|开窗让空气流通。|kāi chuāng ràng kōng qì liú tōng|창을 열어 공기가 통하게 하세요.
6/6|楼道|lóu dào|복도;계단 통로|楼道里很黑。|lóu dào li hěn hēi|복도가 어둡다.
6/6|漏洞|lòu dòng|구멍;허점|这个系统有漏洞。|zhè ge xì tǒng yǒu lòu dòng|이 시스템에는 허점이 있다.
6/6|录像|lù xiàng|녹화하다;녹화 영상|警察查看了录像。|jǐng chá chá kàn le lù xiàng|경찰이 녹화 영상을 확인했다.
6/6|录用|lù yòng|채용하다|公司决定录用他。|gōng sī jué dìng lù yòng tā|회사는 그를 채용하기로 했다.
6/6|录制|lù zhì|녹음하다;녹화하다|我们在录制节目。|wǒ men zài lù zhì jié mù|우리는 프로그램을 녹화 중이다.
6/6|路程|lù chéng|노정;거리|到学校的路程不远。|dào xué xiào de lù chéng bù yuǎn|학교까지 거리는 멀지 않다.
6/6|路况|lù kuàng|도로 상황|今天路况很好。|jīn tiān lù kuàng hěn hǎo|오늘 도로 상황이 좋다.
6/6|路面|lù miàn|노면;길바닥|下雨后路面很滑。|xià yǔ hòu lù miàn hěn huá|비 온 뒤 길바닥이 미끄럽다.
6/6|旅程|lǚ chéng|여정|祝你旅程愉快。|zhù nǐ lǚ chéng yú kuài|즐거운 여행 되세요.
6/6|旅途|lǚ tú|여행길;여정|旅途中我认识了他。|lǚ tú zhōng wǒ rèn shi le tā|여행길에서 그를 알게 되었다.
6/6|履行|lǚ xíng|이행하다|我们要履行合同。|wǒ men yào lǚ xíng hé tong|우리는 계약을 이행해야 한다.
6/6|率|lǜ|비율|出生率下降了。|chū shēng lǜ xià jiàng le|출생률이 떨어졌다.
6/6|绿化|lǜ huà|녹지를 조성하다;녹지 조성|这个小区绿化很好。|zhè ge xiǎo qū lǜ huà hěn hǎo|이 단지는 녹지 조성이 잘 되어 있다.
6/6|轮|lún|바퀴;차례|现在轮到你了。|xiàn zài lún dào nǐ le|이제 네 차례다.
6/6|轮船|lún chuán|기선;배|我们坐轮船过去。|wǒ men zuò lún chuán guò qù|우리는 배를 타고 건너간다.
6/6|轮流|lún liú|교대로 하다;번갈아|我们轮流打扫房间。|wǒ men lún liú dǎ sǎo fáng jiān|우리는 번갈아 방을 청소한다.
6/6|轮椅|lún yǐ|휠체어|爷爷坐在轮椅上。|yé ye zuò zài lún yǐ shang|할아버지는 휠체어에 앉아 있다.
6/6|轮子|lún zi|바퀴|这个箱子有四个轮子。|zhè ge xiāng zi yǒu sì ge lún zi|이 가방에는 바퀴가 네 개 있다.
6/6|论坛|lùn tán|포럼;게시판|他参加了经济论坛。|tā cān jiā le jīng jì lùn tán|그는 경제 포럼에 참석했다.
6/6|落地|luò dì|착지하다;착륙하다|飞机已经落地了。|fēi jī yǐ jīng luò dì le|비행기가 이미 착륙했다.
6/6|落后|luò hòu|뒤처지다;낙후되다|我们不能落后。|wǒ men bù néng luò hòu|우리는 뒤처질 수 없다.
6/6|马虎|mǎ hu|덤벙대다;소홀하다|做作业不能马虎。|zuò zuò yè bù néng mǎ hu|숙제를 대충 해서는 안 된다.
6/6|码头|mǎ tou|부두;선착장|船停在码头。|chuán tíng zài mǎ tou|배가 부두에 정박해 있다.
6/6|蚂蚁|mǎ yǐ|개미|地上有很多蚂蚁。|dì shang yǒu hěn duō mǎ yǐ|땅에 개미가 많다.
6/6|嘛|ma|당연함을 나타내는 어기조사|有话就说嘛。|yǒu huà jiù shuō ma|할 말 있으면 해.
6/6|迈|mài|내딛다|他迈开大步向前走。|tā mài kāi dà bù xiàng qián zǒu|그는 큰 걸음을 내디뎌 앞으로 간다.
6/6|麦克风|mài kè fēng|마이크|请打开麦克风。|qǐng dǎ kāi mài kè fēng|마이크를 켜 주세요.
6/6|漫长|màn cháng|길고 지루하다;기나길다|我们度过了漫长的冬天。|wǒ men dù guò le màn cháng de dōng tiān|우리는 기나긴 겨울을 보냈다.
6/6|漫画|màn huà|만화|弟弟喜欢看漫画。|dì di xǐ huan kàn màn huà|남동생은 만화를 즐겨 본다.
6/6|盲人|máng rén|시각 장애인|他帮盲人过马路。|tā bāng máng rén guò mǎ lù|그는 시각 장애인이 길 건너는 것을 돕는다.
6/6|冒|mào|뿜다;무릅쓰다|他冒着雨去上班。|tā mào zhe yǔ qù shàng bān|그는 비를 무릅쓰고 출근한다.
6/6|冒险|mào xiǎn|모험하다;위험을 무릅쓰다|他喜欢冒险。|tā xǐ huan mào xiǎn|그는 모험을 좋아한다.
6/6|贸易|mào yì|무역|两国的贸易发展很快。|liǎng guó de mào yì fā zhǎn hěn kuài|두 나라의 무역은 빠르게 발전한다.
6/6|眉毛|méi mao|눈썹|她的眉毛很细。|tā de méi mao hěn xì|그녀의 눈썹은 가늘다.
6/6|梅花|méi huā|매화|梅花在冬天开放。|méi huā zài dōng tiān kāi fàng|매화는 겨울에 핀다.
6/6|煤|méi|석탄|这里出产很多煤。|zhè li chū chǎn hěn duō méi|이곳은 석탄이 많이 난다.
6/6|美观|měi guān|보기 좋다;아름답다|这个设计很美观。|zhè ge shè jì hěn měi guān|이 디자인은 보기 좋다.
6/6|弥补|mí bǔ|메우다;보충하다|我想弥补自己的错误。|wǒ xiǎng mí bǔ zì jǐ de cuò wù|나는 내 잘못을 만회하고 싶다.
6/6|迷人|mí rén|매력적이다|这里的风景很迷人。|zhè li de fēng jǐng hěn mí rén|이곳 풍경은 매력적이다.
6/6|密|mì|빽빽하다;친밀하다;비밀|这片树林很密。|zhè piàn shù lín hěn mì|이 숲은 빽빽하다.
6/6|密度|mì dù|밀도|这个城市人口密度很大。|zhè ge chéng shì rén kǒu mì dù hěn dà|이 도시는 인구 밀도가 높다.
6/6|密集|mì jí|밀집하다;빽빽하다|这里人口很密集。|zhè li rén kǒu hěn mì jí|이곳은 인구가 밀집해 있다.
6/6|蜜蜂|mì fēng|꿀벌|花上有一只蜜蜂。|huā shang yǒu yī zhī mì fēng|꽃 위에 꿀벌 한 마리가 있다.
6/6|棉|mián|면;솜|这件衣服是棉的。|zhè jiàn yī fu shì mián de|이 옷은 면이다.
6/6|免|miǎn|면제하다;면하다;피하다|今天门票全免。|jīn tiān mén piào quán miǎn|오늘은 입장료가 모두 면제다.
6/6|免税|miǎn shuì|면세하다|这里可以免税购物。|zhè li kě yǐ miǎn shuì gòu wù|여기서는 면세 쇼핑을 할 수 있다.
6/6|免疫|miǎn yì|면역|运动能提高免疫力。|yùn dòng néng tí gāo miǎn yì lì|운동은 면역력을 높일 수 있다.
6/6|勉强|miǎn qiǎng|억지로 ~하다;마지못해;간신히|别勉强他。|bié miǎn qiǎng tā|그에게 억지로 시키지 마라.
6/6|面部|miàn bù|얼굴 부위;안면|他面部没有表情。|tā miàn bù méi yǒu biǎo qíng|그는 얼굴에 표정이 없다.
6/6|面粉|miàn fěn|밀가루|做饺子需要面粉。|zuò jiǎo zi xū yào miàn fěn|만두를 만들려면 밀가루가 필요하다.
6/6|面子|miàn zi|체면;면목|他很爱面子。|tā hěn ài miàn zi|그는 체면을 중시한다.
6/6|描绘|miáo huì|묘사하다;그려 내다|这幅画描绘了春天。|zhè fú huà miáo huì le chūn tiān|이 그림은 봄을 그려 냈다.
6/6|描写|miáo xiě|묘사하다|这本书描写了农村生活。|zhè běn shū miáo xiě le nóng cūn shēng huó|이 책은 농촌 생활을 묘사했다.
6/6|妙|miào|훌륭하다;절묘하다|这个办法真妙。|zhè ge bàn fǎ zhēn miào|이 방법은 정말 절묘하다.
6/6|灭|miè|(불이) 꺼지다;끄다;없애다|灯灭了。|dēng miè le|불이 꺼졌다.
6/6|民歌|mín gē|민요|她喜欢唱民歌。|tā xǐ huan chàng mín gē|그녀는 민요 부르기를 좋아한다.
6/6|民间|mín jiān|민간|这是一个民间故事。|zhè shì yī ge mín jiān gù shi|이것은 민간 설화다.
6/6|民俗|mín sú|민속|我们去看民俗表演。|wǒ men qù kàn mín sú biǎo yǎn|우리는 민속 공연을 보러 간다.
6/6|民宿|mín sù|민박|我们住在一家民宿。|wǒ men zhù zài yī jiā mín sù|우리는 민박집에 묵는다.
6/6|民众|mín zhòng|민중;대중|民众很支持这个计划。|mín zhòng hěn zhī chí zhè ge jì huà|대중은 이 계획을 지지한다.
6/6|民主|mín zhǔ|민주;민주적이다|他的做法很民主。|tā de zuò fǎ hěn mín zhǔ|그의 방식은 민주적이다.
6/6|名额|míng é|정원;인원수|名额已经满了。|míng é yǐ jīng mǎn le|정원이 이미 찼다.
6/6|名气|míng qi|명성;지명도|这家店很有名气。|zhè jiā diàn hěn yǒu míng qi|이 가게는 꽤 유명하다.
6/6|名胜|míng shèng|명승지|北京有很多名胜。|Běi jīng yǒu hěn duō míng shèng|베이징에는 명승지가 많다.
6/6|明亮|míng liàng|밝다;환하다|房间很明亮。|fáng jiān hěn míng liàng|방이 환하다.
6/6|明明|míng míng|분명히|你明明知道。|nǐ míng míng zhī dào|너는 분명히 알고 있잖아.
6/6|命令|mìng lìng|명령;명령하다|这是他的命令。|zhè shì tā de mìng lìng|이것은 그의 명령이다.
6/6|命名|mìng míng|명명하다;이름 짓다|这条路以他命名。|zhè tiáo lù yǐ tā mìng míng|이 길은 그의 이름을 따서 지었다.
6/6|模仿|mó fǎng|모방하다;흉내 내다|孩子喜欢模仿大人。|hái zi xǐ huan mó fǎng dà ren|아이는 어른을 흉내 내기 좋아한다.
6/6|模拟|mó nǐ|모의하다;시뮬레이션하다|明天有模拟考试。|míng tiān yǒu mó nǐ kǎo shì|내일 모의시험이 있다.
6/6|模型|mó xíng|모형;모델|他在做飞机模型。|tā zài zuò fēi jī mó xíng|그는 비행기 모형을 만들고 있다.
6/6|摩托车|mó tuō chē|오토바이|他骑摩托车上班。|tā qí mó tuō chē shàng bān|그는 오토바이를 타고 출근한다.
6/6|模样|mú yàng|모습;생김새|他的模样没变。|tā de mú yàng méi biàn|그의 모습은 변하지 않았다.
6/6|母|mǔ|어머니;암컷의|这是一只母鸡。|zhè shì yī zhī mǔ jī|이것은 암탉이다.
6/6|母语|mǔ yǔ|모국어|我的母语是韩语。|wǒ de mǔ yǔ shì hán yǔ|내 모국어는 한국어다.
6/6|木材|mù cái|목재|这张桌子用的是好木材。|zhè zhāng zhuō zi yòng de shì hǎo mù cái|이 책상은 좋은 목재를 썼다.
6/6|目录|mù lù|목록;목차|请先看目录。|qǐng xiān kàn mù lù|먼저 목차를 보세요.
6/6|奶粉|nǎi fěn|분유|宝宝喝奶粉。|bǎo bao hē nǎi fěn|아기는 분유를 먹는다.
6/6|南极洲|nán jí zhōu|남극 대륙|南极洲非常冷。|nán jí zhōu fēi cháng lěng|남극 대륙은 매우 춥다.
6/6|南美洲|Nán měi zhōu|남아메리카|巴西在南美洲。|Bā xī zài Nán měi zhōu|브라질은 남아메리카에 있다.
6/6|难点|nán diǎn|어려운 점|语法是学习的难点。|yǔ fǎ shì xué xí de nán diǎn|문법은 학습의 어려운 부분이다.
6/6|难免|nán miǎn|~하기 마련이다;피하기 어렵다|出错是难免的。|chū cuò shì nán miǎn de|실수는 피하기 어렵다.
6/6|脑子|nǎo zi|뇌;두뇌;머리|他脑子很好。|tā nǎo zi hěn hǎo|그는 머리가 좋다.
6/6|内涵|nèi hán|내포된 의미;소양|这部电影很有内涵。|zhè bù diàn yǐng hěn yǒu nèi hán|이 영화는 깊이가 있다.
6/6|内科|nèi kē|내과|你应该去看内科。|nǐ yīng gāi qù kàn nèi kē|너는 내과에 가 봐야 한다.
6/6|内外|nèi wài|안팎;내외|校园内外都很安静。|xiào yuán nèi wài dōu hěn ān jìng|교정 안팎이 모두 조용하다.
6/6|内衣|nèi yī|속옷|内衣要天天换。|nèi yī yào tiān tiān huàn|속옷은 매일 갈아입어야 한다.
6/6|能量|néng liàng|에너지|早饭能提供能量。|zǎo fàn néng tí gōng néng liàng|아침 식사는 에너지를 공급한다.
6/6|能源|néng yuán|에너지원|我们要节约能源。|wǒ men yào jié yuē néng yuán|우리는 에너지를 절약해야 한다.
6/6|泥|ní|진흙|鞋上都是泥。|xié shang dōu shì ní|신발이 온통 진흙이다.
6/6|年度|nián dù|연도;연간|公司正在做年度计划。|gōng sī zhèng zài zuò nián dù jì huà|회사는 연간 계획을 세우고 있다.
6/6|年终|nián zhōng|연말|年终奖发了。|nián zhōng jiǎng fā le|연말 상여금이 나왔다.
6/6|念书|niàn shū|공부하다;책을 읽다|他在北京念书。|tā zài Běi jīng niàn shū|그는 베이징에서 공부한다.
6/6|扭|niǔ|비틀다;돌리다;삐다|我把脚扭了。|wǒ bǎ jiǎo niǔ le|나는 발을 삐었다.
6/6|农产品|nóng chǎn pǐn|농산물|这里的农产品很新鲜。|zhè li de nóng chǎn pǐn hěn xīn xiān|이곳 농산물은 신선하다.
6/6|农田|nóng tián|농지;논밭|村外是一片农田。|cūn wài shì yī piàn nóng tián|마을 밖은 온통 논밭이다.
6/6|浓厚|nóng hòu|짙다;(관심이) 크다|他对历史兴趣浓厚。|tā duì lì shǐ xìng qù nóng hòu|그는 역사에 흥미가 많다.
6/6|暖|nuǎn|따뜻하다;데우다|天气变暖了。|tiān qì biàn nuǎn le|날씨가 따뜻해졌다.
6/6|暖气|nuǎn qì|난방;스팀|房间里有暖气。|fáng jiān li yǒu nuǎn qì|방에 난방이 된다.
6/6|偶像|ǒu xiàng|우상;아이돌|他是我的偶像。|tā shì wǒ de ǒu xiàng|그는 나의 우상이다.
6/6|排除|pái chú|배제하다;제거하다|我们排除了故障。|wǒ men pái chú le gù zhàng|우리는 고장을 해결했다.
6/6|排放|pái fàng|배출하다|工厂不能乱排放污水。|gōng chǎng bù néng luàn pái fàng wū shuǐ|공장은 폐수를 함부로 배출할 수 없다.
6/6|排练|pái liàn|리허설하다|他们正在排练节目。|tā men zhèng zài pái liàn jié mù|그들은 공연을 연습하고 있다.
6/6|排名|pái míng|순위;순위를 매기다|他排名第一。|tā pái míng dì yī|그는 순위가 1위다.
6/6|盘|pán|접시;판|我吃了一盘饺子。|wǒ chī le yī pán jiǎo zi|나는 만두 한 접시를 먹었다.
6/6|盼望|pàn wàng|간절히 바라다|孩子盼望放假。|hái zi pàn wàng fàng jià|아이는 방학을 손꼽아 기다린다.
6/6|庞大|páng dà|방대하다;거대하다|这是一个庞大的工程。|zhè shì yī ge páng dà de gōng chéng|이것은 거대한 공사다.
6/6|抛|pāo|던지다;버리다|他把球抛给我。|tā bǎ qiú pāo gěi wǒ|그는 공을 나에게 던졌다.
6/6|泡|pào|담그다;우리다;거품|我泡了一杯茶。|wǒ pào le yī bēi chá|나는 차 한 잔을 우렸다.
6/6|培育|péi yù|기르다;재배하다|他们培育了新品种。|tā men péi yù le xīn pǐn zhǒng|그들은 새 품종을 길러 냈다.
6/6|赔偿|péi cháng|배상하다|公司应该赔偿损失。|gōng sī yīng gāi péi cháng sǔn shī|회사는 손실을 배상해야 한다.
6/6|佩服|pèi fú|탄복하다;감탄하다|我很佩服你。|wǒ hěn pèi fú nǐ|나는 네가 정말 대단하다고 생각한다.
6/6|配备|pèi bèi|갖추다;배치하다;장비|车上配备了空调。|chē shang pèi bèi le kōng tiáo|차에 에어컨이 갖춰져 있다.
6/6|配套|pèi tào|세트로 갖추다|小区的设施很配套。|xiǎo qū de shè shī hěn pèi tào|단지의 시설이 잘 갖춰져 있다.
6/6|捧|pěng|두 손으로 받쳐 들다|他手里捧着一束花。|tā shǒu li pěng zhe yī shù huā|그는 꽃 한 다발을 받쳐 들고 있다.
6/6|碰撞|pèng zhuàng|충돌하다;부딪치다|两辆车发生了碰撞。|liǎng liàng chē fā shēng le pèng zhuàng|차 두 대가 충돌했다.
6/6|披|pī|걸치다|她披着一件外套。|tā pī zhe yī jiàn wài tào|그녀는 외투를 걸치고 있다.
6/6|皮|pí|껍질;가죽;피부|香蕉皮别乱扔。|xiāng jiāo pí bié luàn rēng|바나나 껍질을 함부로 버리지 마라.
6/6|疲劳|pí láo|피로하다;피로|不要疲劳驾驶。|bù yào pí láo jià shǐ|피곤한 상태로 운전하지 마라.
6/6|片刻|piàn kè|잠깐|请等片刻。|qǐng děng piàn kè|잠시만 기다리세요.
6/6|片面|piàn miàn|일방적이다;단편적이다|你的看法太片面了。|nǐ de kàn fǎ tài piàn miàn le|네 견해는 너무 단편적이다.
6/6|骗子|piàn zi|사기꾼|那个人是骗子。|nà ge rén shì piàn zi|저 사람은 사기꾼이다.
6/6|漂|piāo|(물에) 뜨다;떠다니다|树叶漂在水上。|shù yè piāo zài shuǐ shang|나뭇잎이 물 위에 떠 있다.
6/6|飘|piāo|흩날리다;나부끼다|天上飘着雪花。|tiān shang piāo zhe xuě huā|하늘에 눈송이가 흩날린다.
6/6|贫困|pín kùn|빈곤하다|政府帮助贫困家庭。|zhèng fǔ bāng zhù pín kùn jiā tíng|정부는 빈곤 가정을 돕는다.
6/6|频道|pín dào|채널|请换一个频道。|qǐng huàn yī ge pín dào|채널을 바꿔 주세요.
6/6|频繁|pín fán|빈번하다;잦다|他最近频繁出差。|tā zuì jìn pín fán chū chāi|그는 요즘 출장이 잦다.
6/6|频率|pín lǜ|빈도;주파수|地震的频率增加了。|dì zhèn de pín lǜ zēng jiā le|지진의 빈도가 늘었다.
6/6|品尝|pǐn cháng|맛보다;시식하다|请品尝一下。|qǐng pǐn cháng yī xià|한번 맛보세요.
6/6|平等|píng děng|평등하다|人人都是平等的。|rén rén dōu shì píng děng de|사람은 누구나 평등하다.
6/6|平凡|píng fán|평범하다|他过着平凡的生活。|tā guò zhe píng fán de shēng huó|그는 평범한 삶을 살고 있다.
6/6|平方|píng fāng|제곱|三的平方是九。|sān de píng fāng shì jiǔ|3의 제곱은 9다.
6/6|平方米|píng fāng mǐ|제곱미터|房子有八十平方米。|fáng zi yǒu bā shí píng fāng mǐ|집은 80제곱미터다.
6/6|评估|píng gū|평가하다|专家正在评估风险。|zhuān jiā zhèng zài píng gū fēng xiǎn|전문가가 위험을 평가하고 있다.
6/6|评论|píng lùn|평론하다;댓글;논평|网上有很多评论。|wǎng shang yǒu hěn duō píng lùn|인터넷에 댓글이 많다.
6/6|评选|píng xuǎn|심사하여 뽑다|大家评选优秀员工。|dà jiā píng xuǎn yōu xiù yuán gōng|모두가 우수 직원을 뽑는다.
6/6|坡|pō|비탈;언덕|前面是一个大坡。|qián miàn shì yī ge dà pō|앞은 큰 비탈이다.
6/6|泼|pō|(물을) 뿌리다;끼얹다|别往地上泼水。|bié wǎng dì shang pō shuǐ|바닥에 물을 뿌리지 마라.
6/6|迫切|pò qiè|절박하다;간절하다|我们迫切需要帮助。|wǒ men pò qiè xū yào bāng zhù|우리는 도움이 절실히 필요하다.
6/6|破产|pò chǎn|파산하다|那家公司破产了。|nà jiā gōng sī pò chǎn le|그 회사는 파산했다.
6/6|扑|pū|달려들다;덮치다|小狗向我扑过来。|xiǎo gǒu xiàng wǒ pū guò lai|강아지가 나에게 달려든다.
6/6|扑灭|pū miè|(불을) 끄다;박멸하다|大火被扑灭了。|dà huǒ bèi pū miè le|큰불이 진압되었다.
6/6|铺|pū|깔다;펴다|他在铺床。|tā zài pū chuáng|그는 이부자리를 펴고 있다.
6/6|朴素|pǔ sù|소박하다;수수하다|她穿得很朴素。|tā chuān de hěn pǔ sù|그녀는 수수하게 입었다.
6/6|期望|qī wàng|기대하다;기대|父母对他期望很高。|fù mǔ duì tā qī wàng hěn gāo|부모님은 그에게 기대가 크다.
6/6|期限|qī xiàn|기한|期限是三天。|qī xiàn shì sān tiān|기한은 사흘이다.
6/6|欺骗|qī piàn|속이다;기만하다|你不能欺骗朋友。|nǐ bù néng qī piàn péng you|친구를 속이면 안 된다.
6/6|齐全|qí quán|완비되어 있다;다 갖추다|这里货物很齐全。|zhè li huò wù hěn qí quán|여기는 물건이 다 갖춰져 있다.
6/6|其间|qí jiān|그 사이;그 기간|其间他回过一次家。|qí jiān tā huí guo yī cì jiā|그 사이에 그는 집에 한 번 다녀왔다.
6/6|棋子|qí zǐ|장기말;바둑돌|桌上有几个棋子。|zhuō shang yǒu jǐ ge qí zǐ|탁자에 바둑돌 몇 개가 있다.
6/6|启动|qǐ dòng|시동을 걸다;시작하다|汽车启动不了。|qì chē qǐ dòng bù liǎo|차 시동이 안 걸린다.
6/6|启发|qǐ fā|일깨우다;영감|这个故事给我很大启发。|zhè ge gù shi gěi wǒ hěn dà qǐ fā|이 이야기는 내게 큰 깨달음을 주었다.
6/6|启示|qǐ shì|계시;깨우침|我们从中得到了启示。|wǒ men cóng zhōng dé dào le qǐ shì|우리는 거기서 깨우침을 얻었다.
6/6|启事|qǐ shì|광고;공고|墙上贴着招聘启事。|qiáng shang tiē zhe zhāo pìn qǐ shì|벽에 구인 공고가 붙어 있다.
6/6|起初|qǐ chū|처음에;최초에|起初我不同意。|qǐ chū wǒ bù tóng yì|처음에 나는 동의하지 않았다.
6/6|起点|qǐ diǎn|출발점|这里是比赛的起点。|zhè li shì bǐ sài de qǐ diǎn|여기가 경기의 출발점이다.
6/6|起源|qǐ yuán|기원;기원하다|他研究生命的起源。|tā yán jiū shēng mìng de qǐ yuán|그는 생명의 기원을 연구한다.
6/6|气氛|qì fēn|분위기|晚会气氛很热烈。|wǎn huì qì fēn hěn rè liè|파티 분위기가 뜨겁다.
6/6|气体|qì tǐ|기체|氧气是一种气体。|yǎng qì shì yī zhǒng qì tǐ|산소는 기체의 일종이다.
6/6|气味|qì wèi|냄새|这种气味很难闻。|zhè zhǒng qì wèi hěn nán wén|이 냄새는 고약하다.
6/6|气质|qì zhì|기질;분위기;품격|她很有气质。|tā hěn yǒu qì zhì|그녀는 품격이 있다.
6/6|恰当|qià dàng|알맞다;적절하다|这个词用得不恰当。|zhè ge cí yòng de bù qià dàng|이 단어는 적절하게 쓰이지 않았다.
6/6|恰好|qià hǎo|마침;때마침|我恰好路过这里。|wǒ qià hǎo lù guò zhè li|나는 마침 이곳을 지나갔다.
6/6|恰恰|qià qià|바로;꼭|事实恰恰相反。|shì shí qià qià xiāng fǎn|사실은 정반대다.
6/6|千家万户|qiān jiā wàn hù|수많은 가정|手机走进了千家万户。|shǒu jī zǒu jìn le qiān jiā wàn hù|휴대폰은 집집마다 보급되었다.
6/6|牵|qiān|끌다;잡아끌다|妈妈牵着孩子的手。|mā ma qiān zhe hái zi de shǒu|엄마가 아이의 손을 잡고 있다.
6/6|谦虚|qiān xū|겸손하다|他很谦虚。|tā hěn qiān xū|그는 겸손하다.
6/6|前景|qián jǐng|전망;장래|这个行业前景很好。|zhè ge háng yè qián jǐng hěn hǎo|이 업종은 전망이 밝다.
6/6|前期|qián qī|전기;초기|前期工作很重要。|qián qī gōng zuò hěn zhòng yào|초기 작업이 중요하다.
6/6|前提|qián tí|전제|信任是合作的前提。|xìn rèn shì hé zuò de qián tí|신뢰는 협력의 전제다.
6/6|前者|qián zhě|전자(前者)|我选择前者。|wǒ xuǎn zé qián zhě|나는 전자를 택한다.
6/6|潜力|qián lì|잠재력|这个孩子很有潜力。|zhè ge hái zi hěn yǒu qián lì|이 아이는 잠재력이 크다.
6/6|枪|qiāng|총|警察手里有枪。|jǐng chá shǒu li yǒu qiāng|경찰 손에 총이 있다.
6/6|强化|qiáng huà|강화하다|我们要强化训练。|wǒ men yào qiáng huà xùn liàn|우리는 훈련을 강화해야 한다.
6/6|强壮|qiáng zhuàng|건장하다;튼튼하다|他身体很强壮。|tā shēn tǐ hěn qiáng zhuàng|그는 몸이 튼튼하다.
6/6|墙壁|qiáng bì|벽|墙壁是白色的。|qiáng bì shì bái sè de|벽은 흰색이다.
6/6|强迫|qiǎng pò|강요하다|不要强迫别人。|bù yào qiǎng pò bié ren|남에게 강요하지 마라.
6/6|桥梁|qiáo liáng|교량;가교|语言是交流的桥梁。|yǔ yán shì jiāo liú de qiáo liáng|언어는 소통의 가교다.
6/6|瞧|qiáo|보다;(병을) 진찰하다|你瞧，下雪了。|nǐ qiáo xià xuě le|봐, 눈이 와.
6/6|巧妙|qiǎo miào|교묘하다;절묘하다|这个设计很巧妙。|zhè ge shè jì hěn qiǎo miào|이 디자인은 절묘하다.
6/6|切实|qiè shí|실제적이다;확실히|我们要切实解决问题。|wǒ men yào qiè shí jiě jué wèn tí|우리는 문제를 확실히 해결해야 한다.
6/6|亲密|qīn mì|친밀하다|他们关系很亲密。|tā men guān xi hěn qīn mì|그들은 사이가 친밀하다.
6/6|亲属|qīn shǔ|친족;친척|他在这里没有亲属。|tā zài zhè li méi yǒu qīn shǔ|그는 여기에 친척이 없다.
6/6|勤劳|qín láo|근면하다;부지런하다|农民很勤劳。|nóng mín hěn qín láo|농민은 부지런하다.
6/6|青春|qīng chūn|청춘|青春很美好。|qīng chūn hěn měi hǎo|청춘은 아름답다.
6/6|青春期|qīng chūn qī|사춘기|他正在青春期。|tā zhèng zài qīng chūn qī|그는 사춘기다.
6/6|倾听|qīng tīng|귀 기울여 듣다|老师认真倾听学生的意见。|lǎo shī rèn zhēn qīng tīng xué sheng de yì jiàn|선생님은 학생의 의견에 귀 기울인다.
6/6|倾向|qīng xiàng|경향;치우치다|我倾向于第二个方案。|wǒ qīng xiàng yú dì èr ge fāng àn|나는 두 번째 안에 마음이 기운다.
6/6|清|qīng|맑다;분명하다|河水很清。|hé shuǐ hěn qīng|강물이 맑다.
6/6|清晨|qīng chén|이른 아침;새벽|清晨空气很好。|qīng chén kōng qì hěn hǎo|이른 아침은 공기가 좋다.
6/6|清淡|qīng dàn|담백하다|我喜欢清淡的菜。|wǒ xǐ huan qīng dàn de cài|나는 담백한 음식을 좋아한다.
6/6|清洁|qīng jié|청결하다;청소하다|房间很清洁。|fáng jiān hěn qīng jié|방이 청결하다.
6/6|清理|qīng lǐ|정리하다;치우다|请清理一下桌子。|qǐng qīng lǐ yī xià zhuō zi|책상을 좀 치워 주세요.
6/6|清扫|qīng sǎo|청소하다;쓸다|工人在清扫街道。|gōng rén zài qīng sǎo jiē dào|일꾼이 거리를 청소하고 있다.
6/6|清晰|qīng xī|뚜렷하다;또렷하다|照片很清晰。|zhào piàn hěn qīng xī|사진이 선명하다.
6/6|清洗|qīng xǐ|깨끗이 씻다;세척하다|水果要清洗干净。|shuǐ guǒ yào qīng xǐ gān jìng|과일은 깨끗이 씻어야 한다.
6/6|清醒|qīng xǐng|정신이 맑다;깨다|喝了咖啡我清醒多了。|hē le kā fēi wǒ qīng xǐng duō le|커피를 마시니 정신이 훨씬 맑아졌다.
6/6|情节|qíng jié|줄거리;플롯|这部小说情节很简单。|zhè bù xiǎo shuō qíng jié hěn jiǎn dān|이 소설은 줄거리가 단순하다.
6/6|情形|qíng xing|정황;상황|当时的情形很乱。|dāng shí de qíng xing hěn luàn|당시 상황은 어지러웠다.
6/6|晴朗|qíng lǎng|맑다;쾌청하다|今天天气晴朗。|jīn tiān tiān qì qíng lǎng|오늘은 날씨가 쾌청하다.
6/6|求|qiú|구하다;부탁하다|我求你帮个忙。|wǒ qiú nǐ bāng ge máng|부탁이니 좀 도와줘.
6/6|求婚|qiú hūn|청혼하다|他向女朋友求婚了。|tā xiàng nǚ péng you qiú hūn le|그는 여자 친구에게 청혼했다.
6/6|求救|qiú jiù|구조를 요청하다|他大声求救。|tā dà shēng qiú jiù|그는 큰 소리로 구조를 요청했다.
6/6|求职|qiú zhí|구직하다|他正在网上求职。|tā zhèng zài wǎng shang qiú zhí|그는 인터넷으로 구직 중이다.
6/6|求助|qiú zhù|도움을 청하다|遇到困难可以向警察求助。|yù dào kùn nan kě yǐ xiàng jǐng chá qiú zhù|어려움이 생기면 경찰에 도움을 청할 수 있다.
6/6|区分|qū fēn|구분하다|很难区分他们两个。|hěn nán qū fēn tā men liǎng ge|그 둘은 구분하기 어렵다.
6/6|渠道|qú dào|경로;수로|我们通过网络渠道销售。|wǒ men tōng guò wǎng luò qú dào xiāo shòu|우리는 온라인 경로로 판매한다.
6/6|曲|qǔ|노래;곡|这首曲子很好听。|zhè shǒu qǔ zi hěn hǎo tīng|이 곡은 듣기 좋다.
6/6|取代|qǔ dài|대체하다;대신하다|机器取代了人工。|jī qì qǔ dài le rén gōng|기계가 인력을 대체했다.
6/6|娶|qǔ|장가들다;아내를 맞다|他娶了一个中国姑娘。|tā qǔ le yī ge Zhōng guó gū niang|그는 중국 아가씨와 결혼했다.
6/6|趣味|qù wèi|재미;흥미|这本书很有趣味。|zhè běn shū hěn yǒu qù wèi|이 책은 아주 재미있다.
6/6|圈|quān|원;둘레;바퀴|我们跑了三圈。|wǒ men pǎo le sān quān|우리는 세 바퀴를 달렸다.
6/6|权力|quán lì|권력|他手里有很大的权力。|tā shǒu li yǒu hěn dà de quán lì|그는 큰 권력을 쥐고 있다.
6/6|全程|quán chéng|전체 여정;전 과정|全程大约十公里。|quán chéng dà yuē shí gōng lǐ|전체 거리는 약 10킬로미터다.
6/6|券|quàn|표;쿠폰;권|我有一张优惠券。|wǒ yǒu yī zhāng yōu huì quàn|나는 할인 쿠폰 한 장이 있다.
6/6|缺陷|quē xiàn|결함|这个产品有缺陷。|zhè ge chǎn pǐn yǒu quē xiàn|이 제품은 결함이 있다.
6/6|确立|què lì|확립하다|我们确立了目标。|wǒ men què lì le mù biāo|우리는 목표를 확립했다.
6/6|群众|qún zhòng|군중;대중|现场有很多群众。|xiàn chǎng yǒu hěn duō qún zhòng|현장에 군중이 많다.
6/6|燃料|rán liào|연료|汽车需要燃料。|qì chē xū yào rán liào|자동차는 연료가 필요하다.
6/6|染|rǎn|염색하다;물들이다|她染了头发。|tā rǎn le tóu fa|그녀는 머리를 염색했다.
6/6|热点|rè diǎn|핫이슈;인기 지점|这是今年的热点问题。|zhè shì jīn nián de rè diǎn wèn tí|이것은 올해의 핫이슈다.
6/6|热度|rè dù|열기;열;온도|这个话题热度很高。|zhè ge huà tí rè dù hěn gāo|이 화제는 열기가 높다.
6/6|热门|rè mén|인기 있다|计算机是热门专业。|jì suàn jī shì rè mén zhuān yè|컴퓨터는 인기 전공이다.
6/6|热水器|rè shuǐ qì|온수기|热水器坏了。|rè shuǐ qì huài le|온수기가 고장 났다.
6/6|热线|rè xiàn|직통 전화;핫라인|你可以打服务热线。|nǐ kě yǐ dǎ fú wù rè xiàn|서비스 핫라인에 전화하면 된다.
6/6|热议|rè yì|열띤 논의를 하다|这件事引起网友热议。|zhè jiàn shì yǐn qǐ wǎng yǒu rè yì|이 일은 네티즌의 열띤 논의를 불렀다.
6/6|人工智能|rén gōng zhì néng|인공지능|他学的是人工智能。|tā xué de shì rén gōng zhì néng|그는 인공지능을 전공한다.
6/6|人家|rén jia|남;그 사람;(애교 섞어) 나|别打扰人家。|bié dǎ rǎo rén jia|남을 방해하지 마라.
6/6|人均|rén jūn|1인당 평균|人均消费一百元。|rén jūn xiāo fèi yī bǎi yuán|1인당 소비액은 100위안이다.
6/6|人山人海|rén shān rén hǎi|인산인해|广场上人山人海。|guǎng chǎng shang rén shān rén hǎi|광장은 인산인해다.
6/6|人士|rén shì|인사(人士)|各界人士参加了会议。|gè jiè rén shì cān jiā le huì yì|각계 인사가 회의에 참석했다.
6/6|人事|rén shì|인사(人事)|她在人事部工作。|tā zài rén shì bù gōng zuò|그녀는 인사부에서 일한다.
6/6|人为|rén wéi|인위적이다|这是人为的错误。|zhè shì rén wéi de cuò wù|이것은 사람이 저지른 실수다.
6/6|人行道|rén xíng dào|인도;보도|请走人行道。|qǐng zǒu rén xíng dào|인도로 걸으세요.
6/6|忍受|rěn shòu|참다;견디다|我忍受不了噪音。|wǒ rěn shòu bù liǎo zào yīn|나는 소음을 견딜 수 없다.
6/6|认错|rèn cuò|잘못을 인정하다|他主动认错了。|tā zhǔ dòng rèn cuò le|그는 스스로 잘못을 인정했다.
6/6|认定|rèn dìng|인정하다;확신하다|我认定他是对的。|wǒ rèn dìng tā shì duì de|나는 그가 옳다고 확신한다.
6/6|认可|rèn kě|인정하다;허가하다|他的能力得到了认可。|tā de néng lì dé dào le rèn kě|그의 능력은 인정받았다.
6/6|认同|rèn tóng|공감하다;동의하다|我认同你的观点。|wǒ rèn tóng nǐ de guān diǎn|나는 네 관점에 동의한다.
6/6|认知|rèn zhī|인식;인지(認知)|读书能提高人的认知。|dú shū néng tí gāo rén de rèn zhī|독서는 사람의 인식 수준을 높여 준다.
6/6|仍旧|réng jiù|여전히|他仍旧住在那里。|tā réng jiù zhù zài nà li|그는 여전히 거기에 산다.
6/6|日后|rì hòu|훗날;나중에|日后你会明白的。|rì hòu nǐ huì míng bai de|훗날 너는 알게 될 것이다.
6/6|日前|rì qián|며칠 전|公司日前发布了新产品。|gōng sī rì qián fā bù le xīn chǎn pǐn|회사는 며칠 전 신제품을 발표했다.
6/6|日夜|rì yè|밤낮|他们日夜工作。|tā men rì yè gōng zuò|그들은 밤낮으로 일한다.
6/6|日益|rì yì|날로;나날이|生活日益改善。|shēng huó rì yì gǎi shàn|생활이 날로 나아진다.
6/6|荣誉|róng yù|영예;명예|获得这个奖是很大的荣誉。|huò dé zhè ge jiǎng shì hěn dà de róng yù|이 상을 받는 것은 큰 영예다.
6/6|容量|róng liàng|용량|这个杯子容量很大。|zhè ge bēi zi róng liàng hěn dà|이 컵은 용량이 크다.
6/6|融合|róng hé|융합하다|这里融合了东西方文化。|zhè li róng hé le dōng xī fāng wén huà|이곳은 동서양 문화가 융합되었다.
6/6|融化|róng huà|녹다|雪融化了。|xuě róng huà le|눈이 녹았다.
6/6|融入|róng rù|융화되다;녹아들다|他很快融入了新环境。|tā hěn kuài róng rù le xīn huán jìng|그는 새 환경에 빨리 녹아들었다.
6/6|柔软|róu ruǎn|부드럽다;유연하다|这条毛巾很柔软。|zhè tiáo máo jīn hěn róu ruǎn|이 수건은 부드럽다.
6/6|入境|rù jìng|입국하다|入境要检查护照。|rù jìng yào jiǎn chá hù zhào|입국 시 여권을 검사한다.
6/6|入门|rù mén|입문하다;입문|这是一本汉语入门书。|zhè shì yī běn Hàn yǔ rù mén shū|이것은 중국어 입문서다.
6/6|入选|rù xuǎn|뽑히다;선정되다|他入选了国家队。|tā rù xuǎn le guó jiā duì|그는 국가대표에 뽑혔다.
6/6|弱点|ruò diǎn|약점|每个人都有弱点。|měi ge rén dōu yǒu ruò diǎn|누구나 약점이 있다.
6/6|撒|sǎ|뿌리다;흩뿌리다|菜上撒点儿盐。|cài shang sǎ diǎnr yán|요리에 소금을 좀 뿌려라.
6/6|塞|sāi|쑤셔 넣다;막다|他把衣服塞进包里。|tā bǎ yī fu sāi jìn bāo li|그는 옷을 가방에 쑤셔 넣었다.
6/6|赛事|sài shì|경기 대회|今年的赛事很多。|jīn nián de sài shì hěn duō|올해는 대회가 많다.
6/6|散|sàn|흩어지다;파하다|会议散了。|huì yì sàn le|회의가 끝났다.
6/6|散文|sǎn wén|산문;수필|我喜欢读散文。|wǒ xǐ huan dú sǎn wén|나는 수필 읽기를 좋아한다.
6/6|嗓子|sǎng zi|목;목소리|我嗓子疼。|wǒ sǎng zi téng|나는 목이 아프다.
6/6|丧失|sàng shī|상실하다;잃다|他丧失了信心。|tā sàng shī le xìn xīn|그는 자신감을 잃었다.
6/6|扫描|sǎo miáo|스캔하다|请扫描二维码。|qǐng sǎo miáo èr wéi mǎ|QR코드를 스캔하세요.
6/6|杀|shā|죽이다|他在厨房杀鱼。|tā zài chú fáng shā yú|그는 부엌에서 생선을 잡고 있다.
6/6|刹车|shā chē|브레이크;브레이크를 밟다|他突然刹车了。|tā tū rán shā chē le|그는 갑자기 브레이크를 밟았다.
6/6|鲨鱼|shā yú|상어|鲨鱼很危险。|shā yú hěn wēi xiǎn|상어는 위험하다.
6/6|筛选|shāi xuǎn|선별하다;거르다|我们正在筛选简历。|wǒ men zhèng zài shāi xuǎn jiǎn lì|우리는 이력서를 선별하고 있다.
6/6|山顶|shān dǐng|산꼭대기|我们爬到了山顶。|wǒ men pá dào le shān dǐng|우리는 산꼭대기에 올랐다.
6/6|山峰|shān fēng|산봉우리|远处有一座山峰。|yuǎn chù yǒu yī zuò shān fēng|멀리 산봉우리가 하나 있다.
6/6|山坡|shān pō|산비탈|山坡上开满了花。|shān pō shang kāi mǎn le huā|산비탈에 꽃이 가득 피었다.
6/6|闪|shǎn|번쩍이다;피하다|灯光一闪一闪的。|dēng guāng yī shǎn yī shǎn de|불빛이 깜박거린다.
6/6|闪电|shǎn diàn|번개|天上出现了闪电。|tiān shang chū xiàn le shǎn diàn|하늘에 번개가 쳤다.
6/6|伤口|shāng kǒu|상처|伤口还很疼。|shāng kǒu hái hěn téng|상처가 아직 아프다.
6/6|伤亡|shāng wáng|사상(死傷);사상자|事故没有造成伤亡。|shì gù méi yǒu zào chéng shāng wáng|사고로 인한 사상자는 없었다.
6/6|伤员|shāng yuán|부상자|伤员被送到医院。|shāng yuán bèi sòng dào yī yuàn|부상자는 병원으로 이송되었다.
6/6|商标|shāng biāo|상표|这个商标很有名。|zhè ge shāng biāo hěn yǒu míng|이 상표는 유명하다.
6/6|上当|shàng dàng|속다;사기당하다|小心别上当。|xiǎo xīn bié shàng dàng|속지 않게 조심해.
6/6|上级|shàng jí|상급;상사|这是上级的决定。|zhè shì shàng jí de jué dìng|이것은 상부의 결정이다.
6/6|上进|shàng jìn|향상하려 하다|这个年轻人很上进。|zhè ge nián qīng rén hěn shàng jìn|이 젊은이는 향상심이 강하다.
6/6|上市|shàng shì|출시되다;상장하다|新手机下个月上市。|xīn shǒu jī xià ge yuè shàng shì|새 휴대폰은 다음 달에 출시된다.
6/6|上述|shàng shù|위에서 말한|请注意上述问题。|qǐng zhù yì shàng shù wèn tí|위에서 말한 문제에 주의하세요.
6/6|上台|shàng tái|무대에 오르다;집권하다|请你上台讲话。|qǐng nǐ shàng tái jiǎng huà|단상에 올라 말씀해 주세요.
6/6|上旬|shàng xún|상순|我五月上旬出发。|wǒ wǔ yuè shàng xún chū fā|나는 5월 상순에 출발한다.
6/6|少儿|shào ér|어린이|电视台在播少儿节目。|diàn shì tái zài bō shào ér jié mù|방송국에서 어린이 프로그램을 방송하고 있다.
6/6|舌头|shé tou|혀|我咬到舌头了。|wǒ yǎo dào shé tou le|혀를 깨물었다.
6/6|设想|shè xiǎng|구상하다, 상상하다;구상|这个设想很好。|zhè ge shè xiǎng hěn hǎo|이 구상은 좋다.
6/6|社|shè|단체;사(社)|他在一家旅行社工作。|tā zài yī jiā lǚ xíng shè gōng zuò|그는 여행사에서 일한다.
6/6|射|shè|쏘다;발사하다|他射进了一个球。|tā shè jìn le yī ge qiú|그는 골을 하나 넣었다.
6/6|射击|shè jī|사격하다;사격|他喜欢射击运动。|tā xǐ huan shè jī yùn dòng|그는 사격 운동을 좋아한다.
6/6|涉及|shè jí|관련되다;언급하다|这个问题涉及很多方面。|zhè ge wèn tí shè jí hěn duō fāng miàn|이 문제는 여러 방면에 걸쳐 있다.
6/6|摄像|shè xiàng|(영상을) 촬영하다|他负责摄像。|tā fù zé shè xiàng|그는 영상 촬영을 맡는다.
6/6|摄像头|shè xiàng tóu|카메라;웹캠|门口装了摄像头。|mén kǒu zhuāng le shè xiàng tóu|입구에 카메라가 설치되었다.
6/6|身心|shēn xīn|몸과 마음|运动有益身心健康。|yùn dòng yǒu yì shēn xīn jiàn kāng|운동은 심신 건강에 좋다.
6/6|深夜|shēn yè|심야;깊은 밤|他深夜才回家。|tā shēn yè cái huí jiā|그는 깊은 밤에야 집에 왔다.
6/6|神|shén|신;신기하다|你相信有神吗？|nǐ xiāng xìn yǒu shén ma|너는 신이 있다고 믿니?
6/6|神经|shén jīng|신경|他的神经很紧张。|tā de shén jīng hěn jǐn zhāng|그는 신경이 몹시 곤두서 있다.
6/6|神奇|shén qí|신기하다|大自然很神奇。|dà zì rán hěn shén qí|대자연은 신기하다.
6/6|审美|shěn měi|심미;미적 감각|每个人的审美不同。|měi ge rén de shěn měi bù tóng|사람마다 미적 감각이 다르다.
6/6|升学|shēng xué|진학하다|他准备升学考试。|tā zhǔn bèi shēng xué kǎo shì|그는 진학 시험을 준비한다.
6/6|生成|shēng chéng|생성하다;생기다|电脑自动生成密码。|diàn nǎo zì dòng shēng chéng mì mǎ|컴퓨터가 자동으로 비밀번호를 생성한다.
6/6|生命力|shēng mìng lì|생명력|小草的生命力很强。|xiǎo cǎo de shēng mìng lì hěn qiáng|풀은 생명력이 강하다.
6/6|生态|shēng tài|생태|我们要保护生态环境。|wǒ men yào bǎo hù shēng tài huán jìng|우리는 생태 환경을 보호해야 한다.
6/6|声调|shēng diào|성조;말투|汉语有四个声调。|Hàn yǔ yǒu sì ge shēng diào|중국어에는 네 개의 성조가 있다.
6/6|师父|shī fu|스승;사부|他拜了一位师父。|tā bài le yī wèi shī fu|그는 스승 한 분을 모셨다.
6/6|诗词|shī cí|시와 사(詞)|她喜欢古代诗词。|tā xǐ huan gǔ dài shī cí|그녀는 옛 시와 사를 좋아한다.
6/6|诗歌|shī gē|시;시가|他在读一首诗歌。|tā zài dú yī shǒu shī gē|그는 시 한 편을 읽고 있다.
6/6|狮子|shī zi|사자|动物园里有狮子。|dòng wù yuán li yǒu shī zi|동물원에 사자가 있다.
6/6|湿度|shī dù|습도|今天湿度很大。|jīn tiān shī dù hěn dà|오늘은 습도가 높다.
6/6|十足|shí zú|충분하다;넘치다|他信心十足。|tā xìn xīn shí zú|그는 자신감이 넘친다.
6/6|石油|shí yóu|석유|石油价格上涨了。|shí yóu jià gé shàng zhǎng le|석유 가격이 올랐다.
6/6|时光|shí guāng|시간;세월;시절|那是一段美好的时光。|nà shì yī duàn měi hǎo de shí guāng|그때는 아름다운 시절이었다.
6/6|时机|shí jī|시기;기회|现在时机还不成熟。|xiàn zài shí jī hái bù chéng shú|아직 때가 무르익지 않았다.
6/6|时尚|shí shàng|유행;패셔너블하다|她穿得很时尚。|tā chuān de hěn shí shàng|그녀는 세련되게 입었다.
6/6|时速|shí sù|시속|高铁时速三百公里。|gāo tiě shí sù sān bǎi gōng lǐ|고속철은 시속 300킬로미터로 달린다.
6/6|识|shí|알다;식별하다|这个孩子能识很多字。|zhè ge hái zi néng shí hěn duō zì|이 아이는 글자를 많이 안다.
6/6|识别|shí bié|식별하다;인식하다|手机能识别人脸。|shǒu jī néng shí bié ren liǎn|휴대폰은 얼굴을 인식할 수 있다.
6/6|实话|shí huà|사실대로의 말;진실|请说实话。|qǐng shuō shí huà|사실대로 말해 주세요.
6/6|实惠|shí huì|실속 있다;실리|这家饭店很实惠。|zhè jiā fàn diàn hěn shí huì|이 식당은 가성비가 좋다.
6/6|实时|shí shí|실시간|可以实时查看路况。|kě yǐ shí shí chá kàn lù kuàng|교통 상황을 실시간으로 볼 수 있다.
6/6|实质|shí zhì|실질;본질|问题的实质是钱。|wèn tí de shí zhì shì qián|문제의 본질은 돈이다.
6/6|拾|shí|줍다|他拾到一个钱包。|tā shí dào yī ge qián bāo|그는 지갑을 하나 주웠다.
6/6|食欲|shí yù|식욕|我今天没有食欲。|wǒ jīn tiān méi yǒu shí yù|나는 오늘 식욕이 없다.
6/6|使劲|shǐ jìn|힘을 쓰다;힘껏|他使劲推门。|tā shǐ jìn tuī mén|그는 힘껏 문을 밀었다.
6/6|士兵|shì bīng|병사|士兵们在训练。|shì bīng men zài xùn liàn|병사들이 훈련 중이다.
6/6|示范|shì fàn|시범을 보이다|老师给我们示范一下。|lǎo shī gěi wǒ men shì fàn yī xià|선생님이 우리에게 시범을 보여 준다.
6/6|势力|shì li|세력|他们的势力很大。|tā men de shì li hěn dà|그들의 세력은 크다.
6/6|事后|shì hòu|사후;일이 끝난 뒤|事后他很后悔。|shì hòu tā hěn hòu huǐ|일이 지난 뒤 그는 후회했다.
6/6|事务|shì wù|사무;일|他每天处理很多事务。|tā měi tiān chǔ lǐ hěn duō shì wù|그는 매일 많은 일을 처리한다.
6/6|事项|shì xiàng|사항|请看注意事项。|qǐng kàn zhù yì shì xiàng|주의 사항을 보세요.
6/6|试图|shì tú|시도하다;~하려 하다|他试图解释清楚。|tā shì tú jiě shì qīng chu|그는 분명히 설명하려 했다.
6/6|视觉|shì jué|시각|这部电影的视觉效果很好。|zhè bù diàn yǐng de shì jué xiào guǒ hěn hǎo|이 영화는 시각 효과가 좋다.
6/6|视力|shì lì|시력|我的视力不好。|wǒ de shì lì bù hǎo|나는 시력이 나쁘다.
6/6|适度|shì dù|적당하다;알맞다|适度运动对身体好。|shì dù yùn dòng duì shēn tǐ hǎo|적당한 운동은 몸에 좋다.
6/6|适宜|shì yí|알맞다;적합하다|这里气候适宜。|zhè li qì hòu shì yí|이곳은 기후가 알맞다.
6/6|释放|shì fàng|석방하다;방출하다;풀다|运动可以释放压力。|yùn dòng kě yǐ shì fàng yā lì|운동은 스트레스를 풀어 준다.
6/6|收藏|shōu cáng|소장하다;수집하다;즐겨찾기|他喜欢收藏邮票。|tā xǐ huan shōu cáng yóu piào|그는 우표 수집을 좋아한다.
6/6|收购|shōu gòu|사들이다;인수하다|那家公司被收购了。|nà jiā gōng sī bèi shōu gòu le|그 회사는 인수되었다.
6/6|收取|shōu qǔ|받다;거두다|银行收取手续费。|yín háng shōu qǔ shǒu xù fèi|은행은 수수료를 받는다.
6/6|收益|shōu yì|수익|今年收益不错。|jīn nián shōu yì bù cuò|올해 수익이 괜찮다.
6/6|手臂|shǒu bì|팔|他的手臂受伤了。|tā de shǒu bì shòu shāng le|그는 팔을 다쳤다.
6/6|手法|shǒu fǎ|수법;기법|这位画家的手法很特别。|zhè wèi huà jiā de shǒu fǎ hěn tè bié|이 화가의 기법은 특별하다.
6/6|手势|shǒu shì|손짓;제스처|他做了一个手势。|tā zuò le yī ge shǒu shì|그는 손짓을 했다.
6/6|首要|shǒu yào|가장 중요하다|安全是首要任务。|ān quán shì shǒu yào rèn wu|안전이 최우선 과제다.
6/6|寿命|shòu mìng|수명|人的寿命越来越长。|rén de shòu mìng yuè lái yuè cháng|사람의 수명은 점점 길어진다.
6/6|受灾|shòu zāi|재해를 입다|很多地区受灾了。|hěn duō dì qū shòu zāi le|많은 지역이 재해를 입었다.
6/6|书画|shū huà|서화|爷爷喜欢书画。|yé ye xǐ huan shū huà|할아버지는 서화를 좋아하신다.
6/6|书籍|shū jí|서적|图书馆有很多书籍。|tú shū guǎn yǒu hěn duō shū jí|도서관에는 서적이 많다.
6/6|书面|shū miàn|서면|请提交书面申请。|qǐng tí jiāo shū miàn shēn qǐng|서면 신청서를 제출하세요.
6/6|书写|shū xiě|쓰다;필기하다|请用黑色的笔书写。|qǐng yòng hēi sè de bǐ shū xiě|검은색 펜으로 작성해 주세요.
6/6|输出|shū chū|출력하다;수출하다|电脑正在输出文件。|diàn nǎo zhèng zài shū chū wén jiàn|컴퓨터가 파일을 출력하고 있다.
6/6|输送|shū sòng|수송하다;보내다|血液向全身输送氧气。|xuè yè xiàng quán shēn shū sòng yǎng qì|혈액은 온몸에 산소를 운반한다.
6/6|属|shǔ|속하다;~띠이다|我属龙。|wǒ shǔ lóng|나는 용띠다.
6/6|薯片|shǔ piàn|감자칩|他喜欢吃薯片。|tā xǐ huan chī shǔ piàn|그는 감자칩을 즐겨 먹는다.
6/6|树立|shù lì|세우다;수립하다|他为大家树立了榜样。|tā wèi dà jiā shù lì le bǎng yàng|그는 모두에게 본보기가 되었다.
6/6|竖|shù|세로;세우다|请把书竖着放。|qǐng bǎ shū shù zhe fàng|책을 세워서 놓아 주세요.
6/6|数目|shù mù|수효;숫자|这笔钱的数目不小。|zhè bǐ qián de shù mù bù xiǎo|이 돈의 액수는 적지 않다.
6/6|数字化|shù zì huà|디지털화하다|图书馆正在数字化。|tú shū guǎn zhèng zài shù zì huà|도서관은 디지털화 중이다.
6/6|衰老|shuāi lǎo|노쇠하다;늙다|运动可以延缓衰老。|yùn dòng kě yǐ yán huǎn shuāi lǎo|운동은 노화를 늦출 수 있다.
6/6|率领|shuài lǐng|인솔하다;거느리다|老师率领学生参观。|lǎo shī shuài lǐng xué sheng cān guān|선생님이 학생들을 인솔해 견학한다.
6/6|水稻|shuǐ dào|벼|这里种水稻。|zhè li zhòng shuǐ dào|이곳은 벼를 심는다.
6/6|水库|shuǐ kù|저수지|山下有一个水库。|shān xià yǒu yī ge shuǐ kù|산 아래에 저수지가 있다.
6/6|水流|shuǐ liú|물의 흐름|这里水流很急。|zhè li shuǐ liú hěn jí|이곳은 물살이 빠르다.
6/6|水面|shuǐ miàn|수면|水面很平静。|shuǐ miàn hěn píng jìng|수면이 잔잔하다.
6/6|水泥|shuǐ ní|시멘트|工人正在铺水泥。|gōng rén zhèng zài pū shuǐ ní|인부들이 시멘트를 깔고 있다.
6/6|思路|sī lù|생각의 방향|我的思路很清楚。|wǒ de sī lù hěn qīng chu|내 생각의 흐름은 분명하다.
6/6|思念|sī niàn|그리워하다|她很思念家乡。|tā hěn sī niàn jiā xiāng|그녀는 고향을 그리워한다.
6/6|死亡|sǐ wáng|사망하다;죽음|事故造成两人死亡。|shì gù zào chéng liǎng rén sǐ wáng|사고로 두 명이 사망했다.
6/6|松|sōng|느슨하다;풀다;소나무|鞋带松了。|xié dài sōng le|신발 끈이 풀렸다.
6/6|搜集|sōu jí|수집하다;모으다|他在搜集资料。|tā zài sōu jí zī liào|그는 자료를 모으고 있다.
6/6|艘|sōu|척(배를 세는 말)|港口停着一艘船。|gǎng kǒu tíng zhe yī sōu chuán|항구에 배 한 척이 정박해 있다.
6/6|素质|sù zhì|소양;자질|他的素质很高。|tā de sù zhì hěn gāo|그는 소양이 높다.
6/6|塑造|sù zào|빚어내다;형상화하다|作者塑造了一个英雄。|zuò zhě sù zào le yī ge yīng xióng|작가는 영웅을 형상화했다.
6/6|算了|suàn le|됐다;그만두다|算了，别生气了。|suàn le bié shēng qì le|됐어, 화내지 마.
6/6|算是|suàn shì|~인 셈이다|这算是一个好消息。|zhè suàn shì yī ge hǎo xiāo xi|이건 좋은 소식인 셈이다.
6/6|虽|suī|비록 ~일지라도|房间虽小，但很干净。|fáng jiān suī xiǎo dàn hěn gān jìng|방은 작지만 깨끗하다.
6/6|岁数|suì shu|나이;연세|您多大岁数了？|nín duō dà suì shu le|연세가 어떻게 되세요?
6/6|岁月|suì yuè|세월|岁月过得真快。|suì yuè guò de zhēn kuài|세월이 참 빠르다.
6/6|损坏|sǔn huài|손상시키다;파손하다|请不要损坏公物。|qǐng bù yào sǔn huài gōng wù|공공 기물을 파손하지 마세요.
6/6|损伤|sǔn shāng|손상되다;손상|强光会损伤眼睛。|qiáng guāng huì sǔn shāng yǎn jing|강한 빛은 눈을 손상시킨다.
6/6|踏实|tā shi|착실하다;마음이 놓이다|他工作很踏实。|tā gōng zuò hěn tā shi|그는 착실하게 일한다.
6/6|塔|tǎ|탑|山上有一座塔。|shān shang yǒu yī zuò tǎ|산 위에 탑이 하나 있다.
6/6|台风|tái fēng|태풍|台风快要来了。|tái fēng kuài yào lái le|태풍이 곧 온다.
6/6|台球|tái qiú|당구|他们在打台球。|tā men zài dǎ tái qiú|그들은 당구를 치고 있다.
6/6|太空|tài kōng|우주 공간|他想去太空看看。|tā xiǎng qù tài kōng kàn kan|그는 우주에 가 보고 싶어 한다.
6/6|太阳能|tài yáng néng|태양 에너지|房顶上装了太阳能板。|fáng dǐng shang zhuāng le tài yáng néng bǎn|지붕에 태양광 패널을 설치했다.
6/6|谈论|tán lùn|논하다;이야기하다|他们在谈论天气。|tā men zài tán lùn tiān qì|그들은 날씨 이야기를 하고 있다.
6/6|谈判|tán pàn|협상하다|双方正在谈判。|shuāng fāng zhèng zài tán pàn|양측이 협상 중이다.
6/6|弹性|tán xìng|탄력;융통성|这种材料很有弹性。|zhè zhǒng cái liào hěn yǒu tán xìng|이 재료는 탄력이 좋다.
6/6|探讨|tàn tǎo|탐구하다;토론하다|我们一起探讨这个问题。|wǒ men yī qǐ tàn tǎo zhè ge wèn tí|우리 함께 이 문제를 검토해 보자.
6/6|汤圆|tāng yuán|탕위안(찹쌀 새알심)|元宵节要吃汤圆。|yuán xiāo jié yào chī tāng yuán|정월 대보름에는 탕위안을 먹는다.
6/6|糖果|táng guǒ|사탕|孩子喜欢糖果。|hái zi xǐ huan táng guǒ|아이는 사탕을 좋아한다.
6/6|烫|tàng|뜨겁다;데다;다리다;파마하다|汤很烫。|tāng hěn tàng|국이 뜨겁다.
6/6|掏|tāo|꺼내다;파내다|他从口袋里掏出钥匙。|tā cóng kǒu dài li tāo chū yào shi|그는 주머니에서 열쇠를 꺼냈다.
6/6|逃|táo|도망치다;달아나다|小偷逃走了。|xiǎo tōu táo zǒu le|도둑이 달아났다.
6/6|逃跑|táo pǎo|도망가다|那只狗逃跑了。|nà zhī gǒu táo pǎo le|그 개는 도망갔다.
6/6|淘气|táo qì|장난이 심하다|这个孩子很淘气。|zhè ge hái zi hěn táo qì|이 아이는 장난이 심하다.
6/6|淘汰|táo tài|도태시키다;탈락시키다|他们队被淘汰了。|tā men duì bèi táo tài le|그들 팀은 탈락했다.
6/6|套餐|tào cān|세트 메뉴;요금 패키지|我要一个套餐。|wǒ yào yī ge tào cān|세트 메뉴 하나 주세요.
6/6|特|tè|아주, 특히 (구어);특별하다|这个菜特好吃。|zhè ge cài tè hǎo chī|이 요리는 진짜 맛있다.
6/6|特长|tè cháng|특기;장기|你有什么特长？|nǐ yǒu shén me tè cháng|특기가 뭐예요?
6/6|特地|tè dì|특별히;일부러|我特地来看你。|wǒ tè dì lái kàn nǐ|나는 일부러 너를 보러 왔다.
6/6|特定|tè dìng|특정한|这药只用于特定人群。|zhè yào zhǐ yòng yú tè dìng rén qún|이 약은 특정 집단에만 쓴다.
6/6|特性|tè xìng|특성|这种材料有防水的特性。|zhè zhǒng cái liào yǒu fáng shuǐ de tè xìng|이 재료는 방수 특성이 있다.
6/6|特意|tè yì|특별히;일부러|这是特意为你做的。|zhè shì tè yì wèi nǐ zuò de|이것은 일부러 너를 위해 만든 거야.
6/6|提取|tí qǔ|추출하다;찾다(인출)|请到这里提取行李。|qǐng dào zhè li tí qǔ xíng li|여기에서 짐을 찾으세요.
6/6|题材|tí cái|소재(題材)|这部电影的题材很新。|zhè bù diàn yǐng de tí cái hěn xīn|이 영화의 소재는 새롭다.
6/6|体操|tǐ cāo|체조|她从小练体操。|tā cóng xiǎo liàn tǐ cāo|그녀는 어려서부터 체조를 했다.
6/6|体积|tǐ jī|부피;체적|这个箱子体积很大。|zhè ge xiāng zi tǐ jī hěn dà|이 상자는 부피가 크다.
6/6|体系|tǐ xì|체계|我们建立了管理体系。|wǒ men jiàn lì le guǎn lǐ tǐ xì|우리는 관리 체계를 세웠다.
6/6|天才|tiān cái|천재|他是一个音乐天才。|tā shì yī ge yīn yuè tiān cái|그는 음악 천재다.
6/6|天然|tiān rán|천연의|这种果汁是纯天然的。|zhè zhǒng guǒ zhī shì chún tiān rán de|이 과일 주스는 순 천연이다.
6/6|天然气|tiān rán qì|천연가스|我家用天然气做饭。|wǒ jiā yòng tiān rán qì zuò fàn|우리 집은 천연가스로 요리한다.
6/6|天文|tiān wén|천문;천문학|他对天文很感兴趣。|tā duì tiān wén hěn gǎn xìng qù|그는 천문학에 관심이 많다.
6/6|天真|tiān zhēn|천진하다;순진하다|孩子们很天真。|hái zi men hěn tiān zhēn|아이들은 천진하다.
6/6|添|tiān|더하다;보태다|请再添一碗饭。|qǐng zài tiān yī wǎn fàn|밥 한 공기 더 주세요.
6/6|添加|tiān jiā|첨가하다;추가하다|这种饮料没有添加糖。|zhè zhǒng yǐn liào méi yǒu tiān jiā táng|이 음료는 설탕을 첨가하지 않았다.
6/6|田径|tián jìng|육상 경기|他是田径运动员。|tā shì tián jìng yùn dòng yuán|그는 육상 선수다.
6/6|调节|tiáo jié|조절하다|空调可以调节温度。|kōng tiáo kě yǐ tiáo jié wēn dù|에어컨은 온도를 조절할 수 있다.
6/6|跳水|tiào shuǐ|다이빙;다이빙하다|她是跳水冠军。|tā shì tiào shuǐ guàn jūn|그녀는 다이빙 챔피언이다.
6/6|贴近|tiē jìn|가까이 다가가다;밀착하다|这个节目贴近生活。|zhè ge jié mù tiē jìn shēng huó|이 프로그램은 생활에 밀착해 있다.
6/6|听话|tīng huà|말을 잘 듣다|这个孩子很听话。|zhè ge hái zi hěn tīng huà|이 아이는 말을 잘 듣는다.
6/6|听觉|tīng jué|청각|狗的听觉很好。|gǒu de tīng jué hěn hǎo|개는 청각이 좋다.
6/6|听取|tīng qǔ|(의견을) 듣다;청취하다|我们应该听取大家的意见。|wǒ men yīng gāi tīng qǔ dà jiā de yì jiàn|우리는 모두의 의견을 들어야 한다.
6/6|通道|tōng dào|통로|请不要堵住通道。|qǐng bù yào dǔ zhù tōng dào|통로를 막지 마세요.
6/6|通风|tōng fēng|통풍하다;환기하다|房间要经常通风。|fáng jiān yào jīng cháng tōng fēng|방은 자주 환기해야 한다.
6/6|通话|tōng huà|통화하다|我们每天通话。|wǒ men měi tiān tōng huà|우리는 매일 통화한다.
6/6|通信|tōng xìn|통신하다;편지를 주고받다|我们经常通信。|wǒ men jīng cháng tōng xìn|우리는 자주 편지를 주고받는다.
6/6|通讯|tōng xùn|통신;뉴스 기사|现代通讯很方便。|xiàn dài tōng xùn hěn fāng biàn|현대 통신은 편리하다.
6/6|通用|tōng yòng|통용되다;공용의|英语是国际通用语言。|yīng yǔ shì guó jì tōng yòng yǔ yán|영어는 국제 통용어다.
6/6|同伴|tóng bàn|동료;동반자|他在等同伴。|tā zài děng tóng bàn|그는 동행을 기다린다.
6/6|同行|tóng háng|동업자;같은 업종 사람|我们是同行。|wǒ men shì tóng háng|우리는 같은 업종에 있다.
6/6|同类|tóng lèi|같은 종류;동류|同类产品有很多。|tóng lèi chǎn pǐn yǒu hěn duō|같은 종류의 제품이 많다.
6/6|铜|tóng|구리;동|这个碗是铜的。|zhè ge wǎn shì tóng de|이 그릇은 구리로 되어 있다.
6/6|铜牌|tóng pái|동메달|他得了一块铜牌。|tā dé le yī kuài tóng pái|그는 동메달을 땄다.
6/6|童话|tóng huà|동화|妈妈给我讲童话。|mā ma gěi wǒ jiǎng tóng huà|엄마가 나에게 동화를 들려준다.
6/6|痛快|tòng kuai|통쾌하다;흔쾌하다;시원스럽다|他答应得很痛快。|tā dā ying de hěn tòng kuai|그는 흔쾌히 승낙했다.
6/6|偷|tōu|훔치다|有人偷了我的钱包。|yǒu rén tōu le wǒ de qián bāo|누가 내 지갑을 훔쳤다.
6/6|头脑|tóu nǎo|두뇌;머리|他头脑很清楚。|tā tóu nǎo hěn qīng chu|그는 머리가 명석하다.
6/6|投票|tóu piào|투표하다|大家投票决定。|dà jiā tóu piào jué dìng|모두 투표로 결정한다.
6/6|投诉|tóu sù|불만을 제기하다;항의;신고|客人向经理投诉。|kè rén xiàng jīng lǐ tóu sù|손님이 매니저에게 항의했다.
6/6|投资|tóu zī|투자하다;투자|他投资了一家公司。|tā tóu zī le yī jiā gōng sī|그는 한 회사에 투자했다.
6/6|透|tòu|스며들다;철저하다;흠뻑|我的衣服湿透了。|wǒ de yī fu shī tòu le|내 옷이 흠뻑 젖었다.
6/6|透过|tòu guò|~을 통하여|阳光透过窗户照进来。|yáng guāng tòu guò chuāng hu zhào jìn lai|햇빛이 창문을 통해 비쳐 든다.
6/6|透露|tòu lù|누설하다;드러내다|他不愿透露姓名。|tā bù yuàn tòu lù xìng míng|그는 이름을 밝히려 하지 않는다.
6/6|透明|tòu míng|투명하다|这个杯子是透明的。|zhè ge bēi zi shì tòu míng de|이 컵은 투명하다.
6/6|突发|tū fā|갑자기 발생하다|这是一起突发事件。|zhè shì yī qǐ tū fā shì jiàn|이것은 돌발 사건이다.
6/6|突破|tū pò|돌파하다|销量突破了一百万。|xiāo liàng tū pò le yī bǎi wàn|판매량이 100만을 돌파했다.
6/6|图案|tú àn|도안;무늬|这个图案很漂亮。|zhè ge tú àn hěn piào liang|이 무늬는 예쁘다.
6/6|图表|tú biǎo|도표|请看这张图表。|qǐng kàn zhè zhāng tú biǎo|이 도표를 보세요.
6/6|图像|tú xiàng|영상;이미지|电视图像不清楚。|diàn shì tú xiàng bù qīng chu|TV 화면이 선명하지 않다.
6/6|徒弟|tú dì|제자;도제|师傅收了一个徒弟。|shī fu shōu le yī ge tú dì|사부가 제자를 한 명 받았다.
6/6|途径|tú jìng|경로;방법|读书是学习的重要途径。|dú shū shì xué xí de zhòng yào tú jìng|독서는 배움의 중요한 길이다.
6/6|土壤|tǔ rǎng|토양|这里的土壤很肥。|zhè li de tǔ rǎng hěn féi|이곳의 토양은 비옥하다.
6/6|吐|tù|토하다|他晕车，想吐。|tā yùn chē xiǎng tù|그는 차멀미로 토하고 싶어 한다.
6/6|团结|tuán jié|단결하다;화합하다|我们要团结起来。|wǒ men yào tuán jié qǐ lai|우리는 단결해야 한다.
6/6|团体|tuán tǐ|단체|团体票比较便宜。|tuán tǐ piào bǐ jiào pián yi|단체표는 비교적 싸다.
6/6|团圆|tuán yuán|한데 모이다;단란하다|春节全家团圆。|chūn jié quán jiā tuán yuán|춘절에는 온 가족이 모인다.
6/6|推测|tuī cè|추측하다|这只是我的推测。|zhè zhǐ shì wǒ de tuī cè|이것은 내 추측일 뿐이다.
6/6|推销|tuī xiāo|판촉하다;팔러 다니다|他在推销新产品。|tā zài tuī xiāo xīn chǎn pǐn|그는 신제품을 판촉하고 있다.
6/6|推行|tuī xíng|추진하다;시행하다|学校推行新制度。|xué xiào tuī xíng xīn zhì dù|학교는 새 제도를 시행한다.
6/6|退税|tuì shuì|세금을 환급하다;택스 리펀드|在机场可以退税。|zài jī chǎng kě yǐ tuì shuì|공항에서 세금 환급을 받을 수 있다.
6/6|吞|tūn|삼키다|他把药吞下去了。|tā bǎ yào tūn xià qu le|그는 약을 삼켰다.
6/6|托运|tuō yùn|(짐을) 부치다;탁송하다|这个箱子需要托运。|zhè ge xiāng zi xū yào tuō yùn|이 가방은 부쳐야 한다.
6/6|拖|tuō|끌다;미루다;(바닥을) 걸레질하다|他拖着行李箱走。|tā tuō zhe xíng li xiāng zǒu|그는 여행 가방을 끌고 간다.
6/6|拖延|tuō yán|지연시키다;미루다|别再拖延时间了。|bié zài tuō yán shí jiān le|더는 시간을 끌지 마라.
6/6|哇|wā|와(감탄사)|哇，太漂亮了！|wā tài piào liang le|와, 정말 예쁘다!
6/6|娃娃|wá wa|인형;아기|她抱着一个娃娃。|tā bào zhe yī ge wá wa|그녀는 인형을 안고 있다.
6/6|歪|wāi|비뚤다;기울다|这张画挂歪了。|zhè zhāng huà guà wāi le|이 그림은 비뚤게 걸렸다.
6/6|外表|wài biǎo|겉모습;외모|不要只看外表。|bù yào zhǐ kàn wài biǎo|겉모습만 보지 마라.
6/6|外交|wài jiāo|외교|他从事外交工作。|tā cóng shì wài jiāo gōng zuò|그는 외교 업무에 종사한다.
6/6|外界|wài jiè|외부;바깥 세계|他很少跟外界联系。|tā hěn shǎo gēn wài jiè lián xì|그는 외부와 거의 연락하지 않는다.
6/6|外科|wài kē|외과|他在外科工作。|tā zài wài kē gōng zuò|그는 외과에서 일한다.
6/6|外来|wài lái|외부에서 온;외래|学校禁止外来车辆进入。|xué xiào jìn zhǐ wài lái chē liàng jìn rù|학교는 외부 차량의 진입을 금지한다.
6/6|外甥|wài sheng|(누이의) 아들;생질|他是我的外甥。|tā shì wǒ de wài sheng|그는 내 누이의 아들이다.
6/6|弯曲|wān qū|구불구불하다;굽다|这条路很弯曲。|zhè tiáo lù hěn wān qū|이 길은 매우 구불구불하다.
6/6|顽强|wán qiáng|완강하다;끈질기다|他的意志很顽强。|tā de yì zhì hěn wán qiáng|그는 의지가 아주 강인하다.
6/6|王子|wáng zǐ|왕자|公主爱上了王子。|gōng zhǔ ài shàng le wáng zǐ|공주는 왕자를 사랑하게 되었다.
6/6|往后|wǎng hòu|앞으로;이후|往后请多关照。|wǎng hòu qǐng duō guān zhào|앞으로 잘 부탁드립니다.
6/6|往来|wǎng lái|왕래하다;거래|两国往来很多。|liǎng guó wǎng lái hěn duō|두 나라는 왕래가 많다.
6/6|往年|wǎng nián|예년|今年比往年热。|jīn nián bǐ wǎng nián rè|올해는 예년보다 덥다.
6/6|望|wàng|바라보다;바라다|他抬头望天。|tā tái tóu wàng tiān|그는 고개를 들어 하늘을 바라본다.
6/6|危机|wēi jī|위기|公司遇到了危机。|gōng sī yù dào le wēi jī|회사가 위기를 맞았다.
6/6|微小|wēi xiǎo|미세하다;아주 작다|变化很微小。|biàn huà hěn wēi xiǎo|변화가 아주 작다.
6/6|为难|wéi nán|난처하다;곤란하게 하다|这件事让我很为难。|zhè jiàn shì ràng wǒ hěn wéi nán|이 일은 나를 난처하게 한다.
6/6|为期|wéi qī|기한으로 하다|培训为期一周。|péi xùn wéi qī yī zhōu|교육은 일주일간이다.
6/6|为止|wéi zhǐ|~까지|到目前为止一切顺利。|dào mù qián wéi zhǐ yī qiè shùn lì|지금까지 모든 것이 순조롭다.
6/6|违规|wéi guī|규정을 위반하다|他因为违规停车被罚款了。|tā yīn wèi wéi guī tíng chē bèi fá kuǎn le|그는 불법 주차로 벌금을 물었다.
6/6|围棋|wéi qí|바둑|爷爷喜欢下围棋。|yé ye xǐ huan xià wéi qí|할아버지는 바둑 두기를 좋아하신다.
6/6|维护|wéi hù|유지하고 보호하다;지키다|我们要维护秩序。|wǒ men yào wéi hù zhì xù|우리는 질서를 지켜야 한다.
6/6|维生素|wéi shēng sù|비타민|水果含有维生素。|shuǐ guǒ hán yǒu wéi shēng sù|과일에는 비타민이 있다.
6/6|委屈|wěi qu|억울하다|她觉得很委屈。|tā jué de hěn wěi qu|그녀는 몹시 억울해한다.
6/6|委托|wěi tuō|위탁하다;맡기다|我委托他办这件事。|wǒ wěi tuō tā bàn zhè jiàn shì|나는 그에게 이 일을 맡겼다.
6/6|为此|wèi cǐ|이를 위해;이 때문에|我们为此努力了很久。|wǒ men wèi cǐ nǔ lì le hěn jiǔ|우리는 이를 위해 오래 노력했다.
6/6|为何|wèi hé|왜;어째서|你为何迟到？|nǐ wèi hé chí dào|너는 왜 지각했니?
6/6|未|wèi|아직 ~않다|会议尚未开始。|huì yì shàng wèi kāi shǐ|회의는 아직 시작하지 않았다.
6/6|未必|wèi bì|반드시 ~한 것은 아니다|他未必知道。|tā wèi bì zhī dào|그가 꼭 아는 것은 아니다.
6/6|未成年人|wèi chéng nián rén|미성년자|未成年人不能喝酒。|wèi chéng nián rén bù néng hē jiǔ|미성년자는 술을 마실 수 없다.
6/6|味觉|wèi jué|미각|感冒影响味觉。|gǎn mào yǐng xiǎng wèi jué|감기는 미각에 영향을 준다.
6/6|胃口|wèi kǒu|식욕;구미|我今天没胃口。|wǒ jīn tiān méi wèi kǒu|나는 오늘 입맛이 없다.
6/6|温和|wēn hé|온화하다;부드럽다|他性格很温和。|tā xìng gé hěn wēn hé|그는 성격이 온화하다.
6/6|温柔|wēn róu|다정하다;부드럽다|她说话很温柔。|tā shuō huà hěn wēn róu|그녀는 말을 다정하게 한다.
6/6|文档|wén dàng|문서 (파일)|请保存这个文档。|qǐng bǎo cún zhè ge wén dàng|이 문서를 저장해 주세요.
6/6|文具|wén jù|문구|我去买文具。|wǒ qù mǎi wén jù|나는 문구를 사러 간다.
6/6|文科|wén kē|문과|她学文科。|tā xué wén kē|그녀는 문과를 공부한다.
6/6|文明|wén míng|문명;교양 있다|请文明用餐。|qǐng wén míng yòng cān|교양 있게 식사해 주세요.
6/6|文物|wén wù|문화재;유물|博物馆里有很多文物。|bó wù guǎn li yǒu hěn duō wén wù|박물관에는 유물이 많다.
6/6|文献|wén xiàn|문헌|我在查文献。|wǒ zài chá wén xiàn|나는 문헌을 찾고 있다.
6/6|文艺|wén yì|문예;예술적이다|今晚有文艺演出。|jīn wǎn yǒu wén yì yǎn chū|오늘 밤에 문예 공연이 있다.
6/6|闻名|wén míng|유명하다|这里以茶闻名。|zhè li yǐ chá wén míng|이곳은 차로 유명하다.
6/6|乌龟|wū guī|거북|乌龟爬得很慢。|wū guī pá de hěn màn|거북은 아주 느리게 긴다.
6/6|污水|wū shuǐ|오수;폐수|工厂要处理污水。|gōng chǎng yào chǔ lǐ wū shuǐ|공장은 폐수를 처리해야 한다.
6/6|无所谓|wú suǒ wèi|상관없다|去哪儿我都无所谓。|qù nǎr wǒ dōu wú suǒ wèi|어디에 가든 나는 상관없다.
6/6|无疑|wú yí|의심할 바 없다|这无疑是个好消息。|zhè wú yí shì ge hǎo xiāo xi|이것은 분명 좋은 소식이다.
6/6|武器|wǔ qì|무기|他们放下了武器。|tā men fàng xià le wǔ qì|그들은 무기를 내려놓았다.
6/6|物体|wù tǐ|물체|天上有一个发光物体。|tiān shang yǒu yī ge fā guāng wù tǐ|하늘에 빛나는 물체가 있다.
6/6|误|wù|(때를) 놓치다, 지체하다;틀리다|别误了火车。|bié wù le huǒ chē|기차를 놓치지 마라.
6/6|误解|wù jiě|오해하다;오해|你误解了我的意思。|nǐ wù jiě le wǒ de yì si|너는 내 뜻을 오해했다.
6/6|吸取|xī qǔ|흡수하다;받아들이다|我们要吸取教训。|wǒ men yào xī qǔ jiào xùn|우리는 교훈을 얻어야 한다.
6/6|习俗|xí sú|풍속;관습|各地习俗不同。|gè dì xí sú bù tóng|지역마다 풍속이 다르다.
6/6|媳妇|xí fu|며느리;아내|她是个好媳妇。|tā shì ge hǎo xí fu|그녀는 좋은 며느리이다.
6/6|洗漱|xǐ shù|세수하고 양치하다|我起床后先洗漱。|wǒ qǐ chuáng hòu xiān xǐ shù|나는 일어나서 먼저 씻고 양치한다.
6/6|喜剧|xǐ jù|희극;코미디|我喜欢看喜剧。|wǒ xǐ huan kàn xǐ jù|나는 코미디 보기를 좋아한다.
6/6|喜事|xǐ shì|기쁜 일;경사|家里有喜事。|jiā li yǒu xǐ shì|집에 경사가 있다.
6/6|戏曲|xì qǔ|중국 전통극;희곡|奶奶爱听戏曲。|nǎi nai ài tīng xì qǔ|할머니는 전통극 듣기를 좋아하신다.
6/6|系列|xì liè|시리즈;계열|这是一个系列节目。|zhè shì yī ge xì liè jié mù|이것은 시리즈 프로그램이다.
6/6|细胞|xì bāo|세포|人体有很多细胞。|rén tǐ yǒu hěn duō xì bāo|인체에는 세포가 많다.
6/6|细菌|xì jūn|세균|洗手可以减少细菌。|xǐ shǒu kě yǐ jiǎn shǎo xì jūn|손을 씻으면 세균을 줄일 수 있다.
6/6|细致|xì zhì|세밀하다;꼼꼼하다|他工作很细致。|tā gōng zuò hěn xì zhì|그는 일을 꼼꼼하게 한다.
6/6|下单|xià dān|주문하다|我刚下单了。|wǒ gāng xià dān le|나는 방금 주문했다.
6/6|下功夫|xià gōng fu|공을 들이다|学汉语要下功夫。|xué Hàn yǔ yào xià gōng fu|중국어를 배우려면 공을 들여야 한다.
6/6|下线|xià xiàn|접속을 끊다;서비스를 종료하다|这个游戏下线了。|zhè ge yóu xì xià xiàn le|이 게임은 서비스가 종료되었다.
6/6|下旬|xià xún|하순|我们下月下旬出发。|wǒ men xià yuè xià xún chū fā|우리는 다음 달 하순에 출발한다.
6/6|吓|xià|놀라게 하다;겁주다|你吓了我一跳。|nǐ xià le wǒ yī tiào|너 때문에 깜짝 놀랐다.
6/6|夏令营|xià lìng yíng|여름 캠프|孩子参加了夏令营。|hái zi cān jiā le xià lìng yíng|아이는 여름 캠프에 참가했다.
6/6|先前|xiān qián|이전;앞서|他比先前瘦了。|tā bǐ xiān qián shòu le|그는 전보다 말랐다.
6/6|鲜明|xiān míng|선명하다;뚜렷하다|两者对比鲜明。|liǎng zhě duì bǐ xiān míng|둘은 대비가 뚜렷하다.
6/6|鲜艳|xiān yàn|산뜻하고 아름답다;화려하다|花的颜色很鲜艳。|huā de yán sè hěn xiān yàn|꽃 색깔이 화려하다.
6/6|嫌|xián|싫어하다;꺼리다|他嫌这里太吵。|tā xián zhè li tài chǎo|그는 여기가 너무 시끄럽다고 싫어한다.
6/6|显|xiǎn|드러나다;보이다|她穿这件衣服显年轻。|tā chuān zhè jiàn yī fu xiǎn nián qīng|그녀는 이 옷을 입으면 젊어 보인다.
6/6|显著|xiǎn zhù|현저하다;뚜렷하다|效果很显著。|xiào guǒ hěn xiǎn zhù|효과가 뚜렷하다.
6/6|险|xiǎn|위험하다;험하다|山路又高又险。|shān lù yòu gāo yòu xiǎn|산길은 높고 험하다.
6/6|现存|xiàn cún|현존하다|这是现存最早的地图。|zhè shì xiàn cún zuì zǎo de dì tú|이것은 현존하는 가장 오래된 지도이다.
6/6|现货|xiàn huò|현물;재고 상품|这款手机有现货。|zhè kuǎn shǒu jī yǒu xiàn huò|이 휴대폰은 재고가 있다.
6/6|限|xiàn|제한하다|每人限买两张。|měi rén xiàn mǎi liǎng zhāng|한 사람당 두 장만 살 수 있다.
6/6|限度|xiàn dù|한도|忍耐是有限度的。|rěn nài shì yǒu xiàn dù de|인내에는 한도가 있다.
6/6|限于|xiàn yú|~에 한하다|活动限于本校学生。|huó dòng xiàn yú běn xiào xué sheng|행사는 본교 학생에 한한다.
6/6|线|xiàn|선;실|请画一条线。|qǐng huà yī tiáo xiàn|선을 하나 그어 주세요.
6/6|线索|xiàn suǒ|단서;실마리|警察找到了线索。|jǐng chá zhǎo dào le xiàn suǒ|경찰이 단서를 찾았다.
6/6|陷入|xiàn rù|(상황에) 빠지다|他陷入了困境。|tā xiàn rù le kùn jìng|그는 곤경에 빠졌다.
6/6|相差|xiāng chà|서로 차이 나다|我们相差两岁。|wǒ men xiāng chà liǎng suì|우리는 두 살 차이가 난다.
6/6|相传|xiāng chuán|~라고 전해지다|相传这里住过一位诗人。|xiāng chuán zhè li zhù guò yī wèi shī rén|전해지기를 이곳에 한 시인이 살았다고 한다.
6/6|相等|xiāng děng|같다;대등하다|这两个数相等。|zhè liǎng ge shù xiāng děng|이 두 수는 같다.
6/6|相连|xiāng lián|서로 이어지다|两个房间相连。|liǎng ge fáng jiān xiāng lián|두 방은 서로 이어져 있다.
6/6|相应|xiāng yìng|상응하다|价格提高了，质量也应相应提高。|jià gé tí gāo le zhì liàng yě yīng xiāng yìng tí gāo|가격이 올랐으니 품질도 그에 맞게 높아져야 한다.
6/6|香肠|xiāng cháng|소시지|我早饭吃了香肠。|wǒ zǎo fàn chī le xiāng cháng|나는 아침으로 소시지를 먹었다.
6/6|香水|xiāng shuǐ|향수|她喜欢这种香水。|tā xǐ huan zhè zhǒng xiāng shuǐ|그녀는 이 향수를 좋아한다.
6/6|向往|xiàng wǎng|동경하다|我向往自由的生活。|wǒ xiàng wǎng zì yóu de shēng huó|나는 자유로운 삶을 동경한다.
6/6|项链|xiàng liàn|목걸이|这条项链很漂亮。|zhè tiáo xiàng liàn hěn piào liang|이 목걸이는 아주 예쁘다.
6/6|相声|xiàng sheng|만담|我爱听相声。|wǒ ài tīng xiàng sheng|나는 만담 듣기를 좋아한다.
6/6|象棋|xiàng qí|장기|他们在下象棋。|tā men zài xià xiàng qí|그들은 장기를 두고 있다.
6/6|消除|xiāo chú|없애다;해소하다|运动能消除压力。|yùn dòng néng xiāo chú yā lì|운동은 스트레스를 해소해 준다.
6/6|消毒|xiāo dú|소독하다|餐具要消毒。|cān jù yào xiāo dú|식기는 소독해야 한다.
6/6|消防|xiāo fáng|소방|请不要堵住消防通道。|qǐng bù yào dǔ zhù xiāo fáng tōng dào|소방 통로를 막지 마세요.
6/6|消耗|xiāo hào|소모하다|跑步消耗很多体力。|pǎo bù xiāo hào hěn duō tǐ lì|달리기는 체력을 많이 소모한다.
6/6|消灭|xiāo miè|소멸시키다;없애다|我们要消灭害虫。|wǒ men yào xiāo miè hài chóng|우리는 해충을 없애야 한다.
6/6|小麦|xiǎo mài|밀|这里种小麦。|zhè li zhòng xiǎo mài|이곳은 밀을 재배한다.
6/6|小气|xiǎo qi|인색하다;쩨쩨하다|他很小气。|tā hěn xiǎo qi|그는 아주 인색하다.
6/6|小偷儿|xiǎo tōur|도둑;좀도둑|小偷儿被抓住了。|xiǎo tōur bèi zhuā zhù le|도둑이 붙잡혔다.
6/6|笑容|xiào róng|웃는 얼굴;미소|她脸上带着笑容。|tā liǎn shang dài zhe xiào róng|그녀는 얼굴에 미소를 띠고 있다.
6/6|效应|xiào yìng|효과;반응|广告利用了明星效应。|guǎng gào lì yòng le míng xīng xiào yìng|광고는 스타 효과를 활용했다.
6/6|歇|xiē|쉬다|我们歇一会儿吧。|wǒ men xiē yī huìr ba|우리 잠깐 쉬자.
6/6|协会|xié huì|협회|他加入了摄影协会。|tā jiā rù le shè yǐng xié huì|그는 사진 협회에 가입했다.
6/6|协调|xié tiáo|조율하다;조화롭다|他负责协调工作。|tā fù zé xié tiáo gōng zuò|그는 조율 업무를 맡는다.
6/6|协助|xié zhù|협조하다;돕다|请协助我们调查。|qǐng xié zhù wǒ men diào chá|저희 조사에 협조해 주세요.
6/6|携带|xié dài|휴대하다|请携带身份证。|qǐng xié dài shēn fèn zhèng|신분증을 지참하세요.
6/6|心爱|xīn ài|애지중지하는|这是我心爱的书。|zhè shì wǒ xīn ài de shū|이것은 내가 아끼는 책이다.
6/6|心底|xīn dǐ|마음속 깊은 곳|我从心底感谢你。|wǒ cóng xīn dǐ gǎn xiè nǐ|나는 마음속 깊이 너에게 감사한다.
6/6|心灵|xīn líng|마음;영혼|音乐能净化心灵。|yīn yuè néng jìng huà xīn líng|음악은 마음을 정화할 수 있다.
6/6|心目|xīn mù|마음속;생각|他是我心目中的英雄。|tā shì wǒ xīn mù zhōng de yīng xióng|그는 내 마음속의 영웅이다.
6/6|心疼|xīn téng|안쓰러워하다;몹시 아끼다;아까워하다|妈妈很心疼孩子。|mā ma hěn xīn téng hái zi|엄마는 아이를 몹시 안쓰러워한다.
6/6|心愿|xīn yuàn|소원|去中国旅行是我的心愿。|qù Zhōng guó lǚ xíng shì wǒ de xīn yuàn|중국 여행을 가는 것이 내 소원이다.
6/6|心脏|xīn zàng|심장|他心脏不好。|tā xīn zàng bù hǎo|그는 심장이 좋지 않다.
6/6|新款|xīn kuǎn|신상품;새 스타일|这是今年的新款。|zhè shì jīn nián de xīn kuǎn|이것은 올해 신상품이다.
6/6|新媒体|xīn méi tǐ|뉴미디어|她做新媒体工作。|tā zuò xīn méi tǐ gōng zuò|그녀는 뉴미디어 일을 한다.
6/6|新能源|xīn néng yuán|신에너지|新能源汽车很受欢迎。|xīn néng yuán qì chē hěn shòu huān yíng|신에너지 자동차는 인기가 많다.
6/6|新兴|xīn xīng|신흥의|这是一个新兴行业。|zhè shì yī ge xīn xīng háng yè|이것은 신흥 업종이다.
6/6|新颖|xīn yǐng|참신하다|这个设计很新颖。|zhè ge shè jì hěn xīn yǐng|이 디자인은 참신하다.
6/6|薪水|xīn shui|급여;월급|他的薪水很高。|tā de xīn shui hěn gāo|그의 급여는 높다.
6/6|信赖|xìn lài|신뢰하다|他值得信赖。|tā zhí dé xìn lài|그는 믿을 만하다.
6/6|信念|xìn niàn|신념|我们要坚定信念。|wǒ men yào jiān dìng xìn niàn|우리는 신념을 굳게 해야 한다.
6/6|兴起|xīng qǐ|일어나다;흥하다|网上购物兴起了。|wǎng shang gòu wù xīng qǐ le|온라인 쇼핑이 성행하게 되었다.
6/6|形态|xíng tài|형태|水有三种形态。|shuǐ yǒu sān zhǒng xíng tài|물에는 세 가지 형태가 있다.
6/6|型号|xíng hào|모델;기종|你要哪个型号？|nǐ yào nǎ ge xíng hào|어느 모델을 원하세요?
6/6|性价比|xìng jià bǐ|가성비|这款手机性价比很高。|zhè kuǎn shǒu jī xìng jià bǐ hěn gāo|이 휴대폰은 가성비가 좋다.
6/6|性能|xìng néng|성능|这台电脑性能很好。|zhè tái diàn nǎo xìng néng hěn hǎo|이 컴퓨터는 성능이 좋다.
6/6|胸|xiōng|가슴|我胸有点儿疼。|wǒ xiōng yǒu diǎnr téng|나는 가슴이 좀 아프다.
6/6|修订|xiū dìng|(글을) 개정하다|这本词典修订过了。|zhè běn cí diǎn xiū dìng guò le|이 사전은 개정되었다.
6/6|修复|xiū fù|복원하다;수리하다|专家在修复古画。|zhuān jiā zài xiū fù gǔ huà|전문가가 옛 그림을 복원하고 있다.
6/6|袖子|xiù zi|소매|这件衣服袖子太长。|zhè jiàn yī fu xiù zi tài cháng|이 옷은 소매가 너무 길다.
6/6|许可|xǔ kě|허가하다;허가|未经许可，不得入内。|wèi jīng xǔ kě bù dé rù nèi|허가 없이 들어올 수 없다.
6/6|叙述|xù shù|서술하다|他叙述了事情的经过。|tā xù shù le shì qíng de jīng guò|그는 일의 경과를 서술했다.
6/6|旋转|xuán zhuǎn|회전하다|地球在不停地旋转。|dì qiú zài bù tíng de xuán zhuǎn|지구는 쉬지 않고 회전한다.
6/6|选拔|xuǎn bá|선발하다|学校选拔优秀选手。|xué xiào xuǎn bá yōu xiù xuǎn shǒu|학교는 우수한 선수를 선발한다.
6/6|选修|xuǎn xiū|선택해 수강하다|我选修了法语。|wǒ xuǎn xiū le fǎ yǔ|나는 프랑스어를 선택 수강했다.
6/6|学会|xué huì|배워서 할 수 있다;학회|我学会了游泳。|wǒ xué huì le yóu yǒng|나는 수영을 배워서 할 수 있게 되었다.
6/6|学位|xué wèi|학위|他拿到了博士学位。|tā ná dào le bó shì xué wèi|그는 박사 학위를 받았다.
6/6|学问|xué wen|학문;지식|王老师很有学问。|wáng lǎo shī hěn yǒu xué wen|왕 선생님은 학식이 깊다.
6/6|学员|xué yuán|수강생|这个班有二十名学员。|zhè ge bān yǒu èr shí míng xué yuán|이 반에는 수강생이 스무 명 있다.
6/6|血管|xuè guǎn|혈관|运动对血管有好处。|yùn dòng duì xuè guǎn yǒu hǎo chu|운동은 혈관에 좋다.
6/6|血型|xuè xíng|혈액형|你是什么血型？|nǐ shì shén me xuè xíng|혈액형이 뭐예요?
6/6|血压|xuè yā|혈압|爷爷血压很高。|yé ye xuè yā hěn gāo|할아버지는 혈압이 높다.
6/6|血液|xuè yè|혈액|医院需要血液。|yī yuàn xū yào xuè yè|병원은 혈액이 필요하다.
6/6|寻求|xún qiú|구하다;찾다|他向朋友寻求帮助。|tā xiàng péng you xún qiú bāng zhù|그는 친구에게 도움을 구했다.
6/6|循环|xún huán|순환하다|血液在体内循环。|xuè yè zài tǐ nèi xún huán|혈액은 몸 안에서 순환한다.
6/6|压缩|yā suō|압축하다;줄이다|请把文件压缩一下。|qǐng bǎ wén jiàn yā suō yī xià|파일을 압축해 주세요.
6/6|亚军|yà jūn|준우승|我们队得了亚军。|wǒ men duì dé le yà jūn|우리 팀은 준우승을 했다.
6/6|淹|yān|물에 잠기다|大水淹了房子。|dà shuǐ yān le fáng zi|홍수로 집이 물에 잠겼다.
6/6|淹没|yān mò|잠기다;파묻히다|洪水淹没了村子。|hóng shuǐ yān mò le cūn zi|홍수가 마을을 집어삼켰다.
6/6|延期|yán qī|연기하다|比赛延期了。|bǐ sài yán qī le|경기가 연기되었다.
6/6|延伸|yán shēn|뻗다;확장하다|这条路一直延伸到海边。|zhè tiáo lù yī zhí yán shēn dào hǎi biān|이 길은 바닷가까지 뻗어 있다.
6/6|延续|yán xù|계속하다;이어지다|这个传统延续至今。|zhè ge chuán tǒng yán xù zhì jīn|이 전통은 지금까지 이어진다.
6/6|严|yán|엄격하다|老师对我们很严。|lǎo shī duì wǒ men hěn yán|선생님은 우리에게 엄격하시다.
6/6|严寒|yán hán|혹한;몹시 춥다|他们不怕严寒。|tā men bù pà yán hán|그들은 혹한을 두려워하지 않는다.
6/6|严禁|yán jìn|엄금하다|车内严禁吸烟。|chē nèi yán jìn xī yān|차 안에서는 흡연을 엄금한다.
6/6|严厉|yán lì|매섭다;호되다|爸爸严厉地批评了他。|bà ba yán lì de pī píng le tā|아버지는 그를 호되게 꾸짖었다.
6/6|言语|yán yǔ|말;언어|他的言语很温和。|tā de yán yǔ hěn wēn hé|그의 말은 온화하다.
6/6|炎热|yán rè|무덥다|夏天天气炎热。|xià tiān tiān qì yán rè|여름은 날씨가 무덥다.
6/6|炎症|yán zhèng|염증|这种药可以消除炎症。|zhè zhǒng yào kě yǐ xiāo chú yán zhèng|이 약은 염증을 없앨 수 있다.
6/6|沿海|yán hǎi|연해;해안 지역|他住在沿海城市。|tā zhù zài yán hǎi chéng shì|그는 해안 도시에 산다.
6/6|研讨|yán tǎo|연구 토론하다|专家们在研讨这个问题。|zhuān jiā men zài yán tǎo zhè ge wèn tí|전문가들이 이 문제를 토론하고 있다.
6/6|眼光|yǎn guāng|안목;시선|你很有眼光。|nǐ hěn yǒu yǎn guāng|너는 안목이 있다.
6/6|眼看|yǎn kàn|곧;빤히 보면서|眼看就要下雨了。|yǎn kàn jiù yào xià yǔ le|곧 비가 올 것 같다.
6/6|演奏|yǎn zòu|연주하다|她在演奏钢琴。|tā zài yǎn zòu gāng qín|그녀는 피아노를 연주하고 있다.
6/6|宴会|yàn huì|연회|今晚有一个宴会。|jīn wǎn yǒu yī ge yàn huì|오늘 밤에 연회가 있다.
6/6|验证|yàn zhèng|검증하다;인증하다|请输入验证码验证身份。|qǐng shū rù yàn zhèng mǎ yàn zhèng shēn fèn|인증번호를 입력해 신원을 인증하세요.
6/6|仰|yǎng|고개를 들다;우러르다|他仰着头看星星。|tā yǎng zhe tóu kàn xīng xing|그는 고개를 들고 별을 본다.
6/6|养老|yǎng lǎo|노후를 보내다;노인을 부양하다|他们回老家养老。|tā men huí lǎo jiā yǎng lǎo|그들은 고향에 돌아가 노후를 보낸다.
6/6|养老院|yǎng lǎo yuàn|양로원|她住在养老院。|tā zhù zài yǎng lǎo yuàn|그녀는 양로원에 산다.
6/6|氧气|yǎng qì|산소|山顶上氧气很少。|shān dǐng shang yǎng qì hěn shǎo|산꼭대기에는 산소가 적다.
6/6|痒|yǎng|가렵다|我的背很痒。|wǒ de bèi hěn yǎng|나는 등이 가렵다.
6/6|样|yàng|모양;종류|这几样菜都很好吃。|zhè jǐ yàng cài dōu hěn hǎo chī|이 몇 가지 요리는 다 맛있다.
6/6|遥远|yáo yuǎn|아득히 멀다|那是一个遥远的地方。|nà shì yī ge yáo yuǎn de dì fang|그곳은 아주 먼 곳이다.
6/6|要点|yào diǎn|요점|请记下要点。|qǐng jì xià yào diǎn|요점을 적어 두세요.
6/6|要么|yào me|~하든지|要么你去，要么我去。|yào me nǐ qù yào me wǒ qù|네가 가든지 내가 가든지 하자.
6/6|要素|yào sù|요소|信任是合作的要素。|xìn rèn shì hé zuò de yào sù|신뢰는 협력의 요소이다.
6/6|也好|yě hǎo|~하는 것도 좋다|休息一下也好。|xiū xi yī xià yě hǎo|좀 쉬는 것도 좋다.
6/6|野|yě|야외의;거칠다|路边开满了野花。|lù biān kāi mǎn le yě huā|길가에 들꽃이 가득 피었다.
6/6|野生|yě shēng|야생의|我们要保护野生动物。|wǒ men yào bǎo hù yě shēng dòng wù|우리는 야생 동물을 보호해야 한다.
6/6|野外|yě wài|야외;들판|他们在野外过夜。|tā men zài yě wài guò yè|그들은 야외에서 밤을 보냈다.
6/6|业|yè|업종;직업|各行各业都在发展。|gè háng gè yè dōu zài fā zhǎn|모든 업종이 발전하고 있다.
6/6|液体|yè tǐ|액체|水是一种液体。|shuǐ shì yī zhǒng yè tǐ|물은 액체의 일종이다.
6/6|一辈子|yī bèi zi|한평생|我一辈子也忘不了。|wǒ yī bèi zi yě wàng bù liǎo|나는 평생 잊지 못할 것이다.
6/6|一带|yī dài|일대|这一带很安静。|zhè yī dài hěn ān jìng|이 일대는 조용하다.
6/6|一道|yī dào|함께;같이|我们一道走吧。|wǒ men yī dào zǒu ba|우리 함께 가자.
6/6|一帆风顺|yī fān fēng shùn|순풍에 돛 단 듯 순조롭다|祝你一帆风顺。|zhù nǐ yī fān fēng shùn|일이 순조롭기를 바랍니다.
6/6|一贯|yī guàn|한결같다|他一贯认真。|tā yī guàn rèn zhēn|그는 한결같이 성실하다.
6/6|一口气|yī kǒu qì|단숨에|他一口气喝完了水。|tā yī kǒu qì hē wán le shuǐ|그는 단숨에 물을 다 마셨다.
6/6|一流|yī liú|일류|这里的服务是一流的。|zhè li de fú wù shì yī liú de|이곳의 서비스는 일류이다.
6/6|一律|yī lǜ|일률적으로;모두|迟到者一律不得入场。|chí dào zhě yī lǜ bù dé rù chǎng|지각자는 모두 입장할 수 없다.
6/6|一模一样|yī mú yī yàng|똑같다|他们俩长得一模一样。|tā men liǎ zhǎng de yī mú yī yàng|그 둘은 똑같이 생겼다.
6/6|一身|yī shēn|온몸;(옷) 한 벌|他出了一身汗。|tā chū le yī shēn hàn|그는 온몸에 땀이 났다.
6/6|一时|yī shí|한동안;순간|我一时想不起来。|wǒ yī shí xiǎng bù qǐ lai|순간 생각이 나지 않는다.
6/6|一同|yī tóng|함께|我们一同出发。|wǒ men yī tóng chū fā|우리는 함께 출발한다.
6/6|一系列|yī xì liè|일련의|政府采取了一系列措施。|zhèng fǔ cǎi qǔ le yī xì liè cuò shī|정부는 일련의 조치를 취했다.
6/6|一向|yī xiàng|줄곧;평소|他一向很守时。|tā yī xiàng hěn shǒu shí|그는 평소 시간을 잘 지킨다.
6/6|一一|yī yī|일일이;하나하나|老师一一回答了问题。|lǎo shī yī yī huí dá le wèn tí|선생님은 질문에 일일이 답했다.
6/6|一再|yī zài|거듭|他一再表示感谢。|tā yī zài biǎo shì gǎn xiè|그는 거듭 감사를 표했다.
6/6|一阵|yī zhèn|한바탕;한동안|外面刮了一阵风。|wài miàn guā le yī zhèn fēng|밖에 한바탕 바람이 불었다.
6/6|衣食住行|yī shí zhù xíng|의식주와 교통;일상생활|衣食住行都离不开钱。|yī shí zhù xíng dōu lí bù kāi qián|먹고 입고 자고 다니는 데는 모두 돈이 든다.
6/6|医药|yī yào|의약|他在医药公司工作。|tā zài yī yào gōng sī gōng zuò|그는 제약 회사에서 일한다.
6/6|依旧|yī jiù|여전히|老房子依旧在那儿。|lǎo fáng zi yī jiù zài nàr|옛집은 여전히 그곳에 있다.
6/6|依赖|yī lài|의존하다|别太依赖手机。|bié tài yī lài shǒu jī|휴대폰에 너무 의존하지 마라.
6/6|仪器|yí qì|측정 기기;기구|医生用仪器给他做检查。|yī shēng yòng yí qì gěi tā zuò jiǎn chá|의사가 기기로 그를 검사한다.
6/6|姨|yí|이모|我姨住在上海。|wǒ yí zhù zài Shàng hǎi|우리 이모는 상하이에 산다.
6/6|移民|yí mín|이민하다;이민자|他们全家移民了。|tā men quán jiā yí mín le|그들 가족은 모두 이민 갔다.
6/6|遗产|yí chǎn|유산|长城是世界文化遗产。|Cháng chéng shì shì jiè wén huà yí chǎn|만리장성은 세계 문화유산이다.
6/6|遗传|yí chuán|유전하다|这种病会遗传。|zhè zhǒng bìng huì yí chuán|이 병은 유전된다.
6/6|遗址|yí zhǐ|유적지;옛터|我们参观了古城遗址。|wǒ men cān guān le gǔ chéng yí zhǐ|우리는 옛 성터를 참관했다.
6/6|疑惑|yí huò|의혹;의아해하다|她疑惑地看着我。|tā yí huò de kàn zhe wǒ|그녀는 의아한 듯 나를 보았다.
6/6|以便|yǐ biàn|~하기 위하여|请留下电话，以便联系。|qǐng liú xià diàn huà yǐ biàn lián xì|연락할 수 있도록 전화번호를 남겨 주세요.
6/6|以免|yǐ miǎn|~하지 않도록|早点出发，以免迟到。|zǎo diǎn chū fā yǐ miǎn chí dào|지각하지 않도록 일찍 출발해라.
6/6|以往|yǐ wǎng|이전;과거|今年和以往不同。|jīn nián hé yǐ wǎng bù tóng|올해는 예전과 다르다.
6/6|艺人|yì rén|연예인;예능인|这位艺人很受欢迎。|zhè wèi yì rén hěn shòu huān yíng|이 연예인은 인기가 많다.
6/6|议论|yì lùn|이러쿵저러쿵 말하다;논의하다;의견|大家都在议论这件事。|dà jiā dōu zài yì lùn zhè jiàn shì|모두가 이 일을 이야기하고 있다.
6/6|异常|yì cháng|이상하다;대단히|今天天气异常。|jīn tiān tiān qì yì cháng|오늘 날씨가 이상하다.
6/6|抑制|yì zhì|억제하다|他抑制不住心中的激动。|tā yì zhì bù zhù xīn zhōng de jī dòng|그는 마음속 감격을 억누르지 못했다.
6/6|易于|yì yú|~하기 쉽다|这种材料易于清洗。|zhè zhǒng cái liào yì yú qīng xǐ|이 소재는 세척하기 쉽다.
6/6|益处|yì chu|이로운 점|读书有很多益处。|dú shū yǒu hěn duō yì chu|독서는 이로운 점이 많다.
6/6|因|yīn|~때문에;원인|航班因大雨取消了。|háng bān yīn dà yǔ qǔ xiāo le|항공편이 폭우로 취소되었다.
6/6|音节|yīn jié|음절|这个词有两个音节。|zhè ge cí yǒu liǎng ge yīn jié|이 단어는 두 음절이다.
6/6|银|yín|은;은색|她戴着银戒指。|tā dài zhe yín jiè zhi|그녀는 은반지를 끼고 있다.
6/6|银牌|yín pái|은메달|他获得了银牌。|tā huò dé le yín pái|그는 은메달을 땄다.
6/6|引|yǐn|이끌다;끌어내다|这件事引起了我的注意。|zhè jiàn shì yǐn qǐ le wǒ de zhù yì|이 일은 내 주의를 끌었다.
6/6|引导|yǐn dǎo|인도하다;이끌다|老师引导学生思考。|lǎo shī yǐn dǎo xué sheng sī kǎo|선생님은 학생이 생각하도록 이끈다.
6/6|引发|yǐn fā|일으키다;유발하다|这个问题引发了讨论。|zhè ge wèn tí yǐn fā le tǎo lùn|이 문제는 토론을 불러일으켰다.
6/6|引入|yǐn rù|도입하다|公司引入了新技术。|gōng sī yǐn rù le xīn jì shù|회사는 새 기술을 도입했다.
6/6|饮用水|yǐn yòng shuǐ|식수|请节约饮用水。|qǐng jié yuē yǐn yòng shuǐ|식수를 아껴 주세요.
6/6|隐藏|yǐn cáng|숨기다|他隐藏了自己的感情。|tā yǐn cáng le zì jǐ de gǎn qíng|그는 자신의 감정을 숨겼다.
6/6|隐私|yǐn sī|사생활|我们要保护个人隐私。|wǒ men yào bǎo hù gè rén yǐn sī|우리는 개인의 사생활을 보호해야 한다.
6/6|印|yìn|인쇄하다;찍다|请帮我印两份。|qǐng bāng wǒ yìn liǎng fèn|두 부 인쇄해 주세요.
6/6|英雄|yīng xióng|영웅|他是人民的英雄。|tā shì rén mín de yīng xióng|그는 국민의 영웅이다.
6/6|婴儿|yīng ér|갓난아기|婴儿睡着了。|yīng ér shuì zháo le|아기가 잠들었다.
6/6|影子|yǐng zi|그림자|地上有树的影子。|dì shang yǒu shù de yǐng zi|땅에 나무 그림자가 있다.
6/6|拥挤|yōng jǐ|붐비다|地铁里很拥挤。|dì tiě li hěn yōng jǐ|지하철 안이 붐빈다.
6/6|勇于|yǒng yú|용감하게 ~하다|他勇于承认错误。|tā yǒng yú chéng rèn cuò wù|그는 용감하게 잘못을 인정한다.
6/6|涌现|yǒng xiàn|대량으로 나타나다|各地涌现出很多好人好事。|gè dì yǒng xiàn chū hěn duō hǎo rén hǎo shì|각지에서 미담이 많이 나오고 있다.
6/6|用餐|yòng cān|식사하다|请慢慢用餐。|qǐng màn màn yòng cān|천천히 식사하세요.
6/6|用处|yòng chu|쓸모|这东西很有用处。|zhè dōng xi hěn yǒu yòng chu|이 물건은 아주 쓸모 있다.
6/6|用功|yòng gōng|열심히 공부하다|她学习很用功。|tā xué xí hěn yòng gōng|그녀는 열심히 공부한다.
6/6|用人|yòng rén|사람을 쓰다|这家公司很会用人。|zhè jiā gōng sī hěn huì yòng rén|이 회사는 인재를 잘 쓴다.
6/6|用心|yòng xīn|마음을 쓰다;열심이다|他做事很用心。|tā zuò shì hěn yòng xīn|그는 일을 정성껏 한다.
6/6|优化|yōu huà|최적화하다|我们优化了服务流程。|wǒ men yōu huà le fú wù liú chéng|우리는 서비스 절차를 최적화했다.
6/6|优先|yōu xiān|우선하다|老人优先上车。|lǎo rén yōu xiān shàng chē|노인이 먼저 차에 탄다.
6/6|优异|yōu yì|특히 우수하다|她取得了优异的成绩。|tā qǔ dé le yōu yì de chéng jì|그녀는 우수한 성적을 거두었다.
6/6|由来|yóu lái|유래|你知道春节的由来吗？|nǐ zhī dào chūn jié de yóu lái ma|춘절의 유래를 아니?
6/6|犹如|yóu rú|마치 ~와 같다|湖面犹如一面镜子。|hú miàn yóu rú yī miàn jìng zi|호수면은 마치 거울 같다.
6/6|游人|yóu rén|관광객;유람객|公园里游人很多。|gōng yuán li yóu rén hěn duō|공원에 유람객이 많다.
6/6|有机|yǒu jī|유기농의;유기의|我常买有机蔬菜。|wǒ cháng mǎi yǒu jī shū cài|나는 유기농 채소를 자주 산다.
6/6|有劲|yǒu jìn|힘이 있다;재미있다|他干活很有劲。|tā gàn huó hěn yǒu jìn|그는 힘차게 일한다.
6/6|有序|yǒu xù|질서 있다|请有序排队。|qǐng yǒu xù pái duì|질서 있게 줄을 서 주세요.
6/6|于|yú|~에;~에서|他生于北京。|tā shēng yú Běi jīng|그는 베이징에서 태어났다.
6/6|余额|yú é|잔액|我的账户余额不足。|wǒ de zhàng hù yú é bù zú|내 계좌 잔액이 부족하다.
6/6|与其|yǔ qí|~하기보다는|与其等他，不如自己做。|yǔ qí děng tā bù rú zì jǐ zuò|그를 기다리느니 직접 하는 게 낫다.
6/6|羽绒服|yǔ róng fú|다운 재킷;패딩|天冷了，穿羽绒服吧。|tiān lěng le chuān yǔ róng fú ba|날이 추워졌으니 패딩을 입어라.
6/6|浴室|yù shì|욕실|浴室在左边。|yù shì zài zuǒ bian|욕실은 왼쪽에 있다.
6/6|预定|yù dìng|예정하다;미리 정하다|会议预定明天举行。|huì yì yù dìng míng tiān jǔ xíng|회의는 내일 열릴 예정이다.
6/6|预料|yù liào|예상하다|结果和我预料的一样。|jié guǒ hé wǒ yù liào de yī yàng|결과는 내 예상과 같았다.
6/6|预期|yù qī|예상하다;기대하다|效果超过了预期。|xiào guǒ chāo guò le yù qī|효과가 예상을 넘었다.
6/6|欲望|yù wàng|욕망|他有很强的购买欲望。|tā yǒu hěn qiáng de gòu mǎi yù wàng|그는 구매 욕구가 강하다.
6/6|元素|yuán sù|원소;요소|设计中加入了中国元素。|shè jì zhōng jiā rù le Zhōng guó yuán sù|디자인에 중국적 요소를 넣었다.
6/6|元宵|yuán xiāo|정월 대보름;위안샤오(새알 음식)|元宵节要吃元宵。|yuán xiāo jié yào chī yuán xiāo|정월 대보름에는 위안샤오를 먹는다.
6/6|原本|yuán běn|원래;본래|我原本不想去。|wǒ yuán běn bù xiǎng qù|나는 원래 가고 싶지 않았다.
6/6|原材料|yuán cái liào|원자재|原材料价格上涨了。|yuán cái liào jià gé shàng zhǎng le|원자재 가격이 올랐다.
6/6|原理|yuán lǐ|원리|我不懂它的原理。|wǒ bù dǒng tā de yuán lǐ|나는 그 원리를 모른다.
6/6|原料|yuán liào|원료|面粉是做面包的原料。|miàn fěn shì zuò miàn bāo de yuán liào|밀가루는 빵의 원료이다.
6/6|原始|yuán shǐ|원시의;최초의|这是原始记录。|zhè shì yuán shǐ jì lù|이것은 원본 기록이다.
6/6|原先|yuán xiān|원래;이전|他原先是老师。|tā yuán xiān shì lǎo shī|그는 원래 교사였다.
6/6|圆满|yuán mǎn|원만하다;성공적이다|会议圆满结束。|huì yì yuán mǎn jié shù|회의는 성공적으로 끝났다.
6/6|源于|yuán yú|~에서 비롯되다|艺术源于生活。|yì shù yuán yú shēng huó|예술은 생활에서 비롯된다.
6/6|远程|yuǎn chéng|원거리의;원격의|我们开远程会议。|wǒ men kāi yuǎn chéng huì yì|우리는 원격 회의를 한다.
6/6|远方|yuǎn fāng|먼 곳|他望着远方。|tā wàng zhe yuǎn fāng|그는 먼 곳을 바라본다.
6/6|约束|yuē shù|구속하다;단속하다|法律约束人们的行为。|fǎ lǜ yuē shù rén men de xíng wéi|법률은 사람들의 행위를 규제한다.
6/6|月光|yuè guāng|달빛|月光很美。|yuè guāng hěn měi|달빛이 아름답다.
6/6|月球|yuè qiú|달|人类登上了月球。|rén lèi dēng shàng le yuè qiú|인류는 달에 올랐다.
6/6|乐器|yuè qì|악기|你会什么乐器？|nǐ huì shén me yuè qì|너는 무슨 악기를 다룰 줄 아니?
6/6|乐曲|yuè qǔ|악곡|这首乐曲很好听。|zhè shǒu yuè qǔ hěn hǎo tīng|이 곡은 듣기 좋다.
6/6|晕|yūn|어지럽다|我有点儿头晕。|wǒ yǒu diǎnr tóu yūn|나는 좀 어지럽다.
6/6|运送|yùn sòng|운송하다|卡车在运送货物。|kǎ chē zài yùn sòng huò wù|트럭이 화물을 운송하고 있다.
6/6|运行|yùn xíng|운행하다;작동하다|系统运行正常。|xì tǒng yùn xíng zhèng cháng|시스템이 정상 작동한다.
6/6|运营|yùn yíng|운영하다|地铁新线开始运营了。|dì tiě xīn xiàn kāi shǐ yùn yíng le|지하철 새 노선이 운영을 시작했다.
6/6|晕车|yùn chē|차멀미하다|我容易晕车。|wǒ róng yì yùn chē|나는 차멀미를 잘한다.
6/6|杂|zá|잡다하다;복잡하다|房间里东西很杂。|fáng jiān li dōng xi hěn zá|방 안 물건이 잡다하다.
6/6|灾|zāi|재해;재난|这个地方受了灾。|zhè ge dì fāng shòu le zāi|이 지역은 재해를 입었다.
6/6|灾害|zāi hài|재해|我们要预防自然灾害。|wǒ men yào yù fáng zì rán zāi hài|우리는 자연재해를 예방해야 한다.
6/6|灾难|zāi nàn|재난|战争是一场灾难。|zhàn zhēng shì yī cháng zāi nàn|전쟁은 재난이다.
6/6|灾区|zāi qū|재해 지역|志愿者去了灾区。|zhì yuàn zhě qù le zāi qū|자원봉사자가 재해 지역에 갔다.
6/6|再三|zài sān|여러 번;거듭|我再三提醒他。|wǒ zài sān tí xǐng tā|나는 그에게 거듭 일러 주었다.
6/6|再生|zài shēng|재생하다|这是再生纸。|zhè shì zài shēng zhǐ|이것은 재생지이다.
6/6|在意|zài yì|마음에 두다;신경 쓰다|别在意他的话。|bié zài yì tā de huà|그의 말을 신경 쓰지 마.
6/6|赞赏|zàn shǎng|칭찬하다;높이 평가하다|老师很赞赏他。|lǎo shī hěn zàn shǎng tā|선생님은 그를 높이 평가한다.
6/6|赞同|zàn tóng|찬성하다;동의하다|我赞同你的意见。|wǒ zàn tóng nǐ de yì jiàn|나는 네 의견에 동의한다.
6/6|遭到|zāo dào|(불행한 일을) 당하다|他的建议遭到反对。|tā de jiàn yì zāo dào fǎn duì|그의 제안은 반대에 부딪혔다.
6/6|遭受|zāo shòu|(손해를) 입다;당하다|农民遭受了很大损失。|nóng mín zāo shòu le hěn dà sǔn shī|농민이 큰 손실을 입었다.
6/6|遭遇|zāo yù|(불행을) 만나다;처지|他们遭遇了暴风雨。|tā men zāo yù le bào fēng yǔ|그들은 폭풍우를 만났다.
6/6|造型|zào xíng|조형;모양|这个建筑造型很特别。|zhè ge jiàn zhù zào xíng hěn tè bié|이 건물은 모양이 특별하다.
6/6|噪声|zào shēng|소음|机器的噪声很大。|jī qì de zào shēng hěn dà|기계 소음이 크다.
6/6|则|zé|~하면;반면에;규칙|南方很热，北方则很冷。|nán fāng hěn rè běi fāng zé hěn lěng|남방은 덥지만 북방은 춥다.
6/6|扎|zhā|찌르다|针扎了我的手。|zhēn zhā le wǒ de shǒu|바늘이 내 손을 찔렀다.
6/6|崭新|zhǎn xīn|아주 새롭다|他穿着一件崭新的衣服。|tā chuān zhe yī jiàn zhǎn xīn de yī fu|그는 새 옷을 입고 있다.
6/6|占比|zhàn bǐ|차지하는 비율|女生占比很高。|nǚ shēng zhàn bǐ hěn gāo|여학생 비율이 높다.
6/6|占据|zhàn jù|차지하다;점거하다|手机占据了他的时间。|shǒu jī zhàn jù le tā de shí jiān|휴대폰이 그의 시간을 차지했다.
6/6|占有|zhàn yǒu|점유하다;차지하다|农业占有重要地位。|nóng yè zhàn yǒu zhòng yào dì wèi|농업은 중요한 위치를 차지한다.
6/6|战斗|zhàn dòu|전투하다;싸우다;전투|战士们在战斗。|zhàn shì men zài zhàn dòu|전사들이 싸우고 있다.
6/6|战胜|zhàn shèng|이기다;극복하다|他战胜了困难。|tā zhàn shèng le kùn nan|그는 어려움을 이겨 냈다.
6/6|战争|zhàn zhēng|전쟁|人们反对战争。|rén men fǎn duì zhàn zhēng|사람들은 전쟁을 반대한다.
6/6|章|zhāng|장(章);도장|这本书有十章。|zhè běn shū yǒu shí zhāng|이 책은 10장으로 되어 있다.
6/6|长辈|zhǎng bèi|손윗사람;어른|我们要尊敬长辈。|wǒ men yào zūn jìng zhǎng bèi|우리는 어른을 공경해야 한다.
6/6|账单|zhàng dān|계산서;청구서|请把账单给我。|qǐng bǎ zhàng dān gěi wǒ|계산서를 주세요.
6/6|障碍|zhàng ài|장애;장애물|语言不是障碍。|yǔ yán bù shì zhàng ài|언어는 장애가 아니다.
6/6|招|zhāo|손짓하다;모집하다;수·계책|他向我招手。|tā xiàng wǒ zhāo shǒu|그는 나에게 손짓했다.
6/6|招待|zhāo dài|접대하다;대접하다|他热情地招待客人。|tā rè qíng de zhāo dài kè rén|그는 손님을 친절히 대접한다.
6/6|招生|zhāo shēng|학생을 모집하다|学校开始招生了。|xué xiào kāi shǐ zhāo shēng le|학교가 신입생 모집을 시작했다.
6/6|招收|zhāo shōu|(학생·직원을) 모집하다|公司招收新员工。|gōng sī zhāo shōu xīn yuán gōng|회사는 신입 사원을 모집한다.
6/6|招手|zhāo shǒu|손짓하다;손을 흔들다|她向我们招手。|tā xiàng wǒ men zhāo shǒu|그녀는 우리에게 손을 흔들었다.
6/6|照明|zhào míng|조명하다;조명|这里照明不好。|zhè li zhào míng bù hǎo|이곳은 조명이 좋지 않다.
6/6|折|zhé|접다;꺾다;할인|请把纸折一下。|qǐng bǎ zhǐ zhé yī xià|종이를 접어 주세요.
6/6|针|zhēn|바늘;주사|医生给他打了一针。|yī shēng gěi tā dǎ le yī zhēn|의사가 그에게 주사를 놓았다.
6/6|珍珠|zhēn zhū|진주|她戴着一条珍珠项链。|tā dài zhe yī tiáo zhēn zhū xiàng liàn|그녀는 진주 목걸이를 하고 있다.
6/6|真相|zhēn xiàng|진상;진실|我们想知道真相。|wǒ men xiǎng zhī dào zhēn xiàng|우리는 진실을 알고 싶다.
6/6|枕头|zhěn tou|베개|这个枕头很软。|zhè ge zhěn tou hěn ruǎn|이 베개는 푹신하다.
6/6|阵雨|zhèn yǔ|소나기|下午有阵雨。|xià wǔ yǒu zhèn yǔ|오후에 소나기가 온다.
6/6|镇|zhèn|(행정 단위) 진;읍|他住在一个小镇。|tā zhù zài yī ge xiǎo zhèn|그는 작은 읍에 산다.
6/6|争吵|zhēng chǎo|말다툼하다|他们又争吵起来了。|tā men yòu zhēng chǎo qǐ lai le|그들은 또 말다툼을 시작했다.
6/6|争夺|zhēng duó|쟁탈하다;다투다|两队争夺冠军。|liǎng duì zhēng duó guàn jūn|두 팀이 우승을 다툰다.
6/6|争论|zhēng lùn|논쟁하다|大家争论得很激烈。|dà jiā zhēng lùn de hěn jī liè|모두가 격렬하게 논쟁한다.
6/6|争议|zhēng yì|논란;쟁의|这个问题有争议。|zhè ge wèn tí yǒu zhēng yì|이 문제는 논란이 있다.
6/6|征求|zhēng qiú|(의견을) 구하다|我想征求你的意见。|wǒ xiǎng zhēng qiú nǐ de yì jiàn|네 의견을 구하고 싶다.
6/6|睁|zhēng|눈을 뜨다|他睁开了眼睛。|tā zhēng kāi le yǎn jing|그는 눈을 떴다.
6/6|正规|zhèng guī|정규의;정식의|请去正规医院看病。|qǐng qù zhèng guī yī yuàn kàn bìng|정식 병원에 가서 진료받으세요.
6/6|正面|zhèng miàn|정면;앞면;긍정적인|硬币正面朝上。|yìng bì zhèng miàn cháo shàng|동전이 앞면으로 놓여 있다.
6/6|正义|zhèng yì|정의;정의롭다|他为正义而战。|tā wèi zhèng yì ér zhàn|그는 정의를 위해 싸운다.
6/6|证实|zhèng shí|실증하다;확인하다|消息得到了证实。|xiāo xi dé dào le zhèng shí|소식은 사실로 확인되었다.
6/6|政策|zhèng cè|정책|国家出台了新政策。|guó jiā chū tái le xīn zhèng cè|국가가 새 정책을 내놓았다.
6/6|症状|zhèng zhuàng|증상|感冒的症状很明显。|gǎn mào de zhèng zhuàng hěn míng xiǎn|감기 증상이 뚜렷하다.
6/6|之所以|zhī suǒ yǐ|~한 까닭은|他之所以成功，是因为努力。|tā zhī suǒ yǐ chéng gōng shì yīn wèi nǔ lì|그가 성공한 까닭은 노력했기 때문이다.
6/6|支出|zhī chū|지출하다;지출|这个月支出很多。|zhè ge yuè zhī chū hěn duō|이번 달은 지출이 많다.
6/6|枝|zhī|나뭇가지|树枝上有一只鸟。|shù zhī shang yǒu yī zhī niǎo|나뭇가지에 새 한 마리가 있다.
6/6|脂肪|zhī fáng|지방|这种食物脂肪很多。|zhè zhǒng shí wù zhī fáng hěn duō|이 음식은 지방이 많다.
6/6|侄子|zhí zi|조카(형제의 아들)|我侄子五岁了。|wǒ zhí zi wǔ suì le|내 조카는 다섯 살이 되었다.
6/6|值班|zhí bān|당직을 서다|今晚我值班。|jīn wǎn wǒ zhí bān|오늘 밤은 내가 당직이다.
6/6|职位|zhí wèi|직위|他申请了经理职位。|tā shēn qǐng le jīng lǐ zhí wèi|그는 매니저 자리에 지원했다.
6/6|职务|zhí wù|직무|他担任什么职务？|tā dān rèn shén me zhí wù|그는 어떤 직무를 맡고 있나요?
6/6|职员|zhí yuán|직원|她是银行职员。|tā shì yín háng zhí yuán|그녀는 은행 직원이다.
6/6|职责|zhí zé|직무상 책임;책무|保护病人是医生的职责。|bǎo hù bìng rén shì yī shēng de zhí zé|환자를 보호하는 것은 의사의 책무이다.
6/6|只得|zhǐ dé|할 수 없이|没车了，只得走回去。|méi chē le zhǐ dé zǒu huí qu|차가 끊겨 할 수 없이 걸어 돌아간다.
6/6|只顾|zhǐ gù|오로지 ~만 하다|他只顾看手机。|tā zhǐ gù kàn shǒu jī|그는 휴대폰 보는 데만 정신이 팔려 있다.
6/6|指定|zhǐ dìng|지정하다|请在指定地点停车。|qǐng zài zhǐ dìng dì diǎn tíng chē|지정된 장소에 주차하세요.
6/6|指挥|zhǐ huī|지휘하다|警察在指挥交通。|jǐng chá zài zhǐ huī jiāo tōng|경찰이 교통정리를 하고 있다.
6/6|指示|zhǐ shì|지시하다;지시|我们按照指示做。|wǒ men àn zhào zhǐ shì zuò|우리는 지시대로 한다.
6/6|指责|zhǐ zé|질책하다;비난하다|不要随便指责别人。|bù yào suí biàn zhǐ zé bié ren|함부로 남을 비난하지 마라.
6/6|至关重要|zhì guān zhòng yào|지극히 중요하다|睡眠对健康至关重要。|shuì mián duì jiàn kāng zhì guān zhòng yào|수면은 건강에 매우 중요하다.
6/6|至于|zhì yú|~에 관해서는|至于价格，以后再说。|zhì yú jià gé yǐ hòu zài shuō|가격에 관해서는 나중에 이야기하자.
6/6|制|zhì|만들다;제도|这是中国制造的。|zhè shì Zhōng guó zhì zào de|이것은 중국에서 만든 것이다.
6/6|制品|zhì pǐn|제품|我不能吃奶制品。|wǒ bù néng chī nǎi zhì pǐn|나는 유제품을 먹지 못한다.
6/6|质疑|zhì yí|의문을 제기하다|有人质疑这个结果。|yǒu rén zhì yí zhè ge jié guǒ|어떤 사람은 이 결과에 의문을 제기한다.
6/6|治理|zhì lǐ|다스리다;정비하다|政府在治理污染。|zhèng fǔ zài zhì lǐ wū rǎn|정부가 오염을 다스리고 있다.
6/6|秩序|zhì xù|질서|请遵守秩序。|qǐng zūn shǒu zhì xù|질서를 지켜 주세요.
6/6|智力|zhì lì|지능|这个游戏能开发智力。|zhè ge yóu xì néng kāi fā zhì lì|이 게임은 지능을 계발할 수 있다.
6/6|中等|zhōng děng|중등의;중간의|他个子中等。|tā gè zi zhōng děng|그는 키가 중간이다.
6/6|中断|zhōng duàn|중단하다|比赛因下雨中断了。|bǐ sài yīn xià yǔ zhōng duàn le|경기가 비로 중단되었다.
6/6|中旬|zhōng xún|중순|我五月中旬回国。|wǒ wǔ yuè zhōng xún huí guó|나는 5월 중순에 귀국한다.
6/6|终点|zhōng diǎn|종점;결승점|我们到终点了。|wǒ men dào zhōng diǎn le|우리는 종점에 도착했다.
6/6|终身|zhōng shēn|평생|我们提倡终身学习。|wǒ men tí chàng zhōng shēn xué xí|우리는 평생 학습을 장려한다.
6/6|钟头|zhōng tóu|시간|我等了两个钟头。|wǒ děng le liǎng ge zhōng tóu|나는 두 시간을 기다렸다.
6/6|肿|zhǒng|붓다|我的脚肿了。|wǒ de jiǎo zhǒng le|내 발이 부었다.
6/6|中毒|zhòng dú|중독되다|他食物中毒了。|tā shí wù zhòng dú le|그는 식중독에 걸렸다.
6/6|中奖|zhòng jiǎng|당첨되다|我买彩票中奖了。|wǒ mǎi cǎi piào zhòng jiǎng le|나는 복권에 당첨되었다.
6/6|中暑|zhòng shǔ|더위를 먹다|天太热，小心中暑。|tiān tài rè xiǎo xīn zhòng shǔ|날이 너무 더우니 더위 먹지 않게 조심해.
6/6|众人|zhòng rén|여러 사람|众人都笑了。|zhòng rén dōu xiào le|모두가 웃었다.
6/6|众所周知|zhòng suǒ zhōu zhī|모두가 알다시피|众所周知，地球是圆的。|zhòng suǒ zhōu zhī dì qiú shì yuán de|모두 알다시피 지구는 둥글다.
6/6|种地|zhòng dì|농사를 짓다|他在农村种地。|tā zài nóng cūn zhòng dì|그는 농촌에서 농사를 짓는다.
6/6|重心|zhòng xīn|무게 중심;핵심|工作重心是质量。|gōng zuò zhòng xīn shì zhì liàng|업무의 중심은 품질이다.
6/6|州|zhōu|주(州)|他住在加州。|tā zhù zài jiā zhōu|그는 캘리포니아주에 산다.
6/6|周边|zhōu biān|주변|学校周边有很多饭馆。|xué xiào zhōu biān yǒu hěn duō fàn guǎn|학교 주변에 식당이 많다.
6/6|周到|zhōu dào|빈틈없다;세심하다|服务很周到。|fú wù hěn zhōu dào|서비스가 세심하다.
6/6|周期|zhōu qī|주기|生产周期是一个月。|shēng chǎn zhōu qī shì yī ge yuè|생산 주기는 한 달이다.
6/6|粥|zhōu|죽|我早上喝粥。|wǒ zǎo shang hē zhōu|나는 아침에 죽을 먹는다.
6/6|珠宝|zhū bǎo|보석|她开了一家珠宝店。|tā kāi le yī jiā zhū bǎo diàn|그녀는 보석 가게를 열었다.
6/6|株|zhū|그루|院子里有一株梅花。|yuàn zi li yǒu yī zhū méi huā|마당에 매화 한 그루가 있다.
6/6|诸多|zhū duō|수많은|这样做有诸多好处。|zhè yàng zuò yǒu zhū duō hǎo chu|이렇게 하면 좋은 점이 많다.
6/6|主办|zhǔ bàn|주최하다|这次比赛由学校主办。|zhè cì bǐ sài yóu xué xiào zhǔ bàn|이번 대회는 학교가 주최한다.
6/6|主播|zhǔ bō|(방송) 진행자;크리에이터|她是一名新闻主播。|tā shì yī míng xīn wén zhǔ bō|그녀는 뉴스 앵커이다.
6/6|主导|zhǔ dǎo|주도하다;주도적인|市场起主导作用。|shì chǎng qǐ zhǔ dǎo zuò yòng|시장이 주도적인 역할을 한다.
6/6|主管|zhǔ guǎn|주관하다;책임자|他是我们部门的主管。|tā shì wǒ men bù mén de zhǔ guǎn|그는 우리 부서의 책임자이다.
6/6|主角|zhǔ jué|주인공;주역|她是这部电影的主角。|tā shì zhè bù diàn yǐng de zhǔ jué|그녀는 이 영화의 주인공이다.
6/6|主流|zhǔ liú|주류|网上支付成了主流。|wǎng shang zhī fù chéng le zhǔ liú|온라인 결제가 주류가 되었다.
6/6|主演|zhǔ yǎn|주연하다;주연 배우|这部电影由他主演。|zhè bù diàn yǐng yóu tā zhǔ yǎn|이 영화는 그가 주연한다.
6/6|主张|zhǔ zhāng|주장하다;주장|他主张马上行动。|tā zhǔ zhāng mǎ shàng xíng dòng|그는 즉시 행동하자고 주장한다.
6/6|助理|zhù lǐ|보조;비서|他是经理助理。|tā shì jīng lǐ zhù lǐ|그는 매니저 보조이다.
6/6|助手|zhù shǒu|조수|我需要一个助手。|wǒ xū yào yī ge zhù shǒu|나는 조수가 한 명 필요하다.
6/6|住宅|zhù zhái|주택|这一带是住宅区。|zhè yī dài shì zhù zhái qū|이 일대는 주택가다.
6/6|祝福|zhù fú|축복하다;축복|谢谢你的祝福。|xiè xie nǐ de zhù fú|축복해 주셔서 감사합니다.
6/6|祝愿|zhù yuàn|축원하다|祝愿大家身体健康。|zhù yuàn dà jiā shēn tǐ jiàn kāng|모두 건강하시기를 바랍니다.
6/6|著作|zhù zuò|저서;저작|这位教授有很多著作。|zhè wèi jiào shòu yǒu hěn duō zhù zuò|이 교수는 저서가 많다.
6/6|专科|zhuān kē|전문 분야;전문대|这是一家专科医院。|zhè shì yī jiā zhuān kē yī yuàn|이곳은 전문 병원이다.
6/6|专利|zhuān lì|특허|他申请了专利。|tā shēn qǐng le zhuān lì|그는 특허를 신청했다.
6/6|专题|zhuān tí|특정 주제;특집|电视台做了一期专题节目。|diàn shì tái zuò le yī qī zhuān tí jié mù|방송국이 특집 프로그램을 만들었다.
6/6|专用|zhuān yòng|전용의|这是员工专用电梯。|zhè shì yuán gōng zhuān yòng diàn tī|이것은 직원 전용 엘리베이터이다.
6/6|专注|zhuān zhù|집중하다;전념하다|他专注地看书。|tā zhuān zhù de kàn shū|그는 집중해서 책을 본다.
6/6|转换|zhuǎn huàn|전환하다|她很快转换了角色。|tā hěn kuài zhuǎn huàn le jué sè|그녀는 빠르게 역할을 전환했다.
6/6|转交|zhuǎn jiāo|전해 주다|请把这封信转交给他。|qǐng bǎ zhè fēng xìn zhuǎn jiāo gěi tā|이 편지를 그에게 전해 주세요.
6/6|转让|zhuǎn ràng|양도하다|这家店要转让。|zhè jiā diàn yào zhuǎn ràng|이 가게는 양도할 예정이다.
6/6|转身|zhuǎn shēn|몸을 돌리다|他转身走了。|tā zhuǎn shēn zǒu le|그는 돌아서서 가 버렸다.
6/6|转移|zhuǎn yí|옮기다;이동시키다|他想转移话题。|tā xiǎng zhuǎn yí huà tí|그는 화제를 돌리려 한다.
6/6|转动|zhuàn dòng|돌다;회전하다|风车在转动。|fēng chē zài zhuàn dòng|풍차가 돌고 있다.
6/6|庄稼|zhuāng jia|농작물|今年庄稼长得很好。|jīn nián zhuāng jia zhǎng de hěn hǎo|올해는 농작물이 잘 자랐다.
6/6|装备|zhuāng bèi|장비;갖추다|登山装备很重要。|dēng shān zhuāng bèi hěn zhòng yào|등산 장비는 중요하다.
6/6|追究|zhuī jiū|추궁하다|公司要追究他的责任。|gōng sī yào zhuī jiū tā de zé rèn|회사는 그의 책임을 추궁하려 한다.
6/6|捉|zhuō|잡다;붙잡다|猫会捉老鼠。|māo huì zhuō lǎo shǔ|고양이는 쥐를 잡는다.
6/6|资本|zī běn|자본|开公司需要资本。|kāi gōng sī xū yào zī běn|회사를 차리려면 자본이 필요하다.
6/6|资产|zī chǎn|자산|公司的资产很多。|gōng sī de zī chǎn hěn duō|회사의 자산이 많다.
6/6|自豪|zì háo|자랑스럽다|我为你感到自豪。|wǒ wèi nǐ gǎn dào zì háo|나는 네가 자랑스럽다.
6/6|自来水|zì lái shuǐ|수돗물|自来水不能直接喝。|zì lái shuǐ bù néng zhí jiē hē|수돗물은 바로 마시면 안 된다.
6/6|自律|zì lǜ|자기 관리를 하다;자율|他是一个很自律的人。|tā shì yī ge hěn zì lǜ de rén|그는 자기 관리를 잘하는 사람이다.
6/6|自我|zì wǒ|자기 자신;스스로|请做一下自我介绍。|qǐng zuò yī xià zì wǒ jiè shào|자기소개를 해 주세요.
6/6|自言自语|zì yán zì yǔ|혼잣말하다|他常常自言自语。|tā cháng cháng zì yán zì yǔ|그는 자주 혼잣말을 한다.
6/6|自愿|zì yuàn|자원하다;자발적으로|她自愿参加活动。|tā zì yuàn cān jiā huó dòng|그녀는 자발적으로 행사에 참여한다.
6/6|自助|zì zhù|셀프서비스의|我们去吃自助餐吧。|wǒ men qù chī zì zhù cān ba|우리 뷔페 먹으러 가자.
6/6|字幕|zì mù|자막|这部电影有中文字幕。|zhè bù diàn yǐng yǒu Zhōng wén zì mù|이 영화는 중국어 자막이 있다.
6/6|棕色|zōng sè|갈색|她的头发是棕色的。|tā de tóu fa shì zōng sè de|그녀의 머리카락은 갈색이다.
6/6|总裁|zǒng cái|(기업의) 총재;회장|他是公司总裁。|tā shì gōng sī zǒng cái|그는 회사 회장이다.
6/6|总计|zǒng jì|총계;합계하다|费用总计一百元。|fèi yòng zǒng jì yī bǎi yuán|비용은 합계 100위안이다.
6/6|总理|zǒng lǐ|총리|总理出席了会议。|zǒng lǐ chū xí le huì yì|총리가 회의에 참석했다.
6/6|总算|zǒng suàn|마침내;겨우|你总算来了。|nǐ zǒng suàn lái le|너 드디어 왔구나.
6/6|粽子|zòng zi|쭝쯔(댓잎에 싼 찹쌀 음식)|端午节吃粽子。|Duān wǔ jié chī zòng zi|단오절에는 쭝쯔를 먹는다.
6/6|走廊|zǒu láng|복도|他在走廊里等我。|tā zài zǒu láng li děng wǒ|그는 복도에서 나를 기다린다.
6/6|足|zú|충분하다;발|他的信心很足。|tā de xìn xīn hěn zú|그는 자신감이 넘친다.
6/6|足以|zú yǐ|충분히 ~할 수 있다|这些证据足以说明问题。|zhè xiē zhèng jù zú yǐ shuō míng wèn tí|이 증거들은 문제를 설명하기에 충분하다.
6/6|阻碍|zǔ ài|방해하다;장애|不要阻碍交通。|bù yào zǔ ài jiāo tōng|교통을 방해하지 마라.
6/6|阻挡|zǔ dǎng|가로막다;저지하다|大树阻挡了我们的视线。|dà shù zǔ dǎng le wǒ men de shì xiàn|큰 나무가 우리 시야를 가렸다.
6/6|祖国|zǔ guó|조국|他很爱祖国。|tā hěn ài zǔ guó|그는 조국을 사랑한다.
6/6|祖先|zǔ xiān|선조;조상|这是我们祖先的智慧。|zhè shì wǒ men zǔ xiān de zhì huì|이것은 우리 조상의 지혜이다.
6/6|钻|zuān|뚫다;파고들다|他在木板上钻了个洞。|tā zài mù bǎn shang zuān le ge dòng|그는 널빤지에 구멍을 뚫었다.
6/6|罪|zuì|죄|他承认自己有罪。|tā chéng rèn zì jǐ yǒu zuì|그는 자신의 죄를 인정했다.
6/6|爆|bào|터지다;폭발하다|气球突然爆了。|qì qiú tū rán bào le|풍선이 갑자기 터졌어요.
6/6|捕|bǔ|잡다, 붙잡다|猫正在捕老鼠。|māo zhèng zài bǔ lǎo shǔ|고양이가 쥐를 잡고 있어요.
6/6|不已|bù yǐ|~해 마지않다;그치지 않다|听到这个消息，她激动不已。|tīng dào zhè ge xiāo xi tā jī dòng bù yǐ|이 소식을 듣고 그녀는 감격해 마지않았어요.
6/6|盛|chéng|(그릇에) 담다;(shèng) 성대하다|我给你盛一碗饭。|wǒ gěi nǐ chéng yī wǎn fàn|밥 한 그릇 퍼 줄게.
6/6|醋|cù|식초|吃饺子要放点儿醋。|chī jiǎo zi yào fàng diǎnr cù|만두를 먹을 때는 식초를 좀 곁들여야 해요.
6/6|大伙儿|dà huǒr|모두들, 여러 사람|大伙儿都同意这个办法。|dà huǒr dōu tóng yì zhè ge bàn fǎ|다들 이 방법에 동의해요.
6/6|大使|dà shǐ|대사 (외교관)|他当过中国大使。|tā dāng guo Zhōng guó dà shǐ|그는 중국 대사를 지냈어요.
6/6|大洋洲|dà yáng zhōu|오세아니아|新西兰在大洋洲。|Xīn xī lán zài dà yáng zhōu|뉴질랜드는 오세아니아에 있어요.
6/6|点燃|diǎn rán|불을 붙이다, 점화하다|他点燃了一堆火。|tā diǎn rán le yī duī huǒ|그는 모닥불을 피웠어요.
6/6|吊|diào|매달다, 걸다|树上吊着一个红灯笼。|shù shang diào zhe yī ge hóng dēng long|나무에 붉은 등롱이 하나 매달려 있어요.
6/6|毒|dú|독;독하다|这种植物有毒。|zhè zhǒng zhí wù yǒu dú|이 식물은 독이 있어요.
6/6|骨头|gǔ tou|뼈|小狗喜欢吃骨头。|xiǎo gǒu xǐ huan chī gǔ tou|강아지는 뼈다귀를 좋아해요.
6/6|火柴|huǒ chái|성냥|他划了一根火柴。|tā huá le yī gēn huǒ chái|그는 성냥 한 개비를 그었어요.
6/6|酱|jiàng|장, 걸쭉한 소스;잼|面包上放点儿果酱。|miàn bāo shang fàng diǎnr guǒ jiàng|빵에 잼을 좀 바르세요.
6/6|胶水|jiāo shuǐ|풀, 접착제|用胶水把照片贴上。|yòng jiāo shuǐ bǎ zhào piàn tiē shang|풀로 사진을 붙이세요.
6/6|牢|láo|단단하다, 확고하다;감옥|这个钉子钉得很牢。|zhè ge dīng zi dìng de hěn láo|이 못은 단단히 박혀 있어요.
6/6|露|lòu|드러내다;드러나다|他露出了满意的笑容。|tā lòu chū le mǎn yì de xiào róng|그는 만족스러운 미소를 지었어요.
6/6|埋|mái|묻다, 파묻다|大雪把路埋住了。|dà xuě bǎ lù mái zhù le|폭설이 길을 뒤덮었어요.
6/6|模特儿|mó tèr|모델|她是一名时装模特儿。|tā shì yī míng shí zhuāng mó tèr|그녀는 패션모델이에요.
6/6|默默|mò mò|묵묵히, 말없이|他默默地帮助别人。|tā mò mò de bāng zhù bié ren|그는 묵묵히 남을 도와요.
6/6|脑袋|nǎo dai|머리, 머리통|他的脑袋撞到了门。|tā de nǎo dai zhuàng dào le mén|그는 머리를 문에 부딪혔어요.
6/6|陪同|péi tóng|수행하다, 동행해 안내하다|经理陪同客人参观工厂。|jīng lǐ péi tóng kè rén cān guān gōng chǎng|매니저가 손님을 모시고 공장을 견학했어요.
6/6|喷|pēn|뿜다;뿌리다|她往身上喷了点儿香水。|tā wǎng shēn shang pēn le diǎnr xiāng shuǐ|그녀는 몸에 향수를 좀 뿌렸어요.
6/6|散发|sàn fā|(냄새·빛 등을) 풍기다, 발산하다;나눠 주다|花儿散发着香味。|huār sàn fā zhe xiāng wèi|꽃이 향기를 풍기고 있어요.
6/6|剩余|shèng yú|남다;남은 것, 잉여|剩余的钱还给你。|shèng yú de qián huán gěi nǐ|남은 돈은 돌려줄게.
6/6|率先|shuài xiān|앞장서서, 가장 먼저|他率先完成了任务。|tā shuài xiān wán chéng le rèn wu|그는 가장 먼저 임무를 마쳤어요.
6/6|瞬间|shùn jiān|순간, 눈 깜짝할 사이|那一瞬间我什么都忘了。|nà yī shùn jiān wǒ shén me dōu wàng le|그 순간 나는 모든 것을 잊었어요.
6/6|探索|tàn suǒ|탐색하다, 탐구하다|科学家不断探索太空。|kē xué jiā bù duàn tàn suǒ tài kōng|과학자들은 끊임없이 우주를 탐사해요.
6/6|提示|tí shì|힌트를 주다, 일러 주다;알림|请按照屏幕提示操作。|qǐng àn zhào píng mù tí shì cāo zuò|화면의 안내에 따라 조작하세요.
6/6|天下|tiān xià|천하, 온 세상|天下没有免费的午餐。|tiān xià méi yǒu miǎn fèi de wǔ cān|세상에 공짜 점심은 없어요.
6/6|田|tián|밭, 논|农民在田里干活儿。|nóng mín zài tián li gàn huór|농부가 밭에서 일해요.
6/6|偷偷|tōu tōu|몰래, 살짝|他偷偷地看了我一眼。|tā tōu tōu de kàn le wǒ yī yǎn|그는 몰래 나를 한 번 쳐다봤어요.
6/6|挖|wā|파다, 캐다|他们在地上挖了一个洞。|tā men zài dì shang wā le yī ge dòng|그들은 땅에 구덩이를 하나 팠어요.
6/6|万物|wàn wù|만물|春天到了，万物都活了。|chūn tiān dào le wàn wù dōu huó le|봄이 오자 만물이 살아났어요.
6/6|网|wǎng|그물, 망;인터넷|他们正在河边撒网。|tā men zhèng zài hé biān sā wǎng|그들은 강가에서 그물을 던지고 있어요.
6/6|仪式|yí shì|의식, 식(式)|开幕仪式九点开始。|kāi mù yí shì jiǔ diǎn kāi shǐ|개막식은 9시에 시작해요.
6/6|园林|yuán lín|원림, 정원|这座古代园林非常有名。|zhè zuò gǔ dài yuán lín fēi cháng yǒu míng|이 옛 정원은 아주 유명해요.
6/6|粘|zhān|(끈끈한 것이) 달라붙다;붙이다|糖粘在纸上了。|táng zhān zài zhǐ shang le|사탕이 종이에 달라붙었어요.
6/6|粘贴|zhān tiē|붙이다;붙여넣기 하다|复制以后再粘贴。|fù zhì yǐ hòu zài zhān tiē|복사한 다음 붙여넣으세요.
6/6|支撑|zhī chēng|받치다, 지탱하다|这几根木头支撑着屋顶。|zhè jǐ gēn mù tou zhī chēng zhe wū dǐng|이 목재 몇 개가 지붕을 받치고 있어요.
6/6|中央|zhōng yāng|중앙, 한가운데|广场中央有一座塔。|guǎng chǎng zhōng yāng yǒu yī zuò tǎ|광장 한가운데에 탑이 하나 있어요.
6/6|砖|zhuān|벽돌|这面墙是用红砖做的。|zhè miàn qiáng shì yòng hóng zhuān zuò de|이 벽은 붉은 벽돌로 만들었어요.
6/6|自杀|zì shā|자살하다|社会应该关心、预防自杀问题。|shè huì yīng gāi guān xīn yù fáng zì shā wèn tí|사회는 자살 문제에 관심을 갖고 예방해야 해요.
`]),oe=ae([`
1/1|你好|nǐ hǎo|안녕하세요;안녕|你好！我是学生。|nǐ hǎo wǒ shì xué sheng|안녕하세요! 저는 학생이에요.
1/1|我|wǒ|나, 저|我是学生。|wǒ shì xué sheng|저는 학생이에요.
1/1|你|nǐ|너, 당신|你是学生吗？|nǐ shì xué sheng ma|당신은 학생인가요?
1/1|您|nín|당신 (높임말)|老师，您喝茶吗？|lǎo shī nín hē chá ma|선생님, 차 드시겠어요?
1/1|好|hǎo|좋다;잘|今天天气很好。|jīn tiān tiān qì hěn hǎo|오늘 날씨가 좋아요.
1/1|对|duì|맞다, 옳다;~에게|对，我是韩国人。|duì wǒ shì Hán guó rén|맞아요, 저는 한국 사람이에요.
1/1|人|rén|사람|他是中国人。|tā shì Zhōng guó rén|그는 중국 사람이에요.
1/1|是|shì|~이다;네, 맞다|她是老师。|tā shì lǎo shī|그녀는 선생님이에요.
1/1|他|tā|그, 그 사람(남자)|他是我爸爸。|tā shì wǒ bà ba|그는 우리 아빠예요.
1/1|她|tā|그녀, 그 사람(여자)|她是我妈妈。|tā shì wǒ mā ma|그녀는 우리 엄마예요.
1/1|它|tā|그것 (동물·사물)|我家有一只猫，它很小。|wǒ jiā yǒu yī zhī māo tā hěn xiǎo|우리 집에 고양이가 한 마리 있는데, 작아요.
1/1|不|bù|아니다, 안 ~하다|我不喝茶。|wǒ bù hē chá|저는 차를 안 마셔요.
1/1|不要|bù yào|~하지 마세요;원하지 않다|不要喝这个水。|bù yào hē zhè ge shuǐ|이 물은 마시지 마세요.
1/1|吗|ma|~입니까? (물음을 만드는 말)|你好吗？|nǐ hǎo ma|잘 지내세요?
1/1|很|hěn|아주, 매우|我很高兴。|wǒ hěn gāo xìng|저는 기뻐요.
1/1|也|yě|~도, 또한|我也喜欢猫。|wǒ yě xǐ huan māo|저도 고양이를 좋아해요.
1/1|非常|fēi cháng|매우, 대단히|这个菜非常好吃。|zhè ge cài fēi cháng hǎo chī|이 요리는 아주 맛있어요.
1/1|真|zhēn|정말;진짜의|你的衣服真漂亮！|nǐ de yī fu zhēn piào liang|옷이 정말 예뻐요!
1/1|谢谢|xiè xie|고맙습니다;감사하다|谢谢你！|xiè xie nǐ|고마워요!
1/1|不客气|bù kè qi|천만에요;별말씀을요|谢谢你！不客气。|xiè xie nǐ bù kè qi|고마워요! 별말씀을요.
1/1|再见|zài jiàn|안녕히 가세요, 또 만나요|老师，再见！|lǎo shī zài jiàn|선생님, 안녕히 계세요!
1/1|对不起|duì bu qǐ|미안합니다|对不起，我不会说汉语。|duì bu qǐ wǒ bù huì shuō Hàn yǔ|미안해요, 저는 중국어를 못해요.
1/1|没关系|méi guān xi|괜찮아요;상관없어요|对不起！没关系。|duì bu qǐ méi guān xi|미안해요! 괜찮아요.
1/1|一|yī|하나, 1|我有一个苹果。|wǒ yǒu yī ge píng guǒ|저는 사과가 한 개 있어요.
1/1|二|èr|둘, 2|今天二月二号。|jīn tiān èr yuè èr hào|오늘은 2월 2일이에요.
1/1|三|sān|셋, 3|我买三本书。|wǒ mǎi sān běn shū|저는 책 세 권을 사요.
1/1|四|sì|넷, 4|我家有四个人。|wǒ jiā yǒu sì ge rén|우리 집은 네 식구예요.
1/1|五|wǔ|다섯, 5|现在五点。|xiàn zài wǔ diǎn|지금 다섯 시예요.
1/1|六|liù|여섯, 6|今天星期六。|jīn tiān xīng qī liù|오늘은 토요일이에요.
1/1|七|qī|일곱, 7|她女儿七岁。|tā nǚ ér qī suì|그녀의 딸은 일곱 살이에요.
1/1|八|bā|여덟, 8|我八点去学校。|wǒ bā diǎn qù xué xiào|저는 여덟 시에 학교에 가요.
1/1|九|jiǔ|아홉, 9|现在九点十分。|xiàn zài jiǔ diǎn shí fēn|지금 아홉 시 십 분이에요.
1/1|十|shí|열, 10|苹果十块钱。|píng guǒ shí kuài qián|사과는 10위안이에요.
1/1|半|bàn|반, 절반|现在七点半。|xiàn zài qī diǎn bàn|지금 일곱 시 반이에요.
1/1|一半|yī bàn|절반|我吃了一半。|wǒ chī le yī bàn|저는 절반을 먹었어요.
1/1|第|dì|제~, ~번째|今天我们学第一课。|jīn tiān wǒ men xué dì yī kè|오늘 우리는 제1과를 배워요.
1/1|零|líng|영, 0|现在八点零五分。|xiàn zài bā diǎn líng wǔ fēn|지금 여덟 시 오 분이에요.
1/1|大|dà|크다;나이가 많다|我们学校很大。|wǒ men xué xiào hěn dà|우리 학교는 커요.
1/1|小|xiǎo|작다;어리다|这个杯子很小。|zhè ge bēi zi hěn xiǎo|이 컵은 작아요.
1/1|新|xīn|새롭다|这是我的新手机。|zhè shì wǒ de xīn shǒu jī|이것은 제 새 휴대폰이에요.
1/1|的|de|~의 (소유를 나타냄);~한 (뒤의 명사를 꾸밈)|这是我的书。|zhè shì wǒ de shū|이건 제 책이에요.
1/1|这|zhè|이, 이것|这是什么？|zhè shì shén me|이것은 뭐예요?
1/1|这些|zhè xiē|이것들, 이 ~들|这些都是我的书。|zhè xiē dōu shì wǒ de shū|이것들은 모두 제 책이에요.
1/1|那|nà|저, 저것;그, 그것|那是我的手机。|nà shì wǒ de shǒu jī|저건 제 휴대폰이에요.
1/1|那些|nà xiē|저것들, 저 ~들|那些东西很贵。|nà xiē dōng xi hěn guì|저 물건들은 비싸요.
1/1|这个|zhè ge|이것;이 (~)|我要这个。|wǒ yào zhè ge|이걸로 주세요.
1/1|那个|nà ge|저것, 그것;저 (~)|那个多少钱？|nà ge duō shao qián|저건 얼마예요?
1/1|有|yǒu|있다, 가지고 있다|我有一个女儿。|wǒ yǒu yī ge nǚ ér|저는 딸이 한 명 있어요.
1/1|没有|méi yǒu|없다;~하지 않았다|我没有钱。|wǒ méi yǒu qián|저는 돈이 없어요.
1/1|个|gè|개, 명 (세는 말)|我买五个苹果。|wǒ mǎi wǔ ge píng guǒ|저는 사과 다섯 개를 사요.
1/1|只|zhī|마리 (동물을 세는 말);짝, 쪽|他家有三只狗。|tā jiā yǒu sān zhī gǒu|그 집에는 개가 세 마리 있어요.
1/1|件|jiàn|벌, 건 (옷·일을 세는 말)|我买了一件衣服。|wǒ mǎi le yī jiàn yī fu|저는 옷을 한 벌 샀어요.
1/1|口|kǒu|입;식구를 세는 말|我家有三口人。|wǒ jiā yǒu sān kǒu rén|우리 집은 세 식구예요.
1/1|水|shuǐ|물|我想喝水。|wǒ xiǎng hē shuǐ|물을 마시고 싶어요.
1/1|吃|chī|먹다|你想吃什么？|nǐ xiǎng chī shén me|뭐 먹고 싶어요?
1/1|喝|hē|마시다|你喝茶吗？|nǐ hē chá ma|차 마실래요?
1/1|茶|chá|차 (마시는 차)|妈妈喜欢喝茶。|mā ma xǐ huan hē chá|엄마는 차 마시는 것을 좋아해요.
1/1|菜|cài|요리, 반찬;채소|我喜欢吃中国菜。|wǒ xǐ huan chī Zhōng guó cài|저는 중국 요리를 좋아해요.
1/1|饭|fàn|밥;식사|你吃饭了吗？|nǐ chī fàn le ma|밥 먹었어요?
1/1|米饭|mǐ fàn|쌀밥|我要一碗米饭。|wǒ yào yī wǎn mǐ fàn|쌀밥 한 공기 주세요.
1/1|面包|miàn bāo|빵|我早上吃面包。|wǒ zǎo shang chī miàn bāo|저는 아침에 빵을 먹어요.
1/1|面条儿|miàn tiáor|국수|我想吃面条儿。|wǒ xiǎng chī miàn tiáor|국수를 먹고 싶어요.
1/1|包子|bāo zi|바오쯔(소가 든 찐빵)|我要两个包子。|wǒ yào liǎng ge bāo zi|바오쯔 두 개 주세요.
1/1|饺子|jiǎo zi|만두, 교자|妈妈做的饺子很好吃。|mā ma zuò de jiǎo zi hěn hǎo chī|엄마가 만든 만두는 맛있어요.
1/1|鸡蛋|jī dàn|달걀|我买了十个鸡蛋。|wǒ mǎi le shí ge jī dàn|저는 달걀을 열 개 샀어요.
1/1|牛奶|niú nǎi|우유|她喜欢喝牛奶。|tā xǐ huan hē niú nǎi|그녀는 우유 마시는 것을 좋아해요.
1/1|水果|shuǐ guǒ|과일|你喜欢吃什么水果？|nǐ xǐ huan chī shén me shuǐ guǒ|어떤 과일을 좋아해요?
1/1|苹果|píng guǒ|사과|我想吃一个苹果。|wǒ xiǎng chī yī ge píng guǒ|사과 하나 먹고 싶어요.
1/1|好吃|hǎo chī|맛있다|这个菜很好吃。|zhè ge cài hěn hǎo chī|이 요리는 맛있어요.
1/1|好看|hǎo kàn|보기 좋다, 예쁘다;재미있다|这个电影很好看。|zhè ge diàn yǐng hěn hǎo kàn|이 영화는 재미있어요.
1/1|好听|hǎo tīng|듣기 좋다|她唱歌很好听。|tā chàng gē hěn hǎo tīng|그녀는 노래를 듣기 좋게 불러요.
1/1|好玩儿|hǎo wánr|재미있다, 놀기 좋다|北京很好玩儿。|Běi jīng hěn hǎo wánr|베이징은 재미있는 곳이에요.
1/1|爸爸|bà ba|아빠, 아버지|我爸爸是医生。|wǒ bà ba shì yī shēng|우리 아빠는 의사예요.
1/1|妈妈|mā ma|엄마, 어머니|妈妈在家。|mā ma zài jiā|엄마는 집에 계세요.
1/1|哥哥|gē ge|오빠, 형|我哥哥在北京工作。|wǒ gē ge zài Běi jīng gōng zuò|우리 형은 베이징에서 일해요.
1/1|姐姐|jiě jie|언니, 누나|姐姐今年二十岁。|jiě jie jīn nián èr shí suì|언니는 올해 스무 살이에요.
1/1|弟弟|dì di|남동생|我弟弟是小学生。|wǒ dì di shì xiǎo xué sheng|제 남동생은 초등학생이에요.
1/1|妹妹|mèi mei|여동생|妹妹在看书。|mèi mei zài kàn shū|여동생은 책을 보고 있어요.
1/1|孩子|hái zi|아이, 자녀|他们有两个孩子。|tā men yǒu liǎng ge hái zi|그들은 아이가 둘이에요.
1/1|儿子|ér zi|아들|他有两个儿子。|tā yǒu liǎng ge ér zi|그는 아들이 둘이에요.
1/1|女儿|nǚ ér|딸|我女儿五岁。|wǒ nǚ ér wǔ suì|제 딸은 다섯 살이에요.
1/1|男|nán|남자, 남성|这是男洗手间吗？|zhè shì nán xǐ shǒu jiān ma|여기 남자 화장실이에요?
1/1|女|nǚ|여자, 여성|女洗手间在哪儿？|nǚ xǐ shǒu jiān zài nǎr|여자 화장실은 어디예요?
1/1|家|jiā|집;가족|我想回家。|wǒ xiǎng huí jiā|집에 가고 싶어요.
1/1|家人|jiā rén|가족, 식구|我爱我的家人。|wǒ ài wǒ de jiā rén|저는 우리 가족을 사랑해요.
1/1|爱|ài|사랑하다;~하기를 좋아하다|我爱你。|wǒ ài nǐ|사랑해요.
1/1|我们|wǒ men|우리|我们是朋友。|wǒ men shì péng you|우리는 친구예요.
1/1|们|men|~들 (사람 뒤에 붙는 복수)|同学们好！|tóng xué men hǎo|여러분, 안녕하세요!
1/1|你们|nǐ men|너희, 당신들|你们是学生吗？|nǐ men shì xué sheng ma|여러분은 학생이에요?
1/1|他们|tā men|그들|他们是我的朋友。|tā men shì wǒ de péng you|그들은 제 친구예요.
1/1|她们|tā men|그녀들|她们都是老师。|tā men dōu shì lǎo shī|그녀들은 모두 선생님이에요.
1/1|它们|tā men|그것들 (동물·사물)|我有两只猫，它们都很小。|wǒ yǒu liǎng zhī māo tā men dōu hěn xiǎo|고양이가 두 마리 있는데, 모두 작아요.
1/1|大家|dà jiā|모두, 여러분|大家好！|dà jiā hǎo|여러분, 안녕하세요!
1/1|朋友|péng you|친구|他是我的好朋友。|tā shì wǒ de hǎo péng you|그는 제 친한 친구예요.
1/1|男朋友|nán péng you|남자 친구|他是我男朋友。|tā shì wǒ nán péng you|그는 제 남자 친구예요.
1/1|女朋友|nǚ péng you|여자 친구|他女朋友很漂亮。|tā nǚ péng you hěn piào liang|그의 여자 친구는 예뻐요.
1/1|小朋友|xiǎo péng you|어린이, 꼬마|小朋友，你几岁了？|xiǎo péng you nǐ jǐ suì le|꼬마야, 몇 살이니?
1/1|叫|jiào|이름이 ~이다;부르다|你叫什么名字？|nǐ jiào shén me míng zi|이름이 뭐예요?
1/1|名字|míng zi|이름|他的名字很好听。|tā de míng zi hěn hǎo tīng|그의 이름은 듣기 좋아요.
1/1|什么|shén me|무엇, 무슨|你买什么？|nǐ mǎi shén me|뭐 사요?
1/1|谁|shéi|누구|他是谁？|tā shì shéi|그는 누구예요?
1/1|哪|nǎ|어느|你是哪国人？|nǐ shì nǎ guó rén|어느 나라 사람이에요?
1/1|哪个|nǎ ge|어느 것, 어느|你喜欢哪个？|nǐ xǐ huan nǎ ge|어느 것이 좋아요?
1/1|哪些|nǎ xiē|어느 것들, 어떤|你想买哪些东西？|nǐ xiǎng mǎi nǎ xiē dōng xi|어떤 물건들을 사고 싶어요?
1/1|哪里|nǎ li|어디|你家在哪里？|nǐ jiā zài nǎ li|집이 어디예요?
1/1|哪儿|nǎr|어디|你去哪儿？|nǐ qù nǎr|어디 가요?
1/1|这儿|zhèr|여기|我在这儿。|wǒ zài zhèr|저 여기 있어요.
1/1|这里|zhè li|여기, 이곳|这里有很多人。|zhè li yǒu hěn duō rén|여기는 사람이 많아요.
1/1|这边|zhè bian|이쪽|请坐这边。|qǐng zuò zhè bian|이쪽에 앉으세요.
1/1|那儿|nàr|저기, 거기|他在那儿。|tā zài nàr|그는 저기 있어요.
1/1|那里|nà li|저기, 거기|那里有一个商店。|nà li yǒu yī ge shāng diàn|저기에 가게가 하나 있어요.
1/1|那边|nà bian|저쪽, 그쪽|医院在那边。|yī yuàn zài nà bian|병원은 저쪽에 있어요.
1/1|中国|Zhōng guó|중국|我想去中国。|wǒ xiǎng qù Zhōng guó|중국에 가고 싶어요.
1/1|国|guó|나라|你是哪国人？|nǐ shì nǎ guó rén|어느 나라 사람이에요?
1/1|汉语|Hàn yǔ|중국어|我学习汉语。|wǒ xué xí Hàn yǔ|저는 중국어를 공부해요.
1/1|中文|Zhōng wén|중국어, 중국 글|我会说一点儿中文。|wǒ huì shuō yī diǎnr Zhōng wén|저는 중국어를 조금 할 줄 알아요.
1/1|汉字|Hàn zì|한자|我会写这个汉字。|wǒ huì xiě zhè ge Hàn zì|저는 이 한자를 쓸 줄 알아요.
1/1|在|zài|~에 있다;~에서|你在哪儿？|nǐ zài nǎr|어디에 있어요?
1/1|去|qù|가다|我去学校。|wǒ qù xué xiào|저는 학교에 가요.
1/1|到|dào|도착하다;~까지|我到家了。|wǒ dào jiā le|저 집에 도착했어요.
1/1|来|lái|오다|他明天来。|tā míng tiān lái|그는 내일 와요.
1/1|回|huí|돌아가다, 돌아오다|你几点回家？|nǐ jǐ diǎn huí jiā|몇 시에 집에 가요?
1/1|看|kàn|보다;읽다|晚上我常看电视。|wǎn shang wǒ cháng kàn diàn shì|저녁에는 자주 텔레비전을 봐요.
1/1|见|jiàn|만나다, 보다|我们明天几点见？|wǒ men míng tiān jǐ diǎn jiàn|우리 내일 몇 시에 만나요?
1/1|听|tīng|듣다|请听老师说。|qǐng tīng lǎo shī shuō|선생님 말씀을 들으세요.
1/1|听见|tīng jiàn|들리다|你听见了吗？|nǐ tīng jiàn le ma|들렸어요?
1/1|说|shuō|말하다|你会说汉语吗？|nǐ huì shuō Hàn yǔ ma|중국어 할 줄 알아요?
1/1|说话|shuō huà|말하다, 이야기하다|请不要说话。|qǐng bù yào shuō huà|말하지 마세요.
1/1|问|wèn|묻다|我想问一下老师。|wǒ xiǎng wèn yī xià lǎo shī|선생님께 좀 여쭤보고 싶어요.
1/1|问题|wèn tí|질문;문제|我有一个问题。|wǒ yǒu yī ge wèn tí|질문이 하나 있어요.
1/1|读|dú|읽다 (소리 내어 읽기도 함);공부하다|我会读这个字。|wǒ huì dú zhè ge zì|저는 이 글자를 읽을 줄 알아요.
1/1|读书|dú shū|책을 읽다;공부하다|孩子们在读书。|hái zi men zài dú shū|아이들이 책을 읽고 있어요.
1/1|写|xiě|쓰다 (글씨를)|请写你的名字。|qǐng xiě nǐ de míng zi|이름을 써 주세요.
1/1|字|zì|글자|这个字怎么读？|zhè ge zì zěn me dú|이 글자는 어떻게 읽어요?
1/1|书|shū|책|这本书很好看。|zhè běn shū hěn hǎo kàn|이 책은 재미있어요.
1/1|本|běn|권 (책을 세는 말)|我有两本书。|wǒ yǒu liǎng běn shū|저는 책이 두 권 있어요.
1/1|学习|xué xí|공부하다, 배우다|他在家学习。|tā zài jiā xué xí|그는 집에서 공부해요.
1/1|学|xué|배우다|我想学中文。|wǒ xiǎng xué Zhōng wén|중국어를 배우고 싶어요.
1/1|课|kè|수업, 과|今天下午没有课。|jīn tiān xià wǔ méi yǒu kè|오늘 오후에는 수업이 없어요.
1/1|上课|shàng kè|수업하다, 수업을 듣다|我们九点上课。|wǒ men jiǔ diǎn shàng kè|우리는 아홉 시에 수업해요.
1/1|下课|xià kè|수업이 끝나다|你几点下课？|nǐ jǐ diǎn xià kè|몇 시에 수업이 끝나요?
1/1|学生|xué sheng|학생|这个学生很喜欢问问题。|zhè ge xué sheng hěn xǐ huan wèn wèn tí|이 학생은 질문하는 것을 아주 좋아해요.
1/1|老师|lǎo shī|선생님|老师，您好！|lǎo shī nín hǎo|선생님, 안녕하세요!
1/1|同学|tóng xué|학교 친구, 동급생|她是我同学。|tā shì wǒ tóng xué|그녀는 제 학교 친구예요.
1/1|学校|xué xiào|학교|学校里有很多学生。|xué xiào li yǒu hěn duō xué sheng|학교에 학생이 많아요.
1/1|上学|shàng xué|학교에 가다, 등교하다|我弟弟七点上学。|wǒ dì di qī diǎn shàng xué|제 남동생은 일곱 시에 학교에 가요.
1/1|小学|xiǎo xué|초등학교|他在小学工作。|tā zài xiǎo xué gōng zuò|그는 초등학교에서 일해요.
1/1|小学生|xiǎo xué sheng|초등학생|我儿子是小学生。|wǒ ér zi shì xiǎo xué sheng|제 아들은 초등학생이에요.
1/1|中学|zhōng xué|중·고등학교|我哥哥在上中学。|wǒ gē ge zài shàng zhōng xué|우리 형은 중·고등학교에 다녀요.
1/1|中学生|zhōng xué sheng|중·고등학생|她女儿是中学生。|tā nǚ ér shì zhōng xué sheng|그녀의 딸은 중·고등학생이에요.
1/1|大学|dà xué|대학교|我姐姐在北京上大学。|wǒ jiě jie zài Běi jīng shàng dà xué|우리 언니는 베이징에서 대학에 다녀요.
1/1|大学生|dà xué sheng|대학생|我哥哥是大学生，还没工作。|wǒ gē ge shì dà xué sheng hái méi gōng zuò|우리 형은 대학생이라 아직 일하지 않아요.
1/1|请|qǐng|~해 주세요;초대하다|请喝茶。|qǐng hē chá|차 드세요.
1/1|坐|zuò|앉다;(탈것을) 타다|我坐出租车去。|wǒ zuò chū zū chē qù|저는 택시를 타고 가요.
1/1|想|xiǎng|~하고 싶다;생각하다;그리워하다|我想买衣服。|wǒ xiǎng mǎi yī fu|옷을 사고 싶어요.
1/1|要|yào|원하다, 필요하다;~하려고 하다|我要一杯水。|wǒ yào yī bēi shuǐ|물 한 잔 주세요.
1/1|会|huì|~할 줄 알다;~할 것이다|我会做菜。|wǒ huì zuò cài|저는 요리할 줄 알아요.
1/1|能|néng|~할 수 있다|你能来吗？|nǐ néng lái ma|올 수 있어요?
1/1|可以|kě yǐ|~해도 된다 (허락);~할 수 있다 (가능)|我可以坐这儿吗？|wǒ kě yǐ zuò zhèr ma|여기 앉아도 돼요?
1/1|喜欢|xǐ huan|좋아하다|我喜欢猫。|wǒ xǐ huan māo|저는 고양이를 좋아해요.
1/1|玩|wán|놀다|孩子们在外边玩。|hái zi men zài wài bian wán|아이들이 밖에서 놀고 있어요.
1/1|歌|gē|노래|我喜欢听中文歌。|wǒ xǐ huan tīng Zhōng wén gē|저는 중국 노래 듣는 것을 좋아해요.
1/1|唱|chàng|노래하다|她唱得很好听。|tā chàng de hěn hǎo tīng|그녀의 노래는 정말 듣기 좋아요.
1/1|猫|māo|고양이|猫在椅子上。|māo zài yǐ zi shang|고양이가 의자 위에 있어요.
1/1|狗|gǒu|개|他家的狗很大。|tā jiā de gǒu hěn dà|그 집 개는 커요.
1/1|和|hé|~와, 그리고|我和妈妈去商店。|wǒ hé mā ma qù shāng diàn|저는 엄마와 가게에 가요.
1/1|都|dōu|모두, 다|我们都是学生。|wǒ men dōu shì xué sheng|우리는 모두 학생이에요.
1/1|呢|ne|~는요? (되묻는 말)|我很好，你呢？|wǒ hěn hǎo nǐ ne|저는 잘 지내요, 당신은요?
1/1|吧|ba|~하자, ~하세요 (권하는 말)|我们走吧。|wǒ men zǒu ba|우리 가요.
1/1|了|le|~했다 (동작이 이루어짐);~하게 됐다 (상황이 바뀜)|他回家了。|tā huí jiā le|그는 집에 갔어요.
1/1|还|hái|아직;또, 더|他还没来。|tā hái méi lái|그는 아직 안 왔어요.
1/1|再|zài|다시, 또|请再说一下。|qǐng zài shuō yī xià|다시 한번 말해 주세요.
1/1|正在|zhèng zài|~하고 있는 중이다|他正在打电话。|tā zhèng zài dǎ diàn huà|그는 전화하고 있어요.
1/1|多|duō|많다|今天人很多。|jīn tiān rén hěn duō|오늘은 사람이 많아요.
1/1|少|shǎo|적다|今天人很少。|jīn tiān rén hěn shǎo|오늘은 사람이 적어요.
1/1|太|tài|너무, 아주|太好了！|tài hǎo le|정말 잘됐어요!
1/1|几|jǐ|몇|你家有几个人？|nǐ jiā yǒu jǐ ge rén|가족이 몇 명이에요?
1/1|岁|suì|살, 세 (나이)|你儿子几岁了？|nǐ ér zi jǐ suì le|아들이 몇 살이에요?
1/1|钱|qián|돈|太贵了，我的钱不够。|tài guì le wǒ de qián bù gòu|너무 비싸서 돈이 모자라요.
1/1|块|kuài|위안 (중국 돈 단위);덩어리, 조각|这个五块钱。|zhè ge wǔ kuài qián|이건 5위안이에요.
1/1|元|yuán|위안 (중국 돈 단위, 글말)|这本书二十元。|zhè běn shū èr shí yuán|이 책은 20위안이에요.
1/1|多少|duō shao|얼마, 몇|你们学校有多少学生？|nǐ men xué xiào yǒu duō shao xué sheng|여러분 학교에는 학생이 몇 명 있어요?
1/1|买|mǎi|사다|我去商店买水果。|wǒ qù shāng diàn mǎi shuǐ guǒ|저는 가게에 과일을 사러 가요.
1/1|卖|mài|팔다|这里卖水果吗？|zhè li mài shuǐ guǒ ma|여기 과일 팔아요?
1/1|两|liǎng|둘, 두 (개수를 셀 때)|我要两个。|wǒ yào liǎng ge|두 개 주세요.
1/1|百|bǎi|백, 100|这些衣服两百块。|zhè xiē yī fu liǎng bǎi kuài|이 옷들은 200위안이에요.
1/1|千|qiān|천, 1000|这个电脑三千块。|zhè ge diàn nǎo sān qiān kuài|이 컴퓨터는 3,000위안이에요.
1/1|便宜|pián yi|싸다, 저렴하다|苹果很便宜。|píng guǒ hěn pián yi|사과가 싸요.
1/1|贵|guì|비싸다|这个手机太贵了。|zhè ge shǒu jī tài guì le|이 휴대폰은 너무 비싸요.
1/1|一点儿|yī diǎnr|조금|我会说一点儿汉语。|wǒ huì shuō yī diǎnr Hàn yǔ|저는 중국어를 조금 할 줄 알아요.
1/1|有点儿|yǒu diǎnr|조금, 약간 (마음에 안 들 때)|今天有点儿冷。|jīn tiān yǒu diǎnr lěng|오늘은 좀 추워요.
1/1|一下|yī xià|한번 ~하다, 좀;잠깐|请看一下。|qǐng kàn yī xià|한번 보세요.
1/1|些|xiē|몇몇, 조금 (여럿을 나타내는 말)|这些书是谁的？|zhè xiē shū shì shéi de|이 책들은 누구 거예요?
1/1|一些|yī xiē|조금, 몇몇|我买了一些水果。|wǒ mǎi le yī xiē shuǐ guǒ|저는 과일을 좀 샀어요.
1/1|有些|yǒu xiē|일부, 어떤|有些字我不认识。|yǒu xiē zì wǒ bù rèn shi|어떤 글자는 제가 몰라요.
1/1|有的|yǒu de|어떤 것, 어떤 사람|有的人喜欢喝茶。|yǒu de rén xǐ huan hē chá|어떤 사람은 차 마시는 것을 좋아해요.
1/1|东西|dōng xi|물건, 것|我去买东西。|wǒ qù mǎi dōng xi|저는 물건을 사러 가요.
1/1|商店|shāng diàn|가게, 상점|商店在学校后面。|shāng diàn zài xué xiào hòu miàn|가게는 학교 뒤에 있어요.
1/1|店|diàn|가게|这个店的东西很便宜。|zhè ge diàn de dōng xi hěn pián yi|이 가게는 물건이 싸요.
1/1|超市|chāo shì|슈퍼마켓, 마트|我去超市买牛奶。|wǒ qù chāo shì mǎi niú nǎi|저는 마트에 우유를 사러 가요.
1/1|书店|shū diàn|서점|书店在学校里。|shū diàn zài xué xiào li|서점은 학교 안에 있어요.
1/1|饭店|fàn diàn|식당, 음식점;호텔|我们去饭店吃饭。|wǒ men qù fàn diàn chī fàn|우리는 식당에 밥 먹으러 가요.
1/1|给|gěi|주다;~에게|妈妈给我钱。|mā ma gěi wǒ qián|엄마가 저에게 돈을 줘요.
1/1|年|nián|해, 년|我在北京住了三年。|wǒ zài Běi jīng zhù le sān nián|저는 베이징에서 3년 살았어요.
1/1|去年|qù nián|작년|我去年去了中国。|wǒ qù nián qù le Zhōng guó|저는 작년에 중국에 갔어요.
1/1|今年|jīn nián|올해|我今年二十岁。|wǒ jīn nián èr shí suì|저는 올해 스무 살이에요.
1/1|明年|míng nián|내년|我明年去北京。|wǒ míng nián qù Běi jīng|저는 내년에 베이징에 가요.
1/1|月|yuè|월, 달|我八月去中国。|wǒ bā yuè qù Zhōng guó|저는 8월에 중국에 가요.
1/1|日|rì|일 (날짜, 글말);해|今天是八月十日。|jīn tiān shì bā yuè shí rì|오늘은 8월 10일이에요.
1/1|号|hào|일 (날짜);번호|今天几号？|jīn tiān jǐ hào|오늘 며칠이에요?
1/1|星期|xīng qī|주, 요일|今天星期几？|jīn tiān xīng qī jǐ|오늘 무슨 요일이에요?
1/1|星期日|xīng qī rì|일요일 (글말)|星期日我不工作。|xīng qī rì wǒ bù gōng zuò|일요일에 저는 일하지 않아요.
1/1|星期天|xīng qī tiān|일요일|星期天你做什么？|xīng qī tiān nǐ zuò shén me|일요일에 뭐 해요?
1/1|今天|jīn tiān|오늘|今天很热。|jīn tiān hěn rè|오늘은 더워요.
1/1|天|tiān|날, 하루;하늘|我在北京住了三天。|wǒ zài Běi jīng zhù le sān tiān|저는 베이징에서 사흘 묵었어요.
1/1|白天|bái tiān|낮|他白天睡觉，晚上工作。|tā bái tiān shuì jiào wǎn shang gōng zuò|그는 낮에 자고 밤에 일해요.
1/1|明天|míng tiān|내일|明天是星期一。|míng tiān shì xīng qī yī|내일은 월요일이에요.
1/1|昨天|zuó tiān|어제|昨天下雨了。|zuó tiān xià yǔ le|어제 비가 왔어요.
1/1|现在|xiàn zài|지금|现在几点？|xiàn zài jǐ diǎn|지금 몇 시예요?
1/1|点|diǎn|시 (시각);점;주문하다|我七点吃饭。|wǒ qī diǎn chī fàn|저는 일곱 시에 밥을 먹어요.
1/1|分钟|fēn zhōng|분 (시간의 길이)|请等我五分钟。|qǐng děng wǒ wǔ fēn zhōng|5분만 기다려 주세요.
1/1|分|fēn|분 (시각)|现在三点十分。|xiàn zài sān diǎn shí fēn|지금 세 시 십 분이에요.
1/1|小时|xiǎo shí|시간 (길이)|我学了两个小时。|wǒ xué le liǎng ge xiǎo shí|저는 두 시간 공부했어요.
1/1|时间|shí jiān|시간|你明天有时间吗？|nǐ míng tiān yǒu shí jiān ma|내일 시간 있어요?
1/1|时候|shí hou|때|你什么时候来？|nǐ shén me shí hou lái|언제 와요?
1/1|上|shàng|위;오르다|书在桌子上。|shū zài zhuō zi shang|책은 책상 위에 있어요.
1/1|下|xià|아래;내리다|猫在椅子下。|māo zài yǐ zi xià|고양이가 의자 아래에 있어요.
1/1|上午|shàng wǔ|오전|我上午在学校。|wǒ shàng wǔ zài xué xiào|저는 오전에 학교에 있어요.
1/1|中午|zhōng wǔ|정오, 점심때|中午我们吃米饭。|zhōng wǔ wǒ men chī mǐ fàn|점심에 우리는 밥을 먹어요.
1/1|下午|xià wǔ|오후|下午我去医院。|xià wǔ wǒ qù yī yuàn|오후에 저는 병원에 가요.
1/1|早上|zǎo shang|아침|我早上喝咖啡。|wǒ zǎo shang hē kā fēi|저는 아침에 커피를 마셔요.
1/1|早|zǎo|이르다;안녕하세요 (아침 인사)|老师早！|lǎo shī zǎo|선생님, 안녕하세요!
1/1|早饭|zǎo fàn|아침밥|我七点吃早饭。|wǒ qī diǎn chī zǎo fàn|저는 일곱 시에 아침을 먹어요.
1/1|午饭|wǔ fàn|점심밥|你想吃什么午饭？|nǐ xiǎng chī shén me wǔ fàn|점심으로 뭐 먹고 싶어요?
1/1|晚上|wǎn shang|저녁, 밤|晚上我在家看书。|wǎn shang wǒ zài jiā kàn shū|저녁에 저는 집에서 책을 봐요.
1/1|晚|wǎn|늦다|对不起，我来晚了。|duì bu qǐ wǒ lái wǎn le|죄송해요, 제가 늦었어요.
1/1|晚饭|wǎn fàn|저녁밥|晚饭我们吃饺子。|wǎn fàn wǒ men chī jiǎo zi|저녁에 우리는 만두를 먹어요.
1/1|里|lǐ|안, 속|杯子里有水。|bēi zi li yǒu shuǐ|컵 안에 물이 있어요.
1/1|外|wài|밖, 바깥|他在国外工作。|tā zài guó wài gōng zuò|그는 외국에서 일해요.
1/1|外边|wài bian|바깥, 밖|外边很冷。|wài bian hěn lěng|밖은 추워요.
1/1|前|qián|앞;전|学校前有一个书店。|xué xiào qián yǒu yī ge shū diàn|학교 앞에 서점이 하나 있어요.
1/1|后|hòu|뒤;(시간이) 지난 뒤|三天后我去中国。|sān tiān hòu wǒ qù Zhōng guó|사흘 뒤에 저는 중국에 가요.
1/1|边|biān|쪽, 가장자리|你坐哪边？|nǐ zuò nǎ bian|어느 쪽에 앉을래요?
1/1|请问|qǐng wèn|말씀 좀 여쭐게요|请问，洗手间在哪儿？|qǐng wèn xǐ shǒu jiān zài nǎr|실례지만, 화장실이 어디예요?
1/1|怎么|zěn me|어떻게;왜|这个怎么吃？|zhè ge zěn me chī|이건 어떻게 먹어요?
1/1|怎么样|zěn me yàng|어때요?;어떠하다|今天天气怎么样？|jīn tiān tiān qì zěn me yàng|오늘 날씨 어때요?
1/1|出租车|chū zū chē|택시|我想坐出租车。|wǒ xiǎng zuò chū zū chē|택시를 타고 싶어요.
1/1|车|chē|차, 자동차|他的车在学校外边。|tā de chē zài xué xiào wài bian|그의 차는 학교 밖에 있어요.
1/1|开车|kāi chē|운전하다|我会开车。|wǒ huì kāi chē|저는 운전할 줄 알아요.
1/1|火车|huǒ chē|기차|我坐火车去北京。|wǒ zuò huǒ chē qù Běi jīng|저는 기차를 타고 베이징에 가요.
1/1|飞机|fēi jī|비행기|我坐飞机去北京。|wǒ zuò fēi jī qù Běi jīng|저는 비행기를 타고 베이징에 가요.
1/1|天气|tiān qì|날씨|昨天天气不好。|zuó tiān tiān qì bù hǎo|어제는 날씨가 안 좋았어요.
1/1|冷|lěng|춥다, 차갑다|今天太冷了。|jīn tiān tài lěng le|오늘은 너무 추워요.
1/1|热|rè|덥다, 뜨겁다|这杯茶很热。|zhè bēi chá hěn rè|이 차는 뜨거워요.
1/1|下雨|xià yǔ|비가 오다|明天会下雨吗？|míng tiān huì xià yǔ ma|내일 비가 올까요?
1/1|雨|yǔ|비|昨天的雨很大。|zuó tiān de yǔ hěn dà|어제 비가 많이 왔어요.
1/1|雪|xuě|눈 (내리는 눈)|明天会下雪吗？|míng tiān huì xià xuě ma|내일 눈이 올까요?
1/1|高兴|gāo xìng|기쁘다, 즐겁다|认识你很高兴。|rèn shi nǐ hěn gāo xìng|만나서 반가워요.
1/1|认识|rèn shi|알다 (사람·글자 등을)|你认识他吗？|nǐ rèn shi tā ma|그를 알아요?
1/1|知道|zhī dào|알다 (사실을)|我不知道。|wǒ bù zhī dào|몰라요.
1/1|漂亮|piào liang|예쁘다, 아름답다|你的衣服很漂亮。|nǐ de yī fu hěn piào liang|옷이 예뻐요.
1/1|衣服|yī fu|옷|我去买衣服。|wǒ qù mǎi yī fu|저는 옷을 사러 가요.
1/1|穿|chuān|입다, 신다|今天很冷，多穿一点儿。|jīn tiān hěn lěng duō chuān yī diǎnr|오늘은 추우니까 옷을 좀 더 입어요.
1/1|开|kāi|열다;켜다;운전하다|请开一下门。|qǐng kāi yī xià mén|문 좀 열어 주세요.
1/1|看见|kàn jiàn|보이다, 보다|我看见他了。|wǒ kàn jiàn tā le|저는 그를 봤어요.
1/1|找|zhǎo|찾다;거슬러 주다|你找谁？|nǐ zhǎo shéi|누구를 찾으세요?
1/1|事|shì|일, 사정|你有什么事？|nǐ yǒu shén me shì|무슨 일이에요?
1/1|做|zuò|하다, 만들다|妈妈在做饭。|mā ma zài zuò fàn|엄마는 밥을 하고 계세요.
1/1|做饭|zuò fàn|밥하다, 요리하다|爸爸会做饭。|bà ba huì zuò fàn|아빠는 요리할 줄 아세요.
1/1|住|zhù|살다, 묵다|你住在哪儿？|nǐ zhù zài nǎr|어디에 살아요?
1/1|房间|fáng jiān|방|我的房间很小。|wǒ de fáng jiān hěn xiǎo|제 방은 작아요.
1/1|工作|gōng zuò|일하다;일, 직업|你在哪儿工作？|nǐ zài nǎr gōng zuò|어디에서 일해요?
1/1|公司|gōng sī|회사|我们公司有一百个人。|wǒ men gōng sī yǒu yī bǎi ge rén|우리 회사에는 백 명이 있어요.
1/1|上班|shàng bān|출근하다|爸爸八点上班。|bà ba bā diǎn shàng bān|아빠는 여덟 시에 출근하세요.
1/1|下班|xià bān|퇴근하다|你几点下班？|nǐ jǐ diǎn xià bān|몇 시에 퇴근해요?
1/1|忙|máng|바쁘다|你今天忙吗？|nǐ jīn tiān máng ma|오늘 바빠요?
1/1|休息|xiū xi|쉬다|我们休息一下吧。|wǒ men xiū xi yī xià ba|우리 좀 쉬어요.
1/1|睡觉|shuì jiào|잠자다|我十点睡觉。|wǒ shí diǎn shuì jiào|저는 열 시에 자요.
1/1|睡|shuì|자다|孩子睡了。|hái zi shuì le|아이가 잠들었어요.
1/1|起床|qǐ chuáng|일어나다 (잠자리에서)|我早上六点起床。|wǒ zǎo shang liù diǎn qǐ chuáng|저는 아침 여섯 시에 일어나요.
1/1|医生|yī shēng|의사|医生说我要多喝水。|yī shēng shuō wǒ yào duō hē shuǐ|의사 선생님이 물을 많이 마시라고 했어요.
1/1|医院|yī yuàn|병원|医院在哪儿？|yī yuàn zài nǎr|병원이 어디예요?
1/1|病|bìng|병;병이 나다|他病了，在家休息。|tā bìng le zài jiā xiū xi|그는 아파서 집에서 쉬고 있어요.
1/1|生病|shēng bìng|병이 나다|她生病了。|tā shēng bìng le|그녀는 병이 났어요.
1/1|看病|kàn bìng|진찰을 받다;진찰하다|我去医院看病。|wǒ qù yī yuàn kàn bìng|저는 병원에 진찰받으러 가요.
1/1|先生|xiān sheng|~씨, 선생님 (남자를 부르는 말);남편|先生，您喝什么？|xiān sheng nín hē shén me|손님, 무엇을 드시겠어요?
1/1|女士|nǚ shì|여사님, ~씨 (여자를 높여 부르는 말)|女士，请这边坐。|nǚ shì qǐng zhè bian zuò|손님, 이쪽에 앉으세요.
1/1|桌子|zhuō zi|책상, 탁자|桌子上有一本书。|zhuō zi shang yǒu yī běn shū|책상 위에 책이 한 권 있어요.
1/1|椅子|yǐ zi|의자|请坐这把椅子。|qǐng zuò zhè bǎ yǐ zi|이 의자에 앉으세요.
1/1|杯子|bēi zi|컵, 잔|我买了一个杯子。|wǒ mǎi le yī ge bēi zi|저는 컵을 하나 샀어요.
1/1|电视|diàn shì|텔레비전|爸爸在看电视。|bà ba zài kàn diàn shì|아빠는 텔레비전을 보고 계세요.
1/1|电脑|diàn nǎo|컴퓨터|我用电脑工作。|wǒ yòng diàn nǎo gōng zuò|저는 컴퓨터로 일해요.
1/1|电影|diàn yǐng|영화|我们去看电影吧。|wǒ men qù kàn diàn yǐng ba|우리 영화 보러 가요.
1/1|电影院|diàn yǐng yuàn|영화관|电影院在哪儿？|diàn yǐng yuàn zài nǎr|영화관이 어디예요?
1/1|打电话|dǎ diàn huà|전화하다|我给妈妈打电话。|wǒ gěi mā ma dǎ diàn huà|저는 엄마에게 전화해요.
1/1|电话|diàn huà|전화|你的电话是多少？|nǐ de diàn huà shì duō shao|전화번호가 어떻게 되세요?
1/1|喂|wèi|여보세요|喂，你在哪儿？|wèi nǐ zài nǎr|여보세요, 어디예요?
1/1|手机|shǒu jī|휴대폰|我的手机在哪儿？|wǒ de shǒu jī zài nǎr|제 휴대폰이 어디 있지요?
1/1|没事|méi shì|괜찮아요, 별일 아니에요|对不起！没事。|duì bu qǐ méi shì|미안해요! 괜찮아요.
1/1|觉得|jué de|~라고 느끼다, 생각하다|我觉得很好。|wǒ jué de hěn hǎo|저는 좋다고 생각해요.
`,`
2/2|咖啡|kā fēi|커피|我想喝咖啡。|wǒ xiǎng hē kā fēi|커피를 마시고 싶어요.
2/2|前面|qián miàn|앞, 앞쪽|前面有一个饭店。|qián miàn yǒu yī ge fàn diàn|앞에 식당이 하나 있어요.
2/2|后面|hòu miàn|뒤, 뒤쪽|他在我后面。|tā zài wǒ hòu miàn|그는 제 뒤에 있어요.
2/2|左边|zuǒ bian|왼쪽|洗手间在左边。|xǐ shǒu jiān zài zuǒ bian|화장실은 왼쪽에 있어요.
2/2|右边|yòu bian|오른쪽|商店在右边。|shāng diàn zài yòu bian|가게는 오른쪽에 있어요.
2/2|洗手间|xǐ shǒu jiān|화장실|洗手间在哪儿？|xǐ shǒu jiān zài nǎr|화장실이 어디예요?
2/2|为什么|wèi shén me|왜|你为什么学汉语？|nǐ wèi shén me xué Hàn yǔ|왜 중국어를 배워요?
2/2|地铁|dì tiě|지하철|我们坐地铁去吧。|wǒ men zuò dì tiě qù ba|우리 지하철 타고 가요.
2/2|机场|jī chǎng|공항|我去机场。|wǒ qù jī chǎng|저는 공항에 가요.
2/2|不好意思|bù hǎo yì si|죄송해요, 실례합니다;쑥스럽다|不好意思，我来晚了。|bù hǎo yì si wǒ lái wǎn le|죄송해요, 제가 늦었어요.
2/2|一起|yī qǐ|함께, 같이|我们一起去吧。|wǒ men yī qǐ qù ba|우리 같이 가요.
2/2|帮忙|bāng máng|돕다, 도와주다|你能帮忙吗？|nǐ néng bāng máng ma|도와줄 수 있어요?
2/2|走|zǒu|걷다;가다, 떠나다|我们走吧。|wǒ men zǒu ba|우리 가요.
2/2|等|děng|기다리다|我在学校等你。|wǒ zài xué xiào děng nǐ|학교에서 기다릴게요.
2/2|懂|dǒng|이해하다, 알다|我听懂了。|wǒ tīng dǒng le|알아들었어요.
2/2|帮|bāng|돕다|我帮你吧。|wǒ bāng nǐ ba|제가 도와줄게요.
2/2|让|ràng|~하게 하다;양보하다|妈妈不让我去。|mā ma bù ràng wǒ qù|엄마가 못 가게 해요.
2/2|告诉|gào su|알려 주다, 말해 주다|请告诉我你的名字。|qǐng gào su wǒ nǐ de míng zi|이름을 알려 주세요.
2/2|开始|kāi shǐ|시작하다|电影几点开始？|diàn yǐng jǐ diǎn kāi shǐ|영화는 몇 시에 시작해요?
2/2|准备|zhǔn bèi|준비하다;~하려고 하다|妈妈在准备晚饭。|mā ma zài zhǔn bèi wǎn fàn|엄마는 저녁을 준비하고 계세요.
2/2|忘|wàng|잊다|我忘了他的名字。|wǒ wàng le tā de míng zi|그의 이름을 잊어버렸어요.
2/2|记得|jì de|기억하다|你还记得我吗？|nǐ hái jì de wǒ ma|저를 아직 기억해요?
2/2|送|sòng|보내다, 배달하다;선물하다;데려다주다|朋友送我一本书。|péng you sòng wǒ yī běn shū|친구가 저에게 책을 한 권 선물했어요.
2/2|旅游|lǚ yóu|여행하다|我想去中国旅游。|wǒ xiǎng qù Zhōng guó lǚ yóu|중국에 여행 가고 싶어요.
2/2|运动|yùn dòng|운동하다;운동|你喜欢什么运动？|nǐ xǐ huan shén me yùn dòng|어떤 운동을 좋아해요?
2/2|游泳|yóu yǒng|수영하다|我不会游泳。|wǒ bù huì yóu yǒng|저는 수영할 줄 몰라요.
2/2|高|gāo|높다;키가 크다|他哥哥很高。|tā gē ge hěn gāo|그의 형은 키가 커요.
2/2|长|cháng|길다|这件衣服太长了。|zhè jiàn yī fu tài cháng le|이 옷은 너무 길어요.
2/2|快|kuài|빠르다;빨리|你说得太快了。|nǐ shuō de tài kuài le|말이 너무 빨라요.
2/2|慢|màn|느리다;천천히|他吃饭很慢。|tā chī fàn hěn màn|그는 밥을 천천히 먹어요.
2/2|近|jìn|가깝다|超市很近，走五分钟就到。|chāo shì hěn jìn zǒu wǔ fēn zhōng jiù dào|마트가 가까워서 5분만 걸으면 돼요.
2/2|远|yuǎn|멀다|火车站远吗？|huǒ chē zhàn yuǎn ma|기차역은 멀어요?
2/2|舒服|shū fu|편안하다, 몸이 좋다|我今天不舒服。|wǒ jīn tiān bù shū fu|저 오늘 몸이 안 좋아요.
2/2|错|cuò|틀리다|对不起，我写错了。|duì bu qǐ wǒ xiě cuò le|미안해요, 제가 잘못 썼어요.
2/2|有意思|yǒu yì si|재미있다|这本书很有意思。|zhè běn shū hěn yǒu yì si|이 책은 재미있어요.
2/2|已经|yǐ jīng|이미, 벌써|他已经回家了。|tā yǐ jīng huí jiā le|그는 벌써 집에 갔어요.
2/2|经常|jīng cháng|자주, 늘|我经常喝茶。|wǒ jīng cháng hē chá|저는 차를 자주 마셔요.
2/2|最|zuì|가장, 제일|我最喜欢吃苹果。|wǒ zuì xǐ huan chī píng guǒ|저는 사과를 제일 좋아해요.
2/2|就|jiù|바로, 곧|他就是我们的老师。|tā jiù shì wǒ men de lǎo shī|그분이 바로 우리 선생님이에요.
2/2|从|cóng|~에서, ~부터|我从韩国来。|wǒ cóng Hán guó lái|저는 한국에서 왔어요.
2/2|比|bǐ|~보다;비교하다|今天比昨天冷。|jīn tiān bǐ zuó tiān lěng|오늘은 어제보다 추워요.
2/2|因为|yīn wèi|~ 때문에, 왜냐하면|我没去，因为我病了。|wǒ méi qù yīn wèi wǒ bìng le|저는 아파서 안 갔어요.
2/2|所以|suǒ yǐ|그래서|我病了，所以没去上班。|wǒ bìng le suǒ yǐ méi qù shàng bān|저는 아파서 출근을 못 했어요.
2/2|路|lù|길, 도로|去车站走哪条路？|qù chē zhàn zǒu nǎ tiáo lù|정류장에 가려면 어느 길로 가요?
2/2|票|piào|표, 티켓|我想买火车票。|wǒ xiǎng mǎi huǒ chē piào|기차표를 사고 싶어요.
2/2|生日|shēng rì|생일|今天是我的生日。|jīn tiān shì wǒ de shēng rì|오늘은 제 생일이에요.
2/2|身体|shēn tǐ|몸, 건강|你身体好吗？|nǐ shēn tǐ hǎo ma|건강하세요?
2/2|酒店|jiǔ diàn|호텔|我们住在这个酒店。|wǒ men zhù zài zhè ge jiǔ diàn|우리는 이 호텔에 묵어요.
2/2|颜色|yán sè|색, 색깔|你喜欢什么颜色？|nǐ xǐ huan shén me yán sè|무슨 색을 좋아해요?
2/2|药|yào|약|你吃药了吗？|nǐ chī yào le ma|약 먹었어요?
2/2|位|wèi|분 (사람을 높여 세는 말)|您好，几位？|nín hǎo jǐ wèi|안녕하세요, 몇 분이세요?
2/2|次|cì|번, 차례|我是第一次来。|wǒ shì dì yī cì lái|저는 처음 왔어요.
2/2|楼|lóu|층;건물|我住三楼。|wǒ zhù sān lóu|저는 3층에 살아요.
2/2|疼|téng|아프다 (통증)|你哪儿疼？|nǐ nǎr téng|어디가 아파요?
2/2|啊|a|감탄·확인의 어기 조사|今天天气真好啊！|jīn tiān tiān qì zhēn hǎo a|오늘 날씨 정말 좋네요!
2/2|爱好|ài hào|취미|你有什么爱好？|nǐ yǒu shén me ài hào|취미가 뭐예요?
2/2|白色|bái sè|흰색|她今天穿白色的衣服。|tā jīn tiān chuān bái sè de yī fu|그녀는 오늘 흰색 옷을 입었어요.
2/2|班|bān|반;근무|我们班有很多学生。|wǒ men bān yǒu hěn duō xué sheng|우리 반에는 학생이 많아요.
2/2|包|bāo|가방;싸다|书在我的包里。|shū zài wǒ de bāo li|책은 제 가방 안에 있어요.
2/2|本子|běn zi|공책|我买了一个本子。|wǒ mǎi le yī ge běn zi|공책 하나를 샀어요.
2/2|笔|bǐ|펜, 필기구|你有笔吗？|nǐ yǒu bǐ ma|펜 있어요?
2/2|别|bié|~하지 마라;다른|你别走。|nǐ bié zǒu|가지 마세요.
2/2|不错|bù cuò|괜찮다, 좋다|这个饭店不错。|zhè ge fàn diàn bù cuò|이 식당 괜찮아요.
2/2|车站|chē zhàn|정류장, 역|车站在前面。|chē zhàn zài qián miàn|정류장은 앞에 있어요.
2/2|出|chū|나가다|他出了房间。|tā chū le fáng jiān|그는 방에서 나갔어요.
2/2|出国|chū guó|출국하다, 외국에 가다|他明年想出国。|tā míng nián xiǎng chū guó|그는 내년에 외국에 가고 싶어 해요.
2/2|出来|chū lai|나오다|你快出来吧。|nǐ kuài chū lai ba|빨리 나오세요.
2/2|出门|chū mén|외출하다|我八点出门。|wǒ bā diǎn chū mén|저는 8시에 집을 나서요.
2/2|出去|chū qu|나가다|我们出去走走吧。|wǒ men chū qu zǒu zou ba|우리 나가서 좀 걸어요.
2/2|床|chuáng|침대|房间里有一张床。|fáng jiān li yǒu yī zhāng chuáng|방에 침대가 하나 있어요.
2/2|词|cí|단어|这个词是什么意思？|zhè ge cí shì shén me yì si|이 단어는 무슨 뜻이에요?
2/2|从小|cóng xiǎo|어릴 때부터|我从小喜欢唱歌。|wǒ cóng xiǎo xǐ huan chàng gē|저는 어릴 때부터 노래 부르기를 좋아했어요.
2/2|打|dǎ|치다;(전화를) 걸다;(공놀이를) 하다|我给妈妈打电话。|wǒ gěi mā ma dǎ diàn huà|엄마에게 전화해요.
2/2|打车|dǎ chē|택시를 타다|我们打车去吧。|wǒ men dǎ chē qù ba|우리 택시 타고 가요.
2/2|打开|dǎ kāi|열다, 켜다;(책을) 펴다|请打开书。|qǐng dǎ kāi shū|책을 펴세요.
2/2|但|dàn|하지만, 그러나|弟弟比我小，但比我高。|dì di bǐ wǒ xiǎo dàn bǐ wǒ gāo|남동생은 저보다 어리지만 키는 더 커요.
2/2|但是|dàn shì|하지만|我想去，但是没有时间。|wǒ xiǎng qù dàn shì méi yǒu shí jiān|가고 싶지만 시간이 없어요.
2/2|地|de|~하게 (부사어를 만드는 조사)|他高兴地笑了。|tā gāo xìng de xiào le|그는 기쁘게 웃었어요.
2/2|得|de|(동사 뒤에서) 정도를 나타내는 조사|他跑得很快。|tā pǎo de hěn kuài|그는 아주 빨리 달려요.
2/2|动|dòng|움직이다|请别动。|qǐng bié dòng|움직이지 마세요.
2/2|饭馆|fàn guǎn|식당|这个饭馆的菜很好吃。|zhè ge fàn guǎn de cài hěn hǎo chī|이 식당 음식은 아주 맛있어요.
2/2|飞|fēi|날다|飞机飞得很高。|fēi jī fēi de hěn gāo|비행기가 아주 높이 날아요.
2/2|高中|gāo zhōng|고등학교|我妹妹上高中。|wǒ mèi mei shàng gāo zhōng|여동생은 고등학교에 다녀요.
2/2|个子|gè zi|키|他个子很高。|tā gè zi hěn gāo|그는 키가 커요.
2/2|跟|gēn|~와, ~에게;따라가다|我跟朋友一起去。|wǒ gēn péng you yī qǐ qù|친구와 함께 가요.
2/2|公交车|gōng jiāo chē|버스|我坐公交车上学。|wǒ zuò gōng jiāo chē shàng xué|버스를 타고 학교에 가요.
2/2|过|guò|~한 적이 있다;지나다, 건너다;(시간을) 보내다|我去过中国。|wǒ qù guò Zhōng guó|중국에 가 본 적이 있어요.
2/2|过来|guò lai|이쪽으로 오다|请你过来一下。|qǐng nǐ guò lai yī xià|잠깐 이리 와 주세요.
2/2|过年|guò nián|설을 쇠다|我们回家过年。|wǒ men huí jiā guò nián|우리는 설을 쇠러 집에 가요.
2/2|过去|guò qù|(저쪽으로) 가다, 지나가다;과거, 예전|我过去看看。|wǒ guò qu kàn kan|제가 가서 볼게요.
2/2|还是|hái shi|아니면;여전히;~하는 편이 낫다|你喝茶还是喝水？|nǐ hē chá hái shi hē shuǐ|차를 마실래요, 물을 마실래요?
2/2|黑色|hēi sè|검은색|他的车是黑色的。|tā de chē shì hēi sè de|그의 차는 검은색이에요.
2/2|红茶|hóng chá|홍차|我想喝红茶。|wǒ xiǎng hē hóng chá|홍차를 마시고 싶어요.
2/2|红色|hóng sè|빨간색|过年时很多人穿红色的衣服。|guò nián shí hěn duō rén chuān hóng sè de yī fu|설에는 많은 사람들이 빨간색 옷을 입어요.
2/2|花|huā|꽃;(돈·시간을) 쓰다|这些花很好看。|zhè xiē huā hěn hǎo kàn|이 꽃들은 예뻐요.
2/2|画|huà|그리다;그림|她喜欢画画儿。|tā xǐ huan huà huàr|그녀는 그림 그리기를 좋아해요.
2/2|坏|huài|나쁘다;고장 나다|我的手机坏了。|wǒ de shǒu jī huài le|제 휴대폰이 고장 났어요.
2/2|回来|huí lai|돌아오다|爸爸什么时候回来？|bà ba shén me shí hou huí lai|아빠는 언제 돌아와요?
2/2|回去|huí qu|돌아가다|我们回去吧。|wǒ men huí qu ba|우리 돌아가요.
2/2|机票|jī piào|항공권|机票很贵。|jī piào hěn guì|항공권이 비싸요.
2/2|间|jiān|칸, 방을 세는 말|我们要两间房。|wǒ men yào liǎng jiān fáng|방 두 개 주세요.
2/2|教|jiāo|가르치다|他教我汉语。|tā jiāo wǒ Hàn yǔ|그는 저에게 중국어를 가르쳐요.
2/2|教室|jiào shì|교실|学生都在教室里。|xué sheng dōu zài jiào shì li|학생들은 모두 교실에 있어요.
2/2|介绍|jiè shào|소개하다|我介绍一下。|wǒ jiè shào yī xià|제가 소개할게요.
2/2|进|jìn|들어가다;들어오다|请进。|qǐng jìn|들어오세요.
2/2|进来|jìn lai|들어오다|你进来坐吧。|nǐ jìn lai zuò ba|들어와 앉으세요.
2/2|进去|jìn qu|들어가다|我们进去看看。|wǒ men jìn qu kàn kan|들어가서 봐요.
2/2|开学|kāi xué|개학하다|学校什么时候开学？|xué xiào shén me shí hou kāi xué|학교는 언제 개학해요?
2/2|考|kǎo|시험을 보다|我考得很好。|wǒ kǎo de hěn hǎo|시험을 잘 봤어요.
2/2|考试|kǎo shì|시험;시험을 치다|明天有考试。|míng tiān yǒu kǎo shì|내일 시험이 있어요.
2/2|可能|kě néng|아마;가능하다|他可能不来了。|tā kě néng bù lái le|그는 아마 안 올 거예요.
2/2|裤子|kù zi|바지|这条裤子很贵。|zhè tiáo kù zi hěn guì|이 바지는 비싸요.
2/2|快乐|kuài lè|즐겁다, 행복하다|生日快乐！|shēng rì kuài lè|생일 축하해요!
2/2|快要|kuài yào|곧 ~하려 하다|天快要黑了。|tiān kuài yào hēi le|날이 곧 어두워져요.
2/2|篮球|lán qiú|농구|他喜欢打篮球。|tā xǐ huan dǎ lán qiú|그는 농구를 좋아해요.
2/2|累|lèi|피곤하다, 힘들다|我今天很累。|wǒ jīn tiān hěn lèi|오늘 아주 피곤해요.
2/2|离|lí|~에서, ~까지(거리)|我家离学校很近。|wǒ jiā lí xué xiào hěn jìn|우리 집은 학교에서 가까워요.
2/2|里面|lǐ miàn|안쪽|里面有很多人。|lǐ miàn yǒu hěn duō rén|안에 사람이 많아요.
2/2|路上|lù shang|길 위, 도중|路上车很多。|lù shang chē hěn duō|길에 차가 많아요.
2/2|绿茶|lǜ chá|녹차|请喝绿茶。|qǐng hē lǜ chá|녹차 드세요.
2/2|绿色|lǜ sè|초록색|那件绿色的衣服很好看。|nà jiàn lǜ sè de yī fu hěn hǎo kàn|그 초록색 옷은 예뻐요.
2/2|没意思|méi yì si|재미없다|这个电影没意思。|zhè ge diàn yǐng méi yì si|이 영화는 재미없어요.
2/2|每|měi|매, 마다|我每天学汉语。|wǒ měi tiān xué Hàn yǔ|매일 중국어를 공부해요.
2/2|门|mén|문|请开门。|qǐng kāi mén|문 열어 주세요.
2/2|门口|mén kǒu|문 앞, 입구|我在学校门口等你。|wǒ zài xué xiào mén kǒu děng nǐ|학교 문 앞에서 기다릴게요.
2/2|门票|mén piào|입장권|门票多少钱？|mén piào duō shao qián|입장권은 얼마예요?
2/2|面|miàn|국수;면, 쪽|我想吃面。|wǒ xiǎng chī miàn|국수를 먹고 싶어요.
2/2|名|míng|명 (사람을 세는 말);이름|我们学校有五十名老师。|wǒ men xué xiào yǒu wǔ shí míng lǎo shī|우리 학교에는 선생님이 쉰 명 있어요.
2/2|拿|ná|들다, 가지다|请帮我拿一下。|qǐng bāng wǒ ná yī xià|좀 들어 주세요.
2/2|那么|nà me|그렇게;그러면|你为什么那么高兴？|nǐ wèi shén me nà me gāo xìng|왜 그렇게 기뻐해요?
2/2|那样|nà yàng|그렇게, 그런|别那样说。|bié nà yàng shuō|그렇게 말하지 마세요.
2/2|奶茶|nǎi chá|밀크티|我要一杯奶茶。|wǒ yào yī bēi nǎi chá|밀크티 한 잔 주세요.
2/2|奶奶|nǎi nai|할머니|我奶奶七十岁了。|wǒ nǎi nai qī shí suì le|할머니는 일흔이세요.
2/2|男孩儿|nán háir|남자아이|那个男孩儿是谁？|nà ge nán háir shì shéi|그 남자아이는 누구예요?
2/2|鸟|niǎo|새|树上有一只鸟。|shù shang yǒu yī zhī niǎo|나무에 새 한 마리가 있어요.
2/2|女孩儿|nǚ háir|여자아이|这个女孩儿很高。|zhè ge nǚ háir hěn gāo|이 여자아이는 키가 커요.
2/2|旁边|páng biān|옆|商店在学校旁边。|shāng diàn zài xué xiào páng biān|가게는 학교 옆에 있어요.
2/2|跑|pǎo|달리다|他跑得很快。|tā pǎo de hěn kuài|그는 빨리 달려요.
2/2|跑步|pǎo bù|달리기하다, 조깅하다|我每天早上跑步。|wǒ měi tiān zǎo shang pǎo bù|매일 아침 달려요.
2/2|妻子|qī zi|아내|他妻子是老师。|tā qī zi shì lǎo shī|그의 아내는 선생님이에요.
2/2|起来|qǐ lai|일어나다|快起来吧。|kuài qǐ lai ba|빨리 일어나요.
2/2|晴|qíng|맑다|天晴了。|tiān qíng le|날이 갰어요.
2/2|球|qiú|공|我们去打球吧。|wǒ men qù dǎ qiú ba|우리 공놀이하러 가요.
2/2|肉|ròu|고기|我不吃肉。|wǒ bù chī ròu|저는 고기를 안 먹어요.
2/2|商场|shāng chǎng|쇼핑몰, 백화점|我们去商场买衣服。|wǒ men qù shāng chǎng mǎi yī fu|쇼핑몰에 옷 사러 가요.
2/2|上来|shàng lai|올라오다|你上来吧。|nǐ shàng lai ba|올라오세요.
2/2|上面|shàng miàn|위쪽|书在桌子上面。|shū zài zhuō zi shang miàn|책은 책상 위에 있어요.
2/2|上去|shàng qu|올라가다|我们上去看看。|wǒ men shàng qu kàn kan|올라가서 봐요.
2/2|上网|shàng wǎng|인터넷을 하다|他在家上网。|tā zài jiā shàng wǎng|그는 집에서 인터넷을 해요.
2/2|时|shí|때|上课时别说话。|shàng kè shí bié shuō huà|수업할 때는 말하지 마세요.
2/2|事情|shì qing|일|我有一件事情想问你。|wǒ yǒu yī jiàn shì qing xiǎng wèn nǐ|물어보고 싶은 일이 하나 있어요.
2/2|手|shǒu|손|请洗手。|qǐng xǐ shǒu|손을 씻으세요.
2/2|手表|shǒu biǎo|손목시계|我的手表慢了五分钟。|wǒ de shǒu biǎo màn le wǔ fēn zhōng|제 손목시계는 5분 늦어요.
2/2|书包|shū bāo|책가방|我的书包里有很多书。|wǒ de shū bāo li yǒu hěn duō shū|제 책가방에는 책이 많이 들어 있어요.
2/2|虽然|suī rán|비록 ~이지만|虽然很累，但是很高兴。|suī rán hěn lèi dàn shì hěn gāo xìng|피곤하지만 즐거워요.
2/2|踢|tī|차다|他喜欢踢球。|tā xǐ huan tī qiú|그는 공 차는 걸 좋아해요.
2/2|题|tí|문제|这个题很难。|zhè ge tí hěn nán|이 문제는 어려워요.
2/2|条|tiáo|긴 것을 세는 말|我买了一条裤子。|wǒ mǎi le yī tiáo kù zi|바지 한 벌을 샀어요.
2/2|跳舞|tiào wǔ|춤추다|她会跳舞。|tā huì tiào wǔ|그녀는 춤을 출 줄 알아요.
2/2|头|tóu|머리|我头很疼。|wǒ tóu hěn téng|머리가 아파요.
2/2|外国|wài guó|외국|他没去过外国。|tā méi qù guò wài guó|그는 외국에 가 본 적이 없어요.
2/2|外面|wài miàn|바깥|外面很冷。|wài miàn hěn lěng|밖은 추워요.
2/2|完|wán|끝나다, 다 하다|我做完了。|wǒ zuò wán le|다 했어요.
2/2|万|wàn|만(10,000)|这辆车五万块。|zhè liàng chē wǔ wàn kuài|이 차는 5만 위안이에요.
2/2|网上|wǎng shang|인터넷상|我在网上买书。|wǒ zài wǎng shang mǎi shū|인터넷에서 책을 사요.
2/2|往|wǎng|~쪽으로|请往前走。|qǐng wǎng qián zǒu|앞으로 가세요.
2/2|希望|xī wàng|바라다;희망|我希望你来。|wǒ xī wàng nǐ lái|당신이 오길 바라요.
2/2|洗|xǐ|씻다, 빨다|我去洗衣服。|wǒ qù xǐ yī fu|옷을 빨러 가요.
2/2|下来|xià lai|내려오다|你下来吧。|nǐ xià lai ba|내려오세요.
2/2|下面|xià miàn|아래쪽|猫在桌子下面。|māo zài zhuō zi xià miàn|고양이는 책상 아래에 있어요.
2/2|下去|xià qu|내려가다|我们下去吧。|wǒ men xià qu ba|우리 내려가요.
2/2|小孩儿|xiǎo háir|어린아이|那个小孩儿很可爱。|nà ge xiǎo háir hěn kě ài|그 아이는 귀여워요.
2/2|小时候|xiǎo shí hou|어렸을 때|我小时候住在北京。|wǒ xiǎo shí hou zhù zài Běi jīng|어렸을 때 베이징에 살았어요.
2/2|笑|xiào|웃다|她笑了。|tā xiào le|그녀가 웃었어요.
2/2|姓|xìng|성;성이 ~이다|你姓什么？|nǐ xìng shén me|성이 뭐예요?
2/2|姓名|xìng míng|성명|请写你的姓名。|qǐng xiě nǐ de xìng míng|성명을 적어 주세요.
2/2|眼睛|yǎn jing|눈|她的眼睛很大。|tā de yǎn jing hěn dà|그녀는 눈이 커요.
2/2|药店|yào diàn|약국|附近有药店吗？|fù jìn yǒu yào diàn ma|근처에 약국이 있어요?
2/2|爷爷|yé ye|할아버지|爷爷在家看电视。|yé ye zài jiā kàn diàn shì|할아버지는 집에서 TV를 보세요.
2/2|一会儿|yī huìr|잠깐, 잠시 후|请等一会儿。|qǐng děng yī huìr|잠시만 기다려 주세요.
2/2|意思|yì si|뜻, 의미|这是什么意思？|zhè shì shén me yì si|이건 무슨 뜻이에요?
2/2|阴|yīn|흐리다|今天天很阴。|jīn tiān tiān hěn yīn|오늘은 날이 흐려요.
2/2|游|yóu|헤엄치다|他游得很快。|tā yóu de hěn kuài|그는 헤엄을 빨리 쳐요.
2/2|有时|yǒu shí|때때로|我有时看电影。|wǒ yǒu shí kàn diàn yǐng|가끔 영화를 봐요.
2/2|右|yòu|오른쪽|请往右走。|qǐng wǎng yòu zǒu|오른쪽으로 가세요.
2/2|鱼|yú|물고기, 생선|我喜欢吃鱼。|wǒ xǐ huan chī yú|생선을 좋아해요.
2/2|站|zhàn|역, 정류장;서다|我下一站下车。|wǒ xià yī zhàn xià chē|저는 다음 역에서 내려요.
2/2|丈夫|zhàng fu|남편|她丈夫是医生。|tā zhàng fu shì yī shēng|그녀의 남편은 의사예요.
2/2|这么|zhè me|이렇게|今天怎么这么热？|jīn tiān zěn me zhè me rè|오늘 왜 이렇게 더워요?
2/2|这样|zhè yàng|이렇게, 이런|这样做很好。|zhè yàng zuò hěn hǎo|이렇게 하면 좋아요.
2/2|着|zhe|~하고 있다(지속)|门开着。|mén kāi zhe|문이 열려 있어요.
2/2|正|zhèng|마침 ~하는 중|我正吃着饭呢。|wǒ zhèng chī zhe fàn ne|지금 밥 먹고 있는 중이에요.
2/2|周|zhōu|주|下周见。|xià zhōu jiàn|다음 주에 봐요.
2/2|自己|zì jǐ|자기 자신|我自己去。|wǒ zì jǐ qù|저 혼자 갈게요.
2/2|走路|zǒu lù|걷다|我走路去学校。|wǒ zǒu lù qù xué xiào|걸어서 학교에 가요.
2/2|足球|zú qiú|축구|他们在踢足球。|tā men zài tī zú qiú|그들은 축구를 하고 있어요.
2/2|左|zuǒ|왼쪽|请往左走。|qǐng wǎng zuǒ zǒu|왼쪽으로 가세요.
`,`
3/3|菜单|cài dān|메뉴판|请给我菜单。|qǐng gěi wǒ cài dān|메뉴판 주세요.
3/3|不用|bù yòng|~할 필요 없다;괜찮아요 (사양)|不用谢。|bù yòng xiè|고맙긴요.
3/3|当然|dāng rán|당연하다, 물론|当然可以。|dāng rán kě yǐ|물론 돼요.
3/3|小心|xiǎo xīn|조심하다|小心，水很热！|xiǎo xīn shuǐ hěn rè|조심해요, 물이 뜨거워요!
3/3|用|yòng|쓰다, 사용하다|我可以用你的电脑吗？|wǒ kě yǐ yòng nǐ de diàn nǎo ma|컴퓨터 좀 써도 돼요?
3/3|帮助|bāng zhù|돕다;도움|谢谢你的帮助。|xiè xie nǐ de bāng zhù|도와줘서 고마워요.
3/3|见面|jiàn miàn|만나다|我们几点见面？|wǒ men jǐ diǎn jiàn miàn|우리 몇 시에 만나요?
3/3|换|huàn|바꾸다, 교환하다|我想换一件衣服。|wǒ xiǎng huàn yī jiàn yī fu|옷을 다른 것으로 바꾸고 싶어요.
3/3|拍照|pāi zhào|사진을 찍다|请帮我拍照。|qǐng bāng wǒ pāi zhào|사진 좀 찍어 주세요.
3/3|借|jiè|빌리다;빌려주다|我想借这本书。|wǒ xiǎng jiè zhè běn shū|이 책을 빌리고 싶어요.
3/3|放|fàng|놓다, 두다|书放在桌子上。|shū fàng zài zhuō zi shang|책은 책상 위에 놓여 있어요.
3/3|打算|dǎ suàn|~할 계획이다;계획|你打算什么时候去？|nǐ dǎ suàn shén me shí hou qù|언제 갈 계획이에요?
3/3|担心|dān xīn|걱정하다|妈妈很担心我。|mā ma hěn dān xīn wǒ|엄마는 저를 많이 걱정하세요.
3/3|回答|huí dá|대답하다;대답|请回答我的问题。|qǐng huí dá wǒ de wèn tí|제 질문에 대답해 주세요.
3/3|练习|liàn xí|연습하다;연습 문제|我在练习说汉语。|wǒ zài liàn xí shuō Hàn yǔ|저는 중국어 말하기를 연습하고 있어요.
3/3|参加|cān jiā|참가하다, 참석하다|你想参加吗？|nǐ xiǎng cān jiā ma|참가하고 싶어요?
3/3|离开|lí kāi|떠나다|他昨天离开北京了。|tā zuó tiān lí kāi Běi jīng le|그는 어제 베이징을 떠났어요.
3/3|发现|fā xiàn|발견하다, 알아차리다|我发现他不在家。|wǒ fā xiàn tā bù zài jiā|그가 집에 없다는 것을 알았어요.
3/3|选择|xuǎn zé|고르다, 선택하다;선택|你选择哪个？|nǐ xuǎn zé nǎ ge|어느 것을 선택할래요?
3/3|完成|wán chéng|끝내다, 완성하다|工作都完成了。|gōng zuò dōu wán chéng le|일을 다 끝냈어요.
3/3|饿|è|배고프다|我饿了，想吃饭。|wǒ è le xiǎng chī fàn|배고파서 밥 먹고 싶어요.
3/3|饱|bǎo|배부르다|我吃饱了。|wǒ chī bǎo le|배부르게 먹었어요.
3/3|难|nán|어렵다|这个题太难了，我不会。|zhè ge tí tài nán le wǒ bù huì|이 문제는 너무 어려워서 못 풀겠어요.
3/3|简单|jiǎn dān|간단하다, 쉽다|这个问题很简单。|zhè ge wèn tí hěn jiǎn dān|이 문제는 간단해요.
3/3|方便|fāng biàn|편리하다|坐地铁很方便。|zuò dì tiě hěn fāng biàn|지하철을 타면 편리해요.
3/3|干净|gān jìng|깨끗하다|房间很干净。|fáng jiān hěn gān jìng|방이 깨끗해요.
3/3|安静|ān jìng|조용하다|图书馆里很安静。|tú shū guǎn li hěn ān jìng|도서관 안은 조용해요.
3/3|新鲜|xīn xiān|신선하다|水果很新鲜。|shuǐ guǒ hěn xīn xiān|과일이 신선해요.
3/3|重要|zhòng yào|중요하다|明天的考试很重要。|míng tiān de kǎo shì hěn zhòng yào|내일 시험은 중요해요.
3/3|地方|dì fang|곳, 장소|这是什么地方？|zhè shì shén me dì fang|여기는 어떤 곳이에요?
3/3|地图|dì tú|지도|你有北京地图吗？|nǐ yǒu Běi jīng dì tú ma|베이징 지도 있어요?
3/3|护照|hù zhào|여권|出国要带护照。|chū guó yào dài hù zhào|외국에 나갈 때는 여권을 가져가야 해요.
3/3|行李|xíng li|짐, 수하물|我的行李在哪儿？|wǒ de xíng li zài nǎr|제 짐이 어디 있어요?
3/3|银行|yín háng|은행|我去银行换钱。|wǒ qù yín háng huàn qián|은행에 돈을 바꾸러 가요.
3/3|信用卡|xìn yòng kǎ|신용카드|可以用信用卡吗？|kě yǐ yòng xìn yòng kǎ ma|신용카드를 써도 돼요?
3/3|饮料|yǐn liào|음료|你想喝什么饮料？|nǐ xiǎng hē shén me yǐn liào|어떤 음료를 마시고 싶어요?
3/3|啤酒|pí jiǔ|맥주|爸爸喜欢喝啤酒。|bà ba xǐ huan hē pí jiǔ|아빠는 맥주를 좋아하세요.
3/3|音乐|yīn yuè|음악|我喜欢听音乐。|wǒ xǐ huan tīng yīn yuè|저는 음악 듣는 것을 좋아해요.
3/3|作业|zuò yè|숙제|我在写作业。|wǒ zài xiě zuò yè|저는 숙제하고 있어요.
3/3|周末|zhōu mò|주말|这个周末你忙吗？|zhè ge zhōu mò nǐ máng ma|이번 주말에 바빠요?
3/3|机会|jī huì|기회|我有机会去中国工作了。|wǒ yǒu jī huì qù Zhōng guó gōng zuò le|중국에 가서 일할 기회가 생겼어요.
3/3|应该|yīng gāi|(마땅히) ~해야 한다|你应该多休息。|nǐ yīng gāi duō xiū xi|많이 쉬어야 해요.
3/3|一定|yī dìng|꼭, 반드시|我明天一定来。|wǒ míng tiān yī dìng lái|내일 꼭 올게요.
3/3|马上|mǎ shàng|곧, 바로|我马上到。|wǒ mǎ shàng dào|곧 도착해요.
3/3|一直|yī zhí|계속, 줄곧;곧장|请一直走。|qǐng yī zhí zǒu|곧장 가세요.
3/3|特别|tè bié|특히, 아주;특별하다|今天特别热。|jīn tiān tè bié rè|오늘은 유난히 더워요.
3/3|刚才|gāng cái|방금, 조금 전|刚才谁来了？|gāng cái shéi lái le|방금 누가 왔어요?
3/3|突然|tū rán|갑자기;갑작스럽다|昨天突然下雨了。|zuó tiān tū rán xià yǔ le|어제 갑자기 비가 왔어요.
3/3|然后|rán hòu|그다음에, 그러고 나서|我先吃饭，然后去学校。|wǒ xiān chī fàn rán hòu qù xué xiào|저는 먼저 밥을 먹고 그다음에 학교에 가요.
3/3|如果|rú guǒ|만약 ~이라면|如果下雨，我就不去。|rú guǒ xià yǔ wǒ jiù bù qù|비가 오면 저는 안 가요.
3/3|试|shì|시험 삼아 해 보다|你试一下这件。|nǐ shì yī xià zhè jiàn|이 옷을 입어 보세요.
3/3|斤|jīn|근 (500g)|我要两斤苹果。|wǒ yào liǎng jīn píng guǒ|사과 두 근 주세요.
3/3|丢|diū|잃어버리다;버리다|我的护照丢了。|wǒ de hù zhào diū le|여권을 잃어버렸어요.
3/3|扫|sǎo|스캔하다;쓸다|请扫一下二维码。|qǐng sǎo yī xià èr wéi mǎ|QR코드를 스캔해 주세요.
3/3|加|jiā|더하다, 추가하다|请加一个菜。|qǐng jiā yī ge cài|요리 하나 추가해 주세요.
3/3|别的|bié de|다른 것, 다른|有别的颜色吗？|yǒu bié de yán sè ma|다른 색 있어요?
3/3|外卖|wài mài|배달 음식|今天我们吃外卖吧。|jīn tiān wǒ men chī wài mài ba|오늘은 배달시켜 먹어요.
3/3|感冒|gǎn mào|감기에 걸리다;감기|我感冒了。|wǒ gǎn mào le|저 감기 걸렸어요.
3/3|发烧|fā shāo|열이 나다|孩子发烧了。|hái zi fā shāo le|아이가 열이 나요.
3/3|阿姨|ā yí|아주머니, 이모|阿姨好！|ā yí hǎo|아주머니, 안녕하세요!
3/3|矮|ǎi|키가 작다, 낮다|他比我矮。|tā bǐ wǒ ǎi|그는 저보다 키가 작아요.
3/3|爱人|ài ren|배우자|我和爱人结婚十年了。|wǒ hé ài ren jié hūn shí nián le|배우자와 결혼한 지 10년 됐어요.
3/3|安全|ān quán|안전하다;안전|这里很安全。|zhè li hěn ān quán|여기는 안전해요.
3/3|把|bǎ|~을(를)(목적어를 앞세움);자루(손잡이 있는 것을 세는 말)|请把门关上。|qǐng bǎ mén guān shàng|문을 닫아 주세요.
3/3|班级|bān jí|학급|我们班级有三十个人。|wǒ men bān jí yǒu sān shí ge rén|우리 학급은 서른 명이에요.
3/3|搬|bān|옮기다|请帮我搬桌子。|qǐng bāng wǒ bān zhuō zi|책상 옮기는 걸 도와주세요.
3/3|搬家|bān jiā|이사하다|我下个月搬家。|wǒ xià ge yuè bān jiā|다음 달에 이사해요.
3/3|办|bàn|하다, 처리하다|这件事怎么办？|zhè jiàn shì zěn me bàn|이 일은 어떻게 하죠?
3/3|办法|bàn fǎ|방법|你有什么办法？|nǐ yǒu shén me bàn fǎ|무슨 방법이 있어요?
3/3|办公室|bàn gōng shì|사무실|老师在办公室。|lǎo shī zài bàn gōng shì|선생님은 사무실에 계세요.
3/3|半天|bàn tiān|한참;반나절|我等了半天。|wǒ děng le bàn tiān|한참 기다렸어요.
3/3|报纸|bào zhǐ|신문|爸爸在看报纸。|bà ba zài kàn bào zhǐ|아빠는 신문을 보고 계세요.
3/3|北|běi|북쪽|请往北走。|qǐng wǎng běi zǒu|북쪽으로 가세요.
3/3|北方|běi fāng|북방, 북쪽 지방|北方冬天很冷。|běi fāng dōng tiān hěn lěng|북쪽 지방은 겨울이 추워요.
3/3|被|bèi|~에게 ~당하다|我的书被他拿走了。|wǒ de shū bèi tā ná zǒu le|제 책을 그가 가져갔어요.
3/3|比较|bǐ jiào|비교적;비교하다|今天比较热。|jīn tiān bǐ jiào rè|오늘은 비교적 더워요.
3/3|比如|bǐ rú|예를 들면|我喜欢运动，比如游泳。|wǒ xǐ huan yùn dòng bǐ rú yóu yǒng|저는 운동을 좋아해요, 예를 들면 수영이요.
3/3|比赛|bǐ sài|시합|明天有足球比赛。|míng tiān yǒu zú qiú bǐ sài|내일 축구 시합이 있어요.
3/3|笔记|bǐ jì|필기, 노트|请记笔记。|qǐng jì bǐ jì|필기하세요.
3/3|笔记本|bǐ jì běn|노트;노트북|我买了一个笔记本。|wǒ mǎi le yī ge bǐ jì běn|노트를 하나 샀어요.
3/3|必须|bì xū|반드시 ~해야 한다|我必须走了。|wǒ bì xū zǒu le|저는 꼭 가야 해요.
3/3|变|biàn|변하다|天气变冷了。|tiān qì biàn lěng le|날씨가 추워졌어요.
3/3|变成|biàn chéng|~으로 변하다|水变成了冰。|shuǐ biàn chéng le bīng|물이 얼음이 됐어요.
3/3|变化|biàn huà|변화;변화하다|北京变化很大。|Běi jīng biàn huà hěn dà|베이징은 많이 변했어요.
3/3|遍|biàn|번, 차례|请再说一遍。|qǐng zài shuō yī biàn|다시 한 번 말해 주세요.
3/3|表演|biǎo yǎn|공연하다;공연|她表演得很好。|tā biǎo yǎn de hěn hǎo|그녀는 공연을 잘했어요.
3/3|别人|bié ren|다른 사람|别告诉别人。|bié gào su bié ren|다른 사람에게 말하지 마세요.
3/3|宾馆|bīn guǎn|호텔|宾馆在车站旁边。|bīn guǎn zài chē zhàn páng biān|호텔은 역 옆에 있어요.
3/3|冰|bīng|얼음;차갑다|我要冰水。|wǒ yào bīng shuǐ|얼음물 주세요.
3/3|冰激凌|bīng jī líng|아이스크림|孩子喜欢吃冰激凌。|hái zi xǐ huan chī bīng jī líng|아이는 아이스크림을 좋아해요.
3/3|冰箱|bīng xiāng|냉장고|牛奶在冰箱里。|niú nǎi zài bīng xiāng li|우유는 냉장고에 있어요.
3/3|病人|bìng rén|환자|医生在看病人。|yī shēng zài kàn bìng rén|의사가 환자를 진료하고 있어요.
3/3|不但|bù dàn|~뿐만 아니라|他不但会唱歌，而且会跳舞。|tā bù dàn huì chàng gē ér qiě huì tiào wǔ|그는 노래뿐 아니라 춤도 춰요.
3/3|不见|bù jiàn|안 보이다, 없어지다|我的手机不见了。|wǒ de shǒu jī bù jiàn le|휴대폰이 없어졌어요.
3/3|不久|bù jiǔ|머지않아, 얼마 안 되어|他不久就回来。|tā bù jiǔ jiù huí lai|그는 곧 돌아와요.
3/3|不同|bù tóng|다르다|我们的爱好不同。|wǒ men de ài hào bù tóng|우리는 취미가 달라요.
3/3|不行|bù xíng|안 된다|这样不行。|zhè yàng bù xíng|이러면 안 돼요.
3/3|才|cái|그제야, 겨우|他十点才起床。|tā shí diǎn cái qǐ chuáng|그는 열 시에야 일어났어요.
3/3|草|cǎo|풀|牛在吃草。|niú zài chī cǎo|소가 풀을 뜯고 있어요.
3/3|草地|cǎo dì|풀밭|我们坐在草地上。|wǒ men zuò zài cǎo dì shang|우리는 풀밭에 앉았어요.
3/3|层|céng|층|我住在三层。|wǒ zhù zài sān céng|저는 3층에 살아요.
3/3|查|chá|찾아보다, 조사하다|我查一下词典。|wǒ chá yī xià cí diǎn|사전을 찾아볼게요.
3/3|差|chà|부족하다;나쁘다|现在差五分八点。|xiàn zài chà wǔ fēn bā diǎn|지금 8시 5분 전이에요.
3/3|差不多|chà bù duō|비슷하다, 거의|我们差不多高。|wǒ men chà bù duō gāo|우리는 키가 비슷해요.
3/3|尝|cháng|맛보다|你尝一下。|nǐ cháng yī xià|맛 좀 보세요.
3/3|常|cháng|자주|我常去图书馆。|wǒ cháng qù tú shū guǎn|저는 도서관에 자주 가요.
3/3|常常|cháng cháng|늘, 자주|他常常迟到。|tā cháng cháng chí dào|그는 자주 지각해요.
3/3|常见|cháng jiàn|흔하다|这是很常见的问题。|zhè shì hěn cháng jiàn de wèn tí|이건 흔한 문제예요.
3/3|常用|cháng yòng|자주 쓰다|这个汉字很常用。|zhè ge Hàn zì hěn cháng yòng|이 한자는 자주 써요.
3/3|衬衫|chèn shān|셔츠|他上班常穿衬衫。|tā shàng bān cháng chuān chèn shān|그는 출근할 때 자주 셔츠를 입어요.
3/3|成绩|chéng jì|성적|他的成绩很好。|tā de chéng jì hěn hǎo|그는 성적이 좋아요.
3/3|城市|chéng shì|도시|北京是个大城市。|Běi jīng shì ge dà chéng shì|베이징은 큰 도시예요.
3/3|迟到|chí dào|지각하다|对不起，我迟到了。|duì bu qǐ wǒ chí dào le|늦어서 죄송해요.
3/3|出发|chū fā|출발하다|我们几点出发？|wǒ men jǐ diǎn chū fā|우리 몇 시에 출발해요?
3/3|出生|chū shēng|태어나다|我出生在北京。|wǒ chū shēng zài Běi jīng|저는 베이징에서 태어났어요.
3/3|出院|chū yuàn|퇴원하다|爷爷明天出院。|yé ye míng tiān chū yuàn|할아버지는 내일 퇴원하세요.
3/3|初中|chū zhōng|중학교|弟弟上初中。|dì di shàng chū zhōng|남동생은 중학교에 다녀요.
3/3|除了|chú le|~을 제외하고|除了他，我们都去。|chú le tā wǒ men dōu qù|그 말고는 우리 모두 가요.
3/3|船|chuán|배|我们坐船去吧。|wǒ men zuò chuán qù ba|우리 배 타고 가요.
3/3|春天|chūn tiān|봄|春天到了，花都开了。|chūn tiān dào le huā dōu kāi le|봄이 와서 꽃이 다 피었어요.
3/3|词典|cí diǎn|사전|不认识的字可以查词典。|bù rèn shi de zì kě yǐ chá cí diǎn|모르는 글자는 사전에서 찾아보면 돼요.
3/3|聪明|cōng ming|똑똑하다|这孩子很聪明，一学就会。|zhè hái zi hěn cōng ming yī xué jiù huì|이 아이는 똑똑해서 배우면 바로 할 줄 알아요.
3/3|打扫|dǎ sǎo|청소하다|我在打扫房间。|wǒ zài dǎ sǎo fáng jiān|방을 청소하고 있어요.
3/3|大概|dà gài|대략, 아마|大概要一个小时。|dà gài yào yī ge xiǎo shí|대략 한 시간 걸려요.
3/3|大人|dà ren|어른|大人不在家。|dà ren bù zài jiā|어른들은 집에 안 계세요.
3/3|大小|dà xiǎo|크기|这件衣服大小正好。|zhè jiàn yī fu dà xiǎo zhèng hǎo|이 옷은 크기가 딱 맞아요.
3/3|大熊猫|dà xióng māo|판다|我想看大熊猫。|wǒ xiǎng kàn dà xióng māo|판다를 보고 싶어요.
3/3|大衣|dà yī|외투|天冷了，穿上大衣吧。|tiān lěng le chuān shàng dà yī ba|날이 추워졌으니 외투를 입어요.
3/3|带|dài|가지고 가다, 데리고 가다|别忘了带手机。|bié wàng le dài shǒu jī|휴대폰 챙기는 걸 잊지 마세요.
3/3|蛋糕|dàn gāo|케이크|我们吃生日蛋糕吧。|wǒ men chī shēng rì dàn gāo ba|생일 케이크 먹어요.
3/3|到处|dào chù|곳곳에|路上到处是车。|lù shang dào chù shì chē|길이 온통 차예요.
3/3|得到|dé dào|얻다, 받다|我得到了很多帮助。|wǒ dé dào le hěn duō bāng zhù|많은 도움을 받았어요.
3/3|得分|dé fēn|득점하다;점수|这场比赛他得分最多。|zhè chǎng bǐ sài tā dé fēn zuì duō|이번 경기에서는 그가 득점을 가장 많이 했어요.
3/3|的话|de huà|~라면|下雨的话，我们不去。|xià yǔ de huà wǒ men bù qù|비가 오면 우리는 안 가요.
3/3|灯|dēng|등, 불|请开灯。|qǐng kāi dēng|불을 켜 주세요.
3/3|地点|dì diǎn|장소|见面地点在哪儿？|jiàn miàn dì diǎn zài nǎr|만날 장소는 어디예요?
3/3|电|diàn|전기;(기기의) 배터리|手机没电了。|shǒu jī méi diàn le|휴대폰 배터리가 없어요.
3/3|电梯|diàn tī|엘리베이터|我们坐电梯上去吧。|wǒ men zuò diàn tī shàng qu ba|엘리베이터 타고 올라가요.
3/3|电子书|diàn zǐ shū|전자책|我喜欢看电子书。|wǒ xǐ huan kàn diàn zǐ shū|전자책 읽기를 좋아해요.
3/3|东|dōng|동쪽|太阳从东边出来。|tài yáng cóng dōng bian chū lai|해는 동쪽에서 떠요.
3/3|东北|dōng běi|동북쪽;(중국) 동북 지방|我家在东北。|wǒ jiā zài dōng běi|우리 집은 동북 지방에 있어요.
3/3|东方|dōng fāng|동방, 동쪽|东方的天亮了。|dōng fāng de tiān liàng le|동쪽 하늘이 밝았어요.
3/3|东南|dōng nán|동남쪽|车站在东南边。|chē zhàn zài dōng nán bian|역은 동남쪽에 있어요.
3/3|冬天|dōng tiān|겨울|这里冬天常常下雪。|zhè li dōng tiān cháng cháng xià xuě|여기는 겨울에 눈이 자주 와요.
3/3|懂得|dǒng de|알다, 이해하다|他懂得很多。|tā dǒng de hěn duō|그는 아는 게 많아요.
3/3|动物|dòng wù|동물|你最喜欢什么动物？|nǐ zuì xǐ huan shén me dòng wù|어떤 동물을 가장 좋아해요?
3/3|动物园|dòng wù yuán|동물원|我们去动物园吧。|wǒ men qù dòng wù yuán ba|우리 동물원 가요.
3/3|短|duǎn|짧다|这条裤子太短了。|zhè tiáo kù zi tài duǎn le|이 바지는 너무 짧아요.
3/3|短裤|duǎn kù|반바지|夏天我穿短裤。|xià tiān wǒ chuān duǎn kù|여름에는 반바지를 입어요.
3/3|段|duàn|단락, 구간, 토막|这段路很长。|zhè duàn lù hěn cháng|이 구간은 길어요.
3/3|锻炼|duàn liàn|단련하다, 운동하다|他每天锻炼身体。|tā měi tiān duàn liàn shēn tǐ|그는 매일 운동해요.
3/3|对话|duì huà|대화|我们听一段对话。|wǒ men tīng yī duàn duì huà|대화 한 편을 들어 봐요.
3/3|而且|ér qiě|게다가|这里很大，而且很新。|zhè li hěn dà ér qiě hěn xīn|여기는 크고 게다가 새것이에요.
3/3|耳朵|ěr duo|귀|小狗的耳朵很长。|xiǎo gǒu de ěr duo hěn cháng|강아지의 귀가 길어요.
3/3|耳机|ěr jī|이어폰|我的耳机坏了。|wǒ de ěr jī huài le|이어폰이 고장 났어요.
3/3|发|fā|보내다, 발송하다|我给你发邮件。|wǒ gěi nǐ fā yóu jiàn|메일 보낼게요.
3/3|发生|fā shēng|발생하다|发生什么事了？|fā shēng shén me shì le|무슨 일이 생겼어요?
3/3|发展|fā zhǎn|발전하다;발전|这个城市发展很快。|zhè ge chéng shì fā zhǎn hěn kuài|이 도시는 빠르게 발전해요.
3/3|方便面|fāng biàn miàn|즉석 라면|没时间做饭，就吃方便面。|méi shí jiān zuò fàn jiù chī fāng biàn miàn|밥할 시간이 없으면 라면을 먹어요.
3/3|方法|fāng fǎ|방법|这个方法很好。|zhè ge fāng fǎ hěn hǎo|이 방법은 좋아요.
3/3|方向|fāng xiàng|방향|你走错方向了。|nǐ zǒu cuò fāng xiàng le|방향을 잘못 갔어요.
3/3|房子|fáng zi|집|他们的房子很大。|tā men de fáng zi hěn dà|그들의 집은 커요.
3/3|放假|fàng jià|방학하다, (휴일이라) 쉬다|学校什么时候放假？|xué xiào shén me shí hou fàng jià|학교는 언제 방학해요?
3/3|放心|fàng xīn|안심하다|你放心吧。|nǐ fàng xīn ba|안심하세요.
3/3|放学|fàng xué|하교하다|孩子下午四点放学。|hái zi xià wǔ sì diǎn fàng xué|아이는 오후 4시에 하교해요.
3/3|分开|fēn kāi|따로 하다, 헤어지다;나누다|我们分开走吧。|wǒ men fēn kāi zǒu ba|우리 따로 가요.
3/3|风|fēng|바람|今天风很大。|jīn tiān fēng hěn dà|오늘은 바람이 세요.
3/3|封|fēng|통(편지를 세는 말)|我收到一封信。|wǒ shōu dào yī fēng xìn|편지 한 통을 받았어요.
3/3|夫妻|fū qī|부부|他们夫妻有两个孩子。|tā men fū qī yǒu liǎng ge hái zi|그 부부는 아이가 둘 있어요.
3/3|服务|fú wù|서비스;봉사하다|这里的服务很好。|zhè li de fú wù hěn hǎo|여기는 서비스가 좋아요.
3/3|附近|fù jìn|근처|附近有超市吗？|fù jìn yǒu chāo shì ma|근처에 마트가 있어요?
3/3|复习|fù xí|복습하다|我在复习汉语。|wǒ zài fù xí Hàn yǔ|중국어를 복습하고 있어요.
3/3|该|gāi|~해야 한다|我该走了。|wǒ gāi zǒu le|가야겠어요.
3/3|感到|gǎn dào|느끼다|我感到很高兴。|wǒ gǎn dào hěn gāo xìng|저는 정말 기뻐요.
3/3|感兴趣|gǎn xìng qù|흥미가 있다|我对汉语感兴趣。|wǒ duì Hàn yǔ gǎn xìng qù|저는 중국어에 관심이 있어요.
3/3|干|gàn|(일을) 하다|你在干什么？|nǐ zài gàn shén me|뭐 하고 있어요?
3/3|刚|gāng|막, 방금|我刚到家。|wǒ gāng dào jiā|방금 집에 도착했어요.
3/3|刚刚|gāng gāng|방금|他刚刚走。|tā gāng gāng zǒu|그는 방금 갔어요.
3/3|高铁|gāo tiě|고속철도|我们坐高铁去。|wǒ men zuò gāo tiě qù|우리는 고속철을 타고 가요.
3/3|根据|gēn jù|~에 근거하여;근거|根据天气决定吧。|gēn jù tiān qì jué dìng ba|날씨를 보고 정해요.
3/3|更|gèng|더욱|今天更冷。|jīn tiān gèng lěng|오늘이 더 추워요.
3/3|工作日|gōng zuò rì|근무일|工作日我很忙。|gōng zuò rì wǒ hěn máng|평일에는 바빠요.
3/3|公斤|gōng jīn|킬로그램|苹果十块钱一公斤。|píng guǒ shí kuài qián yī gōng jīn|사과는 1킬로에 10위안이에요.
3/3|公园|gōng yuán|공원|我们去公园走走。|wǒ men qù gōng yuán zǒu zou|공원에 산책 가요.
3/3|故事|gù shi|이야기|妈妈给我讲故事。|mā ma gěi wǒ jiǎng gù shi|엄마가 이야기를 들려줘요.
3/3|刮|guā|(바람이) 불다|外面刮风了。|wài miàn guā fēng le|밖에 바람이 불어요.
3/3|关|guān|닫다, 끄다|请关灯。|qǐng guān dēng|불을 꺼 주세요.
3/3|关机|guān jī|전원을 끄다|我的手机关机了。|wǒ de shǒu jī guān jī le|휴대폰이 꺼졌어요.
3/3|关系|guān xi|관계|我们关系很好。|wǒ men guān xi hěn hǎo|우리는 사이가 좋아요.
3/3|关心|guān xīn|관심을 갖다, 걱정해 주다|老师很关心学生。|lǎo shī hěn guān xīn xué sheng|선생님은 학생을 많이 챙겨요.
3/3|关于|guān yú|~에 관하여|这是关于中国的书。|zhè shì guān yú Zhōng guó de shū|이건 중국에 관한 책이에요.
3/3|关注|guān zhù|주목하다, (SNS에서) 팔로우하다|很多人关注这件事。|hěn duō rén guān zhù zhè jiàn shì|많은 사람이 이 일에 주목해요.
3/3|国家|guó jiā|나라|中国是一个大国家。|Zhōng guó shì yī ge dà guó jiā|중국은 큰 나라예요.
3/3|过节|guò jié|명절을 쇠다|我们回家过节。|wǒ men huí jiā guò jié|집에 가서 명절을 쇠요.
3/3|害怕|hài pà|무서워하다|我害怕小狗。|wǒ hài pà xiǎo gǒu|저는 강아지를 무서워해요.
3/3|海|hǎi|바다|我想去看海。|wǒ xiǎng qù kàn hǎi|바다를 보러 가고 싶어요.
3/3|好多|hǎo duō|아주 많다|公园里有好多人。|gōng yuán li yǒu hǎo duō rén|공원에 사람이 아주 많아요.
3/3|好久|hǎo jiǔ|오랫동안|好久不见！|hǎo jiǔ bù jiàn|오랜만이에요!
3/3|好像|hǎo xiàng|~인 것 같다|好像要下雨了。|hǎo xiàng yào xià yǔ le|비가 올 것 같아요.
3/3|号码|hào mǎ|번호|你的电话号码是多少？|nǐ de diàn huà hào mǎ shì duō shao|전화번호가 뭐예요?
3/3|合适|hé shì|알맞다|这件衣服很合适。|zhè jiàn yī fu hěn hé shì|이 옷은 잘 맞아요.
3/3|河|hé|강|河里有很多鱼。|hé li yǒu hěn duō yú|강에 물고기가 많아요.
3/3|黑板|hēi bǎn|칠판|老师在黑板上写字。|lǎo shī zài hēi bǎn shang xiě zì|선생님이 칠판에 글씨를 써요.
3/3|红绿灯|hóng lǜ dēng|신호등|前面有红绿灯。|qián miàn yǒu hóng lǜ dēng|앞에 신호등이 있어요.
3/3|后来|hòu lái|그 후에|后来他回去了。|hòu lái tā huí qu le|그 후 그는 돌아갔어요.
3/3|后年|hòu nián|내후년|我后年回国。|wǒ hòu nián huí guó|저는 내후년에 귀국해요.
3/3|后天|hòu tiān|모레|后天见。|hòu tiān jiàn|모레 봐요.
3/3|花园|huā yuán|화원, 정원|学校里有个花园。|xué xiào li yǒu ge huā yuán|학교에 정원이 있어요.
3/3|画家|huà jiā|화가|这位画家画得很好。|zhè wèi huà jiā huà de hěn hǎo|이 화가는 그림을 잘 그려요.
3/3|欢迎|huān yíng|환영하다|欢迎你来中国！|huān yíng nǐ lái Zhōng guó|중국에 오신 걸 환영해요!
3/3|环境|huán jìng|환경|这里的环境很好。|zhè li de huán jìng hěn hǎo|여기는 환경이 좋아요.
3/3|黄色|huáng sè|노란색|那个黄色的包是我的。|nà ge huáng sè de bāo shì wǒ de|그 노란 가방은 제 거예요.
3/3|会议|huì yì|회의|下午有一个会议。|xià wǔ yǒu yī ge huì yì|오후에 회의가 있어요.
3/3|或|huò|또는|请打电话或发邮件。|qǐng dǎ diàn huà huò fā yóu jiàn|전화나 메일 주세요.
3/3|或者|huò zhě|또는, 아니면|喝茶或者喝水都行。|hē chá huò zhě hē shuǐ dōu xíng|차나 물 다 돼요.
3/3|几乎|jī hū|거의|我几乎忘了。|wǒ jī hū wàng le|거의 잊을 뻔했어요.
3/3|鸡|jī|닭|我喜欢吃鸡肉。|wǒ xǐ huan chī jī ròu|닭고기를 좋아해요.
3/3|极|jí|아주, 극히|今天好极了。|jīn tiān hǎo jí le|오늘은 정말 좋아요.
3/3|急|jí|급하다;조급해하다|别急，还有时间。|bié jí hái yǒu shí jiān|서두르지 마세요, 시간 있어요.
3/3|记|jì|기억하다, 적다|请记一下我的号码。|qǐng jì yī xià wǒ de hào mǎ|제 번호를 적어 주세요.
3/3|季|jì|계절|一年有四季。|yī nián yǒu sì jì|1년에는 사계절이 있어요.
3/3|季节|jì jié|계절|你喜欢哪个季节？|nǐ xǐ huan nǎ ge jì jié|어느 계절을 좋아해요?
3/3|假期|jià qī|휴가, 방학|假期你去哪儿？|jià qī nǐ qù nǎr|휴가에 어디 가요?
3/3|坚持|jiān chí|꾸준히 하다|他每天坚持跑步。|tā měi tiān jiān chí pǎo bù|그는 매일 꾸준히 달려요.
3/3|检查|jiǎn chá|검사하다, 점검하다;검사|医生给我检查身体。|yī shēng gěi wǒ jiǎn chá shēn tǐ|의사가 저를 진찰해요.
3/3|检票|jiǎn piào|검표하다|请在这儿检票。|qǐng zài zhèr jiǎn piào|여기서 표 검사를 받으세요.
3/3|健康|jiàn kāng|건강;건강하다|身体健康很重要。|shēn tǐ jiàn kāng hěn zhòng yào|건강은 중요해요.
3/3|讲|jiǎng|말하다, 설명하다|老师讲得很清楚。|lǎo shī jiǎng de hěn qīng chu|선생님은 분명하게 설명해요.
3/3|角|jiǎo|자오(0.1위안);모서리, 각|这个本子五角钱。|zhè ge běn zi wǔ jiǎo qián|이 공책은 5자오예요.
3/3|脚|jiǎo|발|我的脚很疼。|wǒ de jiǎo hěn téng|발이 아파요.
3/3|接|jiē|마중하다;받다|我去机场接你。|wǒ qù jī chǎng jiē nǐ|공항에 마중 갈게요.
3/3|街|jiē|거리|这条街上有很多商店。|zhè tiáo jiē shang yǒu hěn duō shāng diàn|이 거리에는 가게가 많아요.
3/3|节|jié|교시 (수업을 세는 말);명절|今天有三节课。|jīn tiān yǒu sān jié kè|오늘 수업이 세 교시 있어요.
3/3|节目|jié mù|프로그램|这个节目很好看。|zhè ge jié mù hěn hǎo kàn|이 프로그램은 재미있어요.
3/3|节日|jié rì|명절, 기념일|节日快乐！|jié rì kuài lè|즐거운 명절 되세요!
3/3|结婚|jié hūn|결혼하다|他们明年结婚。|tā men míng nián jié hūn|그들은 내년에 결혼해요.
3/3|结束|jié shù|끝나다;끝내다|会议结束了。|huì yì jié shù le|회의가 끝났어요.
3/3|姐妹|jiě mèi|자매|她们是姐妹。|tā men shì jiě mèi|그녀들은 자매예요.
3/3|解决|jiě jué|해결하다|问题解决了。|wèn tí jiě jué le|문제가 해결됐어요.
3/3|经过|jīng guò|지나가다, 거치다;경위, 과정|我每天经过公园。|wǒ měi tiān jīng guò gōng yuán|저는 매일 공원을 지나요.
3/3|经理|jīng lǐ|관리자, 매니저|他是我们的经理。|tā shì wǒ men de jīng lǐ|그는 우리 매니저예요.
3/3|久|jiǔ|오래다|你等很久了吗？|nǐ děng hěn jiǔ le ma|오래 기다렸어요?
3/3|酒|jiǔ|술|我不喝酒。|wǒ bù hē jiǔ|저는 술을 안 마셔요.
3/3|旧|jiù|낡다, 오래되다|这件衣服太旧了。|zhè jiàn yī fu tài jiù le|이 옷은 너무 낡았어요.
3/3|句|jù|마디, 문장|请说一句话。|qǐng shuō yī jù huà|한마디 해 주세요.
3/3|句子|jù zi|문장|请用这个词写一个句子。|qǐng yòng zhè ge cí xiě yī ge jù zi|이 단어로 문장을 하나 써 보세요.
3/3|决定|jué dìng|결정하다;결정|我决定学汉语。|wǒ jué dìng xué Hàn yǔ|중국어를 배우기로 했어요.
3/3|卡|kǎ|카드|可以用卡吗？|kě yǐ yòng kǎ ma|카드 돼요?
3/3|开花|kāi huā|꽃이 피다|春天到了，树开花了。|chūn tiān dào le shù kāi huā le|봄이 되어 나무에 꽃이 피었어요.
3/3|开会|kāi huì|회의하다|经理正在开会。|jīng lǐ zhèng zài kāi huì|매니저는 회의 중이에요.
3/3|开机|kāi jī|전원을 켜다|请开机。|qǐng kāi jī|전원을 켜 주세요.
3/3|开心|kāi xīn|즐겁다|今天我很开心。|jīn tiān wǒ hěn kāi xīn|오늘 아주 즐거워요.
3/3|看来|kàn lái|보아하니|看来要下雨了。|kàn lái yào xià yǔ le|보아하니 비가 오겠어요.
3/3|可|kě|정말, 절대 (강조);하지만|这可不行。|zhè kě bù xíng|이건 정말 안 돼요.
3/3|可爱|kě ài|귀엽다|这只小狗很可爱。|zhè zhī xiǎo gǒu hěn kě ài|이 강아지는 귀여워요.
3/3|可是|kě shì|하지만|我想买，可是太贵了。|wǒ xiǎng mǎi kě shì tài guì le|사고 싶지만 너무 비싸요.
3/3|渴|kě|목마르다|我很渴。|wǒ hěn kě|목이 말라요.
3/3|刻|kè|15분|现在三点一刻。|xiàn zài sān diǎn yī kè|지금 3시 15분이에요.
3/3|客人|kè rén|손님|家里来客人了。|jiā li lái kè rén le|집에 손님이 왔어요.
3/3|课本|kè běn|교과서|请打开课本。|qǐng dǎ kāi kè běn|교과서를 펴세요.
3/3|课文|kè wén|본문|请读课文。|qǐng dú kè wén|본문을 읽으세요.
3/3|空调|kōng tiáo|에어컨|太热了，开空调吧。|tài rè le kāi kōng tiáo ba|너무 더우니 에어컨을 켜요.
3/3|哭|kū|울다|孩子哭了。|hái zi kū le|아이가 울어요.
3/3|筷子|kuài zi|젓가락|请给我一双筷子。|qǐng gěi wǒ yī shuāng kuài zi|젓가락 한 벌 주세요.
3/3|矿泉水|kuàng quán shuǐ|생수|我要一瓶矿泉水。|wǒ yào yī píng kuàng quán shuǐ|생수 한 병 주세요.
3/3|来自|lái zì|~에서 오다|我来自韩国。|wǒ lái zì Hán guó|저는 한국에서 왔어요.
3/3|蓝|lán|파랗다|天很蓝。|tiān hěn lán|하늘이 파래요.
3/3|老|lǎo|늙다, 오래되다|他是我的老朋友。|tā shì wǒ de lǎo péng you|그는 제 오랜 친구예요.
3/3|老人|lǎo rén|노인|这位老人八十岁了。|zhè wèi lǎo rén bā shí suì le|이 어르신은 여든이에요.
3/3|礼物|lǐ wù|선물|这是给你的礼物。|zhè shì gěi nǐ de lǐ wù|당신에게 주는 선물이에요.
3/3|历史|lì shǐ|역사|我喜欢中国历史。|wǒ xǐ huan Zhōng guó lì shǐ|중국 역사를 좋아해요.
3/3|脸|liǎn|얼굴|她的脸红了。|tā de liǎn hóng le|그녀의 얼굴이 빨개졌어요.
3/3|练|liàn|연습하다|我每天练汉字。|wǒ měi tiān liàn Hàn zì|매일 한자를 연습해요.
3/3|凉快|liáng kuai|시원하다|今天很凉快。|jīn tiān hěn liáng kuai|오늘은 시원해요.
3/3|辆|liàng|대(차량)|我家有一辆车。|wǒ jiā yǒu yī liàng chē|우리 집에는 차가 한 대 있어요.
3/3|聊|liáo|이야기하다|我们聊一会儿吧。|wǒ men liáo yī huìr ba|우리 잠깐 얘기해요.
3/3|聊天儿|liáo tiānr|수다 떨다|他们在聊天儿。|tā men zài liáo tiānr|그들은 수다를 떨고 있어요.
3/3|了解|liǎo jiě|알다, 이해하다|我想了解中国。|wǒ xiǎng liǎo jiě Zhōng guó|중국을 알고 싶어요.
3/3|邻居|lín jū|이웃|邻居常常帮助我们。|lín jū cháng cháng bāng zhù wǒ men|이웃이 우리를 자주 도와줘요.
3/3|留学|liú xué|유학하다|他想去中国留学。|tā xiǎng qù Zhōng guó liú xué|그는 중국 유학을 가고 싶어 해요.
3/3|留学生|liú xué sheng|유학생|他是从韩国来的留学生。|tā shì cóng Hán guó lái de liú xué sheng|그는 한국에서 온 유학생이에요.
3/3|楼梯|lóu tī|계단|我们走楼梯吧。|wǒ men zǒu lóu tī ba|우리 계단으로 가요.
3/3|路边|lù biān|길가|请把车停在路边。|qǐng bǎ chē tíng zài lù biān|차를 길가에 세워 주세요.
3/3|路口|lù kǒu|길목, 교차로|到路口往右走。|dào lù kǒu wǎng yòu zǒu|교차로에서 오른쪽으로 가세요.
3/3|马|mǎ|말|你会骑马吗？|nǐ huì qí mǎ ma|말 탈 줄 알아요?
3/3|马路|mǎ lù|큰길|过马路要小心。|guò mǎ lù yào xiǎo xīn|길을 건널 땐 조심해요.
3/3|满意|mǎn yì|만족하다|我很满意。|wǒ hěn mǎn yì|아주 만족해요.
3/3|毛|máo|마오(0.1위안);털|这个两毛钱。|zhè ge liǎng máo qián|이건 2마오예요.
3/3|米|mǐ|미터;쌀|他一米八。|tā yī mǐ bā|그는 1미터 80이에요.
3/3|面前|miàn qián|눈앞, 앞|书就在你面前。|shū jiù zài nǐ miàn qián|책은 바로 당신 앞에 있어요.
3/3|名单|míng dān|명단|名单上有你的名字。|míng dān shang yǒu nǐ de míng zi|명단에 당신 이름이 있어요.
3/3|名人|míng rén|유명인|他是名人，很多人认识他。|tā shì míng rén hěn duō rén rèn shi tā|그는 유명인이라 많은 사람이 알아봐요.
3/3|明白|míng bai|이해하다;분명하다|我明白了。|wǒ míng bai le|알겠어요.
3/3|男人|nán rén|남자|那个男人是经理。|nà ge nán rén shì jīng lǐ|그 남자는 매니저예요.
3/3|男生|nán shēng|남학생|我们班男生很多。|wǒ men bān nán shēng hěn duō|우리 반은 남학생이 많아요.
3/3|南|nán|남쪽|请往南走。|qǐng wǎng nán zǒu|남쪽으로 가세요.
3/3|南方|nán fāng|남방, 남쪽 지방|南方很热。|nán fāng hěn rè|남쪽 지방은 더워요.
3/3|难过|nán guò|슬프다, 괴롭다|我心里很难过。|wǒ xīn li hěn nán guò|마음이 아파요.
3/3|难看|nán kàn|보기 싫다|这件衣服很难看。|zhè jiàn yī fu hěn nán kàn|이 옷은 보기 싫어요.
3/3|难题|nán tí|어려운 문제|我们遇到了一个难题。|wǒ men yù dào le yī ge nán tí|우리는 어려운 문제에 부딪혔어요.
3/3|难听|nán tīng|듣기 싫다|这首歌很难听。|zhè shǒu gē hěn nán tīng|이 노래는 듣기 싫어요.
3/3|年级|nián jí|학년|你上几年级？|nǐ shàng jǐ nián jí|몇 학년이에요?
3/3|年轻|nián qīng|젊다|他六十岁了，看起来很年轻。|tā liù shí suì le kàn qǐ lai hěn nián qīng|그는 예순 살인데 젊어 보여요.
3/3|牛|niú|소;대단하다|草地上有很多牛。|cǎo dì shang yǒu hěn duō niú|풀밭에 소가 많아요.
3/3|努力|nǔ lì|노력하다|他学习很努力。|tā xué xí hěn nǔ lì|그는 열심히 공부해요.
3/3|女人|nǚ rén|여자|那个女人是谁？|nà ge nǚ rén shì shuí|그 여자는 누구예요?
3/3|女生|nǚ shēng|여학생|女生比男生多。|nǚ shēng bǐ nán shēng duō|여학생이 남학생보다 많아요.
3/3|爬|pá|오르다;기다|周末我们去爬山。|zhōu mò wǒ men qù pá shān|주말에 등산 가요.
3/3|怕|pà|두려워하다|别怕，有我在呢。|bié pà yǒu wǒ zài ne|무서워하지 마, 내가 있잖아.
3/3|盘子|pán zi|접시|桌子上有两个盘子。|zhuō zi shang yǒu liǎng ge pán zi|식탁에 접시 두 개가 있어요.
3/3|胖|pàng|뚱뚱하다|我胖了。|wǒ pàng le|살이 쪘어요.
3/3|平时|píng shí|평소|你平时几点睡觉？|nǐ píng shí jǐ diǎn shuì jiào|평소 몇 시에 자요?
3/3|瓶子|píng zi|병|这个瓶子是空的。|zhè ge píng zi shì kōng de|이 병은 비었어요.
3/3|其实|qí shí|사실|其实我不喜欢咖啡。|qí shí wǒ bù xǐ huan kā fēi|사실 저는 커피를 안 좋아해요.
3/3|其他|qí tā|기타, 다른|还有其他问题吗？|hái yǒu qí tā wèn tí ma|다른 질문 있어요?
3/3|奇怪|qí guài|이상하다|这件事很奇怪。|zhè jiàn shì hěn qí guài|이 일은 이상해요.
3/3|骑|qí|타다(자전거·말)|我骑车去学校。|wǒ qí chē qù xué xiào|자전거 타고 학교에 가요.
3/3|起|qǐ|일어나다|我早睡早起。|wǒ zǎo shuì zǎo qǐ|저는 일찍 자고 일찍 일어나요.
3/3|起飞|qǐ fēi|이륙하다|飞机几点起飞？|fēi jī jǐ diǎn qǐ fēi|비행기는 몇 시에 이륙해요?
3/3|汽车|qì chē|자동차|他买了一辆汽车。|tā mǎi le yī liàng qì chē|그는 자동차를 샀어요.
3/3|铅笔|qiān bǐ|연필|请用铅笔写。|qǐng yòng qiān bǐ xiě|연필로 쓰세요.
3/3|前年|qián nián|재작년|我前年来过。|wǒ qián nián lái guò|재작년에 온 적이 있어요.
3/3|前天|qián tiān|그저께|前天下雨了。|qián tiān xià yǔ le|그저께 비가 왔어요.
3/3|清楚|qīng chu|분명하다, 뚜렷하다;잘 알다|你听清楚了吗？|nǐ tīng qīng chu le ma|분명히 들었어요?
3/3|请假|qǐng jià|휴가를 내다|我明天想请假。|wǒ míng tiān xiǎng qǐng jià|내일 휴가를 내고 싶어요.
3/3|请客|qǐng kè|한턱내다|今天我请客。|jīn tiān wǒ qǐng kè|오늘은 제가 낼게요.
3/3|秋天|qiū tiān|가을|秋天天气很好。|qiū tiān tiān qì hěn hǎo|가을은 날씨가 좋아요.
3/3|球场|qiú chǎng|구장|他们在球场打球。|tā men zài qiú chǎng dǎ qiú|그들은 구장에서 공놀이해요.
3/3|裙子|qún zi|치마|这条裙子很好看。|zhè tiáo qún zi hěn hǎo kàn|이 치마는 예뻐요.
3/3|热情|rè qíng|친절하다, 열정적이다;열정|他们很热情。|tā men hěn rè qíng|그들은 아주 친절해요.
3/3|认得|rèn de|알아보다|你认得这个字吗？|nǐ rèn de zhè ge zì ma|이 글자 알아요?
3/3|认为|rèn wéi|~라고 생각하다|我认为他很好。|wǒ rèn wéi tā hěn hǎo|저는 그가 좋은 사람이라고 생각해요.
3/3|认真|rèn zhēn|진지하다, 성실하다|她学习很认真。|tā xué xí hěn rèn zhēn|그녀는 성실하게 공부해요.
3/3|容易|róng yì|쉽다|汉语不容易。|Hàn yǔ bù róng yì|중국어는 쉽지 않아요.
3/3|伞|sǎn|우산|别忘了带伞。|bié wàng le dài sǎn|우산 챙기는 걸 잊지 마세요.
3/3|沙发|shā fā|소파|猫在沙发上睡觉。|māo zài shā fā shang shuì jiào|고양이가 소파에서 자요.
3/3|山|shān|산|山上的空气很好。|shān shang de kōng qì hěn hǎo|산 위는 공기가 좋아요.
3/3|上衣|shàng yī|상의|他穿着一件白色上衣。|tā chuān zhe yī jiàn bái sè shàng yī|그는 흰 상의를 입고 있어요.
3/3|勺子|sháo zi|숟가락|请给我一个勺子。|qǐng gěi wǒ yī ge sháo zi|숟가락 하나 주세요.
3/3|身边|shēn biān|곁|他身边有很多朋友。|tā shēn biān yǒu hěn duō péng you|그의 곁에는 친구가 많아요.
3/3|身高|shēn gāo|키|你身高多少？|nǐ shēn gāo duō shao|키가 얼마예요?
3/3|生活|shēng huó|생활;살다|我喜欢这里的生活。|wǒ xǐ huan zhè li de shēng huó|여기 생활이 좋아요.
3/3|生气|shēng qì|화내다|你别生气。|nǐ bié shēng qì|화내지 마세요.
3/3|声|shēng|소리|请小声一点儿。|qǐng xiǎo shēng yī diǎnr|조금 작게 말해 주세요.
3/3|声音|shēng yīn|목소리, 소리|你的声音很好听。|nǐ de shēng yīn hěn hǎo tīng|목소리가 좋아요.
3/3|世界|shì jiè|세계|我想去看看世界。|wǒ xiǎng qù kàn kan shì jiè|세상을 구경하러 가고 싶어요.
3/3|市|shì|시|我住在上海市。|wǒ zhù zài Shàng hǎi shì|저는 상하이시에 살아요.
3/3|室|shì|실, 방|请到办公室来。|qǐng dào bàn gōng shì lái|사무실로 와 주세요.
3/3|收|shōu|받다;챙기다, 거두다|请收好你的东西。|qǐng shōu hǎo nǐ de dōng xi|물건을 잘 챙기세요.
3/3|收到|shōu dào|받다|我收到你的邮件了。|wǒ shōu dào nǐ de yóu jiàn le|메일 받았어요.
3/3|受|shòu|받다;당하다|他很受欢迎。|tā hěn shòu huān yíng|그는 인기가 많아요.
3/3|受到|shòu dào|받다, 당하다|他受到老师的关心。|tā shòu dào lǎo shī de guān xīn|그는 선생님의 보살핌을 받아요.
3/3|瘦|shòu|마르다, 살이 빠지다|你瘦了。|nǐ shòu le|살이 빠졌네요.
3/3|叔叔|shū shu|아저씨, 삼촌|叔叔好！|shū shu hǎo|아저씨, 안녕하세요!
3/3|树|shù|나무|小鸟在树上唱歌。|xiǎo niǎo zài shù shang chàng gē|작은 새가 나무 위에서 노래해요.
3/3|数学|shù xué|수학|我的数学不好。|wǒ de shù xué bù hǎo|저는 수학을 못해요.
3/3|刷|shuā|닦다, (카드를) 긁다|可以刷卡吗？|kě yǐ shuā kǎ ma|카드 결제 돼요?
3/3|双|shuāng|쌍, 켤레|我买了一双鞋。|wǒ mǎi le yī shuāng xié|신발 한 켤레를 샀어요.
3/3|水平|shuǐ píng|수준|他的汉语水平很高。|tā de Hàn yǔ shuǐ píng hěn gāo|그의 중국어 수준은 높아요.
3/3|司机|sī jī|운전기사|司机在车上。|sī jī zài chē shang|기사는 차에 있어요.
3/3|四季|sì jì|사계절|这里四季都很好。|zhè li sì jì dōu hěn hǎo|여기는 사계절 다 좋아요.
3/3|太阳|tài yáng|해, 태양|太阳出来了。|tài yáng chū lai le|해가 떴어요.
3/3|糖|táng|설탕, 사탕|我的咖啡不要糖。|wǒ de kā fēi bù yào táng|제 커피는 설탕 빼 주세요.
3/3|提高|tí gāo|높이다, 향상시키다|我想提高汉语水平。|wǒ xiǎng tí gāo Hàn yǔ shuǐ píng|중국어 실력을 높이고 싶어요.
3/3|体育|tǐ yù|체육|我喜欢体育课。|wǒ xǐ huan tǐ yù kè|체육 시간을 좋아해요.
3/3|体育馆|tǐ yù guǎn|체육관|我们去体育馆打球。|wǒ men qù tǐ yù guǎn dǎ qiú|체육관에 공놀이하러 가요.
3/3|甜|tián|달다|这个蛋糕很甜。|zhè ge dàn gāo hěn tián|이 케이크는 달아요.
3/3|跳|tiào|뛰어오르다, 점프하다|他跳得很高。|tā tiào de hěn gāo|그는 높이 뛰어요.
3/3|听说|tīng shuō|듣자 하니|听说他回国了。|tīng shuō tā huí guó le|그가 귀국했다고 들었어요.
3/3|挺|tǐng|꽤, 아주|这个地方挺好的。|zhè ge dì fang tǐng hǎo de|이곳은 꽤 좋아요.
3/3|同事|tóng shì|직장 동료|他是我的同事。|tā shì wǒ de tóng shì|그는 제 동료예요.
3/3|同意|tóng yì|동의하다|我同意你的话。|wǒ tóng yì nǐ de huà|당신 말에 동의해요.
3/3|头发|tóu fa|머리카락|她的头发很长。|tā de tóu fa hěn cháng|그녀는 머리가 길어요.
3/3|图书馆|tú shū guǎn|도서관|我在图书馆看书。|wǒ zài tú shū guǎn kàn shū|도서관에서 책을 읽어요.
3/3|腿|tuǐ|다리|我的腿很累。|wǒ de tuǐ hěn lèi|다리가 피곤해요.
3/3|外地|wài dì|외지, 타지|他在外地工作。|tā zài wài dì gōng zuò|그는 타지에서 일해요.
3/3|外语|wài yǔ|외국어|你会说几种外语？|nǐ huì shuō jǐ zhǒng wài yǔ|외국어 몇 가지 할 줄 알아요?
3/3|晚点|wǎn diǎn|연착하다|飞机晚点了。|fēi jī wǎn diǎn le|비행기가 연착됐어요.
3/3|晚会|wǎn huì|저녁 행사, 파티|今天晚上有晚会。|jīn tiān wǎn shang yǒu wǎn huì|오늘 저녁에 파티가 있어요.
3/3|碗|wǎn|그릇|我吃了两碗米饭。|wǒ chī le liǎng wǎn mǐ fàn|밥 두 그릇 먹었어요.
3/3|网球|wǎng qiú|테니스|她会打网球。|tā huì dǎ wǎng qiú|그녀는 테니스를 칠 줄 알아요.
3/3|网站|wǎng zhàn|웹사이트|我常上这个网站学汉语。|wǒ cháng shàng zhè ge wǎng zhàn xué Hàn yǔ|저는 이 사이트에 자주 들어가 중국어를 배워요.
3/3|忘记|wàng jì|잊다|别忘记我。|bié wàng jì wǒ|저를 잊지 마세요.
3/3|卫生间|wèi shēng jiān|화장실|卫生间在哪儿？|wèi shēng jiān zài nǎr|화장실이 어디예요?
3/3|为|wèi|~ 때문에, ~을 위해|我为你高兴。|wǒ wèi nǐ gāo xìng|잘됐어요, 저도 기뻐요.
3/3|为了|wèi le|~하기 위하여|为了学汉语，我来中国。|wèi le xué Hàn yǔ wǒ lái Zhōng guó|중국어를 배우려고 중국에 왔어요.
3/3|文化|wén huà|문화|我对中国文化感兴趣。|wǒ duì Zhōng guó wén huà gǎn xìng qù|중국 문화에 관심이 있어요.
3/3|屋子|wū zi|방, 집 안|屋子里很热。|wū zi li hěn rè|방 안이 더워요.
3/3|西|xī|서쪽|请往西走。|qǐng wǎng xī zǒu|서쪽으로 가세요.
3/3|西北|xī běi|서북쪽;(중국) 서북 지방|西北很少下雨。|xī běi hěn shǎo xià yǔ|서북 지방은 비가 드물어요.
3/3|西方|xī fāng|서방, 서쪽|他来自西方国家。|tā lái zì xī fāng guó jiā|그는 서양 나라에서 왔어요.
3/3|西瓜|xī guā|수박|夏天我喜欢吃西瓜。|xià tiān wǒ xǐ huan chī xī guā|여름에는 수박을 즐겨 먹어요.
3/3|西南|xī nán|서남쪽|公园在学校西南边。|gōng yuán zài xué xiào xī nán bian|공원은 학교 서남쪽에 있어요.
3/3|习惯|xí guàn|습관;익숙해지다|我习惯早起。|wǒ xí guàn zǎo qǐ|저는 일찍 일어나는 게 익숙해요.
3/3|洗衣机|xǐ yī jī|세탁기|洗衣机坏了。|xǐ yī jī huài le|세탁기가 고장 났어요.
3/3|洗澡|xǐ zǎo|목욕하다, 샤워하다|我晚上洗澡。|wǒ wǎn shang xǐ zǎo|저녁에 샤워해요.
3/3|喜爱|xǐ ài|좋아하다, 애호하다|孩子们喜爱动物。|hái zi men xǐ ài dòng wù|아이들은 동물을 좋아해요.
3/3|夏天|xià tiān|여름|夏天很热。|xià tiān hěn rè|여름은 더워요.
3/3|先|xiān|먼저|你先走吧。|nǐ xiān zǒu ba|먼저 가세요.
3/3|相信|xiāng xìn|믿다|我相信你。|wǒ xiāng xìn nǐ|당신을 믿어요.
3/3|香蕉|xiāng jiāo|바나나|香蕉是黄色的。|xiāng jiāo shì huáng sè de|바나나는 노란색이에요.
3/3|箱子|xiāng zi|상자, 여행 가방|这个箱子很重。|zhè ge xiāng zi hěn zhòng|이 가방은 무거워요.
3/3|向|xiàng|~을 향하여;~에게|请向前看。|qǐng xiàng qián kàn|앞을 보세요.
3/3|相机|xiàng jī|카메라|我用相机拍了很多照片。|wǒ yòng xiàng jī pāi le hěn duō zhào piàn|카메라로 사진을 많이 찍었어요.
3/3|像|xiàng|닮다, ~같다|他很像他爸爸。|tā hěn xiàng tā bà ba|그는 아빠를 많이 닮았어요.
3/3|小区|xiǎo qū|주거 단지|我们小区很安全。|wǒ men xiǎo qū hěn ān quán|우리 단지는 안전해요.
3/3|校园|xiào yuán|교정|校园很漂亮。|xiào yuán hěn piào liang|교정이 예뻐요.
3/3|校长|xiào zhǎng|교장, 총장|校长在开会。|xiào zhǎng zài kāi huì|교장 선생님은 회의 중이에요.
3/3|鞋|xié|신발|这双鞋很舒服。|zhè shuāng xié hěn shū fu|이 신발은 편해요.
3/3|心里|xīn li|마음속|我心里很高兴。|wǒ xīn li hěn gāo xìng|마음이 기뻐요.
3/3|新年|xīn nián|새해|新年快乐！|xīn nián kuài lè|새해 복 많이 받으세요!
3/3|新闻|xīn wén|뉴스|爸爸每天看新闻。|bà ba měi tiān kàn xīn wén|아빠는 매일 뉴스를 봐요.
3/3|信|xìn|편지;믿다|我给朋友写信。|wǒ gěi péng you xiě xìn|친구에게 편지를 써요.
3/3|行|xíng|되다, 좋다|这样行吗？|zhè yàng xíng ma|이러면 돼요?
3/3|兴趣|xìng qù|흥미|我对音乐有兴趣。|wǒ duì yīn yuè yǒu xìng qù|음악에 흥미가 있어요.
3/3|休假|xiū jià|휴가를 가다|他下周休假。|tā xià zhōu xiū jià|그는 다음 주에 휴가예요.
3/3|需要|xū yào|필요하다|你需要帮助吗？|nǐ xū yào bāng zhù ma|도움이 필요해요?
3/3|选|xuǎn|고르다|请选一个。|qǐng xuǎn yī ge|하나 고르세요.
3/3|学期|xué qī|학기|新学期开始了。|xīn xué qī kāi shǐ le|새 학기가 시작됐어요.
3/3|牙|yá|이, 치아|我牙疼。|wǒ yá téng|이가 아파요.
3/3|牙刷|yá shuā|칫솔|我忘了带牙刷。|wǒ wàng le dài yá shuā|칫솔을 안 가져왔어요.
3/3|羊|yáng|양|我喜欢吃羊肉。|wǒ xǐ huan chī yáng ròu|양고기를 좋아해요.
3/3|养|yǎng|기르다|我家养了一只猫。|wǒ jiā yǎng le yī zhī māo|우리 집은 고양이를 길러요.
3/3|要求|yāo qiú|요구;요구하다|老师对我们要求很高。|lǎo shī duì wǒ men yāo qiú hěn gāo|선생님은 우리에게 요구가 높아요.
3/3|页|yè|쪽, 페이지|请看第十页。|qǐng kàn dì shí yè|10쪽을 보세요.
3/3|一般|yī bān|보통, 일반적으로;평범하다|我一般七点起床。|wǒ yī bān qī diǎn qǐ chuáng|보통 7시에 일어나요.
3/3|一边|yī biān|~하면서|他一边走一边唱。|tā yī biān zǒu yī biān chàng|그는 걸으면서 노래해요.
3/3|一共|yī gòng|모두 합해|一共多少钱？|yī gòng duō shao qián|모두 얼마예요?
3/3|一块儿|yī kuàir|함께|我们一块儿去吧。|wǒ men yī kuàir qù ba|같이 가요.
3/3|一样|yī yàng|같다|我们的书一样。|wǒ men de shū yī yàng|우리 책은 똑같아요.
3/3|以后|yǐ hòu|이후|下课以后我回家。|xià kè yǐ hòu wǒ huí jiā|수업 후에 집에 가요.
3/3|以前|yǐ qián|이전|以前我不会汉语。|yǐ qián wǒ bù huì Hàn yǔ|예전에는 중국어를 못했어요.
3/3|以上|yǐ shàng|이상|十八岁以上可以看。|shí bā suì yǐ shàng kě yǐ kàn|18세 이상은 볼 수 있어요.
3/3|以外|yǐ wài|이외|除了他以外，都来了。|chú le tā yǐ wài dōu lái le|그 말고는 다 왔어요.
3/3|以为|yǐ wéi|~인 줄 알다|我以为你走了。|wǒ yǐ wéi nǐ zǒu le|간 줄 알았어요.
3/3|以下|yǐ xià|이하|十岁以下不要票。|shí suì yǐ xià bù yào piào|10세 이하는 표가 필요 없어요.
3/3|银行卡|yín háng kǎ|은행 카드|我的银行卡不见了。|wǒ de yín háng kǎ bù jiàn le|은행 카드가 없어졌어요.
3/3|影响|yǐng xiǎng|영향;영향을 주다|别影响别人。|bié yǐng xiǎng bié ren|남에게 방해되지 않게 해요.
3/3|邮件|yóu jiàn|우편, 이메일|我每天看邮件。|wǒ měi tiān kàn yóu jiàn|매일 메일을 확인해요.
3/3|邮箱|yóu xiāng|메일함, 우체통|请告诉我你的邮箱。|qǐng gào su wǒ nǐ de yóu xiāng|메일 주소를 알려 주세요.
3/3|游客|yóu kè|관광객|这里游客很多。|zhè li yóu kè hěn duō|여기는 관광객이 많아요.
3/3|游戏|yóu xì|게임|孩子喜欢玩游戏。|hái zi xǐ huan wán yóu xì|아이는 게임을 좋아해요.
3/3|有关|yǒu guān|관련 있다|这是有关环境的书。|zhè shì yǒu guān huán jìng de shū|이건 환경 관련 책이에요.
3/3|有名|yǒu míng|유명하다|这个饭店很有名。|zhè ge fàn diàn hěn yǒu míng|이 식당은 유명해요.
3/3|有用|yǒu yòng|쓸모 있다|这本书很有用。|zhè běn shū hěn yǒu yòng|이 책은 유용해요.
3/3|又|yòu|또|他又迟到了。|tā yòu chí dào le|그는 또 지각했어요.
3/3|羽毛球|yǔ máo qiú|배드민턴|我们去打羽毛球吧。|wǒ men qù dǎ yǔ máo qiú ba|배드민턴 치러 가요.
3/3|雨衣|yǔ yī|비옷|下雨了，穿雨衣吧。|xià yǔ le chuān yǔ yī ba|비 오니까 비옷 입어요.
3/3|语言|yǔ yán|언어|他会说三种语言。|tā huì shuō sān zhǒng yǔ yán|그는 세 가지 언어를 할 줄 알아요.
3/3|遇到|yù dào|마주치다, 겪다|我遇到了一个问题。|wǒ yù dào le yī ge wèn tí|문제가 하나 생겼어요.
3/3|遇见|yù jiàn|우연히 만나다|我在路上遇见了老师。|wǒ zài lù shang yù jiàn le lǎo shī|길에서 선생님을 만났어요.
3/3|园|yuán|원, 뜰|花园里花很多。|huā yuán li huā hěn duō|정원에 꽃이 많아요.
3/3|员|yuán|구성원(~원)|他是服务员。|tā shì fú wù yuán|그는 종업원이에요.
3/3|愿意|yuàn yì|원하다, 기꺼이 하다|你愿意帮我吗？|nǐ yuàn yì bāng wǒ ma|도와줄래요?
3/3|月亮|yuè liang|달|今天的月亮很大。|jīn tiān de yuè liang hěn dà|오늘 달이 커요.
3/3|越|yuè|점점 (越来越);~할수록|天气越来越热。|tiān qì yuè lái yuè rè|날씨가 점점 더워져요.
3/3|运动会|yùn dòng huì|운동회|明天学校开运动会。|míng tiān xué xiào kāi yùn dòng huì|내일 학교 운동회예요.
3/3|运动员|yùn dòng yuán|운동선수|他是一名足球运动员。|tā shì yī míng zú qiú yùn dòng yuán|그는 축구 선수예요.
3/3|咱们|zán men|우리(듣는 사람 포함)|咱们走吧。|zán men zǒu ba|우리 가요.
3/3|脏|zāng|더럽다|衣服脏了。|yī fu zāng le|옷이 더러워졌어요.
3/3|怎么办|zěn me bàn|어떻게 하지|手机不见了，怎么办？|shǒu jī bù jiàn le zěn me bàn|휴대폰이 없어졌는데 어쩌죠?
3/3|怎样|zěn yàng|어떻게, 어떠하다|你觉得怎样？|nǐ jué de zěn yàng|어떻게 생각해요?
3/3|张|zhāng|장(종이·탁자를 세는 말)|请给我一张纸。|qǐng gěi wǒ yī zhāng zhǐ|종이 한 장 주세요.
3/3|着急|zháo jí|조급해하다|你别着急。|nǐ bié zháo jí|조급해하지 마세요.
3/3|照|zhào|(사진을) 찍다;비추다|请帮我照一张。|qǐng bāng wǒ zhào yī zhāng|한 장 찍어 주세요.
3/3|照顾|zhào gù|돌보다|妈妈在照顾奶奶。|mā ma zài zhào gù nǎi nai|엄마는 할머니를 돌보고 계세요.
3/3|照片|zhào piàn|사진|这张照片很好看。|zhè zhāng zhào piàn hěn hǎo kàn|이 사진은 잘 나왔어요.
3/3|照相|zhào xiàng|사진을 찍다|这里可以照相吗？|zhè li kě yǐ zhào xiàng ma|여기서 사진 찍어도 돼요?
3/3|直到|zhí dào|~까지 줄곧|我直到十点才回家。|wǒ zhí dào shí diǎn cái huí jiā|10시가 되어서야 집에 갔어요.
3/3|只能|zhǐ néng|~할 수밖에 없다|我只能走路去。|wǒ zhǐ néng zǒu lù qù|걸어갈 수밖에 없어요.
3/3|只是|zhǐ shì|단지 ~일 뿐|我只是看看。|wǒ zhǐ shì kàn kan|그냥 보는 거예요.
3/3|只要|zhǐ yào|~하기만 하면|只要努力，就能学会。|zhǐ yào nǔ lì jiù néng xué huì|노력하기만 하면 배울 수 있어요.
3/3|只有|zhǐ yǒu|오직, ~만;~해야만|只有你知道。|zhǐ yǒu nǐ zhī dào|당신만 알아요.
3/3|纸|zhǐ|종이|请在纸上写你的名字。|qǐng zài zhǐ shàng xiě nǐ de míng zi|종이에 이름을 써 주세요.
3/3|中|zhōng|가운데, ~중|他在工作中很认真。|tā zài gōng zuò zhōng hěn rèn zhēn|그는 일할 때 성실해요.
3/3|中间|zhōng jiān|중간, 가운데|我坐在中间。|wǒ zuò zài zhōng jiān|저는 가운데 앉아요.
3/3|终于|zhōng yú|마침내|我终于考完了。|wǒ zhōng yú kǎo wán le|드디어 시험이 끝났어요.
3/3|种|zhǒng|종류|你喜欢哪种茶？|nǐ xǐ huan nǎ zhǒng chá|어떤 차를 좋아해요?
3/3|主要|zhǔ yào|주로;주요하다|我来中国主要是学汉语。|wǒ lái Zhōng guó zhǔ yào shì xué Hàn yǔ|제가 중국에 온 주된 목적은 중국어 공부예요.
3/3|住院|zhù yuàn|입원하다|爷爷住院了。|yé ye zhù yuàn le|할아버지가 입원하셨어요.
3/3|注意|zhù yì|주의하다|请注意安全。|qǐng zhù yì ān quán|안전에 주의하세요.
3/3|子|zǐ|아들;(명사 뒤 접미사)|他有一子一女。|tā yǒu yī zǐ yī nǚ|그는 아들 하나, 딸 하나가 있어요.
3/3|自行车|zì xíng chē|자전거|我的自行车是新的。|wǒ de zì xíng chē shì xīn de|제 자전거는 새것이에요.
3/3|字典|zì diǎn|자전, 옥편|这个字可以查字典。|zhè ge zì kě yǐ chá zì diǎn|이 글자는 자전에서 찾아보면 돼요.
3/3|总|zǒng|늘, 항상|他总很忙。|tā zǒng hěn máng|그는 늘 바빠요.
3/3|总是|zǒng shì|언제나|她总是很开心。|tā zǒng shì hěn kāi xīn|그녀는 언제나 즐거워요.
3/3|嘴|zuǐ|입|请张开嘴。|qǐng zhāng kāi zuǐ|입을 벌리세요.
3/3|最好|zuì hǎo|~하는 게 가장 좋다;가장 좋다|你最好早点儿睡。|nǐ zuì hǎo zǎo diǎnr shuì|일찍 자는 게 좋아요.
3/3|最后|zuì hòu|마지막, 결국|他是最后一个到的。|tā shì zuì hòu yī ge dào de|그가 마지막으로 도착했어요.
3/3|最近|zuì jìn|최근, 요즘|你最近忙吗？|nǐ zuì jìn máng ma|요즘 바빠요?
3/3|做客|zuò kè|손님으로 가다|欢迎来我家做客。|huān yíng lái wǒ jiā zuò kè|우리 집에 놀러 오세요.
`,`
1/-|北京|Běi jīng|베이징(북경)|我住在北京。|wǒ zhù zài Běi jīng|저는 베이징에 살아요.
1/-|韩国|Hán guó|한국|我家在韩国。|wǒ jiā zài Hán guó|우리 집은 한국에 있어요.
1/-|韩国人|Hán guó rén|한국 사람|我是韩国人。|wǒ shì Hán guó rén|저는 한국 사람이에요.
2/-|您好|nín hǎo|안녕하세요 (높임말)|您好，请坐。|nín hǎo qǐng zuò|안녕하세요, 앉으세요.
1/-|好的|hǎo de|좋아요, 알겠어요|好的，明天见。|hǎo de míng tiān jiàn|좋아요, 내일 봐요.
1/-|多少钱|duō shao qián|얼마예요?|这个多少钱？|zhè ge duō shao qián|이거 얼마예요?
2/-|太贵了|tài guì le|너무 비싸요|这个太贵了！|zhè ge tài guì le|이건 너무 비싸요!
2/-|服务员|fú wù yuán|종업원|服务员，我要一杯茶。|fú wù yuán wǒ yào yī bēi chá|여기요, 차 한 잔 주세요.
3/-|买单|mǎi dān|계산하다 (식당에서)|服务员，买单！|fú wù yuán mǎi dān|여기요, 계산해 주세요!
1/-|明天见|míng tiān jiàn|내일 만나요|老师，明天见！|lǎo shī míng tiān jiàn|선생님, 내일 봬요!
2/-|早上好|zǎo shang hǎo|좋은 아침이에요|老师，早上好！|lǎo shī zǎo shang hǎo|선생님, 좋은 아침이에요!
2/-|晚上好|wǎn shang hǎo|안녕하세요 (저녁 인사)|晚上好，请坐。|wǎn shang hǎo qǐng zuò|안녕하세요, 앉으세요.
2/4|晚安|wǎn ān|잘 자요, 안녕히 주무세요|妈妈，晚安！|mā ma wǎn ān|엄마, 안녕히 주무세요!
2/-|怎么走|zěn me zǒu|어떻게 가요? (길을 물을 때)|火车站怎么走？|huǒ chē zhàn zěn me zǒu|기차역은 어떻게 가요?
1/-|火车站|huǒ chē zhàn|기차역|火车站在前面。|huǒ chē zhàn zài qián miàn|기차역은 앞에 있어요.
1/5|小姐|xiǎo jiě|아가씨, ~양|那个小姐很漂亮。|nà ge xiǎo jiě hěn piào liang|저 아가씨는 예뻐요.
2/-|没问题|méi wèn tí|문제없어요, 좋아요|没问题，明天见！|méi wèn tí míng tiān jiàn|좋아요, 내일 봐요!
2/-|真的|zhēn de|정말, 진짜|真的吗？|zhēn de ma|정말이에요?
2/-|等一下|děng yī xià|잠깐만요;잠시 기다리다|请等一下。|qǐng děng yī xià|잠시만 기다려 주세요.
2/-|听不懂|tīng bu dǒng|(들어도) 못 알아듣다|对不起，我听不懂。|duì bu qǐ wǒ tīng bu dǒng|죄송해요, 못 알아듣겠어요.
3/-|再说一遍|zài shuō yī biàn|다시 한번 말하다|请再说一遍。|qǐng zài shuō yī biàn|다시 한번 말씀해 주세요.
2/-|慢一点儿|màn yī diǎnr|조금 천천히|请说慢一点儿。|qǐng shuō màn yī diǎnr|조금 천천히 말씀해 주세요.
3/4|加油|jiā yóu|힘내요, 파이팅|明天加油！|míng tiān jiā yóu|내일 힘내요!
3/-|好久不见|hǎo jiǔ bù jiàn|오랜만이에요|好久不见，你好吗？|hǎo jiǔ bù jiàn nǐ hǎo ma|오랜만이에요, 잘 지내요?
3/4|辣|là|맵다|这个菜太辣了。|zhè ge cài tài là le|이 요리는 너무 매워요.
3/4|密码|mì mǎ|비밀번호|我忘了密码。|wǒ wàng le mì mǎ|비밀번호를 잊어버렸어요.
3/4|扫码|sǎo mǎ|QR코드를 스캔하다|请在这里扫码。|qǐng zài zhè li sǎo mǎ|여기서 QR코드를 스캔해 주세요.
3/4|现金|xiàn jīn|현금|可以用现金吗？|kě yǐ yòng xiàn jīn ma|현금으로 내도 돼요?
3/4|警察|jǐng chá|경찰|他是警察。|tā shì jǐng chá|그는 경찰이에요.
3/5|打包|dǎ bāo|(남은 음식을) 포장하다|这个菜请打包。|zhè ge cài qǐng dǎ bāo|이 요리는 포장해 주세요.
3/5|充电|chōng diàn|충전하다|我的手机要充电。|wǒ de shǒu jī yào chōng diàn|제 휴대폰은 충전해야 해요.
3/5|过敏|guò mǐn|알레르기가 있다|我吃鸡蛋会过敏。|wǒ chī jī dàn huì guò mǐn|저는 달걀을 먹으면 알레르기가 생겨요.
3/6|救命|jiù mìng|살려 주세요;목숨을 구하다|救命！快叫医生！|jiù mìng kuài jiào yī shēng|살려 주세요! 빨리 의사 좀 불러 주세요!
3/-|微信|Wēi xìn|위챗 (중국 메신저·결제 앱)|这是我的微信。|zhè shì wǒ de Wēi xìn|이게 제 위챗이에요.
3/-|退房|tuì fáng|체크아웃하다|几点退房？|jǐ diǎn tuì fáng|체크아웃은 몇 시예요?
3/-|房卡|fáng kǎ|객실 카드 키|我的房卡丢了。|wǒ de fáng kǎ diū le|객실 카드를 잃어버렸어요.
3/-|英语|Yīng yǔ|영어|我会说英语。|wǒ huì shuō Yīng yǔ|저는 영어를 할 줄 알아요.
`,U]),W=`
谢|xiè|감사하다|-
客|kè|손님|-
气|qì|공기, 기체;화내다|4
没|méi|없다;~하지 않았다|-
系|xì|관계, 계통|5
果|guǒ|열매, 과일|-
苹|píng|사과 (苹果의 첫 글자)|-
爸|bà|아빠|-
妈|mā|엄마|-
儿|ér|아이, 아들|-
朋|péng|벗, 친구|-
友|yǒu|벗, 친구|-
什|shén|무엇 (什么의 첫 글자)|-
么|me|什么·怎么 뒤에 붙는 글자|-
京|jīng|수도, 서울|-
汉|hàn|한족, 중국의|-
语|yǔ|말, 언어|-
习|xí|익히다;습관|-
生|shēng|낳다, 태어나다;날것의|4
师|shī|스승|-
同|tóng|같다;함께|5
校|xiào|학교|-
喜|xǐ|기뻐하다, 좋아하다|-
欢|huān|즐겁다|-
商|shāng|장사, 상업|-
星|xīng|별|-
期|qī|기간, 기일|4
今|jīn|지금, 오늘의|-
明|míng|밝다;다음의|-
昨|zuó|어제|-
现|xiàn|지금;나타나다|-
钟|zhōng|시계, 종;시간|7
候|hòu|때;기다리다|-
午|wǔ|낮, 정오|-
怎|zěn|어떻게|-
样|yàng|모양|6
租|zū|빌리다, 세내다|4
机|jī|기계;기회|-
兴|xìng|흥, 흥미|-
认|rèn|알아보다, 인정하다|5
识|shí|알다;지식|6
漂|piào|예쁘다 (漂亮의 첫 글자)|6
亮|liàng|밝다|4
衣|yī|옷|-
服|fú|옷;복종하다|6
工|gōng|일, 노동|-
作|zuò|하다, 만들다|-
觉|jué|느끼다;잠(睡觉에서는 jiào로 읽음)|-
医|yī|의학, 치료하다|-
院|yuàn|뜰;기관, 병원|-
姐|jiě|언니, 누나|-
桌|zhuō|탁자|-
椅|yǐ|의자|-
杯|bēi|잔, 컵|-
视|shì|보다|-
脑|nǎo|뇌, 머리|-
影|yǐng|그림자;영화|-
话|huà|말, 이야기|-
韩|hán|한국|-
咖|kā|커피 (咖啡의 첫 글자)|-
啡|fēi|커피 (咖啡의 둘째 글자)|-
以|yǐ|~로써, ~을 가지고|5
便|biàn|편리하다;곧|5
宜|yí|알맞다|-
单|dān|목록, 표;하나의|5
务|wù|일, 업무|-
安|ān|편안하다|5
火|huǒ|불|4
铁|tiě|쇠, 철|7
场|chǎng|장소, 마당;회, 번 (공연·경기를 세는 말)|4
知|zhī|알다|-
道|dào|길;도리|4
意|yì|뜻, 생각|-
思|sī|생각하다|-
当|dāng|~이 되다, 맡다;당연히|4
然|rán|그러하다|-
心|xīn|마음, 심장|4
油|yóu|기름|4
白|bái|희다, 하얗다|5
超|chāo|넘다, 초과하다|5
弟|dì|남동생|-
房|fáng|집, 방|-
非|fēi|아니다|7
哥|gē|형, 오빠|-
公|gōng|공공의|6
司|sī|맡다, 관리하다|-
孩|hái|아이|-
蛋|dàn|알|-
饺|jiǎo|교자, 만두|-
妹|mèi|여동생|-
士|shì|(특정한 신분의) 사람|-
奶|nǎi|젖, 우유|-
息|xī|쉬다;숨|-
休|xiū|쉬다|-
文|wén|글, 글자|7
告|gào|알리다|7
诉|sù|알리다, 하소연하다|-
始|shǐ|시작하다;처음|-
准|zhǔn|정확하다;허락하다|4
备|bèi|갖추다, 준비하다|7
旅|lǚ|여행하다|-
运|yùn|나르다;운|5
泳|yǒng|헤엄|-
舒|shū|펴다, 편안하다|-
已|yǐ|이미|4
经|jīng|지나다, 겪다|7
因|yīn|원인;~ 때문에|6
所|suǒ|곳, 장소|5
身|shēn|몸|4
体|tǐ|몸, 형체|-
颜|yán|얼굴빛, 색|-
色|sè|색|-
助|zhù|돕다|-
拍|pāi|찍다, 두드리다|4
算|suàn|셈하다|4
担|dān|맡다, 짊어지다|7
答|dá|대답하다|4
参|cān|참가하다|-
择|zé|고르다, 가리다|-
成|chéng|이루다, 되다|6
简|jiǎn|간단하다|-
方|fāng|네모;방향, 곳|5
净|jìng|깨끗하다|6
静|jìng|고요하다|5
鲜|xiān|신선하다|4
重|zhòng|무겁다;중요하다|4
图|tú|그림|4
护|hù|지키다, 보호하다|7
李|lǐ|자두;짐(行李에서는 li)|-
银|yín|은|6
饮|yǐn|마시다|-
料|liào|재료|6
啤|pí|맥주 (啤酒의 첫 글자)|-
音|yīn|소리|-
乐|lè|즐겁다;음악(音乐에서는 yuè로 읽음)|-
业|yè|일, 학업|6
末|mò|끝, 마지막|4
应|yīng|마땅히 ~해야 한다;응하다|7
定|dìng|정하다|4
直|zhí|곧다;줄곧|5
特|tè|특별하다|6
突|tū|갑자기|-
如|rú|~와 같다;만약|5
烧|shāo|타다, 태우다;열이 나다|5
冒|mào|내뿜다;무릅쓰다|6
感|gǎn|느끼다|4
密|mì|빽빽하다;비밀의|6
码|mǎ|숫자, 부호|-
金|jīn|금;돈|-
警|jǐng|경계하다;경찰|-
察|chá|살피다|-
充|chōng|채우다|-
敏|mǐn|민감하다, 재빠르다|-
救|jiù|구하다|5
命|mìng|목숨;운명|5
微|wēi|작다, 미세하다|-
退|tuì|물러나다;되돌리다|5
英|yīng|뛰어나다;영국|-
馆|guǎn|집, 건물|-
交|jiāo|건네다;사귀다|-
黑|hēi|검다|-
红|hóng|붉다|-
介|jiè|사이에 끼다|-
绍|shào|잇다, 소개하다|-
裤|kù|바지|-
篮|lán|바구니|-
绿|lǜ|초록색|-
旁|páng|옆|-
步|bù|걸음|-
妻|qī|아내|-
网|wǎng|그물;인터넷|-
情|qíng|감정;사정|-
表|biǎo|겉;표, 시계|-
虽|suī|비록|-
舞|wǔ|춤|-
希|xī|바라다|-
望|wàng|바라보다;바라다|-
眼|yǎn|눈|-
睛|jīng|눈동자|-
爷|yé|할아버지|-
丈|zhàng|길이 단위;어른|-
夫|fū|남편, 사내|-
自|zì|스스로|-
己|jǐ|자기|-
足|zú|발;충분하다|-
阿|ā|친근하게 부를 때 붙이는 말|-
姨|yí|이모, 아주머니|-
全|quán|온전하다, 모두|-
级|jí|등급, 학년|-
法|fǎ|법, 방법|-
报|bào|알리다;신문|-
较|jiào|비교하다|-
赛|sài|겨루다, 시합|-
必|bì|반드시|-
须|xū|~해야 한다|-
化|huà|변하다|-
演|yǎn|공연하다|-
宾|bīn|손님|-
激|jī|세차다|-
凌|líng|얼음;업신여기다|-
箱|xiāng|상자|-
衬|chèn|속에 받치다|-
衫|shān|윗옷|-
绩|jì|공적, 성과|-
城|chéng|성, 도시|-
迟|chí|늦다|-
初|chū|처음|-
除|chú|없애다, 제외하다|-
春|chūn|봄|-
典|diǎn|법, 본보기;사전|-
聪|cōng|귀가 밝다, 총명하다|-
概|gài|대강|-
熊|xióng|곰|-
糕|gāo|떡, 케이크|-
处|chù|처리하다;곳(到处에서는 chù로 읽음)|-
梯|tī|사다리, 계단|-
冬|dōng|겨울|-
物|wù|물건|-
锻|duàn|쇠를 불리다|-
炼|liàn|달구다, 단련하다|-
而|ér|그리고, 그러나|-
且|qiě|또한|-
耳|ěr|귀|-
朵|duǒ|송이;귓불|-
展|zhǎn|펴다|-
假|jiǎ|거짓;휴가(假期에서는 jià로 읽음)|-
附|fù|붙다|-
复|fù|다시, 반복하다|-
趣|qù|재미|-
根|gēn|뿌리|-
据|jù|근거하다|-
故|gù|옛;까닭|-
于|yú|~에, ~에서|-
注|zhù|붓다, 집중하다|-
害|hài|해치다|-
合|hé|합하다, 맞다|-
适|shì|알맞다|-
板|bǎn|널빤지|-
迎|yíng|맞이하다|-
环|huán|고리, 둘러싸다|-
境|jìng|지경, 상황|-
黄|huáng|노랗다|-
议|yì|의논하다|-
者|zhě|~하는 사람|-
乎|hū|어조를 돕는 옛말 조사|-
坚|jiān|굳다|-
持|chí|지니다, 유지하다|-
检|jiǎn|검사하다|-
健|jiàn|튼튼하다|-
康|kāng|편안하다, 건강하다|-
目|mù|눈;항목|-
结|jié|맺다|-
婚|hūn|혼인하다|-
束|shù|묶다|-
解|jiě|풀다|-
决|jué|결정하다|-
理|lǐ|이치;다스리다|-
空|kōng|비다;하늘|-
调|tiáo|조절하다|-
筷|kuài|젓가락|-
矿|kuàng|광물, 광산|-
泉|quán|샘|-
礼|lǐ|예절, 선물|-
历|lì|지내다, 겪다|-
史|shǐ|역사|-
凉|liáng|서늘하다|-
邻|lín|이웃|-
居|jū|살다|-
留|liú|머무르다|-
满|mǎn|가득 차다|-
轻|qīng|가볍다|-
努|nǔ|힘쓰다|-
力|lì|힘|-
盘|pán|쟁반|-
平|píng|평평하다|-
瓶|píng|병|-
其|qí|그|-
实|shí|실제, 알차다|-
奇|qí|기이하다|-
怪|guài|이상하다|-
汽|qì|수증기|-
铅|qiān|납|-
清|qīng|맑다|-
楚|chǔ|분명하다|-
秋|qiū|가을|-
裙|qún|치마|-
容|róng|담다, 용모|-
易|yì|쉽다|-
沙|shā|모래|-
勺|sháo|숟가락, 국자|-
活|huó|살다|-
世|shì|세상|-
界|jiè|경계|-
叔|shū|삼촌, 아저씨|-
数|shù|세다;수|-
阳|yáng|해, 볕|-
提|tí|들다, 끌어올리다|-
育|yù|기르다|-
卫|wèi|지키다|-
屋|wū|집, 방|-
瓜|guā|오이, 박|-
惯|guàn|익숙하다|-
澡|zǎo|몸을 씻다|-
夏|xià|여름|-
相|xiāng|서로|-
香|xiāng|향기롭다|-
蕉|jiāo|파초, 바나나|-
区|qū|구역|-
闻|wén|듣다;냄새를 맡다|-
需|xū|필요하다|-
求|qiú|구하다|-
般|bān|종류, ~와 같은|-
共|gòng|함께|-
响|xiǎng|소리, 울리다|-
邮|yóu|우편|-
戏|xì|놀이, 연극|-
羽|yǔ|깃털|-
言|yán|말|-
遇|yù|만나다|-
愿|yuàn|바라다|-
咱|zán|우리|-
顾|gù|돌아보다, 돌보다|-
片|piàn|조각, 얇은 것|-
终|zhōng|끝|-
主|zhǔ|주인;주되다|-
模|mó|모양, 본보기|-
祝|zhù|빌다, 축원하다|-
顺|shùn|순조롭다, 따르다|-
乱|luàn|어지럽다|-
糟|zāo|망치다, 엉망이다|-
各|gè|각, 각각|-
虎|hǔ|호랑이|-
由|yóu|말미암다, ~로부터|-
异|yì|다르다|-
招|zhāo|손짓해 부르다|-
呼|hū|부르다, 숨을 내쉬다|-
夜|yè|밤|-
醋|cù|식초|-
吹|chuī|불다|-
碟|dié|접시|-
鸽|gē|비둘기|-
炒|chǎo|볶다|-
鱿|yóu|오징어|-
屁|pì|방귀, 엉덩이|-
倒|dào|거꾸로, 오히려|-
入|rù|들어가다|-
乡|xiāng|시골, 고향|-
随|suí|따르다|-
俗|sú|풍속|-
途|tú|길, 도중|-
废|fèi|그만두다, 버리다|-
功|gōng|공, 성과|-
虚|xū|비다, 헛되다|-
传|chuán|전하다|-
烤|kǎo|굽다|-
鸭|yā|오리|-
津|jīn|침, 나루|-
味|wèi|맛|-
迫|pò|닥치다, 급하다|-
及|jí|미치다, 이르다|-
待|dài|기다리다|-
莫|mò|말라, 없다|-
妙|miào|묘하다|-
与|yǔ|~와, ~과|-
众|zhòng|무리, 많은 사람|-
计|jì|세다, 꾀|-
美|měi|아름답다|-
举|jǔ|들다|-
省|shěng|아끼다, 성(행정구역)|-
熟|shú|익다, 익숙하다|-
巧|qiǎo|교묘하다, 솜씨|-
蛇|shé|뱀|-
添|tiān|더하다|-
弹|tán|타다, 튕기다|-
琴|qín|거문고, 악기|-
碰|pèng|부딪치다|-
钉|dīng|못|-
泼|pō|뿌리다|-
露|lòu|드러나다|-
洋|yáng|큰 바다, 서양|-
占|zhàn|차지하다|-
堂|táng|집, 대청|-
鼓|gǔ|북|-
困|kùn|곤란하다, 졸리다|-
守|shǒu|지키다|-
株|zhū|그루터기|-
兔|tù|토끼|-
亡|wáng|잃다, 도망하다|-
补|bǔ|깁다, 보충하다|-
牢|láo|우리, 감옥|-
掩|yǎn|가리다|-
盗|dào|훔치다|-
铃|líng|방울|-
拔|bá|뽑다|-
苗|miáo|싹, 모|-
井|jǐng|우물|-
底|dǐ|밑, 바닥|-
之|zhī|~의|-
蛙|wā|개구리|-
弓|gōng|활|-
胸|xiōng|가슴|-
竹|zhú|대나무|-
塞|sài|변방|-
翁|wēng|노인|-
失|shī|잃다|-
矛|máo|창|-
盾|dùn|방패|-
龙|lóng|용|-
破|pò|깨다|-
釜|fǔ|가마솥|-
沉|chén|가라앉다|-
舟|zhōu|배|-
炭|tàn|숯|-
锦|jǐn|비단|-
愚|yú|어리석다|-
移|yí|옮기다|-
精|jīng|정교하다, 정신|-
神|shén|신, 정신|-
踏|tà|밟다|-
反|fǎn|반대로, 돌이키다|-
背|bēi|(짐을) 지다|-
锅|guō|솥|-
戴|dài|(모자를) 쓰다|-
帽|mào|모자|-
钻|zuān|뚫고 들어가다|-
尖|jiān|뾰족하다|-
挖|wā|파다|-
墙|qiáng|담, 벽|-
圆|yuán|둥글다|-
悔|huǐ|뉘우치다|-
稀|xī|묽다, 드물다|-
泥|ní|진흙|-
王|wáng|임금, 왕(성씨)|-
刀|dāo|칼|-
消|xiāo|사라지다|-
`,se=new Set(oe.split(`
`).map(e=>e.split(`|`)[1])),G=`${W.trim()}
歉|qiàn|미안함;사과|-
鼻|bí|코|-
毕|bì|마치다;끝내다|-
标|biāo|표시;표준|-
格|gé|칸;격식|-
示|shì|보이다;알리다|-
扬|yáng|날리다;드높이다|-
博|bó|넓다;박식하다|-
断|duàn|끊다;판단하다|-
论|lùn|논하다;이론|-
猜|cāi|추측하다;알아맞히다|-
材|cái|재료;인재|-
观|guān|보다;관점|-
餐|cān|식사;끼니|-
厅|tīng|큰 방;홀|-
操|cāo|다루다;체조|-
厕|cè|화장실|-
叶|yè|잎|-
速|sù|빠르다;속도|-
诚|chéng|성실하다|-
惊|jīng|놀라다|-
厨|chú|주방;요리사|-
此|cǐ|이;이것|-
达|dá|도달하다;통하다|-
案|àn|사건;방안|-
扰|rǎo|방해하다;어지럽히다|-
巴|bā|바라다;붙다;음역자|-
袋|dài|자루;봉지|-
导|dǎo|이끌다;인도하다|-
价|jià|값;가격|-
温|wēn|따뜻하다;온도|-
址|zhǐ|주소;터|-
剧|jù|연극;드라마;심하다|-
肚|dù|배|-
童|tóng|어린이|-
律|lǜ|법;규율|-
译|yì|번역하다|-
恼|nǎo|화내다;번민하다|-
弃|qì|버리다|-
丰|fēng|풍부하다|-
景|jǐng|경치;상황|-
否|fǒu|부정하다;아니다|-
符|fú|부호;부합하다|-
父|fù|아버지|-
负|fù|지다;부담하다;마이너스|-
责|zé|책임;꾸짖다|-
钢|gāng|강철|-
胳|gē|팔|-
膊|bo|팔|-
资|zī|자금;자질|-
购|gòu|구매하다|-
估|gū|추산하다|-
姑|gū|고모;아가씨;잠시|-
娘|niáng|어머니;아가씨|-
励|lì|격려하다|-
规|guī|규칙|-
籍|jí|서적;국적|-
际|jì|사이;즈음|-
汁|zhī|즙|-
程|chéng|과정;노정|-
羞|xiū|부끄럽다|-
寒|hán|춥다|-
航|háng|항해하다;비행하다|-
盒|hé|작은 상자|-
忽|hū|갑자기;소홀히 하다|-
互|hù|서로|-
联|lián|잇다;연합하다|-
疑|yí|의심하다|-
忆|yì|기억하다|-
获|huò|얻다|-
积|jī|쌓다|-
基|jī|기초|-
础|chǔ|주춧돌;기초|-
即|jí|곧;즉|-
技|jì|기술;재주|-
术|shù|기술;학술|-
继|jì|잇다;계속하다|-
续|xù|이어지다|-
具|jù|도구;갖추다|-
庭|tíng|뜰;가정;법정|-
郊|jiāo|교외|-
骄|jiāo|교만하다|-
傲|ào|거만하다;자랑스럽다|-
授|shòu|수여하다;가르치다|-
账|zhàng|장부;계산|-
释|shì|설명하다;풀어 주다|-
禁|jìn|금하다|-
济|jì|돕다;구제하다|-
验|yàn|검사하다;경험하다|-
彩|cǎi|색채|-
竞|jìng|다투다|-
竟|jìng|뜻밖에;마침내|-
镜|jìng|거울;렌즈|-
究|jiū|연구하다;따지다|-
例|lì|예;사례|-
拒|jù|거절하다|-
绝|jué|끊다;절대로|-
虑|lǜ|염려하다;생각하다|-
咳|ké|기침하다|-
嗽|sòu|기침|-
惜|xī|아끼다;애석하다|-
恐|kǒng|두려워하다|-
垃|lā|쓰레기|-
圾|jī|쓰레기|-
浪|làng|파도;낭비하다|-
漫|màn|넘치다;자유롭다|-
貌|mào|용모;모양|-
厉|lì|엄하다;매섭다|-
食|shí|음식;먹다|-
利|lì|이익;날카롭다|-
麻|má|삼;저리다|-
馒|mán|찐빵|-
巾|jīn|수건|-
丽|lì|아름답다|-
民|mín|백성;국민|-
耐|nài|견디다|-
龄|líng|나이|-
农|nóng|농업|-
偶|ǒu|우연히;짝|-
尔|ěr|너;그|-
判|pàn|판단하다;판결하다|-
肤|fū|피부|-
脾|pí|비장;성질|-
乒|pīng|탁구;탕(의성어)|-
乓|pāng|탁구;펑(의성어)|-
葡|pú|포도|-
萄|táo|포도|-
普|pǔ|보편적이다|-
戚|qī|친척|-
况|kuàng|상황;하물며|-
庆|qìng|축하하다|-
确|què|확실하다|-
任|rèn|맡기다;임무;~든지|-
何|hé|어찌;무엇|-
森|sēn|빽빽한 숲|-
林|lín|숲|-
摄|shè|촬영하다;섭취하다|-
氏|shì|성씨|-
申|shēn|신청하다;진술하다|-
甚|shèn|매우;심지어|-
傅|fù|스승|-
纪|jì|기록;규율|-
频|pín|자주;빈도|-
售|shòu|팔다|-
悉|xī|모두;알다|-
暑|shǔ|더위|-
序|xù|순서;서문|-
硕|shuò|크다|-
塑|sù|빚다;플라스틱|-
孙|sūn|손자|-
态|tài|모양;태도|-
讨|tǎo|토론하다;요구하다|-
厌|yàn|싫어하다|-
供|gōng|공급하다|-
袜|wà|양말|-
危|wēi|위험하다|-
污|wū|더럽다;오염|-
柿|shì|감|-
羡|xiàn|부러워하다|-
慕|mù|사모하다;부러워하다|-
详|xiáng|상세하다|-
效|xiào|효과;본받다|-
血|xuè|피|-
辛|xīn|맵다;고생스럽다|-
奋|fèn|분발하다|-
幸|xìng|행운;다행|-
兄|xiōng|형|-
许|xǔ|허락하다;어쩌면|-
膏|gāo|연고;크림;기름|-
亚|yà|버금가다;아시아|-
洲|zhōu|대륙|-
研|yán|연구하다;갈다|-
邀|yāo|초대하다|-
钥|yào|열쇠|-
匙|shi|열쇠;숟가락(chí)|-
艺|yì|기예;예술|-
象|xiàng|코끼리;모양|-
聘|pìn|초빙하다;채용하다|-
永|yǒng|영원히|-
勇|yǒng|용감하다|-
优|yōu|우수하다|-
秀|xiù|빼어나다;쇼|-
幽|yōu|그윽하다;어둡다|-
默|mò|말없이;묵묵히|-
尤|yóu|특히|-
谊|yì|우정|-
愉|yú|즐겁다|-
预|yù|미리;참여하다|-
谅|liàng|양해하다|-
阅|yuè|읽다;검열하다|-
允|yǔn|허락하다|-
志|zhì|뜻;기록|-
暂|zàn|잠시|-
晨|chén|새벽;아침|-
职|zhí|직업;직무|-
植|zhí|심다;식물|-
质|zhì|품질;성질|-
贺|hè|축하하다|-
著|zhù|저술하다;저명하다|-
专|zhuān|전문적이다;오로지|-
仔|zǐ|세심하다;새끼|-
尊|zūn|존경하다|-
慰|wèi|위로하다|-
熬|áo|오래 끓이다;견디다|-
傍|bàng|곁;~무렵|-
裹|guǒ|싸다;감다|-
括|kuò|묶다;포괄하다|-
贝|bèi|조개|-
怨|yuàn|원망하다|-
暴|bào|사납다;갑작스럽다|-
喻|yù|비유하다;깨닫다|-
彼|bǐ|저;상대|-
幕|mù|막;장막|-
拨|bō|돌리다;밀어 움직이다;지급하다|-
玻|bō|유리|-
璃|li|유리|-
良|liáng|좋다|-
裁|cái|재단하다;줄이다;판정하다|-
采|cǎi|따다;채집하다;채택하다|-
访|fǎng|방문하다|-
祸|huò|재난|-
厢|xiāng|곁채;칸|-
彻|chè|꿰뚫다;철저하다|-
赞|zàn|칭찬하다;찬성하다|-
承|chéng|받들다;맡다|-
橙|chéng|오렌지|-
翅|chì|날개|-
膀|bǎng|어깨;날개|-
虫|chóng|벌레|-
宠|chǒng|총애하다;반려|-
席|xí|자리;좌석|-
夕|xī|저녁|-
统|tǒng|계통;통일하다|-
创|chuàng|창조하다|-
辞|cí|말;사직하다|-
促|cù|재촉하다;촉진하다|-
销|xiāo|팔다;없애다|-
措|cuò|조치하다|-
施|shī|시행하다;베풀다|-
扮|bàn|분장하다|-
胆|dǎn|쓸개;담력|-
厦|shà|큰 건물|-
型|xíng|모형;유형|-
独|dú|홀로|-
致|zhì|보내다;초래하다|-
敌|dí|적|-
震|zhèn|진동하다|-
器|qì|기구;기관|-
豆|dòu|콩|-
腐|fǔ|썩다;두부|-
浆|jiāng|걸쭉한 액체;즙|-
伍|wǔ|대오;5(갖은자)|-
维|wéi|유지하다;잇다|-
茄|qié|가지|-
繁|fán|번잡하다;번성하다|-
荣|róng|영예;번영하다|-
映|yìng|비추다|-
返|fǎn|돌아오다|-
范|fàn|범위;본보기|-
仿|fǎng|모방하다|-
佛|fó|부처;비슷하다(fú)|-
析|xī|분석하다|-
享|xiǎng|누리다|-
纷|fēn|어지럽다;분분하다|-
斗|dòu|싸우다|-
疯|fēng|미치다|-
狂|kuáng|미친 듯하다|-
妇|fù|부녀자|-
革|gé|가죽;바꾸다|-
善|shàn|착하다;잘하다|-
档|dàng|서류;등급|-
寓|yù|거처;빗대다|-
恭|gōng|공손하다|-
贡|gòng|바치다|-
献|xiàn|바치다|-
构|gòu|구성하다|-
古|gǔ|옛;오래되다|-
掌|zhǎng|손바닥;장악하다|-
固|gù|단단하다;굳다|-
冠|guàn|우승;모자(guān)|-
军|jūn|군대|-
临|lín|임하다;~에 즈음하여|-
泛|fàn|뜨다;광범하다|-
柜|guì|장;카운터|-
猴|hóu|원숭이|-
胡|hú|함부로;수염|-
蝴|hú|나비|-
蝶|dié|나비|-
缓|huǎn|느리다;늦추다|-
恢|huī|회복하다;넓다|-
伴|bàn|짝;동반하다|-
肌|jī|근육|-
烈|liè|세차다|-
诊|zhěn|진찰하다|-
疾|jí|병;빠르다|-
载|zài|싣다;기재하다(zǎi)|-
嘉|jiā|훌륭하다|-
驾|jià|운전하다|-
驶|shǐ|달리다;몰다|-
艰|jiān|어렵다|-
设|shè|설치하다;세우다|-
筑|zhù|짓다|-
渐|jiàn|점점|-
述|shù|서술하다|-
阶|jiē|계단;단계|-
触|chù|닿다|-
谨|jǐn|삼가다|-
慎|shèn|신중하다|-
营|yíng|경영하다;진영|-
橘|jú|귤|-
巨|jù|거대하다|-
控|kòng|통제하다;고발하다|-
昆|kūn|곤충;형|-
扩|kuò|넓히다|-
源|yuán|근원|-
劳|láo|일하다;수고|-
婆|pó|노파;시어머니|-
姥|lǎo|외할머니|-
似|sì|비슷하다;~인 듯|-
厘|lí|센티;리|-
润|rùn|촉촉하다;윤택하다|-
益|yì|이익;더욱|-
恋|liàn|사랑하다;연애|-
粮|liáng|식량|-
灵|líng|영리하다;영혼|-
域|yù|지역;영역|-
浏|liú|훑어보다;둘러보다|-
览|lǎn|보다;관람하다|-
陆|lù|육지;뭍|-
逻|luó|순찰하다;논리(逻辑)|-
辑|jí|편집하다;모음|-
碌|lù|분주하다;평범하다|-
玫|méi|장미(玫瑰)|-
瑰|gui|장미;진귀하다|-
媒|méi|매개;중매|-
魅|mèi|매력;도깨비|-
秘|mì|비밀;신비하다|-
描|miáo|베끼다;묘사하다|-
糊|hú|풀;흐릿하다;바르다|-
陌|mò|낯설다;밭길|-
木|mù|나무;목재|-
欧|ōu|유럽|-
培|péi|기르다;배양하다|-
训|xùn|훈련하다;가르치다|-
衡|héng|저울질하다;균형|-
均|jūn|고르다;평균;모두|-
屏|píng|병풍;화면|-
余|yú|남다;여분|-
迹|jì|자취;흔적|-
企|qǐ|바라다;기업(企业)|-
悄|qiāo|조용하다;몰래|-
勤|qín|부지런하다|-
绪|xù|실마리;정서|-
趋|qū|향하다;추세|-
势|shì|기세;형세|-
乏|fá|모자라다;피곤하다|-
燃|rán|타다;태우다|-
币|bì|화폐|-
漠|mò|사막;무관심하다|-
擅|shàn|뛰어나다;제멋대로|-
舍|shě|버리다;포기하다|-
置|zhì|두다;설치하다|-
肖|xiào|닮다|-
眠|mián|잠자다|-
石|shí|돌|-
践|jiàn|밟다;실행하다|-
蔬|shū|채소|-
鼠|shǔ|쥐|-
私|sī|개인의;사사롭다|-
索|suǒ|찾다;밧줄|-
宿|sù|묵다;숙박하다|-
损|sǔn|손상하다;손해|-
缩|suō|줄어들다;움츠리다|-
殊|shū|다르다;특별하다|-
征|zhēng|징집하다;모집하다;정벌하다|-
倡|chàng|제창하다|-
战|zhàn|싸움;전쟁|-
荐|jiàn|추천하다|-
形|xíng|모양;형태|-
络|luò|그물;연결하다|-
威|wēi|위엄;위세|-
胁|xié|협박하다;옆구리|-
违|wéi|어기다|-
唯|wéi|오직|-
伟|wěi|위대하다|-
尾|wěi|꼬리;끝|-
稳|wěn|안정되다;확실하다|-
卧|wò|눕다|-
奈|nài|어찌하랴|-
武|wǔ|무력;무술|-
蹈|dǎo|밟다;춤추다|-
状|zhuàng|상태;모양|-
橡|xiàng|고무;상수리나무|-
协|xié|협력하다|-
欣|xīn|기쁘다|-
郎|láng|사내;남편|-
宣|xuān|선포하다;알리다|-
寻|xún|찾다|-
询|xún|묻다;문의하다|-
迅|xùn|빠르다|-
押|yā|저당 잡히다;압송하다|-
齿|chǐ|이;치아|-
延|yán|늘이다;연기하다|-
肃|sù|엄숙하다|-
旦|dàn|아침;일단|-
疗|liáo|치료하다|-
依|yī|의지하다;~에 따라|-
遗|yí|남기다;잃다|-
憾|hàn|유감스럽다|-
义|yì|의로움;뜻|-
素|sù|본래;소박하다;요소|-
拥|yōng|껴안다;지니다|-
惠|huì|은혜;혜택|-
悠|yōu|유유하다;아득하다|-
犹|yóu|마치 ~같다;아직도|-
豫|yù|망설이다(犹豫);기쁘다|-
幼|yòu|어리다|-
娱|yú|즐겁다;오락|-
玉|yù|옥|-
召|zhào|부르다;소집하다|-
哲|zhé|슬기롭다;철학|-
珍|zhēn|진귀하다|-
政|zhèng|정치;행정|-
府|fǔ|관청;저택|-
执|zhí|잡다;집행하다|-
智|zhì|지혜|-
慧|huì|슬기롭다|-
华|huá|화려하다;중국|-
逐|zhú|쫓다;차례로|-
饰|shì|장식하다|-
咨|zī|자문하다|-
姿|zī|자세;자태|-
综|zōng|종합하다|-
阻|zǔ|막다|-
织|zhī|짜다;뜨다|-
佳|jiā|좋다;아름답다|-
敬|jìng|공경하다|-
遵|zūn|따르다;준수하다|-
摩|mó|문지르다;마찰하다|-
昂|áng|(고개를) 들다;높다|-
拜|bài|절하다;방문하다|-
榜|bǎng|게시된 명단|-
障|zhàng|막다;장애|-
刊|kān|간행하다;간행물|-
爆|bào|터지다;폭발하다|-
悲|bēi|슬프다|-
奔|bēn|달리다|-
捷|jié|빠르다;승리|-
毒|dú|독;독하다|-
脖|bó|목|-
偿|cháng|갚다;보상하다|-
骤|zhòu|갑자기;빠르다|-
财|cái|재물|-
纳|nà|받아들이다;납부하다|-
虹|hóng|무지개|-
残|cán|남다;불완전하다;잔인하다|-
仓|cāng|창고|-
策|cè|계책;채찍질하다|-
略|lüè|간략하다;계략|-
寿|shòu|수명;장수|-
畅|chàng|막힘없다;시원하다|-
嘲|cháo|비웃다|-
潮|cháo|조수;축축하다|-
股|gǔ|넓적다리;주식|-
撤|chè|거두다;철수하다|-
呈|chéng|드러내다;바치다|-
诺|nuò|승낙하다;약속|-
惩|chéng|징벌하다|-
击|jī|치다;공격하다|-
崇|chóng|높다;숭상하다|-
筹|chóu|계획하다;마련하다|-
储|chǔ|저장하다|-
蓄|xù|쌓다;모으다|-
垂|chuí|드리우다|-
瓷|cí|자기(도자기)|-
匆|cōng|바쁘다;급하다|-
庄|zhuāng|마을;장중하다|-
挫|cuò|좌절하다;꺾다|-
仗|zhàng|전투;의지하다|-
臣|chén|신하|-
贷|dài|대출하다|-
忧|yōu|근심|-
耽|dān|지체하다|-
诞|dàn|태어나다;황당하다|-
德|dé|덕;도덕|-
笼|lóng|새장;바구니|-
碳|tàn|탄소|-
抵|dǐ|저항하다;상당하다|-
抗|kàng|저항하다|-
钓|diào|낚시하다|-
恶|è|악하다;나쁘다|-
劣|liè|못하다;나쁘다|-
氧|yǎng|산소|-
炎|yán|염증;무덥다|-
凡|fán|무릇;평범하다|-
殖|zhí|번식하다|-
馈|kuì|보내다;선사하다|-
妨|fáng|방해하다|-
碍|ài|거치적거리다|-
沃|wò|비옥하다|-
氛|fēn|분위기|-
愤|fèn|분하다|-
怒|nù|성내다|-
奉|fèng|바치다;받들다|-
辅|fǔ|돕다;보조|-
赋|fù|부여하다;타고나다|-
予|yǔ|주다|-
裕|yù|넉넉하다|-
覆|fù|덮다;뒤집히다|-
旱|hàn|가뭄|-
燥|zào|건조하다|-
尴|gān|난처하다(尴尬)|-
尬|gà|난처하다|-
岗|gǎng|초소;일자리|-
港|gǎng|항구;홍콩|-
峰|fēng|봉우리;정점|-
尚|shàng|아직;숭상하다|-
稿|gǎo|원고|-
壁|bì|벽|-
踪|zōng|발자취|-
攻|gōng|공격하다;전공하다|-
巩|gǒng|튼튼하게 하다|-
孤|gū|외롭다|-
阔|kuò|넓다;부유하다|-
矩|jǔ|곱자;법칙|-
轨|guǐ|궤도;레일|-
旗|qí|깃발|-
罕|hǎn|드물다|-
毫|háo|조금도;가는 털|-
谐|xié|조화롭다|-
核|hé|핵;대조하다|-
痕|hén|흔적|-
宏|hóng|크다;웅대하다|-
洪|hóng|홍수;크다|-
妆|zhuāng|화장하다|-
筒|tǒng|통|-
孕|yùn|임신하다|-
幻|huàn|환상|-
皇|huáng|황제|-
帝|dì|임금;황제|-
尘|chén|먼지|-
绘|huì|그리다|-
姻|yīn|혼인|-
跃|yuè|뛰어오르다|-
饥|jī|굶주리다|-
械|xiè|기계;무기|-
吉|jí|길하다|-
祥|xiáng|상서롭다|-
寂|jì|고요하다;외롭다|-
寞|mò|쓸쓸하다|-
肩|jiān|어깨|-
监|jiān|감독하다;감옥|-
督|dū|감독하다|-
兼|jiān|겸하다|-
鉴|jiàn|거울삼다;감정하다|-
酱|jiàng|장;소스|-
胶|jiāo|접착제;고무|-
焦|jiāo|타다;초조하다|-
奏|zòu|연주하다|-
杰|jié|뛰어나다|-
截|jié|자르다;마감하다|-
戒|jiè|경계하다;끊다;반지|-
额|é|이마;액수|-
融|róng|녹다;융합하다|-
讶|yà|의아하다|-
颈|jǐng|목|-
椎|zhuī|척추뼈|-
纠|jiū|얽히다;바로잡다|-
援|yuán|돕다;원조하다|-
舅|jiù|외삼촌|-
菊|jú|국화|-
俱|jù|모두;함께|-
匀|yún|고르다;나누어 주다|-
启|qǐ|열다;시작하다|-
怜|lián|가엾게 여기다|-
惧|jù|두려워하다|-
腔|qiāng|(몸의) 빈 속;말투|-
枯|kū|마르다;시들다|-
椒|jiāo|고추;후추|-
兰|lán|난초|-
朗|lǎng|밝다;낭랑하다|-
链|liàn|사슬|-
履|lǚ|신;이행하다|-
坛|tán|단(壇);항아리|-
蚂|mǎ|개미(蚂蚁)|-
蚁|yǐ|개미|-
麦|mài|보리;밀|-
盲|máng|눈멀다;맹목적|-
贸|mào|무역;교역|-
眉|méi|눈썹|-
梅|méi|매화;매실|-
弥|mí|가득하다;더욱|-
蜜|mì|꿀|-
蜂|fēng|벌|-
疫|yì|전염병|-
勉|miǎn|힘쓰다;억지로|-
拟|nǐ|입안하다;모방하다|-
托|tuō|받치다;부탁하다|-
涵|hán|담다;포함하다|-
田|tián|밭|-
盼|pàn|바라다|-
庞|páng|방대하다|-
佩|pèi|차다;탄복하다|-
疲|pí|지치다|-
贫|pín|가난하다|-
朴|pǔ|소박하다|-
欺|qī|속이다;괴롭히다|-
棋|qí|바둑;장기|-
恰|qià|꼭;알맞다|-
谦|qiān|겸손하다|-
潜|qián|잠기다;숨다|-
壮|zhuàng|건장하다;웅장하다|-
梁|liáng|들보;다리|-
倾|qīng|기울다|-
洁|jié|깨끗하다|-
晰|xī|또렷하다|-
渠|qú|도랑;경로|-
陷|xiàn|빠지다;함정|-
誉|yù|명예;칭찬하다|-
柔|róu|부드럽다|-
嗓|sǎng|목청|-
丧|sàng|잃다|-
刹|shā|(차를) 멈추다|-
鲨|shā|상어|-
筛|shāi|체;거르다|-
旬|xún|열흘|-
舌|shé|혀|-
涉|shè|건너다;관련되다|-
审|shěn|심사하다|-
狮|shī|사자|-
欲|yù|욕망;~하려 하다|-
劲|jìn|힘;기운|-
臂|bì|팔|-
薯|shǔ|감자·고구마류|-
衰|shuāi|쇠하다|-
稻|dào|벼|-
探|tàn|찾다;탐색하다|-
淘|táo|일다;장난이 심하다|-
汰|tài|가려 버리다|-
径|jìng|좁은 길;지름|-
讯|xùn|소식;묻다|-
徒|tú|제자;헛되이;걷다|-
壤|rǎng|흙;땅|-
娃|wá|아기;인형|-
甥|shēng|생질(外甥)|-
顽|wán|완고하다;장난이 심하다|-
委|wěi|맡기다;위원|-
屈|qū|굽히다;억울하다|-
乌|wū|까마귀;검다|-
龟|guī|거북|-
谓|wèi|~라고 말하다;의미|-
媳|xí|며느리|-
漱|shù|양치질하다|-
胞|bāo|세포;동포|-
菌|jūn|균;세균|-
艳|yàn|곱다;화려하다|-
耗|hào|소모하다|-
携|xié|휴대하다;데리다|-
颖|yǐng|이삭 끝;총명하다|-
薪|xīn|급여;땔나무|-
袖|xiù|소매|-
叙|xù|서술하다;이야기하다|-
旋|xuán|돌다;돌아오다|-
液|yè|액체|-
循|xún|따르다|-
症|zhèng|병증;증상|-
宴|yàn|잔치;연회|-
遥|yáo|멀다|-
辈|bèi|세대;무리|-
帆|fān|돛|-
贯|guàn|꿰뚫다;일관되다|-
仪|yí|의식;기기;풍채|-
惑|huò|미혹되다|-
抑|yì|억누르다|-
隐|yǐn|숨다;은밀하다|-
雄|xióng|수컷;웅장하다|-
婴|yīng|갓난아기|-
涌|yǒng|솟아나다|-
绒|róng|융;솜털|-
浴|yù|목욕하다|-
宵|xiāo|밤|-
遭|zāo|(나쁜 일을) 만나다|-
噪|zào|시끄럽다|-
崭|zhǎn|우뚝하다;참신하다|-
珠|zhū|구슬|-
枕|zhěn|베개|-
脂|zhī|지방;기름|-
肪|fáng|지방|-
侄|zhí|조카|-
秩|zhì|질서|-
诸|zhū|여러|-
宅|zhái|집;주택|-
稼|jià|농사짓다;곡식|-
豪|háo|호걸;호방하다|-
棕|zōng|종려;갈색|-
粽|zòng|쭝쯔(대나무잎 찹쌀밥)|-
廊|láng|복도|-
祖|zǔ|조상;할아버지|-
骨|gǔ|뼈;뼈대|-
柴|chái|땔감;장작|-
瞬|shùn|눈 깜짝할 사이|-
央|yāng|중앙;간청하다|-`.trim().split(`
`).filter(e=>!se.has(e.split(`|`)[0])).join(`
`),ce=[{type:`chengyu`,level:1,text:`一模一样`,reading:`yī mú yī yàng`,meaning:`똑같다, 판박이다`,explanation:`모양이나 상태가 조금도 다르지 않을 때 써요.`,example:{text:`这两件衣服一模一样。`,reading:`zhè liǎng jiàn yī fu yī mú yī yàng`,meaning:`이 옷 두 벌은 똑같아요.`}},{type:`chengyu`,level:1,text:`一路平安`,reading:`yī lù píng ān`,meaning:`가는 길 평안하길`,explanation:`먼 길을 떠나는 사람에게 하는 작별 인사예요.`,example:{text:`明天你回国，祝你一路平安！`,reading:`míng tiān nǐ huí guó zhù nǐ yī lù píng ān`,meaning:`내일 귀국하시죠, 가는 길 평안하길 바라요!`}},{type:`chengyu`,level:1,text:`一路顺风`,reading:`yī lù shùn fēng`,meaning:`순조로운 여행 되길`,explanation:`'가는 길 내내 순풍'이라는 말로, 떠나는 사람을 배웅할 때 써요. 비행기를 타는 사람에게는 一路平安을 쓰기도 해요.`,example:{text:`再见，祝你一路顺风！`,reading:`zài jiàn zhù nǐ yī lù shùn fēng`,meaning:`잘 가요, 즐거운 여행 되길 바라요!`}},{type:`chengyu`,level:1,text:`乱七八糟`,reading:`luàn qī bā zāo`,meaning:`엉망진창이다`,explanation:`물건이나 일이 뒤죽박죽으로 어지러울 때 써요.`,example:{text:`我的房间乱七八糟的。`,reading:`wǒ de fáng jiān luàn qī bā zāo de`,meaning:`내 방은 엉망진창이에요.`}},{type:`chengyu`,level:1,text:`五颜六色`,reading:`wǔ yán liù sè`,meaning:`알록달록하다`,explanation:`'다섯 빛깔 여섯 색'으로, 색이 여러 가지인 모습이에요.`,example:{text:`公园里的花五颜六色。`,reading:`gōng yuán lǐ de huā wǔ yán liù sè`,meaning:`공원의 꽃이 알록달록해요.`}},{type:`chengyu`,level:1,text:`人山人海`,reading:`rén shān rén hǎi`,meaning:`인산인해, 사람이 아주 많다`,explanation:`사람이 산과 바다처럼 많다는 뜻이에요.`,example:{text:`节日的时候，火车站人山人海。`,reading:`jié rì de shí hou huǒ chē zhàn rén shān rén hǎi`,meaning:`명절에는 기차역이 인산인해예요.`}},{type:`chengyu`,level:1,text:`不知不觉`,reading:`bù zhī bù jué`,meaning:`어느새, 자기도 모르게`,explanation:`알아차리지 못하는 사이에 변화가 일어났을 때 써요.`,example:{text:`不知不觉，天黑了。`,reading:`bù zhī bù jué tiān hēi le`,meaning:`어느새 날이 어두워졌어요.`}},{type:`chengyu`,level:1,text:`各种各样`,reading:`gè zhǒng gè yàng`,meaning:`각양각색, 여러 가지`,explanation:`종류가 다양하다고 말할 때 써요.`,example:{text:`商店里有各种各样的水果。`,reading:`shāng diàn lǐ yǒu gè zhǒng gè yàng de shuǐ guǒ`,meaning:`가게에는 여러 가지 과일이 있어요.`}},{type:`chengyu`,level:1,text:`自言自语`,reading:`zì yán zì yǔ`,meaning:`혼잣말하다`,explanation:`'스스로 말하고 스스로 이야기한다'는 뜻이에요.`,example:{text:`他一个人在那儿自言自语。`,reading:`tā yī gè rén zài nàr zì yán zì yǔ`,meaning:`그는 거기서 혼자 중얼거려요.`}},{type:`chengyu`,level:1,text:`马马虎虎`,reading:`mǎ mǎ hū hū`,meaning:`그저 그렇다; 대충대충 하다`,explanation:`안부·실력을 묻는 말에 겸손하게 답하거나, 일을 건성으로 할 때 써요.`,example:{text:`我的中文马马虎虎。`,reading:`wǒ de Zhōng wén mǎ mǎ hū hū`,meaning:`제 중국어는 그저 그래요.`}},{type:`chengyu`,level:1,text:`万事如意`,reading:`wàn shì rú yì`,meaning:`모든 일이 뜻대로 되길`,explanation:`새해나 축하할 때 하는 덕담이에요.`,example:{text:`新年好，祝您万事如意！`,reading:`xīn nián hǎo zhù nín wàn shì rú yì`,meaning:`새해 복 많이 받으시고 만사형통하세요!`},unverified:!0},{type:`chengyu`,level:1,text:`心想事成`,reading:`xīn xiǎng shì chéng`,meaning:`바라는 일이 다 이루어지길`,explanation:`'마음으로 생각하면 일이 이루어진다'는 덕담이에요.`,example:{text:`生日快乐，祝你心想事成！`,reading:`shēng rì kuài lè zhù nǐ xīn xiǎng shì chéng`,meaning:`생일 축하해요, 바라는 일 다 이루길 바라요!`}},{type:`chengyu`,level:1,text:`四面八方`,reading:`sì miàn bā fāng`,meaning:`사방팔방`,explanation:`모든 방향, 여러 곳을 가리켜요.`,example:{text:`大家从四面八方来到北京。`,reading:`dà jiā cóng sì miàn bā fāng lái dào Běi jīng`,meaning:`사람들이 사방팔방에서 베이징으로 왔어요.`}},{type:`chengyu`,level:1,text:`一心一意`,reading:`yī xīn yī yì`,meaning:`한마음 한뜻으로, 오로지`,explanation:`다른 생각 없이 한 가지에 집중할 때 써요.`,example:{text:`她一心一意地学习中文。`,reading:`tā yī xīn yī yì de xué xí Zhōng wén`,meaning:`그녀는 오로지 중국어 공부에 전념해요.`}},{type:`chengyu`,level:1,text:`三心二意`,reading:`sān xīn èr yì`,meaning:`이랬다저랬다 하다, 딴마음을 품다`,explanation:`'세 마음 두 뜻'으로, 집중하지 못하거나 결정을 못 할 때 써요.`,example:{text:`做事不能三心二意。`,reading:`zuò shì bù néng sān xīn èr yì`,meaning:`일을 할 때 딴생각을 하면 안 돼요.`}},{type:`chengyu`,level:1,text:`七上八下`,reading:`qī shàng bā xià`,meaning:`마음이 조마조마하다`,explanation:`마음이 일곱은 올라가고 여덟은 내려가듯 불안한 상태예요.`,example:{text:`考试以前，我心里七上八下的。`,reading:`kǎo shì yǐ qián wǒ xīn lǐ qī shàng bā xià de`,meaning:`시험 전에 내 마음은 조마조마했어요.`}},{type:`chengyu`,level:1,text:`自由自在`,reading:`zì yóu zì zài`,meaning:`자유롭게, 아무 구속 없이 편안하게`,explanation:`얽매임 없이 편하게 지내는 모습이에요.`,example:{text:`小鸟在天上自由自在地飞。`,reading:`xiǎo niǎo zài tiān shàng zì yóu zì zài de fēi`,meaning:`작은 새가 하늘에서 자유롭게 날아요.`}},{type:`chengyu`,level:1,text:`大同小异`,reading:`dà tóng xiǎo yì`,meaning:`대동소이하다, 거의 비슷하다`,explanation:`큰 부분은 같고 작은 부분만 다를 때 써요.`,example:{text:`这两个手机大同小异。`,reading:`zhè liǎng gè shǒu jī dà tóng xiǎo yì`,meaning:`이 두 휴대폰은 거의 비슷해요.`}},{type:`guanyongyu`,level:1,text:`开玩笑`,reading:`kāi wán xiào`,meaning:`농담하다`,explanation:`진심이 아니라 웃자고 하는 말일 때 써요.`,example:{text:`别生气，我是开玩笑的。`,reading:`bié shēng qì wǒ shì kāi wán xiào de`,meaning:`화내지 마요, 농담이에요.`}},{type:`guanyongyu`,level:1,text:`打招呼`,reading:`dǎ zhāo hu`,meaning:`인사하다; 미리 알리다`,explanation:`말이나 손짓으로 아는 체하는 것을 말해요.`,example:{text:`他笑着跟我打招呼。`,reading:`tā xiào zhe gēn wǒ dǎ zhāo hu`,meaning:`그는 웃으며 나에게 인사했어요.`}},{type:`guanyongyu`,level:1,text:`开夜车`,reading:`kāi yè chē`,meaning:`밤을 새워 일하거나 공부하다`,explanation:`직역은 '밤차를 몰다'예요.`,example:{text:`明天考试，我今天要开夜车。`,reading:`míng tiān kǎo shì wǒ jīn tiān yào kāi yè chē`,meaning:`내일 시험이라 오늘은 밤새워야 해요.`}},{type:`guanyongyu`,level:1,text:`吃醋`,reading:`chī cù`,meaning:`질투하다`,explanation:`직역은 '식초를 먹다'로, 주로 연애에서의 질투를 말해요.`,example:{text:`女朋友吃醋了。`,reading:`nǚ péng you chī cù le`,meaning:`여자친구가 질투해요.`}},{type:`guanyongyu`,level:1,text:`丢脸`,reading:`diū liǎn`,meaning:`창피를 당하다, 체면을 구기다`,explanation:`직역은 '얼굴을 잃다'예요.`,example:{text:`在大家面前哭，太丢脸了。`,reading:`zài dà jiā miàn qián kū tài diū liǎn le`,meaning:`사람들 앞에서 울다니 너무 창피해요.`}},{type:`guanyongyu`,level:1,text:`吹牛`,reading:`chuī niú`,meaning:`허풍을 떨다`,explanation:`실제보다 부풀려 자랑할 때 써요.`,example:{text:`你别吹牛了。`,reading:`nǐ bié chuī niú le`,meaning:`허풍 그만 떨어요.`}},{type:`guanyongyu`,level:1,text:`小菜一碟`,reading:`xiǎo cài yī dié`,meaning:`식은 죽 먹기`,explanation:`직역은 '작은 반찬 한 접시'로, 아주 쉬운 일을 말해요.`,example:{text:`做饭对我来说是小菜一碟。`,reading:`zuò fàn duì wǒ lái shuō shì xiǎo cài yī dié`,meaning:`요리는 나에게 식은 죽 먹기예요.`}},{type:`guanyongyu`,level:1,text:`放鸽子`,reading:`fàng gē zi`,meaning:`바람맞히다`,explanation:`직역은 '비둘기를 날리다'로, 약속해 놓고 나타나지 않는 것을 말해요.`,example:{text:`他又放我鸽子了。`,reading:`tā yòu fàng wǒ gē zi le`,meaning:`그는 또 나를 바람맞혔어요.`}},{type:`guanyongyu`,level:1,text:`炒鱿鱼`,reading:`chǎo yóu yú`,meaning:`해고하다`,explanation:`직역은 '오징어를 볶다'. 볶으면 돌돌 말리는 모습이, 일자리를 잃고 이불 짐을 말아 떠나는 것을 떠올리게 해서 생긴 말이에요.`,example:{text:`他被公司炒鱿鱼了。`,reading:`tā bèi gōng sī chǎo yóu yú le`,meaning:`그는 회사에서 해고됐어요.`}},{type:`guanyongyu`,level:1,text:`拍马屁`,reading:`pāi mǎ pì`,meaning:`아부하다`,explanation:`직역은 '말 엉덩이를 두드리다'예요.`,example:{text:`他很会拍马屁。`,reading:`tā hěn huì pāi mǎ pì`,meaning:`그는 아부를 아주 잘해요.`}},{type:`guanyongyu`,level:1,text:`帮倒忙`,reading:`bāng dào máng`,meaning:`도우려다 오히려 방해가 되다`,explanation:`도와준다는 것이 거꾸로 일을 늘릴 때 써요.`,example:{text:`弟弟想帮我，可是帮了倒忙。`,reading:`dì di xiǎng bāng wǒ kě shì bāng le dào máng`,meaning:`남동생이 도우려 했지만 오히려 방해가 됐어요.`}},{type:`guanyongyu`,level:1,text:`爱面子`,reading:`ài miàn zi`,meaning:`체면을 중시하다`,explanation:`남에게 어떻게 보일지를 많이 신경 쓰는 것을 말해요.`,example:{text:`我爸爸很爱面子。`,reading:`wǒ bà ba hěn ài miàn zi`,meaning:`우리 아빠는 체면을 아주 중시해요.`}},{type:`chengyu`,level:2,text:`入乡随俗`,reading:`rù xiāng suí sú`,meaning:`로마에 가면 로마법을 따르라`,explanation:`'그 고장에 들어가면 그곳 풍속을 따른다'는 뜻이에요. 한국 사자성어 '입향순속'과 같아요.`,example:{text:`入乡随俗，我们也用筷子吧。`,reading:`rù xiāng suí sú wǒ men yě yòng kuài zi ba`,meaning:`그곳 풍습을 따라 우리도 젓가락을 써요.`}},{type:`chengyu`,level:2,text:`半途而废`,reading:`bàn tú ér fèi`,meaning:`중도에 그만두다`,explanation:`길을 반쯤 가다 그만두듯, 일을 끝내지 않는 것을 말해요.`,example:{text:`学习中文不能半途而废。`,reading:`xué xí Zhōng wén bù néng bàn tú ér fèi`,meaning:`중국어 공부는 중간에 그만두면 안 돼요.`}},{type:`chengyu`,level:2,text:`一见钟情`,reading:`yī jiàn zhōng qíng`,meaning:`첫눈에 반하다`,explanation:`한 번 보고 바로 마음을 주는 것을 말해요.`,example:{text:`他们两个人一见钟情。`,reading:`tā men liǎng gè rén yī jiàn zhōng qíng`,meaning:`그 두 사람은 첫눈에 반했어요.`}},{type:`chengyu`,level:2,text:`马到成功`,reading:`mǎ dào chéng gōng`,meaning:`곧바로 성공하길`,explanation:`'군마가 이르자마자 승리한다'는 뜻으로, 일을 시작하는 사람을 응원할 때 써요.`,example:{text:`明天比赛，祝你马到成功！`,reading:`míng tiān bǐ sài zhù nǐ mǎ dào chéng gōng`,meaning:`내일 시합이죠, 단번에 성공하길 빌어요!`}},{type:`chengyu`,level:2,text:`名不虚传`,reading:`míng bù xū chuán`,meaning:`명불허전`,explanation:`이름난 것이 헛되이 전해진 게 아니라는 뜻이에요.`,example:{text:`北京烤鸭真是名不虚传。`,reading:`Běi jīng kǎo yā zhēn shì míng bù xū chuán`,meaning:`베이징 오리구이는 정말 명불허전이에요.`}},{type:`chengyu`,level:2,text:`津津有味`,reading:`jīn jīn yǒu wèi`,meaning:`아주 맛있게, 흥미진진하게`,explanation:`음식을 맛있게 먹거나 무언가에 푹 빠진 모습이에요.`,example:{text:`孩子们听故事听得津津有味。`,reading:`hái zi men tīng gù shi tīng de jīn jīn yǒu wèi`,meaning:`아이들이 이야기를 흥미진진하게 들어요.`}},{type:`chengyu`,level:2,text:`迫不及待`,reading:`pò bù jí dài`,meaning:`기다릴 수 없이 급하다`,explanation:`빨리 하고 싶어 참지 못할 때 써요.`,example:{text:`她迫不及待地打开了礼物。`,reading:`tā pò bù jí dài de dǎ kāi le lǐ wù`,meaning:`그녀는 참지 못하고 선물을 열었어요.`}},{type:`chengyu`,level:2,text:`莫名其妙`,reading:`mò míng qí miào`,meaning:`영문을 모르겠다, 어이없다`,explanation:`이유를 도무지 알 수 없는 일이나 행동에 써요.`,example:{text:`他突然生气了，真是莫名其妙。`,reading:`tā tū rán shēng qì le zhēn shì mò míng qí miào`,meaning:`그가 갑자기 화를 냈는데 정말 영문을 모르겠어요.`}},{type:`chengyu`,level:2,text:`理所当然`,reading:`lǐ suǒ dāng rán`,meaning:`당연하다`,explanation:`이치로 보아 마땅하다는 뜻이에요.`,example:{text:`朋友帮朋友是理所当然的。`,reading:`péng you bāng péng you shì lǐ suǒ dāng rán de`,meaning:`친구가 친구를 돕는 건 당연해요.`}},{type:`chengyu`,level:2,text:`与众不同`,reading:`yǔ zhòng bù tóng`,meaning:`남다르다`,explanation:`다른 사람이나 보통의 것과 다를 때 써요.`,example:{text:`她的衣服总是与众不同。`,reading:`tā de yī fu zǒng shì yǔ zhòng bù tóng`,meaning:`그녀의 옷은 늘 남달라요.`}},{type:`chengyu`,level:2,text:`千方百计`,reading:`qiān fāng bǎi jì`,meaning:`온갖 방법을 다해`,explanation:`'천 가지 방법과 백 가지 계책'이에요.`,example:{text:`妈妈千方百计让孩子吃菜。`,reading:`mā ma qiān fāng bǎi jì ràng hái zi chī cài`,meaning:`엄마는 온갖 방법으로 아이에게 채소를 먹여요.`}},{type:`chengyu`,level:2,text:`十全十美`,reading:`shí quán shí měi`,meaning:`완전무결하다`,explanation:`모든 면이 완벽하다는 뜻으로, 부정문에서 자주 써요.`,example:{text:`没有人是十全十美的。`,reading:`méi yǒu rén shì shí quán shí měi de`,meaning:`완벽한 사람은 없어요.`}},{type:`chengyu`,level:2,text:`一举两得`,reading:`yī jǔ liǎng dé`,meaning:`일석이조`,explanation:`한 번의 행동으로 두 가지를 얻는 것이에요. 한국 사자성어 '일거양득'과 같아요.`,example:{text:`走路上班又省钱又锻炼，一举两得。`,reading:`zǒu lù shàng bān yòu shěng qián yòu duàn liàn yī jǔ liǎng dé`,meaning:`걸어서 출근하면 돈도 아끼고 운동도 돼서 일석이조예요.`}},{type:`chengyu`,level:2,text:`熟能生巧`,reading:`shú néng shēng qiǎo`,meaning:`익숙해지면 요령이 생긴다`,explanation:`많이 연습하면 잘하게 된다고 격려할 때 써요.`,example:{text:`多练习吧，熟能生巧。`,reading:`duō liàn xí ba shú néng shēng qiǎo`,meaning:`많이 연습해요, 하다 보면 늘어요.`}},{type:`chengyu`,level:2,text:`百闻不如一见`,reading:`bǎi wén bù rú yī jiàn`,meaning:`백문이 불여일견`,explanation:`백 번 듣는 것보다 한 번 보는 것이 낫다는 말이에요.`,example:{text:`长城真漂亮，百闻不如一见。`,reading:`Cháng chéng zhēn piào liang bǎi wén bù rú yī jiàn`,meaning:`만리장성은 정말 멋져요, 백문이 불여일견이네요.`}},{type:`chengyu`,level:2,text:`画蛇添足`,reading:`huà shé tiān zú`,meaning:`사족을 달다, 괜한 짓을 하다`,explanation:`뱀 그리기 내기에서 먼저 다 그린 사람이 발까지 그려 넣다가 진 『전국책』 이야기에서 나왔어요. 한국어 '사족'이 여기서 온 말이에요.`,example:{text:`这句话很好，别画蛇添足了。`,reading:`zhè jù huà hěn hǎo bié huà shé tiān zú le`,meaning:`이 문장은 좋으니 괜히 덧붙이지 마요.`}},{type:`chengyu`,level:2,text:`对牛弹琴`,reading:`duì niú tán qín`,meaning:`쇠귀에 경 읽기`,explanation:`'소에게 거문고를 타 준다'. 알아듣지 못하는 상대에게 말하는 것이며, 상대를 낮추는 느낌이 있어요. 한국의 '우이독경'과 통해요.`,example:{text:`跟他说音乐，是对牛弹琴。`,reading:`gēn tā shuō yīn yuè shì duì niú tán qín`,meaning:`그에게 음악 이야기를 하는 건 쇠귀에 경 읽기예요.`}},{type:`chengyu`,level:2,text:`九牛一毛`,reading:`jiǔ niú yī máo`,meaning:`새 발의 피`,explanation:`'소 아홉 마리에서 털 한 가닥', 아주 적은 부분이에요. 한국 사자성어 '구우일모'와 같아요.`,example:{text:`这点儿钱对他来说是九牛一毛。`,reading:`zhè diǎnr qián duì tā lái shuō shì jiǔ niú yī máo`,meaning:`이 정도 돈은 그에게 새 발의 피예요.`}},{type:`guanyongyu`,level:2,text:`走后门`,reading:`zǒu hòu mén`,meaning:`뒷문으로 하다, 연줄을 쓰다`,explanation:`정식 절차 대신 아는 사람을 통해 일을 처리하는 거예요.`,example:{text:`他找工作从来不走后门。`,reading:`tā zhǎo gōng zuò cóng lái bù zǒu hòu mén`,meaning:`그는 일자리를 구할 때 절대 연줄을 쓰지 않아요.`}},{type:`guanyongyu`,level:2,text:`碰钉子`,reading:`pèng dīng zi`,meaning:`퇴짜를 맞다`,explanation:`직역은 '못에 부딪히다'. 부탁이 거절당할 때 써요.`,example:{text:`我去问经理，结果碰了钉子。`,reading:`wǒ qù wèn jīng lǐ jié guǒ pèng le dīng zi`,meaning:`매니저에게 물어보러 갔다가 퇴짜를 맞았어요.`}},{type:`guanyongyu`,level:2,text:`泼冷水`,reading:`pō lěng shuǐ`,meaning:`찬물을 끼얹다`,explanation:`남의 의욕을 꺾는 말을 할 때 써요.`,example:{text:`他很高兴，你别泼冷水。`,reading:`tā hěn gāo xìng nǐ bié pō lěng shuǐ`,meaning:`그가 아주 기뻐하니 찬물 끼얹지 마요.`}},{type:`guanyongyu`,level:2,text:`露马脚`,reading:`lòu mǎ jiǎo`,meaning:`들통나다, 탄로 나다`,explanation:`직역은 '말의 다리가 드러나다'로, 숨긴 것이 드러나는 거예요.`,example:{text:`他说了两句就露马脚了。`,reading:`tā shuō le liǎng jù jiù lòu mǎ jiǎo le`,meaning:`그는 두 마디 만에 들통났어요.`}},{type:`guanyongyu`,level:2,text:`出洋相`,reading:`chū yáng xiàng`,meaning:`웃음거리가 되다`,explanation:`사람들 앞에서 우스운 실수를 할 때 써요.`,example:{text:`我不会跳舞，不想出洋相。`,reading:`wǒ bù huì tiào wǔ bù xiǎng chū yáng xiàng`,meaning:`나는 춤을 못 춰서 웃음거리가 되기 싫어요.`}},{type:`guanyongyu`,level:2,text:`打交道`,reading:`dǎ jiāo dào`,meaning:`상대하다, 교류하다`,explanation:`사람이나 일을 자주 접하는 것을 말해요.`,example:{text:`我喜欢跟客人打交道。`,reading:`wǒ xǐ huan gēn kè rén dǎ jiāo dào`,meaning:`나는 손님을 상대하는 걸 좋아해요.`}},{type:`guanyongyu`,level:2,text:`占便宜`,reading:`zhàn pián yi`,meaning:`이득을 챙기다, 덕을 보다`,explanation:`부당하게 이익을 얻거나, 유리한 조건을 갖는 것을 말해요.`,example:{text:`他总是想占别人的便宜。`,reading:`tā zǒng shì xiǎng zhàn bié rén de pián yi`,meaning:`그는 늘 남에게서 이득을 챙기려 해요.`},unverified:!0},{type:`guanyongyu`,level:2,text:`打退堂鼓`,reading:`dǎ tuì táng gǔ`,meaning:`중간에 발을 빼다`,explanation:`옛날 관청에서 업무를 마칠 때 북을 치던 데서 온 말이에요.`,example:{text:`遇到困难，不要打退堂鼓。`,reading:`yù dào kùn nan bù yào dǎ tuì táng gǔ`,meaning:`어려움을 만나도 발을 빼지 마요.`}},{type:`guanyongyu`,level:2,text:`耳边风`,reading:`ěr biān fēng`,meaning:`귓등으로 흘리는 말`,explanation:`'귓가의 바람'. 남의 말을 새겨듣지 않을 때 써요. 한국의 '마이동풍'과 통해요.`,example:{text:`别把妈妈的话当耳边风。`,reading:`bié bǎ mā ma de huà dàng ěr biān fēng`,meaning:`엄마 말을 귓등으로 듣지 마요.`}},{type:`guanyongyu`,level:2,text:`有两下子`,reading:`yǒu liǎng xià zi`,meaning:`솜씨가 제법이다`,explanation:`실력이 꽤 있다고 감탄할 때 써요.`,example:{text:`你做饭真有两下子！`,reading:`nǐ zuò fàn zhēn yǒu liǎng xià zi`,meaning:`요리 솜씨가 정말 제법이네요!`}},{type:`guanyongyu`,level:2,text:`拿手好戏`,reading:`ná shǒu hǎo xì`,meaning:`가장 자신 있는 특기`,explanation:`원래는 배우가 가장 잘하는 연극을 가리켜요.`,example:{text:`做鱼是爸爸的拿手好戏。`,reading:`zuò yú shì bà ba de ná shǒu hǎo xì`,meaning:`생선 요리는 아빠의 특기예요.`}},{type:`guanyongyu`,level:2,text:`铁饭碗`,reading:`tiě fàn wǎn`,meaning:`철밥통, 안정된 직장`,explanation:`직역은 '쇠 밥그릇'으로, 깨지지 않는 일자리예요.`,example:{text:`很多人想找一个铁饭碗。`,reading:`hěn duō rén xiǎng zhǎo yī gè tiě fàn wǎn`,meaning:`많은 사람이 안정된 직장을 찾고 싶어 해요.`}},{type:`chengyu`,level:3,text:`守株待兔`,reading:`shǒu zhū dài tù`,meaning:`요행만 바라다`,explanation:`토끼가 그루터기에 부딪혀 죽는 걸 본 농부가 일을 버리고 다음 토끼를 기다렸다는 『한비자』 이야기예요. 한국 사자성어 '수주대토'와 같고, 낡은 방식만 고집한다는 뜻으로도 써요.`,example:{text:`别守株待兔了，快去找工作吧。`,reading:`bié shǒu zhū dài tù le kuài qù zhǎo gōng zuò ba`,meaning:`요행만 바라지 말고 어서 일을 찾아요.`}},{type:`chengyu`,level:3,text:`亡羊补牢`,reading:`wáng yáng bǔ láo`,meaning:`일이 터진 뒤라도 바로잡다`,explanation:`양을 잃은 뒤에라도 우리를 고치면 늦지 않다는 『전국책』의 말이에요. 한국 속담 '소 잃고 외양간 고친다'와 달리, 지금이라도 고치면 된다는 긍정적인 뜻으로 많이 써요.`,example:{text:`现在开始复习，亡羊补牢还不晚。`,reading:`xiàn zài kāi shǐ fù xí wáng yáng bǔ láo hái bù wǎn`,meaning:`지금 복습을 시작해도 늦지 않았어요.`}},{type:`chengyu`,level:3,text:`掩耳盗铃`,reading:`yǎn ěr dào líng`,meaning:`눈 가리고 아웅`,explanation:`종을 훔치려던 사람이 소리가 나자 자기 귀를 막으면 남도 못 들을 거라 여긴 『여씨춘추』 이야기예요.`,example:{text:`你这样做是掩耳盗铃。`,reading:`nǐ zhè yàng zuò shì yǎn ěr dào líng`,meaning:`그렇게 하는 건 눈 가리고 아웅이에요.`}},{type:`chengyu`,level:3,text:`拔苗助长`,reading:`bá miáo zhù zhǎng`,meaning:`서두르다 일을 망치다`,explanation:`싹이 빨리 자라라고 잡아당겨 말라 죽게 한 『맹자』 이야기예요. 한국어 '조장(助長)'이 여기서 나왔어요.`,example:{text:`让孩子学太多，是拔苗助长。`,reading:`ràng hái zi xué tài duō shì bá miáo zhù zhǎng`,meaning:`아이에게 너무 많이 가르치는 건 도리어 해가 돼요.`}},{type:`chengyu`,level:3,text:`井底之蛙`,reading:`jǐng dǐ zhī wā`,meaning:`우물 안 개구리`,explanation:`우물 밑에서 본 하늘이 전부인 줄 아는, 식견 좁은 사람이에요. 한국의 '정저지와'와 같아요.`,example:{text:`多出去看看，别做井底之蛙。`,reading:`duō chū qù kàn kan bié zuò jǐng dǐ zhī wā`,meaning:`많이 나가 봐요, 우물 안 개구리가 되지 말고.`}},{type:`chengyu`,level:3,text:`杯弓蛇影`,reading:`bēi gōng shé yǐng`,meaning:`괜한 의심에 겁먹다`,explanation:`술잔에 비친 활 그림자를 뱀으로 알고 병이 난 이야기예요.`,example:{text:`没有人跟着你，别杯弓蛇影了。`,reading:`méi yǒu rén gēn zhe nǐ bié bēi gōng shé yǐng le`,meaning:`아무도 안 따라와요, 괜히 겁먹지 마요.`}},{type:`chengyu`,level:3,text:`胸有成竹`,reading:`xiōng yǒu chéng zhú`,meaning:`이미 자신 있는 계획이 있다`,explanation:`대나무를 그리기 전에 마음속에 대나무가 완성돼 있다는 데서 왔어요.`,example:{text:`对这次考试，他胸有成竹。`,reading:`duì zhè cì kǎo shì tā xiōng yǒu chéng zhú`,meaning:`이번 시험에 그는 자신이 있어요.`}},{type:`chengyu`,level:3,text:`塞翁失马`,reading:`sài wēng shī mǎ`,meaning:`새옹지마`,explanation:`변방 노인이 말을 잃은 일이 복이 된 『회남자』 이야기로, 나쁜 일이 좋은 일이 될 수 있다는 뜻이에요. 한국의 '새옹지마'예요.`,example:{text:`没关系，塞翁失马，可能是好事。`,reading:`méi guān xi sài wēng shī mǎ kě néng shì hǎo shì`,meaning:`괜찮아요, 새옹지마라고 좋은 일일 수도 있어요.`}},{type:`chengyu`,level:3,text:`自相矛盾`,reading:`zì xiāng máo dùn`,meaning:`자기모순이다`,explanation:`어떤 방패도 뚫는 창과 어떤 창도 막는 방패를 함께 팔던 『한비자』 이야기예요.`,example:{text:`你的话自相矛盾。`,reading:`nǐ de huà zì xiāng máo dùn`,meaning:`당신 말은 앞뒤가 안 맞아요.`}},{type:`chengyu`,level:3,text:`刮目相看`,reading:`guā mù xiāng kàn`,meaning:`괄목상대하다, 다시 보게 되다`,explanation:`눈을 비비고 다시 본다는 말로, 상대의 발전에 놀라 새롭게 평가할 때 써요. 한국의 '괄목상대'와 통해요.`,example:{text:`他的中文让我刮目相看。`,reading:`tā de Zhōng wén ràng wǒ guā mù xiāng kàn`,meaning:`그의 중국어는 나를 다시 보게 했어요.`}},{type:`chengyu`,level:3,text:`画龙点睛`,reading:`huà lóng diǎn jīng`,meaning:`화룡점정`,explanation:`그림 속 용에 눈동자를 찍자 날아갔다는 이야기로, 핵심을 더해 살린다는 뜻이에요.`,example:{text:`最后这句话是画龙点睛。`,reading:`zuì hòu zhè jù huà shì huà lóng diǎn jīng`,meaning:`마지막 이 한마디가 화룡점정이에요.`}},{type:`chengyu`,level:3,text:`半斤八两`,reading:`bàn jīn bā liǎng`,meaning:`도긴개긴`,explanation:`옛 단위로 반 근과 여덟 냥은 같은 무게예요. 주로 안 좋은 쪽으로 비슷할 때 써요.`,example:{text:`他们两个人半斤八两，都常迟到。`,reading:`tā men liǎng gè rén bàn jīn bā liǎng dōu cháng chí dào`,meaning:`그 둘은 도긴개긴이에요, 둘 다 자주 지각해요.`}},{type:`chengyu`,level:3,text:`破釜沉舟`,reading:`pò fǔ chén zhōu`,meaning:`배수진을 치다`,explanation:`항우가 솥을 깨고 배를 가라앉혀 물러날 길을 없앤 고사예요. 한국 사자성어 '파부침주'와 같아요.`,example:{text:`这次我要破釜沉舟，好好儿准备。`,reading:`zhè cì wǒ yào pò fǔ chén zhōu hǎo hāor zhǔn bèi`,meaning:`이번에는 배수진을 치고 제대로 준비할 거예요.`}},{type:`chengyu`,level:3,text:`雪中送炭`,reading:`xuě zhōng sòng tàn`,meaning:`가장 어려울 때 돕다`,explanation:`'눈 속에 숯을 보낸다'는 뜻으로, 꼭 필요할 때 도와주는 것을 말해요. 한국의 '설중송탄'과 같아요.`,example:{text:`你的帮助真是雪中送炭。`,reading:`nǐ de bāng zhù zhēn shì xuě zhōng sòng tàn`,meaning:`당신의 도움은 정말 가장 필요할 때 온 도움이에요.`}},{type:`chengyu`,level:3,text:`锦上添花`,reading:`jǐn shàng tiān huā`,meaning:`금상첨화`,explanation:`비단 위에 꽃을 더하듯, 좋은 일에 좋은 일이 더해지는 거예요.`,example:{text:`房子很大，有花园更是锦上添花。`,reading:`fáng zi hěn dà yǒu huā yuán gèng shì jǐn shàng tiān huā`,meaning:`집이 큰데 정원까지 있으면 금상첨화예요.`}},{type:`chengyu`,level:3,text:`愚公移山`,reading:`yú gōng yí shān`,meaning:`우공이산, 꾸준히 하면 이룬다`,explanation:`노인이 대를 이어 산을 옮기려 한 『열자』의 이야기예요.`,example:{text:`学习要有愚公移山的精神。`,reading:`xué xí yào yǒu yú gōng yí shān de jīng shén`,meaning:`공부에는 우공이산의 정신이 있어야 해요.`}},{type:`chengyu`,level:3,text:`脚踏实地`,reading:`jiǎo tà shí dì`,meaning:`착실하다, 성실하게`,explanation:`발로 단단한 땅을 밟듯 차근차근 하는 태도예요.`,example:{text:`他工作脚踏实地。`,reading:`tā gōng zuò jiǎo tà shí dì`,meaning:`그는 착실하게 일해요.`}},{type:`chengyu`,level:3,text:`举一反三`,reading:`jǔ yī fǎn sān`,meaning:`하나를 배워 여럿을 깨치다`,explanation:`한 모퉁이를 들어 주면 나머지 세 모퉁이를 미루어 알아야 한다는 『논어』의 말에서 왔어요.`,example:{text:`她很聪明，能举一反三。`,reading:`tā hěn cōng ming néng jǔ yī fǎn sān`,meaning:`그녀는 똑똑해서 하나를 배우면 여럿을 알아요.`}},{type:`guanyongyu`,level:3,text:`背黑锅`,reading:`bēi hēi guō`,meaning:`누명을 쓰다, 대신 책임지다`,explanation:`직역은 '검은 솥을 지다'예요.`,example:{text:`这不是我做的，我不想背黑锅。`,reading:`zhè bù shì wǒ zuò de wǒ bù xiǎng bēi hēi guō`,meaning:`이건 내가 한 게 아니에요, 누명 쓰기 싫어요.`}},{type:`guanyongyu`,level:3,text:`穿小鞋`,reading:`chuān xiǎo xié`,meaning:`(윗사람에게) 괴롭힘을 당하다`,explanation:`직역은 '작은 신을 신다'. 남몰래 불이익을 주는 것은 给…穿小鞋라고 해요.`,example:{text:`他怕经理给他穿小鞋。`,reading:`tā pà jīng lǐ gěi tā chuān xiǎo xié`,meaning:`그는 매니저가 몰래 괴롭힐까 봐 걱정해요.`}},{type:`guanyongyu`,level:3,text:`戴高帽`,reading:`dài gāo mào`,meaning:`비행기를 태우다, 치켜세우다`,explanation:`직역은 '높은 모자를 씌우다'로, 듣기 좋은 말로 추켜세우는 거예요.`,example:{text:`别给我戴高帽了。`,reading:`bié gěi wǒ dài gāo mào le`,meaning:`비행기 그만 태워요.`}},{type:`guanyongyu`,level:3,text:`开绿灯`,reading:`kāi lǜ dēng`,meaning:`편의를 봐주다, 허락하다`,explanation:`직역은 '초록불을 켜다'예요.`,example:{text:`学校给这个活动开了绿灯。`,reading:`xué xiào gěi zhè ge huó dòng kāi le lǜ dēng`,meaning:`학교가 이 행사를 허락해 줬어요.`}},{type:`guanyongyu`,level:3,text:`唱反调`,reading:`chàng fǎn diào`,meaning:`반대 의견을 내다, 어깃장을 놓다`,explanation:`직역은 '반대 가락을 부르다'예요.`,example:{text:`他总是跟我唱反调。`,reading:`tā zǒng shì gēn wǒ chàng fǎn diào`,meaning:`그는 늘 나와 반대로 말해요.`}},{type:`guanyongyu`,level:3,text:`钻牛角尖`,reading:`zuān niú jiǎo jiān`,meaning:`사소한 문제에 파고들어 헤어나지 못하다`,explanation:`직역은 '쇠뿔 끝으로 파고들다'예요.`,example:{text:`别钻牛角尖了，出去走走吧。`,reading:`bié zuān niú jiǎo jiān le chū qù zǒu zou ba`,meaning:`그만 파고들고 나가서 좀 걸어요.`}},{type:`guanyongyu`,level:3,text:`挖墙脚`,reading:`wā qiáng jiǎo`,meaning:`남의 사람을 빼 가다, 기반을 흔들다`,explanation:`직역은 '담 밑을 파다'예요.`,example:{text:`那个公司常来挖墙脚。`,reading:`nà ge gōng sī cháng lái wā qiáng jiǎo`,meaning:`그 회사는 자주 와서 사람을 빼 가요.`}},{type:`guanyongyu`,level:3,text:`打圆场`,reading:`dǎ yuán chǎng`,meaning:`중재하다, 분위기를 수습하다`,explanation:`다툼이나 어색한 상황을 좋게 넘기려 나서는 거예요.`,example:{text:`他们生气了，你去打个圆场吧。`,reading:`tā men shēng qì le nǐ qù dǎ gè yuán chǎng ba`,meaning:`그들이 화났으니 가서 좀 수습해 줘요.`}},{type:`guanyongyu`,level:3,text:`卖关子`,reading:`mài guān zi`,meaning:`뜸을 들이다, 궁금하게 만들다`,explanation:`중요한 말을 일부러 미뤄 상대를 궁금하게 하는 거예요.`,example:{text:`快说吧，别卖关子了。`,reading:`kuài shuō ba bié mài guān zi le`,meaning:`어서 말해요, 뜸 들이지 말고.`}},{type:`guanyongyu`,level:3,text:`半瓶醋`,reading:`bàn píng cù`,meaning:`어설프게 아는 사람`,explanation:`직역은 '반 병짜리 식초'. 지식이나 기술을 어설프게만 아는 사람을 말해요.`,example:{text:`我的法语是半瓶醋。`,reading:`wǒ de Fǎ yǔ shì bàn píng cù`,meaning:`내 프랑스어는 어설픈 수준이에요.`}},{type:`guanyongyu`,level:3,text:`吃后悔药`,reading:`chī hòu huǐ yào`,meaning:`후회하다(후회 약을 먹다)`,explanation:`'후회 약은 없다(没有后悔药)'는 꼴로 자주 써요.`,example:{text:`现在不学习，以后要吃后悔药。`,reading:`xiàn zài bù xué xí yǐ hòu yào chī hòu huǐ yào`,meaning:`지금 공부하지 않으면 나중에 후회해요.`},unverified:!0},{type:`guanyongyu`,level:3,text:`和稀泥`,reading:`huò xī ní`,meaning:`대충 무마하다, 두루뭉술하게 넘기다`,explanation:`직역은 '묽은 진흙을 이기다'. 옳고 그름을 가리지 않고 얼버무리는 거예요.`,example:{text:`这件事不能和稀泥。`,reading:`zhè jiàn shì bù néng huò xī ní`,meaning:`이 일은 두루뭉술 넘기면 안 돼요.`}}],le=[{name:`party-mess`,topic:`intro`,expressions:[`乱七八糟`],lines:[{speaker:`A`,text:`你的房间怎么乱七八糟的？`,reading:`nǐ de fáng jiān zěn me luàn qī bā zāo de`,meaning:`방이 왜 이렇게 엉망진창이에요?`},{speaker:`B`,text:`昨天朋友来玩儿，我还没有打扫。`,reading:`zuó tiān péng you lái wánr wǒ hái méi yǒu dǎ sǎo`,meaning:`어제 친구들이 놀러 왔는데 아직 청소를 못 했어요.`}]},{name:`festival`,topic:`time`,expressions:[`五颜六色`,`人山人海`],lines:[{speaker:`A`,text:`昨天你去公园了吗？`,reading:`zuó tiān nǐ qù gōng yuán le ma`,meaning:`어제 공원에 갔어요?`},{speaker:`B`,text:`去了，那里人山人海。`,reading:`qù le nà lǐ rén shān rén hǎi`,meaning:`갔어요, 거기 인산인해였어요.`},{speaker:`A`,text:`花好看吗？`,reading:`huā hǎo kàn ma`,meaning:`꽃은 예뻤어요?`},{speaker:`B`,text:`好看，五颜六色的。`,reading:`hǎo kàn wǔ yán liù sè de`,meaning:`예뻤어요, 알록달록했어요.`}]},{name:`chinese-level`,topic:`greeting`,expressions:[`马马虎虎`],lines:[{speaker:`A`,text:`你的中文说得真好！`,reading:`nǐ de Zhōng wén shuō de zhēn hǎo`,meaning:`중국어를 정말 잘하네요!`},{speaker:`B`,text:`哪里哪里，马马虎虎。`,reading:`nǎ lǐ nǎ lǐ mǎ mǎ hū hū`,meaning:`아니에요, 그저 그래요.`}]},{name:`night`,topic:`hospital`,expressions:[`开夜车`],lines:[{speaker:`A`,text:`你的眼睛怎么红了？`,reading:`nǐ de yǎn jing zěn me hóng le`,meaning:`눈이 왜 빨개요?`},{speaker:`B`,text:`我昨天开夜车了。`,reading:`wǒ zuó tiān kāi yè chē le`,meaning:`어제 밤을 새웠어요.`}]},{name:`stood-up`,topic:`time`,expressions:[`放鸽子`],lines:[{speaker:`A`,text:`你怎么一个人在这儿？`,reading:`nǐ zěn me yī gè rén zài zhèr`,meaning:`왜 혼자 여기 있어요?`},{speaker:`B`,text:`小王放我鸽子了。`,reading:`Xiǎo Wáng fàng wǒ gē zi le`,meaning:`샤오왕이 나를 바람맞혔어요.`},{speaker:`A`,text:`别生气，我们一起去吃饭吧。`,reading:`bié shēng qì wǒ men yī qǐ qù chī fàn ba`,meaning:`화내지 마요, 우리 같이 밥 먹으러 가요.`}]},{name:`farewell`,topic:`greeting`,expressions:[`一路顺风`,`万事如意`],lines:[{speaker:`A`,text:`我明天回国。`,reading:`wǒ míng tiān huí guó`,meaning:`저 내일 귀국해요.`},{speaker:`B`,text:`祝你一路顺风！`,reading:`zhù nǐ yī lù shùn fēng`,meaning:`즐거운 여행 되길 바라요!`},{speaker:`A`,text:`谢谢，祝你万事如意！`,reading:`xiè xie zhù nǐ wàn shì rú yì`,meaning:`고마워요, 모든 일이 잘되길 바라요!`}]},{name:`new-custom`,topic:`restaurant`,expressions:[`入乡随俗`],lines:[{speaker:`A`,text:`这里的人吃饭不用刀吗？`,reading:`zhè lǐ de rén chī fàn bù yòng dāo ma`,meaning:`여기 사람들은 식사할 때 칼을 안 써요?`},{speaker:`B`,text:`不用，我们入乡随俗吧。`,reading:`bù yòng wǒ men rù xiāng suí sú ba`,meaning:`안 써요, 우리도 이곳 방식을 따라요.`}]},{name:`give-up`,topic:`intro`,expressions:[`半途而废`,`熟能生巧`,`打退堂鼓`],lines:[{speaker:`A`,text:`学中文太难了，我不想学了。`,reading:`xué Zhōng wén tài nán le wǒ bù xiǎng xué le`,meaning:`중국어가 너무 어려워서 그만 배우고 싶어요.`},{speaker:`B`,text:`别打退堂鼓，熟能生巧。`,reading:`bié dǎ tuì táng gǔ shú néng shēng qiǎo`,meaning:`발 빼지 마요, 하다 보면 늘어요.`},{speaker:`A`,text:`好吧，我不会半途而废的。`,reading:`hǎo ba wǒ bù huì bàn tú ér fèi de`,meaning:`좋아요, 중간에 그만두지 않을게요.`}]},{name:`cooking`,topic:`restaurant`,expressions:[`有两下子`,`拿手好戏`],lines:[{speaker:`A`,text:`这个菜是你做的吗？你真有两下子！`,reading:`zhè ge cài shì nǐ zuò de ma nǐ zhēn yǒu liǎng xià zi`,meaning:`이 요리 직접 했어요? 솜씨가 제법이네요!`},{speaker:`B`,text:`做鱼是我的拿手好戏。`,reading:`zuò yú shì wǒ de ná shǒu hǎo xì`,meaning:`생선 요리는 제 특기예요.`}]},{name:`cold-water`,topic:`shopping`,expressions:[`泼冷水`],lines:[{speaker:`A`,text:`我想开一个咖啡店。`,reading:`wǒ xiǎng kāi yī gè kā fēi diàn`,meaning:`카페를 열고 싶어요.`},{speaker:`B`,text:`开店很难，你会后悔的。`,reading:`kāi diàn hěn nán nǐ huì hòu huǐ de`,meaning:`가게는 어려워요, 후회할 거예요.`},{speaker:`A`,text:`你别给我泼冷水。`,reading:`nǐ bié gěi wǒ pō lěng shuǐ`,meaning:`찬물 끼얹지 마요.`}]},{name:`walk`,topic:`transport`,expressions:[`一举两得`],lines:[{speaker:`A`,text:`你为什么走路上班？`,reading:`nǐ wèi shén me zǒu lù shàng bān`,meaning:`왜 걸어서 출근해요?`},{speaker:`B`,text:`又省钱又锻炼身体，一举两得。`,reading:`yòu shěng qián yòu duàn liàn shēn tǐ yī jǔ liǎng dé`,meaning:`돈도 아끼고 운동도 되니 일석이조예요.`}]},{name:`great-wall`,topic:`transport`,expressions:[`百闻不如一见`],lines:[{speaker:`A`,text:`你觉得长城怎么样？`,reading:`nǐ jué de Cháng chéng zěn me yàng`,meaning:`만리장성 어땠어요?`},{speaker:`B`,text:`真是百闻不如一见！`,reading:`zhēn shì bǎi wén bù rú yī jiàn`,meaning:`정말 백문이 불여일견이에요!`}]},{name:`lost-job`,topic:`intro`,expressions:[`塞翁失马`],lines:[{speaker:`A`,text:`我没找到那个工作。`,reading:`wǒ méi zhǎo dào nà ge gōng zuò`,meaning:`그 일자리를 못 구했어요.`},{speaker:`B`,text:`塞翁失马，可能有更好的。`,reading:`sài wēng shī mǎ kě néng yǒu gèng hǎo de`,meaning:`새옹지마예요, 더 좋은 데가 있을 거예요.`},{speaker:`A`,text:`希望是这样。`,reading:`xī wàng shì zhè yàng`,meaning:`그랬으면 좋겠어요.`}]},{name:`exam`,topic:`time`,expressions:[`亡羊补牢`],lines:[{speaker:`A`,text:`明天考试，你复习了吗？`,reading:`míng tiān kǎo shì nǐ fù xí le ma`,meaning:`내일 시험인데 복습했어요?`},{speaker:`B`,text:`还没有，现在开始晚不晚？`,reading:`hái méi yǒu xiàn zài kāi shǐ wǎn bù wǎn`,meaning:`아직요, 지금 시작하면 늦을까요?`},{speaker:`A`,text:`亡羊补牢，还不晚。`,reading:`wáng yáng bǔ láo hái bù wǎn`,meaning:`지금이라도 하면 늦지 않아요.`}]},{name:`surprise`,topic:`online`,expressions:[`卖关子`],lines:[{speaker:`A`,text:`我有一个好消息。`,reading:`wǒ yǒu yī gè hǎo xiāo xi`,meaning:`좋은 소식이 있어요.`},{speaker:`B`,text:`什么消息？快说，别卖关子。`,reading:`shén me xiāo xi kuài shuō bié mài guān zi`,meaning:`무슨 소식이에요? 뜸 들이지 말고 빨리 말해요.`}]},{name:`blame`,topic:`help`,expressions:[`背黑锅`],lines:[{speaker:`A`,text:`经理说这个问题是你的错。`,reading:`jīng lǐ shuō zhè ge wèn tí shì nǐ de cuò`,meaning:`매니저가 이 문제는 당신 잘못이래요.`},{speaker:`B`,text:`不是我做的，我不能背黑锅。`,reading:`bù shì wǒ zuò de wǒ bù néng bēi hēi guō`,meaning:`내가 한 게 아니에요, 누명을 쓸 수는 없어요.`}]},{name:`timely-help`,topic:`hospital`,expressions:[`雪中送炭`],lines:[{speaker:`A`,text:`听说你生病了，我给你送点儿吃的。`,reading:`tīng shuō nǐ shēng bìng le wǒ gěi nǐ sòng diǎnr chī de`,meaning:`아프다면서요, 먹을 것 좀 가져왔어요.`},{speaker:`B`,text:`太谢谢了，真是雪中送炭。`,reading:`tài xiè xie le zhēn shì xuě zhōng sòng tàn`,meaning:`정말 고마워요, 딱 필요할 때 도와주네요.`}]},{name:`overthinking`,topic:`help`,expressions:[`打招呼`,`钻牛角尖`],lines:[{speaker:`A`,text:`他昨天没跟我打招呼，是不是生气了？`,reading:`tā zuó tiān méi gēn wǒ dǎ zhāo hu shì bù shì shēng qì le`,meaning:`그가 어제 인사를 안 했는데 화난 걸까요?`},{speaker:`B`,text:`别钻牛角尖了，他可能没看见你。`,reading:`bié zuān niú jiǎo jiān le tā kě néng méi kàn jiàn nǐ`,meaning:`너무 파고들지 마요, 못 봤을 거예요.`}]}],ue=[{type:`chengyu`,level:1,text:`男女老少`,reading:`nán nǚ lǎo shào`,meaning:`남녀노소`,explanation:`남자와 여자, 노인과 아이, 곧 모든 사람을 가리켜요. 한국의 '남녀노소'와 같아요.`,example:{text:`这个公园男女老少都喜欢来。`,reading:`zhè ge gōng yuán nán nǚ lǎo shào dōu xǐ huan lái`,meaning:`이 공원은 남녀노소 누구나 즐겨 찾아요.`},unverified:!0},{type:`chengyu`,level:1,text:`各行各业`,reading:`gè háng gè yè`,meaning:`각 분야, 모든 업종`,explanation:`모든 직종과 업종을 가리켜요.`,example:{text:`各行各业都需要电脑。`,reading:`gè háng gè yè dōu xū yào diàn nǎo`,meaning:`모든 업종에서 컴퓨터가 필요해요.`},unverified:!0},{type:`guanyongyu`,level:1,text:`不好意思`,reading:`bù hǎo yì si`,meaning:`미안해요, 쑥스러워요`,explanation:`가벼운 사과를 하거나 말을 꺼낼 때, 또는 쑥스러울 때 써요.`,example:{text:`不好意思，我迟到了。`,reading:`bù hǎo yì si wǒ chí dào le`,meaning:`미안해요, 늦었어요.`},unverified:!0},{type:`guanyongyu`,level:1,text:`没办法`,reading:`méi bàn fǎ`,meaning:`어쩔 수 없다`,explanation:`달리 방법이 없을 때 써요.`,example:{text:`下雨了，没办法，只能在家。`,reading:`xià yǔ le méi bàn fǎ zhǐ néng zài jiā`,meaning:`비가 오니 어쩔 수 없이 집에 있어야 해요.`},unverified:!0},{type:`guanyongyu`,level:1,text:`没什么`,reading:`méi shén me`,meaning:`별거 아니에요`,explanation:`감사에 답하거나 괜찮다고 할 때 써요.`,example:{text:`没什么，这是我应该做的。`,reading:`méi shén me zhè shì wǒ yīng gāi zuò de`,meaning:`별거 아니에요, 제가 해야 할 일인걸요.`},unverified:!0},{type:`guanyongyu`,level:1,text:`不要紧`,reading:`bù yào jǐn`,meaning:`괜찮다, 대수롭지 않다`,explanation:`심각하지 않다고 안심시킬 때 써요.`,example:{text:`这点小伤不要紧。`,reading:`zhè diǎn xiǎo shāng bù yào jǐn`,meaning:`이 정도 작은 상처는 괜찮아요.`},unverified:!0},{type:`guanyongyu`,level:1,text:`看样子`,reading:`kàn yàng zi`,meaning:`보아하니`,explanation:`상황을 보고 추측할 때 써요.`,example:{text:`看样子要下雨了。`,reading:`kàn yàng zi yào xià yǔ le`,meaning:`보아하니 비가 오겠어요.`},unverified:!0},{type:`guanyongyu`,level:1,text:`说实话`,reading:`shuō shí huà`,meaning:`솔직히 말해서`,explanation:`속마음을 말하기 전에 써요.`,example:{text:`说实话，我不太喜欢。`,reading:`shuō shí huà wǒ bù tài xǐ huan`,meaning:`솔직히 말해서 별로 안 좋아해요.`},unverified:!0},{type:`guanyongyu`,level:1,text:`来得及`,reading:`lái de jí`,meaning:`늦지 않다`,explanation:`시간이 아직 충분하다는 뜻이에요.`,example:{text:`现在去还来得及。`,reading:`xiàn zài qù hái lái de jí`,meaning:`지금 가도 늦지 않아요.`},unverified:!0},{type:`guanyongyu`,level:1,text:`算了吧`,reading:`suàn le ba`,meaning:`됐어, 그만두자`,explanation:`포기하거나 말릴 때 써요.`,example:{text:`太贵了，算了吧。`,reading:`tài guì le suàn le ba`,meaning:`너무 비싸니 그만두죠.`},unverified:!0},{type:`chengyu`,level:1,text:`一帆风顺`,reading:`yī fān fēng shùn`,meaning:`순조롭다`,explanation:`돛단배가 순풍을 받듯 일이 막힘없이 풀리는 것이에요. 덕담으로도 써요.`,example:{text:`祝你工作一帆风顺！`,reading:`zhù nǐ gōng zuò yī fān fēng shùn`,meaning:`하는 일이 순조롭길 바라요!`},unverified:!0},{type:`chengyu`,level:1,text:`有说有笑`,reading:`yǒu shuō yǒu xiào`,meaning:`웃으며 이야기하다`,explanation:`즐겁게 웃고 이야기하는 모습이에요.`,example:{text:`大家有说有笑，很开心。`,reading:`dà jiā yǒu shuō yǒu xiào hěn kāi xīn`,meaning:`모두 웃고 이야기하며 즐거워해요.`},unverified:!0},{type:`chengyu`,level:1,text:`全心全意`,reading:`quán xīn quán yì`,meaning:`온 마음을 다해`,explanation:`마음과 뜻을 다 쏟는 모습이에요.`,example:{text:`他全心全意地照顾病人。`,reading:`tā quán xīn quán yì de zhào gù bìng rén`,meaning:`그는 온 마음을 다해 환자를 돌봐요.`},unverified:!0},{type:`chengyu`,level:1,text:`七嘴八舌`,reading:`qī zuǐ bā shé`,meaning:`저마다 떠들어 대다`,explanation:`'일곱 입 여덟 혀'로, 여러 사람이 한꺼번에 말하는 모습이에요.`,example:{text:`大家七嘴八舌地说个不停。`,reading:`dà jiā qī zuǐ bā shé de shuō gè bù tíng`,meaning:`모두가 저마다 끊임없이 떠들어요.`},unverified:!0},{type:`chengyu`,level:1,text:`东张西望`,reading:`dōng zhāng xī wàng`,meaning:`두리번거리다`,explanation:`동쪽을 보고 서쪽을 살핀다는 말이에요.`,example:{text:`上课的时候别东张西望。`,reading:`shàng kè de shí hou bié dōng zhāng xī wàng`,meaning:`수업할 때 두리번거리지 마요.`},unverified:!0},{type:`chengyu`,level:1,text:`兴高采烈`,reading:`xìng gāo cǎi liè`,meaning:`매우 신이 나다`,explanation:`흥이 올라 기분이 아주 좋은 모습이에요.`,example:{text:`孩子们兴高采烈地去公园。`,reading:`hái zi men xìng gāo cǎi liè de qù gōng yuán`,meaning:`아이들이 신이 나서 공원에 가요.`},unverified:!0},{type:`chengyu`,level:1,text:`助人为乐`,reading:`zhù rén wéi lè`,meaning:`남 돕는 것을 즐거움으로 삼다`,explanation:`남을 돕는 일을 기쁘게 여긴다는 말로, 사람을 칭찬할 때 써요.`,example:{text:`他很热情，总是助人为乐。`,reading:`tā hěn rè qíng zǒng shì zhù rén wéi lè`,meaning:`그는 친절해서 늘 기꺼이 남을 도와요.`},unverified:!0},{type:`chengyu`,level:2,text:`无论如何`,reading:`wú lùn rú hé`,meaning:`어떻게 해서든`,explanation:`어떤 상황이든 꼭이라는 뜻이에요.`,example:{text:`无论如何，我都要去。`,reading:`wú lùn rú hé wǒ dōu yào qù`,meaning:`어떻게 해서든 갈 거예요.`},unverified:!0},{type:`chengyu`,level:2,text:`总而言之`,reading:`zǒng ér yán zhī`,meaning:`요컨대`,explanation:`앞의 말을 정리할 때 써요.`,example:{text:`总而言之，这次很成功。`,reading:`zǒng ér yán zhī zhè cì hěn chéng gōng`,meaning:`요컨대 이번에는 성공적이었어요.`},unverified:!0},{type:`chengyu`,level:2,text:`实事求是`,reading:`shí shì qiú shì`,meaning:`사실에 근거해 판단하다`,explanation:`있는 그대로의 사실에서 출발해 판단하는 태도예요. 한국의 '실사구시'와 같아요.`,example:{text:`我们应该实事求是。`,reading:`wǒ men yīng gāi shí shì qiú shì`,meaning:`우리는 사실대로 판단해야 해요.`},unverified:!0},{type:`chengyu`,level:2,text:`精益求精`,reading:`jīng yì qiú jīng`,meaning:`더욱더 완벽을 추구하다`,explanation:`이미 좋은데도 더 좋게 만들려고 힘쓰는 것이에요.`,example:{text:`他工作上精益求精。`,reading:`tā gōng zuò shàng jīng yì qiú jīng`,meaning:`그는 일에서 늘 더 완벽을 추구해요.`},unverified:!0},{type:`chengyu`,level:2,text:`齐心协力`,reading:`qí xīn xié lì`,meaning:`한마음으로 협력하다`,explanation:`여럿이 힘을 합치는 거예요.`,example:{text:`大家齐心协力完成了任务。`,reading:`dà jiā qí xīn xié lì wán chéng le rèn wu`,meaning:`모두 힘을 합쳐 임무를 끝냈어요.`},unverified:!0},{type:`chengyu`,level:2,text:`手忙脚乱`,reading:`shǒu máng jiǎo luàn`,meaning:`허둥지둥하다`,explanation:`바빠서 정신없는 모습이에요.`,example:{text:`客人突然来了，我手忙脚乱。`,reading:`kè rén tū rán lái le wǒ shǒu máng jiǎo luàn`,meaning:`손님이 갑자기 와서 허둥댔어요.`},unverified:!0},{type:`chengyu`,level:2,text:`无忧无虑`,reading:`wú yōu wú lǜ`,meaning:`아무 근심이 없다`,explanation:`걱정 없이 편안한 상태예요.`,example:{text:`他过着无忧无虑的生活。`,reading:`tā guò zhe wú yōu wú lǜ de shēng huó`,meaning:`그는 근심 없는 생활을 해요.`},unverified:!0},{type:`chengyu`,level:2,text:`念念不忘`,reading:`niàn niàn bù wàng`,meaning:`늘 잊지 못하다`,explanation:`늘 생각하며 잊지 않는 것이에요. 한국의 '염념불망'과 같아요.`,example:{text:`他对家乡的菜念念不忘。`,reading:`tā duì jiā xiāng de cài niàn niàn bù wàng`,meaning:`그는 고향 음식을 잊지 못해요.`},unverified:!0},{type:`chengyu`,level:2,text:`不可思议`,reading:`bù kě sī yì`,meaning:`믿기 어렵다, 이해할 수 없다`,explanation:`상상하거나 이해하기 어렵다는 뜻이에요. 불교에서 온 말로, 한국어 '불가사의'와 같은 한자예요.`,example:{text:`这件事真不可思议。`,reading:`zhè jiàn shì zhēn bù kě sī yì`,meaning:`이 일은 정말 믿기 어려워요.`},unverified:!0},{type:`guanyongyu`,level:2,text:`走弯路`,reading:`zǒu wān lù`,meaning:`시행착오를 겪다`,explanation:`돌아가는 길을 걷는 것에 빗댄 말이에요.`,example:{text:`听老师的话，可以少走弯路。`,reading:`tīng lǎo shī de huà kě yǐ shǎo zǒu wān lù`,meaning:`선생님 말을 들으면 시행착오를 줄여요.`},unverified:!0},{type:`guanyongyu`,level:2,text:`打基础`,reading:`dǎ jī chǔ`,meaning:`기초를 다지다`,explanation:`바탕을 튼튼히 하는 거예요.`,example:{text:`学语言要先打基础。`,reading:`xué yǔ yán yào xiān dǎ jī chǔ`,meaning:`언어 공부는 기초부터 다져야 해요.`},unverified:!0},{type:`guanyongyu`,level:2,text:`出难题`,reading:`chū nán tí`,meaning:`곤란하게 하다`,explanation:`어려운 문제를 던지는 거예요.`,example:{text:`你这是给我出难题啊。`,reading:`nǐ zhè shì gěi wǒ chū nán tí a`,meaning:`저를 곤란하게 하시네요.`},unverified:!0},{type:`guanyongyu`,level:2,text:`开门红`,reading:`kāi mén hóng`,meaning:`시작부터 좋은 성과`,explanation:`첫출발이 순조로운 거예요.`,example:{text:`新店第一天就开门红。`,reading:`xīn diàn dì yī tiān jiù kāi mén hóng`,meaning:`새 가게가 첫날부터 대박이에요.`},unverified:!0},{type:`guanyongyu`,level:2,text:`说闲话`,reading:`shuō xián huà`,meaning:`뒷말하다`,explanation:`남에 대해 이러쿵저러쿵해요.`,example:{text:`别在背后说闲话。`,reading:`bié zài bèi hòu shuō xián huà`,meaning:`뒤에서 뒷말하지 마세요.`},unverified:!0},{type:`chengyu`,level:3,text:`叶公好龙`,reading:`yè gōng hào lóng`,meaning:`말로만 좋아하다`,explanation:`용을 좋아한다던 섭공이 진짜 용이 나타나자 놀라 달아났다는 이야기예요.`,example:{text:`他说喜欢运动，其实是叶公好龙。`,reading:`tā shuō xǐ huan yùn dòng qí shí shì yè gōng hào lóng`,meaning:`그는 운동을 좋아한다지만 말뿐이에요.`},unverified:!0},{type:`chengyu`,level:3,text:`刻舟求剑`,reading:`kè zhōu qiú jiàn`,meaning:`상황 변화를 모르고 융통성이 없다`,explanation:`배에서 칼을 물에 빠뜨리고 뱃전에 표시해 두었다가, 배가 멈춘 뒤 그 아래에서 찾았다는 『여씨춘추』 이야기예요. 한국의 '각주구검'과 같아요.`,example:{text:`用老办法解决新问题，是刻舟求剑。`,reading:`yòng lǎo bàn fǎ jiě jué xīn wèn tí shì kè zhōu qiú jiàn`,meaning:`옛 방법으로 새 문제를 푸는 건 융통성 없는 일이에요.`},unverified:!0},{type:`chengyu`,level:3,text:`画饼充饥`,reading:`huà bǐng chōng jī`,meaning:`헛된 상상으로 위안하다`,explanation:`그림의 떡으로 배고픔을 달랜다는 말로, 실속 없는 상상으로 스스로를 위로하는 것이에요.`,example:{text:`只有计划不行动，就是画饼充饥。`,reading:`zhǐ yǒu jì huà bù xíng dòng jiù shì huà bǐng chōng jī`,meaning:`계획만 하고 안 하면 그림의 떡이에요.`},unverified:!0},{type:`chengyu`,level:3,text:`望梅止渴`,reading:`wàng méi zhǐ kě`,meaning:`상상으로 욕구를 달래다`,explanation:`조조가 앞에 매실 숲이 있다고 해 군사들의 갈증을 잊게 했다는 『세설신어』 이야기예요. 한국의 '망매지갈'과 같아요.`,example:{text:`没时间旅游，看照片只能望梅止渴。`,reading:`méi shí jiān lǚ yóu kàn zhào piàn zhǐ néng wàng méi zhǐ kě`,meaning:`여행 갈 시간이 없으니 사진을 보며 아쉬움을 달랠 뿐이에요.`},unverified:!0},{type:`chengyu`,level:3,text:`惊弓之鸟`,reading:`jīng gōng zhī niǎo`,meaning:`한 번 놀라 겁먹은 사람`,explanation:`활시위 소리만 듣고도 놀라는 새라는 말로, 한 번 크게 놀라 작은 일에도 겁내는 사람이에요.`,example:{text:`被骗以后，他像惊弓之鸟。`,reading:`bèi piàn yǐ hòu tā xiàng jīng gōng zhī niǎo`,meaning:`사기당한 뒤 그는 작은 일에도 놀라요.`},unverified:!0},{type:`chengyu`,level:3,text:`百发百中`,reading:`bǎi fā bǎi zhòng`,meaning:`백발백중`,explanation:`쏠 때마다 다 맞힌다는 말로, 예측이 늘 들어맞을 때도 써요. 한국의 '백발백중'이에요.`,example:{text:`他投篮几乎百发百中。`,reading:`tā tóu lán jī hū bǎi fā bǎi zhòng`,meaning:`그의 슛은 거의 백발백중이에요.`},unverified:!0},{type:`chengyu`,level:3,text:`夜郎自大`,reading:`yè láng zì dà`,meaning:`분수 모르고 잘난 체하다`,explanation:`작은 나라 야랑의 임금이 한나라 사신에게 자기 나라와 한나라 중 어느 쪽이 크냐고 물었다는 『사기』 이야기예요.`,example:{text:`不了解世界，容易夜郎自大。`,reading:`bù liǎo jiě shì jiè róng yì yè láng zì dà`,meaning:`세상을 모르면 자만하기 쉬워요.`},unverified:!0},{type:`chengyu`,level:3,text:`卧薪尝胆`,reading:`wò xīn cháng dǎn`,meaning:`와신상담하다`,explanation:`섶에 누워 자고 쓸개를 맛보며 복수를 다짐했다는 데서, 목표를 위해 고생을 견디는 것을 말해요. 한국의 '와신상담'이에요.`,example:{text:`他卧薪尝胆，终于成功了。`,reading:`tā wò xīn cháng dǎn zhōng yú chéng gōng le`,meaning:`그는 고생을 견뎌 마침내 성공했어요.`},unverified:!0},{type:`chengyu`,level:3,text:`纸上谈兵`,reading:`zhǐ shàng tán bīng`,meaning:`탁상공론`,explanation:`조괄이 병법 이론에는 밝았지만 실전에서 크게 패한 『사기』의 일과 함께 쓰는 말이에요.`,example:{text:`没有经验，只能纸上谈兵。`,reading:`méi yǒu jīng yàn zhǐ néng zhǐ shàng tán bīng`,meaning:`경험이 없으면 탁상공론뿐이에요.`},unverified:!0},{type:`chengyu`,level:3,text:`脱颖而出`,reading:`tuō yǐng ér chū`,meaning:`두각을 나타내다`,explanation:`주머니 속 송곳 끝이 뚫고 나온다는 『사기』 모수의 이야기에서 왔어요. 한국의 '낭중지추'와 뿌리가 같아요.`,example:{text:`她在面试中脱颖而出。`,reading:`tā zài miàn shì zhōng tuō yǐng ér chū`,meaning:`그녀는 면접에서 두각을 나타냈어요.`},unverified:!0},{type:`guanyongyu`,level:3,text:`挡箭牌`,reading:`dǎng jiàn pái`,meaning:`방패막이, 핑계`,explanation:`책임을 피하려는 구실이에요.`,example:{text:`别拿工作忙当挡箭牌。`,reading:`bié ná gōng zuò máng dāng dǎng jiàn pái`,meaning:`바쁘다는 걸 핑계 삼지 마요.`},unverified:!0},{type:`guanyongyu`,level:3,text:`替罪羊`,reading:`tì zuì yáng`,meaning:`희생양`,explanation:`남의 죄를 대신 지우던 속죄 염소에서 온 말이에요.`,example:{text:`他成了这件事的替罪羊。`,reading:`tā chéng le zhè jiàn shì de tì zuì yáng`,meaning:`그는 이 일의 희생양이 됐어요.`},unverified:!0},{type:`guanyongyu`,level:3,text:`下马威`,reading:`xià mǎ wēi`,meaning:`처음부터 기를 꺾기`,explanation:`처음 만난 자리에서 위세를 보여 상대의 기를 누르는 것이에요.`,example:{text:`新老板给大家来了个下马威。`,reading:`xīn lǎo bǎn gěi dà jiā lái le gè xià mǎ wēi`,meaning:`새 사장이 처음부터 군기를 잡았어요.`},unverified:!0},{type:`guanyongyu`,level:3,text:`空头支票`,reading:`kōng tóu zhī piào`,meaning:`지키지 않을 약속`,explanation:`부도 수표에 빗댄 말이에요.`,example:{text:`别给我开空头支票。`,reading:`bié gěi wǒ kāi kōng tóu zhī piào`,meaning:`빈말로 약속하지 마요.`},unverified:!0},{type:`guanyongyu`,level:3,text:`踢皮球`,reading:`tī pí qiú`,meaning:`책임을 떠넘기다`,explanation:`서로 미루는 것을 공차기에 빗대요.`,example:{text:`两个部门互相踢皮球。`,reading:`liǎng gè bù mén hù xiāng tī pí qiú`,meaning:`두 부서가 서로 책임을 미뤄요.`},unverified:!0},{type:`guanyongyu`,level:3,text:`摆架子`,reading:`bǎi jià zi`,meaning:`거드름을 피우다`,explanation:`지위를 내세워 잘난 체해요.`,example:{text:`他当了经理也不摆架子。`,reading:`tā dāng le jīng lǐ yě bù bǎi jià zi`,meaning:`그는 매니저가 돼도 거드름 피우지 않아요.`},unverified:!0},{type:`guanyongyu`,level:3,text:`打马虎眼`,reading:`dǎ mǎ hu yǎn`,meaning:`어물쩍 넘기다`,explanation:`모르는 척 속여 넘겨요.`,example:{text:`这事你别打马虎眼。`,reading:`zhè shì nǐ bié dǎ mǎ hu yǎn`,meaning:`이 일은 어물쩍 넘기지 마요.`},unverified:!0},{type:`guanyongyu`,level:3,text:`眼中钉`,reading:`yǎn zhōng dīng`,meaning:`눈엣가시`,explanation:`몹시 싫고 거슬리는 존재예요.`,example:{text:`他把我当成眼中钉。`,reading:`tā bǎ wǒ dàng chéng yǎn zhōng dīng`,meaning:`그는 나를 눈엣가시로 여겨요.`},unverified:!0}],de=e=>e.trim().split(`
`).map(e=>e.split(`|`)),fe=[...ce,...ue],pe=new Map(de(G).map(([e,t,n,r])=>[e,{reading:t,meanings:n,hsk:r}])),me=[{stage:1,title:`바로 쓰는 한마디`},{stage:2,title:`묻고 답하기`},{stage:3,title:`상황 대화`},{stage:4,title:`긴 회화`}],he=[{id:`greeting`,title:`인사`},{id:`restaurant`,title:`식당`},{id:`shopping`,title:`쇼핑`},{id:`transport`,title:`교통·길 찾기`},{id:`help`,title:`도움 요청`},{id:`hotel`,title:`숙소`},{id:`online`,title:`전화·온라인`},{id:`time`,title:`약속·시간`},{id:`intro`,title:`자기소개`},{id:`hospital`,title:`병원·긴급`}],ge=[{level:1,total:300,forms:300},{level:2,total:200,forms:197},{level:3,total:500,forms:491},{level:4,total:1e3,forms:990},{level:5,total:1600,forms:1579},{level:6,total:1800,forms:1777}].map(({level:e,total:t,forms:n})=>({level:e,words:de(oe).filter(([t])=>t.split(`/`)[1]===String(e)).length,total:t,forms:n})).filter(({words:e})=>e>0),_e=new Set(`觉便得兴漂了么们子儿地什为谁的都还只长行乐重干应`),et=e=>e===`-`?void 0:Number(e);function tt(e){let t=e.filter(e=>e!==void 0);return t.length?Math.min(...t):void 0}var nt=(e,t)=>[...e===void 0?[]:[`essential`],...t===void 0?[]:[`conversation`]],rt=e=>e.trim().split(/^# /m).filter(Boolean).map(e=>{let[t,...n]=e.trim().split(`
`);return{heading:t.split(` `),body:n.map(e=>e.split(`|`))}}),it=e=>Number(e),at=[...rt(`
# greeting
1|3|谢谢你！|xiè xie nǐ|고마워요!
1|3|不好意思，我来晚了。|bù hǎo yì si wǒ lái wǎn le|늦어서 죄송해요.
1|3|没关系，没事。|méi guān xi méi shì|괜찮아요, 별일 아니에요.
1|3|再见，明天见！|zài jiàn míng tiān jiàn|잘 가요, 내일 봐요!
1|2|早上好，吃早饭了吗？|zǎo shang hǎo chī zǎo fàn le ma|좋은 아침이에요, 아침 먹었어요?
1|1|大家晚上好！|dà jiā wǎn shang hǎo|여러분, 안녕하세요! (저녁 인사)
1|2|好久不见，你好吗？|hǎo jiǔ bù jiàn nǐ hǎo ma|오랜만이에요, 잘 지내요?
1|2|晚安，明天见。|wǎn ān míng tiān jiàn|잘 자요, 내일 봐요.
1|1|加油，没问题！|jiā yóu méi wèn tí|힘내요, 잘될 거예요!
2|2|你今天忙吗？|nǐ jīn tiān máng ma|오늘 바빠요?
2|3|我很好，你呢？|wǒ hěn hǎo nǐ ne|잘 지내요, 당신은요?
3|2|请坐，你想喝什么？|qǐng zuò nǐ xiǎng hē shén me|앉으세요, 뭐 마실래요?
1|2|好的，明天见！|hǎo de míng tiān jiàn|네, 내일 봐요!
1|2|你好，请问一下。|nǐ hǎo qǐng wèn yī xià|저기요, 말씀 좀 여쭐게요.
1|3|对不起。|duì bu qǐ|미안해요.
1|3|不客气。|bù kè qi|천만에요.
# restaurant
1|3|我要这个。|wǒ yào zhè ge|이걸로 주세요.
1|3|请给我菜单。|qǐng gěi wǒ cài dān|메뉴판 주세요.
1|3|服务员，买单！|fú wù yuán mǎi dān|여기요, 계산할게요!
1|3|不要辣的。|bù yào là de|안 매운 걸로 주세요.
1|2|太好吃了！|tài hǎo chī le|정말 맛있어요!
1|2|我吃饱了。|wǒ chī bǎo le|배불러요.
1|2|我要两个包子。|wǒ yào liǎng gè bāo zi|바오쯔 두 개 주세요.
2|3|请问几位？|qǐng wèn jǐ wèi|몇 분이세요?
2|3|这个辣吗？|zhè ge là ma|이거 매워요?
2|2|您还要别的吗？|nín hái yào bié de ma|더 필요한 거 있으세요?
2|3|可以打包吗？|kě yǐ dǎ bāo ma|포장할 수 있어요?
3|2|请再给我一杯水。|qǐng zài gěi wǒ yī bēi shuǐ|물 한 잔 더 주세요.
3|2|我不能吃鸡蛋。|wǒ bù néng chī jī dàn|저는 달걀을 못 먹어요.
1|3|请给我一杯水。|qǐng gěi wǒ yī bēi shuǐ|물 한 잔 주세요.
1|2|我不吃肉。|wǒ bù chī ròu|저는 고기를 안 먹어요.
1|2|不要香菜。|bù yào xiāng cài|고수는 빼 주세요.
1|2|这是什么菜？|zhè shì shén me cài|이건 무슨 요리예요?
2|2|有韩国菜吗？|yǒu Hán guó cài ma|한국 음식 있어요?
2|2|我们没点这个菜。|wǒ men méi diǎn zhè ge cài|저희는 이 요리 안 시켰어요.
2|2|在这儿吃。|zài zhèr chī|여기서 먹을게요.
# shopping
1|3|这个多少钱？|zhè ge duō shao qián|이거 얼마예요?
1|3|太贵了，便宜一点儿吧。|tài guì le pián yi yī diǎnr ba|너무 비싸요, 좀 깎아 주세요.
1|3|我就要这个。|wǒ jiù yào zhè ge|이걸로 할게요.
1|2|我看一下。|wǒ kàn yī xià|좀 볼게요.
1|3|不要，谢谢。|bù yào xiè xie|괜찮아요, 필요 없어요.
2|3|可以试一下吗？|kě yǐ shì yī xià ma|입어 봐도 돼요?
2|2|有大一点儿的吗？|yǒu dà yī diǎnr de ma|좀 더 큰 거 있어요?
2|2|您想买什么？|nín xiǎng mǎi shén me|뭐 찾으세요?
2|2|还有什么颜色？|hái yǒu shén me yán sè|다른 색은 뭐가 있어요?
3|2|这件有点儿小，我想换一下。|zhè jiàn yǒu diǎnr xiǎo wǒ xiǎng huàn yī xià|이 옷이 좀 작아서 바꾸고 싶어요.
1|3|太大了。|tài dà le|너무 커요.
1|2|有小一点儿的吗？|yǒu xiǎo yī diǎnr de ma|좀 더 작은 거 있어요?
1|2|一共多少钱？|yī gòng duō shao qián|모두 얼마예요?
2|3|可以便宜一点儿吗？|kě yǐ pián yi yī diǎnr ma|좀 싸게 해 주실 수 있어요?
# transport
1|3|我要去机场。|wǒ yào qù jī chǎng|공항으로 가 주세요.
1|3|请问，火车站怎么走？|qǐng wèn huǒ chē zhàn zěn me zǒu|실례지만, 기차역은 어떻게 가요?
1|3|我去这个地方。|wǒ qù zhè ge dì fang|여기로 가 주세요. (주소를 보여 주며)
1|2|我在这儿下车。|wǒ zài zhèr xià chē|여기서 내릴게요.
2|3|您去哪儿？|nín qù nǎr|어디로 가세요?
2|3|要多长时间？|yào duō cháng shí jiān|얼마나 걸려요?
2|2|那里远吗？|nà lǐ yuǎn ma|거기 멀어요?
2|2|飞机几点到？|fēi jī jǐ diǎn dào|비행기는 몇 시에 도착해요?
2|2|就在那边。|jiù zài nà biān|바로 저쪽이에요.
2|1|我想坐火车去北京。|wǒ xiǎng zuò huǒ chē qù Běi jīng|기차로 베이징에 가고 싶어요.
3|2|我想买明天的火车票。|wǒ xiǎng mǎi míng tiān de huǒ chē piào|내일 기차표를 사고 싶어요.
3|2|请快一点儿，我没有时间了。|qǐng kuài yī diǎnr wǒ méi yǒu shí jiān le|좀 빨리 가 주세요, 시간이 없어요.
3|2|我坐错车了。|wǒ zuò cuò chē le|차를 잘못 탔어요.
1|3|请在这儿停车。|qǐng zài zhèr tíng chē|여기서 세워 주세요.
2|2|这车去机场吗？|zhè chē qù jī chǎng ma|이 차 공항에 가요?
2|2|在哪儿买票？|zài nǎr mǎi piào|표는 어디서 사요?
# help
1|3|我听不懂。|wǒ tīng bu dǒng|못 알아듣겠어요.
1|3|请再说一遍。|qǐng zài shuō yī biàn|다시 한번 말씀해 주세요.
1|3|请说慢一点儿。|qǐng shuō màn yī diǎnr|조금 천천히 말씀해 주세요.
1|3|洗手间在哪儿？|xǐ shǒu jiān zài nǎr|화장실이 어디예요?
1|3|你能帮我一下吗？|nǐ néng bāng wǒ yī xià ma|좀 도와주시겠어요?
2|2|你会说英语吗？|nǐ huì shuō Yīng yǔ ma|영어 할 줄 아세요?
2|3|这个用中文怎么说？|zhè ge yòng Zhōng wén zěn me shuō|이거 중국어로 뭐라고 해요?
2|2|这个字怎么读？|zhè ge zì zěn me dú|이 글자는 어떻게 읽어요?
2|2|这里可以拍照吗？|zhè lǐ kě yǐ pāi zhào ma|여기서 사진 찍어도 돼요?
2|2|有什么问题吗？|yǒu shén me wèn tí ma|무슨 문제 있으세요?
3|2|可以写一下吗？|kě yǐ xiě yī xià ma|글로 좀 써 주시겠어요?
3|2|我找不到我的酒店。|wǒ zhǎo bù dào wǒ de jiǔ diàn|제 호텔을 못 찾겠어요.
1|3|请问，这是什么意思？|qǐng wèn zhè shì shén me yì si|실례지만, 이게 무슨 뜻이에요?
1|3|我不知道。|wǒ bù zhī dào|잘 모르겠어요.
1|2|我明白了。|wǒ míng bai le|알겠어요.
2|2|有人会说韩语吗？|yǒu rén huì shuō Hán yǔ ma|한국어 할 줄 아는 분 있어요?
# hotel
1|3|我住两个晚上。|wǒ zhù liǎng gè wǎn shang|이틀 밤 묵을 거예요.
1|3|这是我的护照。|zhè shì wǒ de hù zhào|제 여권이에요.
1|3|我要退房。|wǒ yào tuì fáng|체크아웃할게요.
2|3|请问，还有房间吗？|qǐng wèn hái yǒu fáng jiān ma|실례지만, 빈방 있어요?
2|3|一个晚上多少钱？|yī gè wǎn shang duō shao qián|하룻밤에 얼마예요?
2|3|密码是多少？|mì mǎ shì duō shao|(와이파이) 비밀번호가 뭐예요?
2|3|请给我看一下护照。|qǐng gěi wǒ kàn yī xià hù zhào|여권 좀 보여 주세요.
2|2|您的房间在八楼。|nín de fáng jiān zài bā lóu|손님 방은 8층이에요.
3|3|房间里没有热水。|fáng jiān lǐ méi yǒu rè shuǐ|방에 뜨거운 물이 안 나와요.
3|2|我想换一个房间。|wǒ xiǎng huàn yī gè fáng jiān|방을 바꾸고 싶어요.
2|3|我订了一个房间。|wǒ dìng le yī gè fáng jiān|방 하나를 예약했어요.
2|2|几点退房？|jǐ diǎn tuì fáng|체크아웃은 몇 시예요?
2|2|房间里很冷。|fáng jiān lǐ hěn lěng|방이 추워요.
# online
1|3|可以扫码吗？|kě yǐ sǎo mǎ ma|QR코드로 결제돼요?
1|3|喂，你好！|wèi nǐ hǎo|여보세요, 안녕하세요!
1|3|我没有现金。|wǒ méi yǒu xiàn jīn|현금이 없어요.
1|2|可以加你的微信吗？|kě yǐ jiā nǐ de Wēi xìn ma|위챗 친구 추가해도 돼요?
2|2|信用卡可以吗？|xìn yòng kǎ kě yǐ ma|신용카드 돼요?
2|2|你的电话是多少？|nǐ de diàn huà shì duō shao|전화번호가 어떻게 되세요?
2|3|这里可以充电吗？|zhè lǐ kě yǐ chōng diàn ma|여기서 충전할 수 있어요?
2|2|喂，您找谁？|wèi nín zhǎo shéi|여보세요, 누구 찾으세요?
2|2|我的手机没电了。|wǒ de shǒu jī méi diàn le|휴대폰 배터리가 다 됐어요.
3|2|您的外卖到了。|nín de wài mài dào le|배달 음식 도착했습니다.
3|2|我现在有点儿忙，晚上给你打电话。|wǒ xiàn zài yǒu diǎnr máng wǎn shang gěi nǐ dǎ diàn huà|지금 좀 바빠서 저녁에 전화할게요.
1|2|这里有网吗？|zhè lǐ yǒu wǎng ma|여기 인터넷 돼요?
2|2|我听不清楚。|wǒ tīng bu qīng chu|잘 안 들려요.
# time
1|3|现在几点？|xiàn zài jǐ diǎn|지금 몇 시예요?
1|3|我马上到。|wǒ mǎ shàng dào|금방 도착해요.
1|2|我们走吧。|wǒ men zǒu ba|우리 가요.
1|3|请等一下。|qǐng děng yī xià|잠깐만 기다려 주세요.
2|3|你明天有时间吗？|nǐ míng tiān yǒu shí jiān ma|내일 시간 있어요?
2|2|我们几点见？|wǒ men jǐ diǎn jiàn|우리 몇 시에 볼까요?
2|2|我们一起去吃饭吧。|wǒ men yī qǐ qù chī fàn ba|우리 같이 밥 먹으러 가요.
2|2|今天星期几？|jīn tiān xīng qī jǐ|오늘 무슨 요일이에요?
2|1|你周末做什么？|nǐ zhōu mò zuò shén me|주말에 뭐 해요?
3|2|不好意思，我明天没有时间。|bù hǎo yì si wǒ míng tiān méi yǒu shí jiān|미안하지만 내일은 시간이 안 돼요.
1|2|今天不行。|jīn tiān bù xíng|오늘은 안 돼요.
1|2|没时间了。|méi shí jiān le|시간이 없어요.
2|2|几点开门？|jǐ diǎn kāi mén|몇 시에 문을 열어요?
# intro
1|3|我是韩国人。|wǒ shì Hán guó rén|저는 한국 사람이에요.
1|3|认识你很高兴。|rèn shi nǐ hěn gāo xìng|만나서 반가워요.
1|3|我会说一点儿中文。|wǒ huì shuō yī diǎnr Zhōng wén|중국어를 조금 할 줄 알아요.
1|2|我的中文不太好。|wǒ de Zhōng wén bù tài hǎo|제가 중국어를 잘 못해요.
2|3|你叫什么名字？|nǐ jiào shén me míng zi|이름이 뭐예요?
2|3|你是哪国人？|nǐ shì nǎ guó rén|어느 나라 사람이에요?
2|2|我是来旅游的。|wǒ shì lái lǚ yóu de|여행 왔어요.
2|2|你做什么工作？|nǐ zuò shén me gōng zuò|무슨 일 하세요?
2|1|我在公司上班。|wǒ zài gōng sī shàng bān|회사에 다녀요.
2|2|你是第一次来中国吗？|nǐ shì dì yī cì lái Zhōng guó ma|중국은 처음이세요?
2|2|你是做什么的？|nǐ shì zuò shén me de|무슨 일을 하세요?
2|2|你住在哪儿？|nǐ zhù zài nǎr|어디에 살아요?
# hospital
1|3|我不舒服。|wǒ bù shū fu|몸이 안 좋아요.
1|3|我病了，想去医院。|wǒ bìng le xiǎng qù yī yuàn|아파서 병원에 가고 싶어요.
1|3|救命！|jiù mìng|살려 주세요!
1|3|这儿疼。|zhèr téng|여기가 아파요.
1|3|快叫医生！|kuài jiào yī shēng|빨리 의사 좀 불러 주세요!
2|3|你哪儿不舒服？|nǐ nǎr bù shū fu|어디가 불편하세요?
2|2|我有点儿发烧。|wǒ yǒu diǎnr fā shāo|열이 좀 나요.
2|2|我感冒了。|wǒ gǎn mào le|감기 걸렸어요.
2|3|这个药怎么吃？|zhè ge yào zěn me chī|이 약은 어떻게 먹어요?
3|2|一天吃三次。|yī tiān chī sān cì|하루에 세 번 드세요.
3|3|我的手机丢了。|wǒ de shǒu jī diū le|휴대폰을 잃어버렸어요.
3|3|我要找警察。|wǒ yào zhǎo jǐng chá|경찰에 신고해야겠어요.
3|2|我对牛奶过敏。|wǒ duì niú nǎi guò mǐn|저는 우유 알레르기가 있어요.
`),...rt(`
# greeting
2|2|很高兴又见到你。|hěn gāo xìng yòu jiàn dào nǐ|다시 만나서 반가워요.
# restaurant
1|3|我饿了。|wǒ è le|배고파요.
# restaurant
1|3|我很渴。|wǒ hěn kě|목이 많이 말라요.
# restaurant
1|2|这个很好喝。|zhè ge hěn hǎo hē|이거 (마셔 보니) 맛있네요.
# restaurant
2|2|我不喝冰的。|wǒ bù hē bīng de|찬 건 안 마셔요.
# restaurant
3|2|我们点的菜还没上。|wǒ men diǎn de cài hái méi shàng|주문한 음식이 아직 안 나왔어요.
# restaurant
3|1|今天我请客。|jīn tiān wǒ qǐng kè|오늘은 제가 살게요.
# shopping
1|3|我想买水果。|wǒ xiǎng mǎi shuǐ guǒ|과일을 사고 싶어요.
# shopping
1|2|有没有别的？|yǒu méi yǒu bié de|다른 건 없어요?
# shopping
1|2|我只是看看。|wǒ zhǐ shì kàn kàn|그냥 구경하는 거예요.
# shopping
2|2|这个卖完了。|zhè ge mài wán le|이건 다 팔렸어요.
# shopping
2|2|您穿多大的？|nín chuān duō dà de|몇 사이즈 입으세요?
# transport
2|3|下一站是哪儿？|xià yī zhàn shì nǎr|다음 정거장은 어디예요?
# transport
2|2|我在哪儿换车？|wǒ zài nǎr huàn chē|저는 어디서 갈아타요?
# transport
3|3|我的行李还没到。|wǒ de xíng li hái méi dào|제 짐이 아직 안 나왔어요.
# help
1|3|请帮帮我。|qǐng bāng bāng wǒ|좀 도와주세요.
# hotel
3|2|我想多住一天。|wǒ xiǎng duō zhù yī tiān|하루 더 묵고 싶어요.
# online
1|2|请发给我。|qǐng fā gěi wǒ|저한테 보내 주세요.
# online
2|2|你收到了吗？|nǐ shōu dào le ma|받았어요?
# time
1|3|今天几号？|jīn tiān jǐ hào|오늘 며칠이에요?
# time
1|3|还早呢。|hái zǎo ne|아직 이른데요.
# time
1|2|太晚了。|tài wǎn le|너무 늦었어요.
# time
1|2|明天见面吧。|míng tiān jiàn miàn ba|내일 만나요.
# time
2|2|我等了半个小时了。|wǒ děng le bàn gè xiǎo shí le|30분이나 기다렸어요.
# intro
1|2|我今年三十岁。|wǒ jīn nián sān shí suì|저는 올해 서른 살이에요.
# intro
2|2|您贵姓？|nín guì xìng|성함이 어떻게 되세요?
# intro
2|2|你今年多大了？|nǐ jīn nián duō dà le|올해 몇 살이에요?
# intro
2|2|我家有四口人。|wǒ jiā yǒu sì kǒu rén|우리 가족은 네 명이에요.
# intro
3|2|我正在学习汉语。|wǒ zhèng zài xué xí Hàn yǔ|중국어를 배우고 있어요.
# hospital
1|2|我好多了。|wǒ hǎo duō le|많이 나았어요.
# hospital
1|2|多喝热水。|duō hē rè shuǐ|따뜻한 물을 많이 드세요.
`),...rt(`
# restaurant
2|3|有没有不辣的菜？|yǒu méi yǒu bù là de cài|안 매운 요리 있어요?
1|2|可以给我一个杯子吗？|kě yǐ gěi wǒ yī ge bēi zi ma|컵 하나 주시겠어요?
# shopping
1|2|有没有新的？|yǒu méi yǒu xīn de|새 거 있어요?
2|2|有没有红色的？|yǒu méi yǒu hóng sè de|빨간색 있어요?
# transport
1|3|到了请叫我。|dào le qǐng jiào wǒ|도착하면 알려 주세요.
2|2|我要下车。|wǒ yào xià chē|내릴게요.
2|2|请开一下空调。|qǐng kāi yī xià kōng tiáo|에어컨 좀 켜 주세요.
# hotel
1|3|有热水吗？|yǒu rè shuǐ ma|뜨거운 물 나와요?
2|2|房间的电视坏了。|fáng jiān de diàn shì huài le|방 TV가 고장 났어요.
2|3|请帮我叫出租车。|qǐng bāng wǒ jiào chū zū chē|택시 좀 불러 주세요.
# online
2|3|网不太好。|wǎng bù tài hǎo|인터넷 연결이 별로 안 좋아요.
2|2|您找错人了。|nín zhǎo cuò rén le|사람을 잘못 찾으셨어요.
# intro
1|2|我是第一次来中国。|wǒ shì dì yī cì lái Zhōng guó|중국은 처음이에요.
1|2|这是我朋友。|zhè shì wǒ péng you|이쪽은 제 친구예요.
# hospital
1|3|我想看医生。|wǒ xiǎng kàn yī shēng|진료를 받고 싶어요.
1|3|医院在哪儿？|yī yuàn zài nǎr|병원이 어디예요?
`)].flatMap(({heading:[e],body:t})=>t.map(([t,n,r,i,a])=>({id:`zh:sentence:${r}`,kind:`sentence`,stage:Number(t),topic:e,need:it(n),text:r,reading:i,meanings:[a]})));function ot(e,t,n,r,i){let a=e=>i.map(t=>t[e]).join(`
`);return{id:`zh:dialogue:${e}`,kind:`dialogue`,stage:t,topic:n,need:r,text:a(`text`),reading:a(`reading`),meanings:[a(`meaning`)],lines:i}}var st=[...rt(`
# 2 greeting 3 thanks
A|谢谢你！|xiè xie nǐ|고마워요!
B|不客气。|bù kè qi|천만에요.
# 2 greeting 2 long-time
A|你好，好久不见！|nǐ hǎo hǎo jiǔ bù jiàn|안녕하세요, 오랜만이에요!
B|好久不见，你好吗？|hǎo jiǔ bù jiàn nǐ hǎo ma|오랜만이에요, 잘 지내요?
# 3 greeting 3 late
A|不好意思，我来晚了。|bù hǎo yì si wǒ lái wǎn le|늦어서 죄송해요.
B|没事，请坐。|méi shì qǐng zuò|괜찮아요, 앉으세요.
A|你吃饭了吗？|nǐ chī fàn le ma|밥 먹었어요?
B|还没有，我们去吃饭吧。|hái méi yǒu wǒ men qù chī fàn ba|아직이요, 우리 밥 먹으러 가요.
# 3 greeting 1 farewell
A|我明天回国。|wǒ míng tiān huí guó|저 내일 귀국해요.
B|真的吗？几点的飞机？|zhēn de ma jǐ diǎn de fēi jī|정말요? 몇 시 비행기예요?
A|上午十点。|shàng wǔ shí diǎn|오전 열 시요.
B|好的，再见！|hǎo de zài jiàn|그렇군요, 잘 가요. 또 봐요!
# 2 restaurant 3 how-many
A|您好，请问几位？|nín hǎo qǐng wèn jǐ wèi|안녕하세요, 몇 분이세요?
B|两位。|liǎng wèi|두 명이에요.
# 2 restaurant 3 coffee
A|您喝什么？|nín hē shén me|뭐 드시겠어요?
B|我要一杯咖啡。|wǒ yào yī bēi kā fēi|커피 한 잔 주세요.
# 3 restaurant 3 order
A|您好，我想看一下菜单。|nín hǎo wǒ xiǎng kàn yī xià cài dān|안녕하세요, 메뉴판 좀 볼게요.
B|好的，您想吃什么？|hǎo de nín xiǎng chī shén me|네, 뭐 드시겠어요?
A|我要这个，不要辣的。|wǒ yào zhè ge bù yào là de|이거 주세요, 안 맵게요.
B|好的，没问题。|hǎo de méi wèn tí|네, 알겠습니다.
# 3 restaurant 3 pay
A|你好，我要买单。|nǐ hǎo wǒ yào mǎi dān|여기요, 계산할게요.
B|好的，八十五块。|hǎo de bā shí wǔ kuài|네, 85위안입니다.
A|可以打包吗？|kě yǐ dǎ bāo ma|포장할 수 있어요?
B|可以，没问题。|kě yǐ méi wèn tí|네, 됩니다.
# 2 shopping 3 price
A|请问，这个多少钱？|qǐng wèn zhè ge duō shao qián|실례지만, 이거 얼마예요?
B|十五块。|shí wǔ kuài|15위안이에요.
# 2 shopping 2 bigger
A|有大一点儿的吗？|yǒu dà yī diǎnr de ma|좀 더 큰 거 있어요?
B|有，请等一下。|yǒu qǐng děng yī xià|있어요, 잠시만요.
# 3 shopping 2 fruit
A|苹果怎么卖？|píng guǒ zěn me mài|사과 어떻게 팔아요?
B|五块钱一斤。|wǔ kuài qián yī jīn|한 근(500g)에 5위안이에요.
A|便宜一点儿吧。|pián yi yī diǎnr ba|좀 깎아 주세요.
B|好吧，四块五。|hǎo ba sì kuài wǔ|그래요, 4.5위안에 드릴게요.
# 3 shopping 2 try-on
A|我可以试一下吗？|wǒ kě yǐ shì yī xià ma|입어 봐도 돼요?
B|可以，请来这边。|kě yǐ qǐng lái zhè biān|네, 이쪽으로 오세요.
A|这件有点儿小。|zhè jiàn yǒu diǎnr xiǎo|이건 좀 작아요.
B|那您试一下这件。|nà nín shì yī xià zhè jiàn|그럼 이걸 입어 보세요.
# 2 transport 3 taxi
A|您去哪儿？|nín qù nǎr|어디로 가세요?
B|我去机场。|wǒ qù jī chǎng|공항으로 가 주세요.
# 2 transport 3 restroom
A|请问，洗手间在哪儿？|qǐng wèn xǐ shǒu jiān zài nǎr|실례지만, 화장실이 어디예요?
B|就在那边。|jiù zài nà biān|바로 저쪽이에요.
# 3 transport 2 station
A|请问，火车站远吗？|qǐng wèn huǒ chē zhàn yuǎn ma|실례지만, 기차역이 멀어요?
B|不远，坐车十分钟。|bù yuǎn zuò chē shí fēn zhōng|안 멀어요, 차로 10분이에요.
A|那怎么去？|nà zěn me qù|그럼 어떻게 가요?
B|你可以坐出租车。|nǐ kě yǐ zuò chū zū chē|택시 타면 돼요.
# 3 transport 2 how-long
A|去这个地方要多长时间？|qù zhè ge dì fang yào duō cháng shí jiān|여기까지 얼마나 걸려요?
B|半个小时吧。|bàn gè xiǎo shí ba|30분쯤요.
A|好，多少钱？|hǎo duō shao qián|네, 얼마예요?
B|四十块。|sì shí kuài|40위안이에요.
# 2 help 3 ask-help
A|你能帮我一下吗？|nǐ néng bāng wǒ yī xià ma|좀 도와주시겠어요?
B|当然可以。|dāng rán kě yǐ|물론이죠.
# 2 help 2 understand
A|你听懂了吗？|nǐ tīng dǒng le ma|알아들었어요?
B|不好意思，我听不懂。|bù hǎo yì si wǒ tīng bu dǒng|죄송해요, 못 알아듣겠어요.
# 3 help 3 slowly
A|请说慢一点儿，我听不懂。|qǐng shuō màn yī diǎnr wǒ tīng bu dǒng|조금 천천히 말씀해 주세요, 못 알아듣겠어요.
B|好，我再说一下。|hǎo wǒ zài shuō yī xià|네, 다시 말할게요.
A|谢谢您！|xiè xie nín|감사합니다!
# 3 help 2 photo
A|你好，可以帮我拍照吗？|nǐ hǎo kě yǐ bāng wǒ pāi zhào ma|안녕하세요, 사진 좀 찍어 주시겠어요?
B|可以，在这儿吗？|kě yǐ zài zhèr ma|네, 여기서요?
A|对，谢谢！|duì xiè xie|네, 고맙습니다!
B|好了，你看一下。|hǎo le nǐ kàn yī xià|됐어요, 한번 보세요.
# 2 hotel 3 vacancy
A|请问，还有房间吗？|qǐng wèn hái yǒu fáng jiān ma|실례지만, 빈방 있어요?
B|有，您住几天？|yǒu nín zhù jǐ tiān|있습니다, 며칠 묵으세요?
# 2 hotel 2 breakfast
A|早饭几点开始？|zǎo fàn jǐ diǎn kāi shǐ|아침 식사는 몇 시부터예요?
B|早上七点。|zǎo shang qī diǎn|아침 일곱 시요.
# 3 hotel 3 check-in
A|你好，我要住两个晚上。|nǐ hǎo wǒ yào zhù liǎng gè wǎn shang|안녕하세요, 이틀 밤 묵으려고요.
B|好的，请给我看一下护照。|hǎo de qǐng gěi wǒ kàn yī xià hù zhào|네, 여권 좀 보여 주세요.
A|给您。|gěi nín|여기 있습니다.
B|谢谢，这是您的房卡。|xiè xie zhè shì nín de fáng kǎ|감사합니다, 객실 카드입니다.
# 3 hotel 2 hot-water
A|你好，房间里没有热水。|nǐ hǎo fáng jiān lǐ méi yǒu rè shuǐ|안녕하세요, 방에 뜨거운 물이 안 나와요.
B|不好意思，您住哪个房间？|bù hǎo yì si nín zhù nǎ ge fáng jiān|죄송합니다, 몇 호실이세요?
A|五零八。|wǔ líng bā|508호요.
B|好的，我们去看一下。|hǎo de wǒ men qù kàn yī xià|네, 저희가 가서 볼게요.
# 2 online 3 scan-pay
A|可以扫码吗？|kě yǐ sǎo mǎ ma|QR코드로 결제돼요?
B|可以，扫这个。|kě yǐ sǎo zhè ge|네, 이걸 스캔하세요.
# 2 online 2 phone
A|喂，你在哪儿？|wèi nǐ zài nǎr|여보세요, 어디예요?
B|我在酒店。|wǒ zài jiǔ diàn|호텔에 있어요.
# 3 online 2 wechat
A|你有微信吗？|nǐ yǒu Wēi xìn ma|위챗 있어요?
B|有，我扫你吧。|yǒu wǒ sǎo nǐ ba|있어요, 제가 스캔할게요.
A|好的，谢谢！|hǎo de xiè xie|네, 고마워요!
# 3 online 2 delivery
A|喂，您好，您的外卖到了。|wèi nín hǎo nín de wài mài dào le|여보세요, 배달 음식 도착했습니다.
B|好的，您在哪儿？|hǎo de nín zài nǎr|네, 어디 계세요?
A|我在酒店外边。|wǒ zài jiǔ diàn wài bian|호텔 밖에 있어요.
B|好的，我现在去。|hǎo de wǒ xiàn zài qù|네, 지금 갈게요.
# 2 time 3 what-time
A|现在几点？|xiàn zài jǐ diǎn|지금 몇 시예요?
B|三点半。|sān diǎn bàn|세 시 반이에요.
# 2 time 2 when-meet
A|我们几点见？|wǒ men jǐ diǎn jiàn|우리 몇 시에 볼까요?
B|晚上七点吧。|wǎn shang qī diǎn ba|저녁 일곱 시에 봐요.
# 3 time 2 movie
A|明天你有时间吗？|míng tiān nǐ yǒu shí jiān ma|내일 시간 있어요?
B|有，什么事？|yǒu shén me shì|있어요, 무슨 일이에요?
A|我们一起去看电影吧。|wǒ men yī qǐ qù kàn diàn yǐng ba|우리 같이 영화 보러 가요.
B|好的，几点见？|hǎo de jǐ diǎn jiàn|좋아요, 몇 시에 만날까요?
# 3 time 2 running-late
A|喂，你到了吗？|wèi nǐ dào le ma|여보세요, 도착했어요?
B|不好意思，我晚到十分钟。|bù hǎo yì si wǒ wǎn dào shí fēn zhōng|미안해요, 10분 늦을 것 같아요.
A|没事，我在店里等你。|méi shì wǒ zài diàn lǐ děng nǐ|괜찮아요, 가게 안에서 기다릴게요.
# 2 intro 3 speak-chinese
A|你会说中文吗？|nǐ huì shuō Zhōng wén ma|중국어 할 줄 아세요?
B|会说一点儿。|huì shuō yī diǎnr|조금 할 줄 알아요.
# 2 intro 3 nationality
A|你是中国人吗？|nǐ shì Zhōng guó rén ma|중국 분이세요?
B|不是，我是韩国人。|bù shì wǒ shì Hán guó rén|아니요, 한국 사람이에요.
# 3 intro 2 first-visit
A|你是第一次来中国吗？|nǐ shì dì yī cì lái Zhōng guó ma|중국은 처음이세요?
B|对，我是来旅游的。|duì wǒ shì lái lǚ yóu de|네, 여행 왔어요.
A|你觉得中国怎么样？|nǐ jué de Zhōng guó zěn me yàng|중국은 어떤 것 같아요?
B|很好玩儿，东西也很好吃。|hěn hǎo wánr dōng xi yě hěn hǎo chī|재미있고 음식도 맛있어요.
# 3 intro 1 job
A|你做什么工作？|nǐ zuò shén me gōng zuò|무슨 일 하세요?
B|我在公司上班，你呢？|wǒ zài gōng sī shàng bān nǐ ne|회사에 다녀요, 당신은요?
A|我是大学生。|wǒ shì dà xué shēng|저는 대학생이에요.
B|认识你很高兴。|rèn shi nǐ hěn gāo xìng|만나서 반가워요.
# 2 hospital 3 symptom
A|你哪儿不舒服？|nǐ nǎr bù shū fu|어디가 불편하세요?
B|我有点儿发烧。|wǒ yǒu diǎnr fā shāo|열이 좀 나요.
# 2 hospital 3 medicine
A|这个药怎么吃？|zhè ge yào zěn me chī|이 약은 어떻게 먹어요?
B|一天三次。|yī tiān sān cì|하루 세 번 드세요.
# 3 hospital 3 go-hospital
A|我不舒服，想去医院。|wǒ bù shū fu xiǎng qù yī yuàn|몸이 안 좋아서 병원에 가고 싶어요.
B|你怎么了？|nǐ zěn me le|왜 그래요, 어디 아파요?
A|我这儿疼。|wǒ zhèr téng|여기가 아파요.
B|好，我们坐车去。|hǎo wǒ men zuò chē qù|그래요, 우리 차 타고 가요.
# 3 hospital 3 lost-phone
A|你好，我的手机丢了。|nǐ hǎo wǒ de shǒu jī diū le|안녕하세요, 휴대폰을 잃어버렸어요.
B|在哪儿丢的？|zài nǎr diū de|어디서 잃어버리셨어요?
A|在出租车里。|zài chū zū chē lǐ|택시 안에서요.
B|您叫什么名字？|nín jiào shén me míng zi|성함이 어떻게 되세요?
# 4 greeting 3 old-friend
A|好久不见！你最近怎么样？|hǎo jiǔ bù jiàn nǐ zuì jìn zěn me yàng|오랜만이야! 요즘 어떻게 지내?
B|我很好，就是工作有点儿忙。你呢？|wǒ hěn hǎo jiù shì gōng zuò yǒu diǎnr máng nǐ ne|잘 지내, 일이 좀 바쁠 뿐이야. 너는?
A|我也不错。我上个月搬家了。|wǒ yě bù cuò wǒ shàng gè yuè bān jiā le|나도 괜찮아. 지난달에 이사했어.
B|是吗？新家在哪儿？|shì ma xīn jiā zài nǎr|그래? 새 집은 어디야?
A|在公园旁边，很安静。|zài gōng yuán páng biān hěn ān jìng|공원 옆인데 아주 조용해.
B|太好了！周末我可以去你家看看吗？|tài hǎo le zhōu mò wǒ kě yǐ qù nǐ jiā kàn kàn ma|잘됐다! 주말에 너희 집에 구경 가도 돼?
A|当然可以，欢迎你来。|dāng rán kě yǐ huān yíng nǐ lái|당연하지, 놀러 와.
# 4 restaurant 3 dinner
A|您好，请问几位？|nín hǎo qǐng wèn jǐ wèi|안녕하세요, 몇 분이세요?
B|两位。有没有安静一点儿的座位？|liǎng wèi yǒu méi yǒu ān jìng yī diǎnr de zuò wèi|두 명이에요. 좀 조용한 자리 있어요?
A|有，请跟我来。这是菜单。|yǒu qǐng gēn wǒ lái zhè shì cài dān|있습니다, 따라오세요. 메뉴판입니다.
B|你们这儿什么菜好吃？|nǐ men zhèr shén me cài hǎo chī|여기는 뭐가 맛있어요?
A|我们的鱼很新鲜，很多客人都喜欢。|wǒ men de yú hěn xīn xiān hěn duō kè rén dōu xǐ huan|저희 생선이 아주 신선해서 손님들이 많이 좋아하세요.
B|那要一条鱼，再来两碗米饭。|nà yào yī tiáo yú zài lái liǎng wǎn mǐ fàn|그럼 생선 한 마리 주시고 밥 두 공기 주세요.
A|好的，你们想喝什么饮料？|hǎo de nǐ men xiǎng hē shén me yǐn liào|네, 음료는 뭐로 하시겠어요?
B|来两杯绿茶吧，谢谢。|lái liǎng bēi lǜ chá ba xiè xie|녹차 두 잔 주세요, 감사합니다.
# 4 shopping 3 clothes
A|您好，您想看点儿什么？|nín hǎo nín xiǎng kàn diǎnr shén me|안녕하세요, 뭐 찾으세요?
B|我想看看那件衬衫。|wǒ xiǎng kàn kàn nà jiàn chèn shān|저 셔츠 좀 보고 싶어요.
A|这件有白色的，也有蓝色的。|zhè jiàn yǒu bái sè de yě yǒu lán sè de|이건 흰색도 있고 파란색도 있어요.
B|我喜欢蓝色的，可以试一下吗？|wǒ xǐ huan lán sè de kě yǐ shì yī xià ma|파란색이 좋아요, 입어 봐도 돼요?
A|可以。您觉得怎么样？|kě yǐ nín jué de zěn me yàng|그럼요. 어떠세요?
B|有点儿小，有没有大一点儿的？|yǒu diǎnr xiǎo yǒu méi yǒu dà yī diǎnr de|좀 작아요, 더 큰 거 있어요?
A|有，您再试试这件。|yǒu nín zài shì shì zhè jiàn|있어요, 이걸 다시 입어 보세요.
B|这件很合适，我就买这件吧。|zhè jiàn hěn hé shì wǒ jiù mǎi zhè jiàn ba|이건 딱 맞네요, 이걸로 살게요.
# 4 transport 3 way-to-museum
A|请问，去图书馆怎么走？|qǐng wèn qù tú shū guǎn zěn me zǒu|실례지만, 도서관은 어떻게 가요?
B|你可以坐地铁，也可以坐公交车。|nǐ kě yǐ zuò dì tiě yě kě yǐ zuò gōng jiāo chē|지하철을 타도 되고 버스를 타도 돼요.
A|哪个比较快？|nǎ ge bǐ jiào kuài|어느 게 더 빨라요?
B|地铁比公交车快。|dì tiě bǐ gōng jiāo chē kuài|지하철이 버스보다 빨라요.
A|地铁站离这儿远吗？|dì tiě zhàn lí zhèr yuǎn ma|지하철역은 여기서 멀어요?
B|不远，一直往前走，到路口往右走。|bù yuǎn yī zhí wǎng qián zǒu dào lù kǒu wǎng yòu zǒu|안 멀어요, 쭉 가다가 길목에서 오른쪽으로 가세요.
A|要坐几站？|yào zuò jǐ zhàn|몇 정거장 가야 해요?
B|坐三站就到了。|zuò sān zhàn jiù dào le|세 정거장이면 도착해요.
A|太谢谢你了！|tài xiè xie nǐ le|정말 고마워요!
# 4 help 3 lost-bag
A|你好，你能帮帮我吗？|nǐ hǎo nǐ néng bāng bāng wǒ ma|저기요, 좀 도와주시겠어요?
B|可以，发生什么事了？|kě yǐ fā shēng shén me shì le|네, 무슨 일이에요?
A|我的包不见了。|wǒ de bāo bù jiàn le|제 가방이 없어졌어요.
B|别着急。你记得放在哪儿了吗？|bié zháo jí nǐ jì de fàng zài nǎr le ma|너무 걱정 마세요. 어디에 두었는지 기억나요?
A|刚才我在那个椅子上休息。|gāng cái wǒ zài nà ge yǐ zi shàng xiū xi|아까 저 의자에서 쉬었어요.
B|包里有什么东西？|bāo lǐ yǒu shén me dōng xi|가방 안에 뭐가 있어요?
A|有手机、护照和银行卡。|yǒu shǒu jī hù zhào hé yín háng kǎ|휴대폰, 여권, 은행 카드요.
B|你看，是不是那个黑色的包？|nǐ kàn shì bù shì nà ge hēi sè de bāo|저기 보세요, 저 검은색 가방 아니에요?
A|对，就是那个！太感谢了！|duì jiù shì nà ge tài gǎn xiè le|맞아요, 바로 저거예요! 정말 감사합니다!
# 4 hotel 3 change-room
A|你好，我想换一个房间。|nǐ hǎo wǒ xiǎng huàn yī gè fáng jiān|안녕하세요, 방을 바꾸고 싶어요.
B|不好意思，房间有什么问题吗？|bù hǎo yì si fáng jiān yǒu shén me wèn tí ma|죄송합니다, 방에 무슨 문제가 있나요?
A|空调坏了，房间里非常热。|kōng tiáo huài le fáng jiān lǐ fēi cháng rè|에어컨이 고장 나서 방이 너무 더워요.
B|我先让人去看一下，可以吗？|wǒ xiān ràng rén qù kàn yī xià kě yǐ ma|먼저 사람을 보내 확인해 봐도 될까요?
A|我很累，想早点儿休息。|wǒ hěn lèi xiǎng zǎo diǎnr xiū xi|너무 피곤해서 일찍 쉬고 싶어요.
B|好的，那给您换到六楼吧。|hǎo de nà gěi nín huàn dào liù lóu ba|알겠습니다, 그럼 6층으로 바꿔 드릴게요.
A|新房间安静吗？|xīn fáng jiān ān jìng ma|새 방은 조용한가요?
B|很安静，也很干净。|hěn ān jìng yě hěn gān jìng|아주 조용하고 깨끗해요.
# 4 online 3 call-friend
A|喂，小明在吗？|wèi Xiǎo míng zài ma|여보세요, 샤오밍 있어요?
B|他现在不在，您是哪位？|tā xiàn zài bù zài nín shì nǎ wèi|지금 자리에 없는데, 누구세요?
A|我是他的同学。他什么时候回来？|wǒ shì tā de tóng xué tā shén me shí hou huí lái|학교 친구예요. 언제 돌아와요?
B|可能下午五点以后。|kě néng xià wǔ wǔ diǎn yǐ hòu|아마 오후 5시 이후일 거예요.
A|那请他给我回个电话，好吗？|nà qǐng tā gěi wǒ huí gè diàn huà hǎo ma|그럼 저한테 전화해 달라고 전해 주시겠어요?
B|好的，他知道您的电话号码吗？|hǎo de tā zhī dào nín de diàn huà hào mǎ ma|네, 전화번호를 알고 있나요?
A|知道。他也可以在微信上找我。|zhī dào tā yě kě yǐ zài Wēi xìn shang zhǎo wǒ|알아요. 위챗으로 연락해도 돼요.
B|没问题，我一定告诉他。|méi wèn tí wǒ yī dìng gào su tā|네, 꼭 전할게요.
# 4 time 3 weekend-plan
A|这个周末你有什么打算？|zhè ge zhōu mò nǐ yǒu shén me dǎ suàn|이번 주말에 뭐 할 거야?
B|我还没决定，你呢？|wǒ hái méi jué dìng nǐ ne|아직 안 정했어, 너는?
A|我想去爬山，你要不要一起去？|wǒ xiǎng qù pá shān nǐ yào bù yào yī qǐ qù|등산 가려는데 같이 갈래?
B|好啊，可是星期六我要上班。|hǎo a kě shì xīng qī liù wǒ yào shàng bān|좋아, 그런데 토요일엔 출근해야 해.
A|那我们星期天去吧。|nà wǒ men xīng qī tiān qù ba|그럼 일요일에 가자.
B|几点见面？在哪儿见？|jǐ diǎn jiàn miàn zài nǎr jiàn|몇 시에 만나? 어디서 만나?
A|早上八点，在地铁站门口见。|zǎo shang bā diǎn zài dì tiě zhàn mén kǒu jiàn|아침 8시에 지하철역 입구에서 만나.
B|好的，别迟到啊！|hǎo de bié chí dào a|좋아, 늦지 마!
# 4 intro 3 new-classmate
A|你好，我是新来的同学。|nǐ hǎo wǒ shì xīn lái de tóng xué|안녕, 나는 새로 온 학생이야.
B|欢迎欢迎！你叫什么名字？|huān yíng huān yíng nǐ jiào shén me míng zi|환영해! 이름이 뭐야?
A|我叫明明，是韩国人。|wǒ jiào Míng míng shì Hán guó rén|나는 밍밍이고 한국 사람이야.
B|你学中文多长时间了？|nǐ xué Zhōng wén duō cháng shí jiān le|중국어 배운 지 얼마나 됐어?
A|学了一年多了，可是说得不太好。|xué le yī nián duō le kě shì shuō de bù tài hǎo|1년 넘게 배웠는데 아직 말은 잘 못해.
B|你说得很好！你有什么爱好？|nǐ shuō de hěn hǎo nǐ yǒu shén me ài hào|잘하는데! 취미가 뭐야?
A|我喜欢听音乐和打篮球。|wǒ xǐ huan tīng yīn yuè hé dǎ lán qiú|음악 듣기랑 농구를 좋아해.
B|我也喜欢打篮球，以后一起打吧。|wǒ yě xǐ huan dǎ lán qiú yǐ hòu yī qǐ dǎ ba|나도 농구 좋아해, 다음에 같이 하자.
# 4 hospital 3 see-doctor
A|你好，哪儿不舒服？|nǐ hǎo nǎr bù shū fu|안녕하세요, 어디가 불편하세요?
B|我头疼，还有点儿发烧。|wǒ tóu téng hái yǒu diǎnr fā shāo|머리가 아프고 열도 좀 나요.
A|从什么时候开始的？|cóng shén me shí hou kāi shǐ de|언제부터 그랬어요?
B|从昨天晚上开始的。|cóng zuó tiān wǎn shang kāi shǐ de|어젯밤부터요.
A|你感冒了，问题不大。|nǐ gǎn mào le wèn tí bù dà|감기예요, 심각하진 않아요.
B|我明天可以上班吗？|wǒ míng tiān kě yǐ shàng bān ma|내일 출근해도 되나요?
A|最好休息一天。吃点儿药，多喝水。|zuì hǎo xiū xi yī tiān chī diǎnr yào duō hē shuǐ|하루 쉬는 게 좋아요. 약 드시고 물을 많이 드세요.
B|这个药一天吃几次？|zhè ge yào yī tiān chī jǐ cì|이 약은 하루에 몇 번 먹어요?
A|一天三次，饭后吃。|yī tiān sān cì fàn hòu chī|하루 세 번, 식후에 드세요.
`),...rt(`
# 2 hotel 2 elevator
A|请问，电梯在哪儿？|qǐng wèn diàn tī zài nǎr|실례지만, 엘리베이터가 어디예요?
B|在您右边。|zài nín yòu bian|오른쪽에 있습니다.
# 2 time 3 date
A|今天几月几号？|jīn tiān jǐ yuè jǐ hào|오늘 몇 월 며칠이에요?
B|五月三号。|wǔ yuè sān hào|5월 3일이에요.
# 2 intro 3 name
A|请问，您贵姓？|qǐng wèn nín guì xìng|실례지만, 성함이 어떻게 되세요?
B|我姓李。|wǒ xìng Lǐ|저는 리(李)씨예요.
# 2 intro 2 age
A|你今年多大？|nǐ jīn nián duō dà|올해 몇 살이에요?
B|二十五岁。|èr shí wǔ suì|스물다섯 살이에요.
# 3 intro 2 family
A|你家有几口人？|nǐ jiā yǒu jǐ kǒu rén|가족이 몇 명이에요?
B|四口人，爸爸、妈妈、姐姐和我。|sì kǒu rén bà ba mā ma jiě jie hé wǒ|네 명이요, 아빠, 엄마, 언니(누나)와 저예요.
A|你姐姐工作了吗？|nǐ jiě jie gōng zuò le ma|언니(누나)는 일해요?
B|对，她是老师。|duì tā shì lǎo shī|네, 선생님이에요.
`),...rt(`
# 2 restaurant 3 eat-in
A|您在这儿吃吗？|nín zài zhèr chī ma|여기서 드시고 가세요?
B|不，我带走。|bù wǒ dài zǒu|아니요, 포장해 갈게요.
# 2 shopping 3 bag
A|您要袋子吗？|nín yào dài zi ma|봉투 필요하세요?
B|不要了，谢谢。|bù yào le xiè xie|아니요, 괜찮아요.
# 3 shopping 3 pay-method
A|这个多少钱？|zhè ge duō shao qián|이거 얼마예요?
B|八十块。|bā shí kuài|80위안이에요.
A|可以刷卡吗？|kě yǐ shuā kǎ ma|카드 돼요?
B|可以，没问题。|kě yǐ méi wèn tí|네, 됩니다.
# 3 shopping 2 exchange
A|你好，这件衣服我可以换吗？|nǐ hǎo zhè jiàn yī fu wǒ kě yǐ huàn ma|안녕하세요, 이 옷 교환할 수 있어요?
B|有什么问题吗？|yǒu shén me wèn tí ma|무슨 문제가 있나요?
A|有点儿大，我想换小一点儿的。|yǒu diǎnr dà wǒ xiǎng huàn xiǎo yī diǎnr de|좀 커서 더 작은 걸로 바꾸고 싶어요.
# 3 transport 3 taxi-stop
A|请在这儿停车。|qǐng zài zhèr tíng chē|여기서 세워 주세요.
B|好的。|hǎo de|네.
A|多少钱？|duō shao qián|얼마예요?
B|三十二块。|sān shí èr kuài|32위안입니다.
# 4 transport 3 subway-airport
A|请问，地铁站在哪儿？|qǐng wèn dì tiě zhàn zài nǎr|실례지만, 지하철역이 어디예요?
B|就在前面，一直走。|jiù zài qián miàn yī zhí zǒu|바로 앞이에요, 쭉 가세요.
A|去机场坐几号线？|qù jī chǎng zuò jǐ hào xiàn|공항에 가려면 몇 호선을 타요?
B|坐二号线。|zuò èr hào xiàn|2호선을 타세요.
A|要换车吗？|yào huàn chē ma|갈아타야 해요?
B|不用换，坐到最后一站就到了。|bù yòng huàn zuò dào zuì hòu yī zhàn jiù dào le|안 갈아타도 돼요, 종점까지 가면 돼요.
A|好的，谢谢！|hǎo de xiè xie|알겠습니다, 감사합니다!
B|不客气。|bù kè qi|천만에요.
# 3 hotel 3 luggage
A|行李可以放在这儿吗？|xíng li kě yǐ fàng zài zhèr ma|짐 좀 여기에 맡겨도 될까요?
B|可以，您什么时候来拿？|kě yǐ nín shén me shí hou lái ná|네, 언제 찾으러 오세요?
A|下午五点。|xià wǔ wǔ diǎn|오후 5시요.
# 3 hotel 3 wifi
A|请问，这里有网吗？|qǐng wèn zhè lǐ yǒu wǎng ma|실례지만, 여기 와이파이 돼요?
B|有，这是密码。|yǒu zhè shì mì mǎ|네, 이게 비밀번호예요.
A|太好了，谢谢！|tài hǎo le xiè xie|잘됐네요, 감사합니다!
# 2 online 3 cant-hear
A|喂，你听得见吗？|wèi nǐ tīng de jiàn ma|여보세요, 들려요?
B|听不清楚，请再说一遍。|tīng bu qīng chu qǐng zài shuō yī biàn|잘 안 들려요, 다시 한번 말씀해 주세요.
# 3 online 3 where-are-you
A|你到哪儿了？|nǐ dào nǎr le|어디까지 왔어?
B|我还在找那个饭店。|wǒ hái zài zhǎo nà ge fàn diàn|아직 그 식당을 찾고 있어.
A|我给你打电话吧。|wǒ gěi nǐ dǎ diàn huà ba|내가 전화할게.
B|好的。|hǎo de|좋아.
# 2 help 3 borrow-phone
A|可以用一下您的手机吗？|kě yǐ yòng yī xià nín de shǒu jī ma|휴대폰 좀 써도 될까요?
B|可以，给您。|kě yǐ gěi nín|그럼요, 여기요.
# 2 hospital 3 allergy
A|您对什么药过敏吗？|nín duì shén me yào guò mǐn ma|약 알레르기가 있으세요?
B|没有，我都不过敏。|méi yǒu wǒ dōu bù guò mǐn|아니요, 알레르기는 하나도 없어요.
# 2 hospital 3 pharmacy
A|有感冒药吗？|yǒu gǎn mào yào ma|감기약 있어요?
B|有，给您。|yǒu gěi nín|있어요, 여기요.
# 4 restaurant 3 wrong-dish
A|服务员，这个菜我们没点。|fú wù yuán zhè ge cài wǒ men méi diǎn|여기요, 이 요리는 안 시켰어요.
B|不好意思，我看一下。|bù hǎo yì si wǒ kàn yī xià|죄송합니다, 확인해 볼게요.
A|我们点的是鸡蛋面。|wǒ men diǎn de shì jī dàn miàn|저희가 시킨 건 달걀국수예요.
B|对不起，是我们的问题。|duì bu qǐ shì wǒ men de wèn tí|죄송합니다, 저희 실수예요.
A|还要等多长时间？|hái yào děng duō cháng shí jiān|얼마나 더 기다려야 해요?
B|十分钟就好。|shí fēn zhōng jiù hǎo|10분이면 나옵니다.
A|好吧，请快一点儿。|hǎo ba qǐng kuài yī diǎnr|알겠어요, 빨리 좀 부탁해요.
B|没问题，这个饮料送给你们。|méi wèn tí zhè ge yǐn liào sòng gěi nǐ men|네, 이 음료는 서비스로 드릴게요.
# 4 transport 3 buy-ticket
A|你好，我想买一张去北京的高铁票。|nǐ hǎo wǒ xiǎng mǎi yī zhāng qù Běi jīng de gāo tiě piào|안녕하세요, 베이징 가는 고속철 표 한 장 사려고요.
B|您想哪天走？|nín xiǎng nǎ tiān zǒu|어느 날 가세요?
A|明天上午。|míng tiān shàng wǔ|내일 오전이요.
B|九点和十一点的都有。|jiǔ diǎn hé shí yī diǎn de dōu yǒu|9시 표와 11시 표가 있어요.
A|我要九点的，多少钱？|wǒ yào jiǔ diǎn de duō shao qián|9시 걸로 주세요, 얼마예요?
B|五百五十三块。请给我看一下您的护照。|wǔ bǎi wǔ shí sān kuài qǐng gěi wǒ kàn yī xià nín de hù zhào|553위안입니다. 여권 좀 보여 주세요.
A|给您。要早点儿到车站吗？|gěi nín yào zǎo diǎnr dào chē zhàn ma|여기요. 역에 일찍 가야 하나요?
B|最好早半个小时到。|zuì hǎo zǎo bàn ge xiǎo shí dào|30분 일찍 도착하시는 게 좋아요.
# 4 transport 2 taxi-airport
A|师傅，我去机场。|shī fu wǒ qù jī chǎng|기사님, 공항으로 가 주세요.
B|好的，您几点的飞机？|hǎo de nín jǐ diǎn de fēi jī|네, 비행기가 몇 시예요?
A|下午三点的，来得及吗？|xià wǔ sān diǎn de lái de jí ma|오후 3시예요, 시간 맞출 수 있을까요?
B|来得及，现在路上车不多。|lái de jí xiàn zài lù shang chē bù duō|충분해요, 지금은 길에 차가 많지 않아요.
A|大概要多长时间？|dà gài yào duō cháng shí jiān|대략 얼마나 걸려요?
B|四十分钟左右。|sì shí fēn zhōng zuǒ yòu|40분 정도요.
A|太好了，谢谢您。|tài hǎo le xiè xie nín|다행이네요, 감사합니다.
B|不客气。|bù kè qi|별말씀을요.
# 4 hotel 3 checkout
A|你好，我要退房。|nǐ hǎo wǒ yào tuì fáng|안녕하세요, 체크아웃할게요.
B|好的，请把房卡给我。|hǎo de qǐng bǎ fáng kǎ gěi wǒ|네, 객실 카드를 주세요.
A|给您。|gěi nín|여기 있어요.
B|您在房间里喝了两瓶饮料，对吗？|nín zài fáng jiān lǐ hē le liǎng píng yǐn liào duì ma|객실에서 음료 두 병 드셨죠?
A|不对，我只喝了一瓶。|bù duì wǒ zhǐ hē le yī píng|아니요, 한 병만 마셨어요.
B|不好意思，是我看错了。一共二十块。|bù hǎo yì si shì wǒ kàn cuò le yī gòng èr shí kuài|죄송합니다, 제가 잘못 봤네요. 모두 20위안입니다.
A|我的行李可以先放在这儿吗？我下午来拿。|wǒ de xíng li kě yǐ xiān fàng zài zhèr ma wǒ xià wǔ lái ná|짐을 여기 둬도 될까요? 오후에 찾으러 올게요.
B|当然可以。|dāng rán kě yǐ|물론이죠.
# 4 shopping 3 bargain
A|老板，这个杯子怎么卖？|lǎo bǎn zhè ge bēi zi zěn me mài|사장님, 이 컵 얼마예요?
B|一个四十块。|yī ge sì shí kuài|한 개에 40위안이에요.
A|太贵了，便宜一点儿吧。|tài guì le pián yi yī diǎnr ba|너무 비싸요, 좀 깎아 주세요.
B|您要几个？|nín yào jǐ ge|몇 개 사실 건데요?
A|我买两个，六十块可以吗？|wǒ mǎi liǎng ge liù shí kuài kě yǐ ma|두 개 살게요, 60위안 어때요?
B|六十太少了，七十吧。|liù shí tài shǎo le qī shí ba|60은 너무 적어요, 70으로 하죠.
A|好吧，可以帮我包一下吗？|hǎo ba kě yǐ bāng wǒ bāo yī xià ma|좋아요, 포장 좀 해 주시겠어요?
B|没问题。|méi wèn tí|그럼요.
# 4 help 3 lost-passport
A|你好，我的护照不见了，怎么办？|nǐ hǎo wǒ de hù zhào bù jiàn le zěn me bàn|안녕하세요, 여권이 없어졌는데 어떻게 하죠?
B|您别着急。最后一次是在哪儿看到的？|nín bié zháo jí zuì hòu yī cì shì zài nǎr kàn dào de|진정하세요. 마지막으로 어디에서 보셨어요?
A|早上在酒店的时候还在。|zǎo shang zài jiǔ diàn de shí hou hái zài|아침에 호텔에 있을 때는 있었어요.
B|后来您去哪儿了？|hòu lái nín qù nǎr le|그 뒤에 어디에 가셨어요?
A|去了商场，还坐了出租车。|qù le shāng chǎng hái zuò le chū zū chē|쇼핑몰에 갔고 택시도 탔어요.
B|您先给酒店打个电话问问。|nín xiān gěi jiǔ diàn dǎ ge diàn huà wèn wen|먼저 호텔에 전화해서 물어보세요.
A|如果找不到呢？|rú guǒ zhǎo bù dào ne|만약 못 찾으면요?
B|那我帮您报警。|nà wǒ bāng nín bào jǐng|그러면 제가 경찰에 신고해 드릴게요.
# 4 online 3 delivery-gate
A|喂，您好，我是送外卖的。|wèi nín hǎo wǒ shì sòng wài mài de|여보세요, 배달 기사입니다.
B|你好，你到哪儿了？|nǐ hǎo nǐ dào nǎr le|안녕하세요, 어디까지 오셨어요?
A|我在酒店门口，可是进不去。|wǒ zài jiǔ diàn mén kǒu kě shì jìn bu qù|호텔 입구인데 들어갈 수가 없어요.
B|那你等一下，我下去拿。|nà nǐ děng yī xià wǒ xià qu ná|그럼 잠깐만 기다리세요, 내려가서 받을게요.
A|好的，请快一点儿。|hǎo de qǐng kuài yī diǎnr|네, 빨리 부탁드려요.
B|你穿什么颜色的衣服？|nǐ chuān shén me yán sè de yī fu|무슨 색 옷을 입으셨어요?
A|黄色的。|huáng sè de|노란색이요.
B|好，我看见你了。|hǎo wǒ kàn jiàn nǐ le|아, 저기 보이네요.
# 4 time 3 reschedule
A|喂，明天我们可以换个时间见面吗？|wèi míng tiān wǒ men kě yǐ huàn ge shí jiān jiàn miàn ma|여보세요, 내일 만나는 시간 좀 바꿀 수 있을까?
B|可以啊，怎么了？|kě yǐ a zěn me le|그럼, 무슨 일이야?
A|公司突然有事，我下午要开会。|gōng sī tū rán yǒu shì wǒ xià wǔ yào kāi huì|회사에 갑자기 일이 생겨서 오후에 회의해야 해.
B|那晚上呢？|nà wǎn shang ne|그럼 저녁은?
A|晚上可以，七点怎么样？|wǎn shang kě yǐ qī diǎn zěn me yàng|저녁은 괜찮아, 7시 어때?
B|七点有点儿早，七点半吧。|qī diǎn yǒu diǎnr zǎo qī diǎn bàn ba|7시는 좀 이르니 7시 반으로 하자.
A|好，还是在那个饭店吗？|hǎo hái shi zài nà ge fàn diàn ma|좋아, 그 식당 그대로지?
B|对，不见不散。|duì bù jiàn bù sàn|응, 꼭 거기서 보자.
# 4 hospital 3 stomach
A|你哪儿不舒服？|nǐ nǎr bù shū fu|어디가 불편하세요?
B|我从昨天晚上开始肚子疼。|wǒ cóng zuó tiān wǎn shang kāi shǐ dù zi téng|어젯밤부터 배가 아파요.
A|昨天吃什么了？|zuó tiān chī shén me le|어제 뭘 드셨어요?
B|吃了很多海鲜，还喝了冰啤酒。|chī le hěn duō hǎi xiān hái hē le bīng pí jiǔ|해산물을 많이 먹고 찬 맥주도 마셨어요.
A|发烧吗？|fā shāo ma|열이 나요?
B|不发烧，可是去了很多次洗手间。|bù fā shāo kě shì qù le hěn duō cì xǐ shǒu jiān|열은 없는데 화장실에 여러 번 갔어요.
A|我给你开点儿药。这两天别吃冷的东西。|wǒ gěi nǐ kāi diǎnr yào zhè liǎng tiān bié chī lěng de dōng xi|약을 처방해 드릴게요. 이틀 정도는 찬 음식을 드시지 마세요.
B|好的，谢谢医生。|hǎo de xiè xie yī shēng|네, 감사합니다 선생님.
# 4 shopping 2 supermarket
A|请问，牛奶在哪儿？|qǐng wèn niú nǎi zài nǎr|실례지만, 우유는 어디에 있어요?
B|在二楼，面包旁边。|zài èr lóu miàn bāo páng biān|2층 빵 옆에 있어요.
A|这儿有韩国的方便面吗？|zhèr yǒu Hán guó de fāng biàn miàn ma|여기 한국 라면 있어요?
B|有，也在二楼。|yǒu yě zài èr lóu|있어요, 그것도 2층이에요.
A|水果是在一楼吗？|shuǐ guǒ shì zài yī lóu ma|과일은 1층인가요?
B|对，今天的西瓜很便宜。|duì jīn tiān de xī guā hěn pián yi|네, 오늘 수박이 아주 싸요.
# 4 intro 3 language-exchange
A|你好，听说你在学韩语？|nǐ hǎo tīng shuō nǐ zài xué Hán yǔ|안녕, 너 한국어 배운다며?
B|对，可是说得不太好。|duì kě shì shuō de bù tài hǎo|응, 그런데 아직 말은 잘 못해.
A|我在学中文，我们可以一起学习。|wǒ zài xué Zhōng wén wǒ men kě yǐ yī qǐ xué xí|나는 중국어를 배우는데 우리 같이 공부하면 되겠다.
B|太好了！什么时候开始？|tài hǎo le shén me shí hou kāi shǐ|잘됐다! 언제부터 시작할까?
A|每个星期六下午怎么样？|měi ge xīng qī liù xià wǔ zěn me yàng|매주 토요일 오후 어때?
B|没问题，先加个微信吧。|méi wèn tí xiān jiā ge Wēi xìn ba|좋아, 먼저 위챗 친구 추가하자.
`)].map(({heading:[e,t,n,r],body:i})=>ot(r,Number(e),t,it(n),i.map(([e,t,n,r])=>({speaker:e,text:t,reading:n,meaning:r})))),ct=le.map(({name:e,topic:t,expressions:n,lines:r})=>({...ot(`idiom-${e}`,r.length>2?3:2,t,1,r),idioms:n})),lt=[...at,...st,...ct].map(e=>{let t=fe.map(e=>e.text).filter(t=>e.text.includes(t)||e.idioms?.includes(t));return t.length?{...e,idioms:t.map(e=>`zh:word:${e}`)}:e}),ut=e=>tt(lt.filter(t=>t.text.includes(e)).map(e=>e.stage));function dt(e,t){let n=e=>tt([ut(e),...lt.filter(t=>t.idioms?.includes(`zh:word:${e}`)).map(e=>e.stage)]),r=(t,n)=>e.set(t.id,{...t,lang:`zh`,tags:[n,...nt(void 0,t.stage),..._e.has(t.text)?[`no-listening`]:[]],order:e.size+1}),i=(n,i)=>{for(let a of n.match(/\p{Script=Han}/gu)??[]){if(e.has(`zh:char:${a}`))continue;let n=t(a),o=ut(a);r({id:`zh:char:${a}`,kind:`char`,text:a,reading:n.reading,meanings:n.meanings.split(`;`),level:3,...o!==void 0&&{stage:o},examples:[i]},`idiom-char`)}};for(let t of[...fe].sort((e,t)=>e.level-t.level)){let{type:a,level:o,text:s,reading:c,meaning:l,explanation:u,example:d}=t;i(s,{text:s,reading:c,meaning:l}),i(d.text,d);let f=`zh:word:${s}`,p={type:a,level:o,explanation:u,example:d},m=e.get(f);if(m){e.set(f,{...m,idiom:p,tags:[...m.tags,`idiom`]});continue}let h=n(s);r({id:f,kind:`word`,text:s,reading:c,meanings:l.split(`; `),level:o+2,...h!==void 0&&{stage:h},examples:[d],idiom:p},`idiom`)}for(let{lines:e}of le)for(let t of e)i(t.text,t)}var ft=function(){let e=de(oe).map(([e,t,n,r,i,a,o])=>{let[s,c]=e.split(`/`).map(et);return{text:t,reading:n,meanings:r.split(`;`),level:s??1,hsk:c,stage:ut(t),examples:[{text:i,reading:a,meaning:o}]}}),t=new Map(e.filter(e=>e.text.length===1).map(e=>[e.text,e])),n=new Map(de(W).map(([e,t,n])=>[e,{reading:t,meanings:n}])),r=new Set(U.split(`
`).map(e=>e.split(`|`)[1])),i=new Map,a=(e,{hsk:n,stage:r,...a})=>{let o=`zh:${e}:${a.text}`;if(i.has(o))return;let s=nt(n,r);e===`char`&&t.has(a.text)&&s.push(`word`),e===`char`&&_e.has(a.text)&&s.push(`no-listening`),i.set(o,{id:o,lang:`zh`,kind:e,...a,...n!==void 0&&{hsk:n},...r!==void 0&&{stage:r},tags:s,order:i.size+1})},o=new Map;for(let t of e)for(let e of new Set(t.text)){let n=o.get(e);n?n.push(t):o.set(e,[t])}let s=e=>{let i=o.get(e)??[],a=i.map(e=>e.hsk),s=ut(e),c=t.get(e);if(c){let t={...c,hsk:c.hsk??tt(a),stage:s},o=n.get(e),l=i.some(e=>e.text.length>1&&!r.has(e.text));if(!o||o.reading===c.reading||!r.has(e)||!l)return t;let u=i.filter(e=>e.text.length>1&&e.reading.split(` `).includes(o.reading));return{...t,reading:o.reading,meanings:o.meanings.split(`;`),examples:u.slice(0,2).map(e=>({text:e.text,reading:e.reading,meaning:e.meanings[0]}))}}let l=pe.get(e);if(!l)throw Error(`chars.ts에 없는 한자: ${e}`);let u=tt([...a,et(l.hsk)]),d=i.filter(e=>e.hsk===1);return{text:e,reading:l.reading,meanings:l.meanings.split(`;`),level:Math.min(...i.map(e=>e.level)),hsk:u,stage:s,examples:[...new Set([...d,...i])].slice(0,2).map(e=>({text:e.text,reading:e.reading,meaning:e.meanings[0]}))}};for(let t of e){for(let e of t.text)i.has(`zh:char:${e}`)||a(`char`,s(e));t.text.length>1&&a(`word`,t)}return dt(i,e=>{let t=pe.get(e);if(!t)throw Error(`chars.ts에 없는 한자: ${e}`);return t}),[...i.values()]}(),pt=new Set(`您好 早上好 晚上好 明天见 韩国人 好的 多少钱 太贵了 怎么走 没问题 等一下 听不懂 再说一遍 慢一点儿`.split(` `)),mt=new Set(U.split(`
`).map(e=>e.split(`|`)[1])),ht=new Map(ft.filter(e=>!pt.has(e.text)&&!(e.kind===`word`&&!e.idiom&&mt.has(e.text))).map(e=>[e.text,e])),gt=Math.max(...[...ht.keys()].map(e=>e.length));function _t(e){let t=new Set;for(let n of e.replaceAll(`你好吗`,`你 好吗`).replaceAll(`有时间`,`有 时间`).match(/\p{Script=Han}+/gu)??[])for(let r=0;r<n.length;){let i=Math.min(gt,n.length-r);for(;i>0&&!ht.has(n.slice(r,r+i));)i--;let a=ht.get(n.slice(r,r+i));if(!a)throw Error(`항목에 없는 한자: ${n[r]} (${e})`);t.add(a),r+=i}return[...t]}var en=new Map(ft.map(e=>[e.id,e.hsk])),tn=e=>(e.words??[]).filter(e=>en.get(e)!==1).length-1.5*(e.need??0)+(e.text.match(/\p{Script=Han}/gu)??[]).length/10,nn=lt.map(function(e){let t=_t(e.text);return{...e,lang:`zh`,level:Math.max(...t.map(e=>e.level)),tags:[`conversation`],words:t.map(e=>e.id),order:0}}).sort((e,t)=>(e.stage??0)-(t.stage??0)||(e.lines?.length??0)-(t.lines?.length??0)||tn(e)-tn(t)).map((e,t)=>({...e,order:ft.length+t+1}));nn.filter(e=>e.kind===`sentence`),nn.filter(e=>e.kind===`dialogue`);var K=[...ft,...nn],rn=Object.freeze([{start:2.5,end:7,factor:.15},{start:7,end:20,factor:.1},{start:20,end:1/0,factor:.05}]);function an(e,t,n,r=rn){let i=1;for(let t of r)i+=t.factor*Math.max(Math.min(e,t.end)-t.start,0);let a=Math.min(e,n),o=Math.max(2,Math.round(a-i)),s=Math.min(Math.round(a+i),n);return a>t&&(o=Math.max(o,t+1)),o=Math.min(o,s),{minInterval:o,maxInterval:s}}function on(e){let t=0x811c9dc5;for(let n=0;n<e.length;n+=1)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}function sn(e){let t=e>>>0;return()=>{let e=t+=0x6d2b79f5;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}var cn=e=>sn(on(e));function ln(e,t,n,r){if(!n.enableFuzz||e<2.5)return n.fractionalDays?e:Math.round(e);let{minInterval:i,maxInterval:a}=an(e,t,n.maximumInterval),o=cn(r??String(Date.now()))();return Math.floor(o*(a-i+1)+i)}var un=/^(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/,dn=e=>{if(typeof e!=`string`||e.length<2)throw new y(`Invalid step value: ${e}`);let t=e.slice(-1),n=e.slice(0,-1);if(!un.test(n))throw new y(`Invalid step value: ${e}`);let r=Number(n),i;if(!Number.isFinite(r))throw new y(`Invalid step value: ${e}`);switch(t){case`m`:i=r;break;case`h`:i=r*60;break;case`d`:i=r*1440;break;default:throw new y(`Invalid step unit: ${e}, expected m/h/d`)}if(!Number.isFinite(i)||!Number.isFinite(i*60))throw new y(`Invalid step value: ${e}`);return i},fn=(e,t,n)=>{let r=t===k.Relearning||t===k.Review?e.relearningSteps:e.learningSteps,i=r.length;if(i===0||n>=i)return{};let a=r[Math.max(0,n)];if(t===k.Review)return{[O.Again]:{scheduledMinutes:dn(a),nextStep:0}};let o=dn(r[0]),s=i>1?dn(r[1]):void 0,c=s===void 0?o*1.5:(o+s)/2,l={[O.Again]:{scheduledMinutes:o,nextStep:0},[O.Hard]:{scheduledMinutes:c,nextStep:n}},u=r[n+1];if(u){let e=n===0&&s!==void 0?s:dn(u);e>0&&(l[O.Good]={scheduledMinutes:e,nextStep:n+1})}return l},pn=Object.freeze([`1m`,`10m`]),mn=Object.freeze([`10m`]);function hn(e,t){let n=Math.min(e[0],t);if(e.length===1)return[n];let r=Math.min(Math.max(e[1],n===0?0:n+1),t);if(e.length===2)return[n,r];let i=Math.min(Math.max(e[2],r===0?0:r+1),t);return e.length===3?[n,r,i]:[n,r,i,Math.min(Math.max(e[3],i===0?0:i+1),t)]}Object.freeze({coefficients:Object.freeze([-.202,9.14,-.0978,.226,-5.31,-7.44,24.1,-.375,1.81,-22.9,-5.82,22.3,1.72,-1.99,-19.4]),costWeightMin:0,costWeightMax:1024,retentionMin:.3,retentionMax:.995,bounds:Object.freeze({sMin:1e-4,sMax:36500,dMin:1,dMax:10})});function gn(){let e=globalThis.crypto;if(typeof e?.randomUUID==`function`)return e.randomUUID();let t=new Uint8Array(16);if(typeof e?.getRandomValues==`function`)e.getRandomValues(t);else for(let e=0;e<t.length;e+=1)t[e]=Math.floor(Math.random()*256);t[6]=t[6]&15|64,t[8]=t[8]&63|128;let n=Array.from(t,e=>e.toString(16).padStart(2,`0`)).join(``);return`${n.slice(0,8)}-${n.slice(8,12)}-${n.slice(12,16)}-${n.slice(16,20)}-${n.slice(20)}`}function _n(e){if(typeof e==`string`&&e.length>0||typeof e==`number`&&Number.isFinite(e))return e}var er=T(e=>{if(!C(e))return{issues:[{message:`Expected fuzzing config object`}]};let{enableFuzz:t,maximumInterval:n}=e;if(typeof t!=`boolean`)return{issues:[{message:`Expected enableFuzz boolean`}]};if(typeof n!=`number`||!Number.isSafeInteger(n)||n<=0)return{issues:[{message:`Expected positive integer maximumInterval`}]};let r=D[`~standard`].validate(e);return r.issues?r:{value:{enableFuzz:t,maximumInterval:n,fractionalDays:r.value.fractionalDays}}}),tr=T(e=>{if(!C(e))return{issues:[{message:`Expected fuzzing card init input object`}]};if(e.cardId===void 0)return{value:{}};let t=_n(e.cardId);return t===void 0?{issues:[{message:`Expected new card cardId`}]}:{value:{cardId:t}}}),nr=T(e=>{if(!C(e))return{issues:[{message:`Expected card cardId`}]};let t=_n(e.cardId);if(t===void 0)return{issues:[{message:`Expected card cardId`}]};let{reps:n}=e;return typeof n!=`number`||!Number.isSafeInteger(n)||n<0?{issues:[{message:`Expected non-negative integer reps`}]}:{value:{cardId:t,reps:n}}}),rr=T(e=>{if(!C(e))return{issues:[{message:`Expected revlog cardId`}]};let t=_n(e.cardId);return t===void 0?{issues:[{message:`Expected revlog cardId`}]}:{value:{cardId:t}}}),ir=Symbol(`ts-fsrs.fuzzing.decorator`);(function(e={}){let{fuzzingRange:t=rn,rng:n=cn}=e;function r(e,r){if(!e.config.enableFuzz)return;let i=e.candidate;if(i[ir])return;i[ir]=!0;let a=i.nextInterval,o=`${e.input.card.cardId}${r}`,s;i.nextInterval=(r,i)=>{let c=a(r,i);if(c<2.5)return e.config.fractionalDays?c:Math.round(c);let{minInterval:l,maxInterval:u}=an(c,e.elapsedDays,e.config.maximumInterval,t);return s??=n(o)(),Math.floor(s*(u-l+1)+l)}}return{name:Symbol(`ts-fsrs.fuzzing`),schema:{config:er,cardInitInput:tr,card:nr,revlog:rr},defaultValue:{card(e){return e.operation===`forget`?{cardId:e.input.cardId,reps:e.config.clearStatsOnForget===!1?e.input.reps:0}:{cardId:e.input.cardId??gn(),reps:0}}},handlers:{nextInterval(e,t){r(e,e.input.card.reps+1),e.config.enableFuzz&&(e.scheduledDays=void 0),t()},review(e,t){let n=e.input.card,i=n.reps+1;r(e,i),t(),e.result.card.cardId=n.cardId,e.result.card.reps??=i,e.result.revlog.cardId=n.cardId},rollback(e,t){t(),e.result.card.cardId=e.input.revlog.cardId,e.result.card.reps??=Math.max(0,e.input.card.reps-1)}}}})();var q=class e{static card(t){return{...t,state:e.state(t.state),due:e.time(t.due),last_review:t.last_review?e.time(t.last_review):void 0}}static rating(e){if(typeof e==`string`){let t=O[`${e.charAt(0).toUpperCase()}${e.slice(1).toLowerCase()}`];if(t===void 0)throw new y(`Invalid rating:[${e}]`);return t}if(typeof e==`number`)return e;throw new y(`Invalid rating:[${e}]`)}static state(e){if(typeof e==`string`){let t=k[`${e.charAt(0).toUpperCase()}${e.slice(1).toLowerCase()}`];if(t===void 0)throw new y(`Invalid state:[${e}]`);return t}if(typeof e==`number`)return e;throw new y(`Invalid state:[${e}]`)}static time(e){if(e instanceof Date)return e;let t=new Date(e);if(typeof e==`object`&&e&&!Number.isNaN(Date.parse(e)||+t))return t;if(typeof e==`string`){let t=Date.parse(e);if(Number.isNaN(t))throw new y(`Invalid date:[${e}]`);return new Date(t)}if(typeof e==`number`)return new Date(e);throw new y(`Invalid date:[${e}]`)}static review_log(t){return{...t,due:e.time(t.due),rating:e.rating(t.rating),state:e.state(t.state),review:e.time(t.review)}}};function J(e,t,n){return new Date(n?q.time(e).getTime()+t*24*60*60*1e3:q.time(e).getTime()+t*60*1e3)}function ar(e,t,n){if(!e||!t)throw new y(`Invalid date`);let r=q.time(e).getTime()-q.time(t).getTime(),i=0;switch(n){case`days`:i=Math.floor(r/864e5);break;case`minutes`:i=Math.floor(r/6e4)}return i}var or=Object.freeze([O.Again,O.Hard,O.Good,O.Easy]);function sr(e,t){let n=Date.UTC(e.getUTCFullYear(),e.getUTCMonth(),e.getUTCDate()),r=Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate());return Math.floor((r-n)/864e5)}var cr=class{last;current;review_time;next=new Map;model;parameters;strategies;elapsed_days=0;_seed;constructor(e,t,n,r,i){this.model=n,this.parameters=r,this.last=q.card(e),this.current=q.card(e),this.review_time=q.time(t),this.strategies=i,this.init()}checkGrade(e){if(!Number.isFinite(e)||e<1||e>4)throw new y(`Invalid grade "${e}",expected 1-4`)}init(){let{state:e,last_review:t}=this.current,n=0;e!==k.New&&t&&(n=sr(t,this.review_time)),this.current.last_review=this.review_time,this.elapsed_days=n,this.current.reps+=1,this._seed=`${this.review_time.getTime()}_${this.current.reps}_${this.current.difficulty*this.current.stability}`}preview(){return{[O.Again]:this.review(O.Again),[O.Hard]:this.review(O.Hard),[O.Good]:this.review(O.Good),[O.Easy]:this.review(O.Easy),[Symbol.iterator]:this.previewIterator.bind(this)}}*previewIterator(){for(let e of or)yield this.review(e)}review(e){let{state:t}=this.last,n;switch(this.checkGrade(e),t){case k.New:n=this.newState(e);break;case k.Learning:case k.Relearning:n=this.learningState(e);break;case k.Review:n=this.reviewState(e)}return n}buildLog(e){let{last_review:t,due:n}=this.last;return{rating:e,state:this.current.state,due:t||n,stability:this.current.stability,difficulty:this.current.difficulty,scheduled_days:this.current.scheduled_days,learning_steps:this.current.learning_steps,review:this.review_time}}};M.sMin,M.sMax;var lr=e=>{let t=Array.isArray(e?.learning_steps)?e.learning_steps:pn,n=Array.isArray(e?.relearning_steps)?e.relearning_steps:mn,r=e?.enable_short_term??!0,i=L(e?.w?Array.from(e.w):void 0);return{request_retention:e?.request_retention||.9,maximum_interval:e?.maximum_interval||36500,w:i,enable_fuzz:e?.enable_fuzz??!1,enable_short_term:r,learning_steps:t,relearning_steps:n}};function ur(e){return{due:e?q.time(e):new Date,stability:0,difficulty:0,scheduled_days:0,reps:0,lapses:0,learning_steps:0,state:k.New,last_review:void 0}}var dr=60,fr=class extends cr{learningSteps;learningStepsConfig;learningStepsResult;constructor(e,t,n,r,i){super(e,t,n,r,i),this.learningStepsConfig={learningSteps:r.learning_steps,relearningSteps:r.relearning_steps};let a=fn;if(this.strategies){let e=this.strategies.get(`LearningSteps`);e&&(a=e)}this.learningSteps=a}getLearningInfo(e,t){e.learning_steps=e.learning_steps||0;let n=this.learningStepsResult;return n||(n=this.learningSteps(this.learningStepsConfig,e.state,e.learning_steps),this.learningStepsResult=n),{scheduled_minutes:Math.round(Math.max(0,n[t]?.scheduledMinutes??0)*dr)/dr,next_steps:Math.max(0,n[t]?.nextStep??0)}}applyLearningSteps(e,t,n){let{scheduled_minutes:r,next_steps:i}=this.getLearningInfo(this.current,t);if(r>0&&r<1440)e.learning_steps=i,e.scheduled_days=0,e.state=n,e.due=J(this.review_time,r,!1);else if(e.state=k.Review,r>=1440)e.learning_steps=i,e.due=J(this.review_time,r,!1),e.scheduled_days=Math.floor(r/1440);else{e.learning_steps=0;let t=this.scheduler_next_interval(e,this.elapsed_days);e.scheduled_days=t,e.due=J(this.review_time,t,!0)}}newState(e){let t=this.next.get(e);if(t)return t;let n=this.next_ds(this.elapsed_days,e);this.applyLearningSteps(n,e,k.Learning);let r={card:n,log:this.buildLog(e)};return this.next.set(e,r),r}learningState(e){let t=this.next.get(e);if(t)return t;let n=this.next_ds(this.elapsed_days,e);this.applyLearningSteps(n,e,this.last.state);let r={card:n,log:this.buildLog(e)};return this.next.set(e,r),r}reviewState(e){let t=this.next.get(e);if(t)return t;let n=this.elapsed_days,r=this.model.forgettingCurve(this.current,n),i=this.next_ds(n,O.Again,r),a=this.next_ds(n,O.Hard,r),o=this.next_ds(n,O.Good,r),s=this.next_ds(n,O.Easy,r);this.next_interval(a,o,s,n),this.next_state(a,o,s),this.applyLearningSteps(i,O.Again,k.Relearning),i.lapses+=1;let c={card:i,log:this.buildLog(O.Again)},l={card:a,log:super.buildLog(O.Hard)},u={card:o,log:super.buildLog(O.Good)},d={card:s,log:super.buildLog(O.Easy)};return this.next.set(O.Again,c),this.next.set(O.Hard,l),this.next.set(O.Good,u),this.next.set(O.Easy,d),this.next.get(e)}next_ds(e,t,n){let r=this.model.step({memoryState:this.current,elapsedDays:e,rating:t,retrievability:n}),i=q.card(this.current);return i.difficulty=r.difficulty,i.stability=r.stability,i}next_interval(e,t,n,r){let{maximum_interval:i}=this.parameters,[a,o,s]=hn([this.scheduler_next_interval(e,r),this.scheduler_next_interval(t,r),this.scheduler_next_interval(n,r)],i);e.scheduled_days=a,e.due=J(this.review_time,a,!0),t.scheduled_days=o,t.due=J(this.review_time,o,!0),n.scheduled_days=s,n.due=J(this.review_time,s,!0)}scheduler_next_interval(e,t){let n=this.parameters;return ln(this.model.nextInterval(e,n.request_retention),t,{enableFuzz:n.enable_fuzz,maximumInterval:n.maximum_interval},this._seed)}next_state(e,t,n){e.state=k.Review,e.learning_steps=0,t.state=k.Review,t.learning_steps=0,n.state=k.Review,n.learning_steps=0}},pr=class extends cr{newState(e){let t=this.next.get(e);if(t)return t;this.current.scheduled_days=0;let n=this.next_ds(0,O.Again),r=this.next_ds(0,O.Hard),i=this.next_ds(0,O.Good),a=this.next_ds(0,O.Easy);return this.next_interval(n,r,i,a,0),this.next_state(n,r,i,a),this.update_next(n,r,i,a),this.next.get(e)}next_ds(e,t){let n=this.model.step({memoryState:{difficulty:this.current.difficulty,stability:this.current.stability},elapsedDays:e,rating:t}),r=q.card(this.current);return r.difficulty=n.difficulty,r.stability=n.stability,r}learningState(e){return this.reviewState(e)}reviewState(e){let t=this.next.get(e);if(t)return t;let n=this.elapsed_days,r=this.next_ds(n,O.Again),i=this.next_ds(n,O.Hard),a=this.next_ds(n,O.Good),o=this.next_ds(n,O.Easy);return this.next_interval(r,i,a,o,n),this.next_state(r,i,a,o),r.lapses+=1,this.update_next(r,i,a,o),this.next.get(e)}next_interval(e,t,n,r,i){let{maximum_interval:a}=this.parameters,[o,s,c,l]=hn([this.scheduler_next_interval(e,i),this.scheduler_next_interval(t,i),this.scheduler_next_interval(n,i),this.scheduler_next_interval(r,i)],a);e.scheduled_days=o,e.due=J(this.review_time,o,!0),t.scheduled_days=s,t.due=J(this.review_time,s,!0),n.scheduled_days=c,n.due=J(this.review_time,c,!0),r.scheduled_days=l,r.due=J(this.review_time,l,!0)}scheduler_next_interval(e,t){let n=this.parameters;return ln(this.model.nextInterval({stability:e.stability,difficulty:e.difficulty},n.request_retention),t,{enableFuzz:n.enable_fuzz,maximumInterval:n.maximum_interval},this._seed)}next_state(e,t,n,r){e.state=k.Review,e.learning_steps=0,t.state=k.Review,t.learning_steps=0,n.state=k.Review,n.learning_steps=0,r.state=k.Review,r.learning_steps=0}update_next(e,t,n,r){let i={card:e,log:this.buildLog(O.Again)},a={card:t,log:super.buildLog(O.Hard)},o={card:n,log:super.buildLog(O.Good)},s={card:r,log:super.buildLog(O.Easy)};this.next.set(O.Again,i),this.next.set(O.Hard,a),this.next.set(O.Good,o),this.next.set(O.Easy,s)}},mr=class{fsrs;constructor(e){this.fsrs=e}replay(e,t,n){return this.fsrs.next(e,t,n)}handleManualRating(e,t,n,r,i,a){if(t===void 0)throw new y(`reschedule: state is required for manual rating`);let o,s;if(t===k.New)o={rating:O.Manual,state:t,due:a??n,stability:e.stability,difficulty:e.difficulty,scheduled_days:e.scheduled_days,learning_steps:e.learning_steps,review:n},s=ur(n),s.last_review=n;else{if(a===void 0)throw new y(`reschedule: due is required for manual rating`);let c=ar(a,n,`days`);o={rating:O.Manual,state:e.state,due:e.last_review||e.due,stability:e.stability,difficulty:e.difficulty,scheduled_days:e.scheduled_days,learning_steps:e.learning_steps,review:n},s={...e,state:t,due:a,last_review:n,stability:r||e.stability,difficulty:i||e.difficulty,scheduled_days:c,reps:e.reps+1}}return{card:s,log:o}}reschedule(e,t){let n=[],r=ur(e.due);for(let e of t){let t;e.review=q.time(e.review),t=e.rating===O.Manual?this.handleManualRating(r,e.state,e.review,e.stability,e.difficulty,e.due?q.time(e.due):void 0):this.replay(r,e.review,e.rating),n.push(t),r=t.card}return n}calculateManualRecord(e,t,n,r){if(!n)return null;let{card:i}=n,a=q.card(e);return a.due.getTime()===i.due.getTime()?null:(a.scheduled_days=ar(i.due,a.due,`days`),this.handleManualRating(a,i.state,q.time(t),r?i.stability:void 0,r?i.difficulty:void 0,i.due))}},hr=class{strategyHandler=new Map;Scheduler;#e;#t;constructor(e={}){this.parameters=e}get model(){return this.#t}get parameters(){return this.#e}set parameters(e){let t=this.prepare_parameters(e);this.#e=new Proxy(t,this.params_handler_proxy()),this.rebuildModel(),this.Scheduler=t.enable_short_term?fr:pr}prepare_parameters=e=>{let t=lr(e);return t.w=F(Array.from(t.w),t.relearning_steps.length,t.enable_short_term),t};rebuildModel(){this.#t=te.create({config:{weights:this.#e.w,enableShortTerm:this.#e.enable_short_term,numRelearningSteps:this.#e.relearning_steps.length},bypass:!0})}params_handler_proxy(){let e=this;return{set:(t,n,r)=>(n===`enable_short_term`?e.Scheduler=r===!0?fr:pr:n===`w`&&(r=F(L(r),t.relearning_steps.length,t.enable_short_term)),Reflect.set(t,n,r),(n===`enable_short_term`||n===`w`)&&e.rebuildModel(),!0)}}useStrategy(e,t){return this.strategyHandler.set(e,t),this}clearStrategy(e){return e?this.strategyHandler.delete(e):this.strategyHandler.clear(),this}getScheduler(e,t){return new((this.strategyHandler.get(`Scheduler`))||this.Scheduler)(e,t,this.#t,this.#e,this.strategyHandler)}repeat(e,t){return this.getScheduler(e,t).preview()}next(e,t,n){let r=this.getScheduler(e,t),i=q.rating(n);if(i===O.Manual)throw new y(`Cannot review a manual rating`);return r.review(i)}retrievability(e,t){let n=q.card(e);t=t?q.time(t):new Date;let r=n.state===k.New?0:Math.max(ar(t,n.last_review,`days`),0);return n.state===k.New?0:this.#t.forgettingCurve(n,r)}rollback(e,t){let n=q.card(e),r=q.review_log(t),i,a,o;if(r.rating===O.Manual)throw new y(`Cannot rollback a manual rating`);switch(r.state){case k.New:i=r.due,a=void 0,o=0;break;case k.Learning:case k.Relearning:case k.Review:i=r.review,a=r.due,o=n.lapses-+(r.rating===O.Again&&r.state===k.Review)}return{...n,due:i,stability:r.stability,difficulty:r.difficulty,scheduled_days:r.scheduled_days,reps:Math.max(0,n.reps-1),lapses:Math.max(0,o),learning_steps:r.learning_steps,state:r.state,last_review:a}}forget(e,t,n=!1){let r=q.card(e);t=q.time(t);let i=r.state===k.New?0:ar(t,r.due,`days`),a={rating:O.Manual,state:r.state,due:r.due,stability:r.stability,difficulty:r.difficulty,scheduled_days:i,learning_steps:r.learning_steps,review:t};return{card:{...r,due:t,stability:0,difficulty:0,scheduled_days:0,reps:n?0:r.reps,lapses:n?0:r.lapses,learning_steps:0,state:k.New,last_review:r.last_review},log:a}}reschedule(e,t=[],n={}){let{reviewsOrderBy:r,skipManual:i=!0,now:a=new Date,update_memory_state:o=!1}=n;r&&typeof r==`function`&&t.sort(r),i&&(t=t.filter(e=>e.rating!==O.Manual));let s=new mr(this),c=s.reschedule(n.first_card||ur(),t),l=c.length,u=q.card(e);return{collections:c,reschedule_item:s.calculateManualRecord(u,a,l?c[l-1]:void 0,o)??null}}},gr=e=>new hr(e||{}),_r=4,ei=12,ti=e=>e.normalize(`NFC`).toLowerCase().replace(/[\s\p{P}\p{S}]+/gu,``),ni=e=>ti(e).replace(/[을를은는]/g,``),ri=(e,t)=>ni(e)!==``&&ni(e)===ni(t);function ii(e){let t=e.kind===`char`||e.kind===`word`,n=t?/[,;/·、，；]/:/$^/,r=e.meanings.flatMap(e=>[e,...e.replace(/\([^)]*\)|（[^）]*）/g,``).split(n)]).flatMap(e=>[ti(e),...t?[function(e){let t=ti(e.replace(/\([^)]*\)|（[^）]*）/g,``).replace(/~.*$/,``)).replace(/(하다|되다|스럽다|적이다)$/,``);return t.length>1?t:``}(e)]:[]]).filter(Boolean);return{item:e,text:ti(e.text)||e.text,reading:ti(e.reading),meanings:[...new Set(r)]}}function ai(e,t,n){return e.text===t.text||e.meanings.some(e=>t.meanings.includes(e))||e.item.kind===`sentence`&&ri(e.item.meanings[0]??``,t.item.meanings[0]??``)||n===`listening`&&e.reading!==``&&e.reading===t.reading}function oi(e,t){for(let n=e.length-1;n>0;n--){let r=Math.min(n,Math.floor(t()*(n+1)));[e[n],e[r]]=[e[r],e[n]]}return e}function si(e,t){let n=new Map,r=new Map,i=e=>`${e.lang}:${e.kind}:${e.idiom?`idiom`:``}`;for(let t of e){let e=ii(t);n.set(t.id,e);let a=r.get(i(t));a||r.set(i(t),a=new Map);let o=a.get(t.level);o?o.push(e):a.set(t.level,[e])}return(e,a)=>{let o=n.get(e.id),s=r.get(i(e)),c=[...s.keys()].sort((t,n)=>Math.abs(t-e.level)-Math.abs(n-e.level)||t-n),l=[o];for(let e of c){if(l.length>=_r)break;let n=oi([...s.get(e)],t),r=e=>Math.abs(e.text.length-o.text.length),i=0;for(;i<n.length&&l.length<_r;){let e=[];for(;i<n.length&&e.length<ei;i++)ai(o,n[i],a)||e.push(n[i]);e.sort((e,t)=>r(e)-r(t));for(let t of e){if(l.length>=_r)break;l.some(e=>ai(e,t,a))||l.push(t)}}}return oi(l.map(e=>e.item),t)}}var ci={reading:{fast:[2500,150],slow:[15e3,1e3]},listening:{fast:[3500,300],slow:[2e4,1500]},writing:{fast:[2e3,3e3],slow:[2e4,15e3]},speaking:{fast:[3e3,400],slow:[2e4,1500]}},li=3e5;function ui(e,t,n){if(!e.correct)return O.Again;let r=Number.isFinite(e.score)?e.score:1;if(r<.7)return O.Hard;let i=e.durationMs;if(!(i>0)||i>li)return O.Good;let{fast:a,slow:o}=ci[e.skill];if(i>o[0]+o[1]*t)return O.Hard;let s=n&&(e.skill===`reading`||e.skill===`listening`);return r>=.95&&!s&&i<=a[0]+a[1]*t?O.Easy:O.Good}var di=1e4;function fi(e,t){return Array.from({length:Math.ceil(e.length/t)},(n,r)=>e.slice(r*t,(r+1)*t))}function pi(e,t){let n=e.slice(0,t).reduce((e,t)=>e+t.total,0)+1;return`${n}–${n+e[t].total-1}`}var mi=e=>({errorRate:0,recentMistake:0,recentlyLearned:0,sinceCorrect:0,due:0,...e}),hi=[{mode:`recommended`,label:`균형 학습`,description:`잊을 때쯤 복습하고 새 항목을 알맞게 섞습니다.`,weights:mi({due:1}),newShare:.4},{mode:`mistakes`,label:`오답 집중`,description:`자주 틀렸거나 최근에 틀린 항목을 더 많이 냅니다.`,weights:mi({errorRate:1,recentMistake:.8}),newShare:.1},{mode:`recent`,label:`최근 학습 복습`,description:`최근에 배운 항목을 집중해서 다집니다.`,weights:mi({recentlyLearned:1}),newShare:.1},{mode:`even`,label:`전체 균등 학습`,description:`배운 항목을 오래 안 나온 것부터 빠짐없이 돕니다.`,weights:mi({sinceCorrect:1}),newShare:.2},{mode:`custom`,label:`직접 설정`,description:`무엇을 더 자주 낼지 직접 정합니다.`,weights:{errorRate:.5,recentMistake:.5,recentlyLearned:.3,sinceCorrect:.3,due:.5},newShare:.3}],gi={default:20,min:5,max:100},_i=e=>typeof e==`object`&&!!e,ea=(e,t,n,r)=>Number.isFinite(e)?Math.min(r,Math.max(n,e)):t;function ta(e){let t=_i(e)?e:{},n=hi.find(e=>e.mode===t.mode)??hi[0],r=n.mode===`custom`,i=r&&_i(t.weights)?t.weights:{},a=(e,t)=>ea(e,t,0,1);return{mode:n.mode,weights:{errorRate:a(i.errorRate,n.weights.errorRate),recentMistake:a(i.recentMistake,n.weights.recentMistake),recentlyLearned:a(i.recentlyLearned,n.weights.recentlyLearned),sinceCorrect:a(i.sinceCorrect,n.weights.sinceCorrect),due:a(i.due,n.weights.due)},newShare:r?a(t.newShare,n.newShare):n.newShare,unitSize:t.unitSize===1e4?di:Math.round(ea(t.unitSize,gi.default,gi.min,gi.max)),unit:Number.isFinite(t.unit)&&t.unit>=0?Math.floor(t.unit):null}}var na=864e5,ra=3,ia=7,aa=2;function oa(e,t,n){let r=(e,t)=>2**(-Math.max(0,n-e)/na/t);return{errorRate:e.wrong/(e.attempts+aa),recentMistake:e.lastWrongAt===null?0:r(e.lastWrongAt,ra),recentlyLearned:e.firstAt===null?0:r(e.firstAt,ra),sinceCorrect:e.lastCorrectAt===null?1:1-r(e.lastCorrectAt,ia),due:t<0?0:.5+.5*Math.min(1,t)}}function sa(e,t){return e.errorRate*t.errorRate+e.recentMistake*t.recentMistake+e.recentlyLearned*t.recentlyLearned+e.sinceCorrect*t.sinceCorrect+e.due*t.due}var ca=.5,la=e=>e>ca?`conversation`:`hsk`,ua={hsk:{ratio:.2,count:1},conversation:{ratio:.35,count:1}},da={hsk:{ratio:4,count:4,need:2,stage:1,level:.5,order:.25},conversation:{ratio:.3,count:.02,need:10,stage:4,level:.1,order:.1}},fa=1,pa=e=>e.total?e.unknown/e.total:0;function ma(e,t,n){let r=da[n],i=(e,t)=>t>0?e/t:0;return r.need*((e.need??fa)-1)/2-r.ratio*pa(e)-r.count*e.unknown-r.stage*i(e.stage,t.stage)-r.level*i(e.level,t.level)-r.order*i(e.order,t.order)}var ha=`language-learning:engine`,ga=1,_a=2,eo=[`reading`,`listening`,`writing`,`speaking`],to=`${ha}:broken`;function no(){let e=()=>({attempts:0,correct:0});return{position:{hsk:null,stage:null},goal:null,plan:null,unitAt:null,cleared:{hsk:[],stage:[]},dataKey:``,recent:[],today:{date:``,count:0},stats:{reading:e(),listening:e(),writing:e(),speaking:e()},cards:new Map,logs:new Map}}var Y=e=>typeof e==`object`&&!!e&&!Array.isArray(e),X=e=>Number.isSafeInteger(e)&&e>=0,ro=e=>Array.isArray(e)?e.filter(e=>X(e)):[],io=[`startHsk`,`targetHsk`,`conversationShare`,`idiomShare`],ao=864e13;function oo(e){return[e.due,e.stability,e.difficulty,e.scheduledDays,e.reps,e.lapses,e.learningSteps,e.state,e.lastReview]}function so(e){if(!Array.isArray(e)||e.length!==9||!e.every(e=>Number.isFinite(e)&&e>=0))return null;let[t,n,r,i,a,o,s,c,l]=e;return t>ao||l>ao||n<=0||r<1||r>10||![1,2,3].includes(c)||![a,o,s].every(X)?null:{due:t,stability:n,difficulty:r,scheduledDays:i,reps:a,lapses:o,learningSteps:s,state:c,lastReview:l}}function co(e){let t=eo.flatMap(t=>e[t]??[]),n=t.reduce((e,t)=>e+t.reps,0),r=t.filter(e=>e.reps>0&&(e.state===2||e.learningSteps>0)).map(e=>e.lastReview);return{attempts:n,wrong:Math.min(n,t.reduce((e,t)=>e+t.lapses,0)),firstAt:t.every(e=>e.reps<=1)?Math.min(...t.map(e=>e.lastReview)):null,lastWrongAt:null,lastCorrectAt:r.length?Math.max(...r):null}}var lo=e=>[e.attempts,e.wrong,e.firstAt,e.lastWrongAt,e.lastCorrectAt];function uo(e){if(!Array.isArray(e)||e.length!==5)return null;let[t,n,...r]=e;if(!X(t)||!X(n)||n>t||!r.every(e=>e===null||Number.isFinite(e)&&e>=0&&e<=ao))return null;let[i,a,o]=r;return{attempts:t,wrong:n,firstAt:i,lastWrongAt:a,lastCorrectAt:o}}function fo(e){let t={};for(let[n,r]of e.cards){let e={};for(let t of eo){let n=r[t];n&&(e[t]=oo(n))}t[n]=e}return JSON.stringify({version:ga,goal:e.goal??void 0,plan:e.plan??void 0,stepAt:e.unitAt??void 0,steps:_a,cleared:e.cleared,position:e.position,dataKey:e.dataKey,recent:e.recent.map(Number),today:e.today,stats:e.stats,cards:t,logs:Object.fromEntries([...e.logs].map(([e,t])=>[e,lo(t)]))})}function po(e){let t=no(),n;if(!e)return t;try{n=JSON.parse(e)}catch{return t}if(!Y(n)||n.version!==ga)return t;if(Y(n.goal)){t.goal={};for(let e of io)Number.isFinite(n.goal[e])&&(t.goal[e]=n.goal[e]);Array.isArray(n.goal.topics)&&(t.goal.topics=n.goal.topics.filter(e=>typeof e==`string`))}t.plan=n.plan??null;let r=n.stepAt;if(Y(r)&&X(r.hsk)&&X(r.size)&&X(r.index)&&(t.unitAt={hsk:r.hsk,size:r.size,index:r.index}),Y(n.cleared)&&(t.cleared={hsk:ro(n.cleared.hsk),stage:ro(n.cleared.stage)}),Y(n.position)){let{hsk:e,stage:r}=n.position;Y(e)&&X(e.level)&&X(e.size)&&X(e.from)&&X(e.unit)&&(t.position.hsk={level:e.level,size:e.size,from:e.from,unit:e.unit,held:e.held===!0}),t.position.hsk&&n.steps!==_a&&(t.position.hsk.size=0),Y(r)&&X(r.level)&&(t.position.stage={level:r.level,held:r.held===!0})}typeof n.dataKey==`string`&&(t.dataKey=n.dataKey),Array.isArray(n.recent)&&(t.recent=n.recent.slice(-30).map(e=>e===1)),Y(n.today)&&typeof n.today.date==`string`&&X(n.today.count)&&(t.today={date:n.today.date,count:n.today.count});for(let e of eo){let r=Y(n.stats)?n.stats[e]:null;Y(r)&&X(r.attempts)&&X(r.correct)&&r.correct<=r.attempts&&(t.stats[e]={attempts:r.attempts,correct:r.correct})}if(Y(n.cards))for(let[e,r]of Object.entries(n.cards)){if(!Y(r))continue;let i={};for(let e of eo){let t=so(r[e]);t&&(i[e]=t)}Object.keys(i).length&&(t.cards.set(e,i),t.logs.set(e,uo(Y(n.logs)?n.logs[e]:null)??co(i)))}return t}function mo(e){try{let t=JSON.parse(e);return Y(t)&&t.version===ga}catch{return!1}}function ho(e){let t=t=>{try{let n=e??globalThis.localStorage;return n?t(n):null}catch{return null}};return{load:()=>{let e=t(e=>e.getItem(ha));return e&&!mo(e)&&t(t=>t.setItem(to,e)),po(e)},save:e=>t(t=>(t.setItem(`language-learning:engine`,fo(e)),!0))??!1,clear:()=>void t(e=>e.removeItem(ha))}}var go=[{min:.9,rate:.4,inFlight:20},{min:.8,rate:.3,inFlight:12},{min:.65,rate:.15,inFlight:6},{min:0,rate:.05,inFlight:3}],_o=.8,es=10,ts=50,ns=.3,rs=.1,is=`no-listening`,as=.8,os=.75,ss=3,cs=.9,ls=.75,us=864e5,ds=.5,fs=432e5,ps=8,ms=24,hs=2,gs=2,_s=3e5,ec=6e5,tc=3,nc=36e5,rc=e=>e.kind===`sentence`||e.kind===`dialogue`,ic=gr({enable_fuzz:!1,maximum_interval:365}),ac=e=>!!e&&e.reps>0,oc=e=>({due:e+_s,stability:.1,difficulty:5,scheduledDays:0,reps:0,lapses:0,learningSteps:0,state:k.Learning,lastReview:e});function sc(e,t,n){if(e?.state===k.Review&&n!==O.Again&&t<e.due&&t-e.lastReview<e.scheduledDays*us*ds)return{...e,reps:e.reps+1,lastReview:t};let r=e&&ac(e)?{due:new Date(e.due),stability:e.stability,difficulty:e.difficulty,scheduled_days:e.scheduledDays,reps:e.reps,lapses:e.lapses,learning_steps:e.learningSteps,state:e.state,last_review:new Date(e.lastReview)}:ur(new Date(t)),i=ic.next(r,new Date(t),n).card;return{due:i.due.getTime(),stability:i.stability,difficulty:i.difficulty,scheduledDays:i.scheduled_days,reps:i.reps,lapses:i.lapses,learningSteps:i.learning_steps,state:i.state,lastReview:t}}function cc(e){let t=new Date(e);return`${t.getFullYear()}-${t.getMonth()+1}-${t.getDate()}`}var lc=e=>e.state===k.Review||e.state===k.Learning&&e.learningSteps>0,uc=e=>e.state!==k.Review,dc=e=>uc(e)&&ac(e)&&e.learningSteps===0,fc=e=>uc(e)||e.lapses>0&&e.difficulty>=6,pc=e=>e?.state===k.Review&&e.stability>=ss,mc=e=>!!e&&eo.some(t=>pc(e[t])),hc=(e={})=>Object.fromEntries(eo.filter(t=>e[t]).map(t=>[t,pc(e[t])])),gc=(e,t)=>e.flatMap(e=>{let n=t.logs.get(e.id);return n?[{itemId:e.id,...n,known:mc(t.cards.get(e.id)),skills:hc(t.cards.get(e.id))}]:[]});function _c(e){let t=eo.filter(t=>e?.includes(t));return t.length?t:[...eo]}function el(e,t){let n=new Map;for(let r of e){let e=r[t];if(e===void 0||!Number.isFinite(e))continue;let i=n.get(e);i?i.push(r):n.set(e,[r])}return new Map([...n].sort(([e],[t])=>e-t))}function tl(e,t,n,r=t){let i=(e,t,n,r)=>Math.min(r,Math.max(n,Number.isFinite(e)?e:t)),a=Array.isArray(e?.topics)?[...new Set(e.topics)].filter(e=>n.has(e)):[],o=i(Math.round(e?.startHsk??NaN),1,1,t);return{startHsk:o,targetHsk:i(Math.round(e?.targetHsk??NaN),r,o,t),conversationShare:i(e?.conversationShare,ns,0,1),...a.length&&{topics:a},...Number.isFinite(e?.idiomShare)&&{idiomShare:Math.min(1,Math.max(0,e.idiomShare))}}}function nl(e){let t=0x811c9dc5;for(let{id:n,hsk:r,stage:i}of e)for(let e of`${n}|${r}|${i};`)t=Math.imul(t^e.codePointAt(0),16777619);return(t>>>0).toString(36)}function rl(e){let t=e.now??(()=>Date.now()),n=e.random??(()=>Math.random()),r=new Map;for(let t of e.items)r.has(t.id)||r.set(t.id,t);let i=[...r.values()].sort((e,t)=>e.order-t.order||(e.id<t.id?-1:1)),a={hsk:el(i.filter(e=>!rc(e)),`hsk`),stage:el(i,`stage`)},o=e.maxHsk!==void 0&&e.maxHsk>=1&&Number.isFinite(e.maxHsk)?Math.floor(e.maxHsk):[...a.hsk.keys()].at(-1)??1,s=nl(i),c=new Map(i.filter(rc).map(e=>[e.id,[...new Set(e.words)].flatMap(e=>r.get(e)??[]).filter(e=>!rc(e))])),l=e=>e.reduce((e,t)=>Math.max(e,t),0),u={stage:l([...a.stage.keys()]),level:l(i.map(e=>e.level)),order:l(i.map(e=>e.order))},d=new Set(i.filter(e=>e.tags.includes(is)).map(e=>e.id)),f=si(i,n),p=ho(e.storage),m=()=>e.shuffle?oi([...i],n):i,h=m(),g=t=>e.shuffle?Math.floor(t/nc):t,_=_c(e.skills),v=p.load(),y=!1,b=()=>{y=!p.save(v)},x=i.filter(e=>rc(e)&&e.stage!==void 0),S=new Set(x.flatMap(e=>e.topic??[])),C=tl(v.goal,o,S,e.defaultTargetHsk),w=e=>!C.topics||e.topic!==void 0&&C.topics.includes(e.topic),T=E();function E(){return C.topics?new Set(x.filter(w).flatMap(e=>c.get(e.id).map(e=>e.id))):new Set}let D=ta(v.plan),O=null,k=0,A=new Map,j=[],M=0,N=new Map,P=new Map,F=new Map;function I(e){let t=[...a[e].keys()];return e===`stage`?t:t.filter(e=>e>=C.startHsk&&e<=C.targetHsk)}function L(e){let t=I(e),n=v.position[e]?.level;return n===void 0?t.find(t=>!v.cleared[e].includes(t))??t.at(-1)??(e===`hsk`?C.startHsk:1):t.find(e=>e>=n)??t.at(-1)??n}let R=e=>{let t=(e,t)=>e.filter(e=>e!==t),n=t(e,`writing`),r=t(e,`listening`),i=t(n,`listening`);return t=>d.has(t.id)?rc(t)?i:r:rc(t)?n:e},z=e=>v.cards.has(e.id),ee=e=>(c.get(e.id)??[]).filter(e=>!z(e)),B=e=>({total:e.length,learned:e.filter(z).length,known:e.filter(e=>mc(v.cards.get(e.id))).length});function te(){let{recent:e}=v;return e.length<es?_o:e.filter(Boolean).length/e.length}function V(e){let t=R(_),n=e.filter(e=>t(e).length>0);return n.filter(e=>mc(v.cards.get(e.id))).length>=n.length*as}function ne(e){let t=R(_),n=e.filter(e=>t(e).length>0);if(!n.every(z))return!1;let r=n.map(e=>v.logs.get(e.id)).filter(e=>e!==void 0&&(e.lastCorrectAt!==null||e.lastWrongAt!==null));return r.filter(e=>e.lastCorrectAt!==null&&e.lastCorrectAt>=(e.lastWrongAt??0)).length>=r.length*ls}function re(){if(!(te()<os))for(let e of[`hsk`,`stage`]){let t=v.position[e];if(!t||t.held||e===`hsk`&&D.unit!==null)continue;let n=L(e),r=I(e).find(e=>e>n),i=a[e].get(n)??[];e===`hsk`&&(i=fi(i,D.unitSize).slice(v.position.hsk.from).flat()),r!==void 0&&V(i)&&(e===`hsk`?v.position.hsk={level:r,size:D.unitSize,from:0,unit:0,held:!1}:v.position.stage={level:r,held:!1})}}function H(e){let t=te()>=os,n=R(_);for(let r of[`hsk`,`stage`])for(let i of I(r)){if(v.cleared[r].includes(i))continue;let o=r===`hsk`&&D.unit!==null;if((!t||o)&&!e?.[r].includes(i))break;let s=a[r].get(i).filter(e=>n(e).length>0);if(s.filter(e=>mc(v.cards.get(e.id))).length<s.length*as)break;v.cleared[r].push(i)}re()}function ie(){let e=L(`hsk`);if(O?.hsk!==e||O.size!==D.unitSize){let t=fi(I(`hsk`).includes(e)?a.hsk.get(e):[],D.unitSize),n=new Map(t.flatMap((e,t)=>e.map(e=>[e.id,t])));O={hsk:e,size:D.unitSize,units:t,indexOf:n}}return O}function ae(){let{hsk:e,size:t,units:n}=ie(),r=v.position.hsk,i=e=>e+Math.floor(n.slice(e).flat().filter(z).length/t),a=0;return r?r.level===e&&(a=r.size===t||r.held?r.unit:i(r.from)):v.unitAt?v.unitAt.hsk===e&&(a=v.unitAt.size===t?v.unitAt.index:i(0)):a=i(0),Math.max(0,Math.min(D.unit??a,n.length-1))}function U(){if(D.unit!==null)return;let{hsk:e,size:t,units:n}=ie(),r=v.position.hsk;if(r?.held)return;let i=ae();for(;i<n.length-1&&ne(n[i]);)i++;r?v.position.hsk={...r,level:e,size:t,unit:i,from:r.level===e?r.from:0}:v.unitAt={hsk:e,size:t,index:i}}if(v.dataKey!==s){v.dataKey=s;let e=v.cleared;v.cleared={hsk:[],stage:[]},v.unitAt=null,H(e)}U();function oe(r,i,a={}){let o=t(),s=te(),l=go.find(e=>s>=e.min),d=R(r),f=[`hsk`,`stage`].filter(e=>e===`hsk`?C.conversationShare<1:C.conversationShare>0).map(e=>{let t=I(e),n=L(e),r=v.position[e],i=r?.held?void 0:t[t.indexOf(n)+1];return{track:e,min:(r?n:t[0])??1/0,current:a.anyLevel?t.at(-1)??-1/0:n,upcoming:s>=cs?i:void 0,fresh:null,leftover:null,preview:null}}),{units:p,indexOf:m}=ie(),_=ae(),y=D.unit!==null,b=v.position.hsk?.level===L(`hsk`)?v.position.hsk.from:0,x=_>=p.length-1,S=!!a.cooldown&&N.size>0,E=0,O=0,k=null,A=-1/0,j=null,M=1/0,P=null,F=1/0,z=null,B=null,V=0,ne=C.conversationShare>0,re=[],H=null,U=null,oe=a.blockNewTexts||a.blockTexts,W=(e,t)=>!i.includes(e.id)&&!(S&&(N.get(`${t}|${e.id}`)??0)>o);for(let t of h){let n=v.cards.get(t.id),r=rc(t),i=r&&a.blockTexts,s=d(t),c=!1;for(let l=0;l<s.length;l++){let u=s[l],d=n?.[u],p=!i&&W(t,u);if(!d){if(c)continue;if(c=!0,l===0&&r){ne&&t.stage!==void 0&&W(t,u)&&re.push({item:t,skill:u});continue}if(!p)continue;if(l===0){t.idiom&&t.hsk===void 0&&t.idiom.level<(U?.item.idiom.level??1/0)&&(U={item:t,skill:u}),ne&&T.has(t.id)&&(H??={item:t,skill:u});for(let e of f){let n=t[e.track];if(!(n===void 0||n<e.min)){if(e.track===`hsk`&&!a.anyLevel){let r=m.get(t.id);r===_?e.fresh??={item:t,skill:u}:y||(n<e.current||r!==void 0&&r<_&&r>=b?e.leftover??={item:t,skill:u}:x&&n===e.upcoming&&(e.preview??={item:t,skill:u}))}else n<=e.current?e.fresh??={item:t,skill:u}:n===e.upcoming&&(e.preview??={item:t,skill:u})}}}else lc(n[s[l-1]])&&(V++,r?B??={item:t,skill:u}:z??={item:t,skill:u});continue}let h=d.due<=o;if(h&&E++,uc(d)&&O++,!p)continue;if(h){let n=Math.max(d.due-d.lastReview,6e4),r=Math.min((o-d.due)/n,1e8),i=(uc(d)?1e9:0)+(e.shuffle?Math.floor(r):r);i>A&&([k,A]=[{item:t,skill:u},i])}let v=!uc(d)&&!h&&o-d.lastReview<fs?(2**53-1)/2+d.lastReview:d.due;g(v)<M&&([j,M]=[{item:t,skill:u},g(v)]),fc(d)&&g(d.lastReview)<F&&([P,F]=[{item:t,skill:u},g(d.lastReview)])}}let se=t=>{let n=la(C.conversationShare),r=re;if(v.position.stage){let e=L(`stage`),t=r.filter(t=>t.item.stage===e);r=t.length?t:r.filter(t=>t.item.stage>e)}let i=r.filter(e=>w(e.item)),a=(i.length?i:r).map(t=>{let{item:r}=t,i=ee(r),a={total:c.get(r.id).length,unknown:i.length,need:r.need,stage:r.stage,level:r.level,order:r.order};return{pick:t,unlearned:i,open:function(e,t){let n=ua[t];return e.unknown<=n.count||pa(e)<=n.ratio}(a,n)||!i.some(e=>d(e).length>0),score:ma(a,e.shuffle?{...u,order:0}:u,n)}}).sort((e,t)=>t.score-e.score),o=e=>{for(let t of e){let e=d(t)[0];if(e&&W(t,e))return{item:t,skill:e}}return null};if(n===`conversation`){for(let{pick:e,unlearned:t,open:n}of a){let r=n?oe?null:e:o(t);if(r)return r}return H??t.fresh??t.preview}let s=oe?void 0:a.find(e=>e.open);if(s)return s.pick;if(H??t.fresh)return H??t.fresh;for(let{unlearned:e,open:t}of a){let n=t?null:o(e);if(n)return n}return t.preview},G=(a.only===`review`?[]:f).map(e=>e.track===`stage`&&(re.length||H)?se(e):e.fresh??e.leftover??e.preview).filter(e=>e!==null),ce=C.idiomShare??rs,le=()=>U&&C.conversationShare<1&&ce>0&&n()<ce?U:G.length===2?G[+(n()<C.conversationShare)]:G[0]??null,ue=()=>z&&B?n()<.5?B:z:z??B;if(a.only===`new`)return le();if((G.length||V)&&O<l.inFlight){let e=l.rate*Math.max(0,1-E/ts);if(!k||n()<e)return V&&(!G.length||n()<Math.min(.9,.5+V*.04))?ue():le()}return k||(P&&n()<.5?P:j??le()??ue())}function W(e,r,i,a){let o=t(),s=R(e),c=!!i.cooldown&&N.size>0,l=D.weights.errorRate+D.weights.recentMistake>0,u=[],d=0,f=null;for(let e of h){let t=v.cards.get(e.id);if(!t||r.includes(e.id)||i.blockTexts&&rc(e))continue;let n=A.get(e.id)??0;if(a&&n&&k+1-n<=ps)continue;let p=null,m=1/0,h=0,_=-1,y=!0;for(let n of s(e)){let r=t[n];r&&(h=Math.max(h,r.lastReview),r.due<=o&&(_=Math.max(_,(o-r.due)/Math.max(r.due-r.lastReview,6e4))));let i=r!==void 0||y;if(y=r!==void 0&&y&&lc(r),!i||c&&(N.get(`${n}|${e.id}`)??0)>o)continue;let a=r?l&&dc(r)?r.lastReview-o-1:r.lastReview:0;a<m&&([p,m]=[n,a])}if(!p)continue;let b={item:e,skill:p};if(a){let t=sa(oa(v.logs.get(e.id),_,o),D.weights),r=n?Math.min(1,(k+1-n)/ms):1,i=t**hs*r;if(i<=0)continue;u.push({pick:b,chance:i}),d+=i}else(!f||g(h)<f.at||g(h)===f.at&&n<f.shown)&&(f={pick:b,at:g(h),shown:n})}if(!a)return f?.pick??null;let p=n()*d;return(u.find(e=>(p-=e.chance)<0)??u.at(-1))?.pick??null}function se(e){let t=n()<D.newShare,r=D.mode!==`even`&&Object.values(D.weights).some(e=>e>0);for(let[n,i,a]of e){let e=(t?oe(n,i,{...a,only:`new`}):null)??W(n,i,a,r)??(r?oe(n,i,{...a,only:`review`}):null)??(r?W(n,i,a,!1):null);if(e)return e}return null}let G=null;function ce(e,n){let r=t(),a=R(n),o=i.filter(t=>e.has(t.id)&&a(t).length>0);if(n.includes(`writing`)){let t=i.filter(t=>e.has(t.id)).flatMap(e=>c.get(e.id)??[]),r=R([`writing`]);o=[...new Set([...o,...t.filter(t=>r(t).length>0&&(n.length===1||!e.has(t.id)))])]}let s=e=>a(e).some(t=>(v.cards.get(e.id)?.[t]?.due??1/0)<=r),l=o.map(e=>({item:e,shown:A.get(e.id)??0,due:+!s(e)})).sort((e,t)=>e.shown-t.shown||e.due-t.due||e.item.order-t.item.order);for(let e of[!0,!1])for(let{item:t}of l){let n=v.cards.get(t.id),i=null,o=1/0,s=!0;for(let c of a(t)){let a=n?.[c],l=a!==void 0||s;if(s=a!==void 0&&s&&lc(a),!l||e&&(N.get(`${c}|${t.id}`)??0)>r)continue;let u=a?.lastReview??0;u<o&&([i,o]=[c,u])}if(i)return{item:t,skill:i}}return null}let le=()=>({...D,weights:{...D.weights}});function ue(e){let n=r.get(e.itemId),{skill:i}=e;if(!n||!eo.includes(i))return!1;let a=t();if(e.skipped){N.set(`${i}|${n.id}`,a+ec);let e=(F.get(i)??0)+1;return F.set(i,e%tc),e>=tc&&P.set(i,a+ec),!1}F.delete(i);let o=v.cards.get(n.id)??{},s=o[i],c=e.answeredAt>0?Math.min(e.answeredAt,a):a,l=Math.max(c,s?.lastReview??0);o[i]=sc(s,l,ui(e,[...n.text].length,!ac(s)));let u=v.logs.get(n.id);v.logs.set(n.id,{attempts:(u?.attempts??0)+1,wrong:(u?.wrong??0)+ +!e.correct,firstAt:u?u.firstAt:l,lastWrongAt:e.correct?u?.lastWrongAt??null:l,lastCorrectAt:e.correct?l:u?.lastCorrectAt??null}),v.cards.set(n.id,o);for(let e of ee(n))v.cards.set(e.id,{reading:oc(l)}),v.logs.set(e.id,{attempts:0,wrong:0,firstAt:l,lastWrongAt:null,lastCorrectAt:null});ac(s)&&(v.recent=[...v.recent,e.correct].slice(-30)),v.stats[i].attempts++,e.correct&&v.stats[i].correct++;let d=cc(a);return v.today.date!==d&&(v.today={date:d,count:0}),cc(c)===d&&v.today.count++,!0}function de(e){let t=!1;for(let n of e)ue(n)&&(t=!0);t&&(H(),U(),b())}return{next:function(){if(!i.length)return null;let e=t(),n=_.filter(t=>(P.get(t)??0)<=e),r=n.length?n:_,a=j.slice(-1),o=[[r,j,{cooldown:!0,blockNewTexts:M>0}],[r,a,{cooldown:!0}],[_,a,{}],[_,[],{}],[_,[],{anyLevel:!0}]];M>=gs&&o.unshift([r,j,{cooldown:!0,blockTexts:!0}]);let s=G?ce(G,r)??ce(G,_):D.mode===`recommended`?null:se(o);if(!G)for(let e of o)s??=oe(...e);if(!s)return null;let{item:c,skill:l}=s;j=[...j,c.id].slice(-3),M=rc(c)?M+1:0;let u={id:`${e.toString(36)}-${++k}`,skill:l,item:c};A.set(c.id,k),(l===`reading`||l===`listening`)&&(u.choices=f(c,l));let d=ee(c);return d.length&&(u.newWords=d),u},submit:e=>de([e]),submitAll:de,progress(){let e=t(),n=R(_),r=e=>{let t=I(e).flatMap(t=>a[e].get(t));return e===`hsk`||!C.topics?B(t):B(t.filter(e=>rc(e)?w(e):T.has(e.id)))},{hsk:o,units:s}=ie(),c=0,l=0;for(let t of i){let r=v.cards.get(t.id);if(r){c++;for(let i of n(t))(r[i]?.due??1/0)<=e&&l++}}let u=e=>{let{attempts:t,correct:n}=v.stats[e];return{attempts:t,accuracy:t?n/t:0}};return{goal:{...C,...C.topics&&{topics:[...C.topics]}},plan:le(),units:s.map((e,t)=>({hsk:o,index:t,itemIds:e.map(e=>e.id),...B(e)})),currentUnit:ae(),tracks:{hsk:r(`hsk`),conversation:r(`stage`)},currentStage:L(`stage`),manual:{hsk:v.position.hsk&&{held:v.position.hsk.held},stage:v.position.stage&&{held:v.position.stage.held}},currentLevel:L(`hsk`),learned:c,due:l,...y&&{saveFailed:y},todayCount:v.today.date===cc(e)?v.today.count:0,bySkill:{writing:u(`writing`),reading:u(`reading`),listening:u(`listening`),speaking:u(`speaking`)}}},setSkills(e){_=_c(e),h=m(),U()},setRange(e){G=e?new Set(e):null,A=new Map},setPlan(e){D=ta(e),D.unit!==null&&(D.unit=Math.max(0,Math.min(D.unit,ie().units.length-1))),v.plan=le();let t=v.position.hsk;t&&t.size!==D.unitSize&&(v.position.hsk={level:t.level,size:0,from:0,unit:0,held:!1}),H(),U(),b()},steps(){let e=e=>[...a[e]].filter(([t])=>e===`stage`||t<=o).map(([t,n])=>({level:t,...B(n),units:e===`hsk`?fi(n,D.unitSize).map(B):[]}));return{hsk:e(`hsk`),stage:e(`stage`)}},moveTo(e,t,n){let r=a[e].get(t);if(!(!r||e===`hsk`&&t>o)){if(e===`stage`)v.position.stage={level:t,held:V(r)};else{(t<C.startHsk||t>C.targetHsk)&&(C={...C,startHsk:Math.min(C.startHsk,t),targetHsk:Math.max(C.targetHsk,t)},v.goal=C),D.unit!==null&&(D.unit=null,v.plan=le());let e=fi(r,D.unitSize),i=D.unitSize;if(n===void 0){let n=V(r),a=e.findIndex(e=>!ne(e));v.position.hsk={level:t,size:i,from:0,unit:n?0:a<0?e.length-1:a,held:n}}else{let r=Math.max(0,Math.min(Math.floor(n),e.length-1));v.position.hsk={level:t,size:i,from:r,unit:r,held:ne(e[r])}}}O=null,j=[],M=0,b()}},moveAuto(e){v.position[e]=null,O=null,H(),U(),b()},stats:()=>gc(i,v),setGoal(t){C=tl(t,o,S,e.defaultTargetHsk),T=E(),v.goal=C;let n=v.position.hsk?.level;n!==void 0&&(n<C.startHsk||n>C.targetHsk)&&(v.position.hsk=null),H(),O=null,U(),b()},reset(){v={...no(),goal:v.goal,plan:v.plan,dataKey:s},p.clear(),(v.goal||v.plan)&&b(),j=[],M=0,A=new Map,N=new Map,P=new Map,F=new Map}}}var il=`2026-12-22`,al={ibt:`https://www.hsk.or.kr/?c1=100&c2=002&c3=002&c4=006`,pbt:`https://www.hsk.or.kr/?c1=100&c2=001&c3=002&c4=009`,cti:`https://www.chinesetest.cn/news/51619013`},ol=`한국사무국 일정에만 있고 CTI 공통 일정표에는 없는 날짜예요.`,sl=[[`2027-01-09`,`2026-11-25`,[`2026-12-13`,`2027-02-19`],[`2026-12-30`,`2027-01-25`]],[`2027-02-21`,`2027-01-07`,[`2027-01-25`,`2027-03-22`],[`2027-02-11`,`2027-03-08`],ol],[`2027-03-14`,`2027-01-28`,[`2027-02-15`,`2027-04-16`],[`2027-03-04`,`2027-03-29`]],[`2027-04-10`,`2027-02-24`,[`2027-03-14`,`2027-05-17`],[`2027-03-31`,`2027-04-26`]],[`2027-05-16`,`2027-04-01`,[`2027-04-19`,`2027-06-16`],[`2027-05-06`,`2027-05-31`]],[`2027-06-26`,`2027-05-12`,[`2027-05-30`,`2027-07-26`],[`2027-06-16`,`2027-07-12`]],[`2027-07-18`,`2027-06-03`,[`2027-06-21`,`2027-08-18`],[`2027-07-08`,`2027-08-02`]],[`2027-08-21`,`2027-07-07`,[`2027-07-25`,`2027-09-21`],[`2027-08-11`,`2027-09-06`]],[`2027-09-26`,`2027-08-12`,[`2027-08-30`,`2027-11-02`],[`2027-09-16`,`2027-10-18`],`${ol} CTI 일정표의 9월 시험은 9월 12일이에요.`],[`2027-10-16`,`2027-09-01`,[`2027-09-19`,`2027-11-16`],[`2027-10-06`,`2027-11-01`]],[`2027-11-07`,`2027-09-23`,[`2027-10-11`,`2027-12-07`],[`2027-10-28`,`2027-11-22`]],[`2027-12-11`,`2027-10-27`,[`2027-11-14`,`2028-01-14`],[`2027-12-01`,`2027-12-27`]]],cl={version:`3.0`,organizer:`HSK한국사무국`,checkedAt:il},ll=[[`2027-05-23`,`2027-04-05`,`2027-05-09`,`2027-06-23`],[`2027-11-20`,`2027-10-03`,`2027-11-06`,`2027-12-20`]].map(([e,t,n,r])=>({...cl,id:`${e}-ibt-7-9`,testDate:e,mode:`ibt`,levels:[7,8,9],registrationStart:t,registrationEnd:n,resultDate:r,source:al.ibt})),ul=sl.flatMap(([e,t,n,r,i])=>[[`pbt`,n],[`ibt`,r]].map(([n,[r,a]])=>({...cl,id:`${e}-${n}-1-6`,testDate:e,mode:n,levels:[1,2,3,4,5,6],registrationStart:t,registrationEnd:r,resultDate:a,source:al[n],...i&&{note:i}}))).concat(ll).sort((e,t)=>e.testDate.localeCompare(t.testDate));function dl(e,t,n){return{id:e,minutes:t,maxScore:100,questions:n.reduce((e,[,t])=>e+t,0),parts:n.map(([t,n],r)=>({id:`${e}-${r+1}`,label:t,questions:n}))}}var fl=(e,t=``)=>`문항 수·시간·총점·합격점은 CTI와 HSK한국사무국 안내가 일치하고, 영역별 100점은 HSK한국사무국 안내입니다. 듣기 시간은 대략이며 답안 작성 ${e}분을 포함합니다. 문제 유형 설명은 CTI 공식 예시 문제를 보고 정리한 것입니다. 문항별 배점은 확인하지 못했습니다.${t}`,pl=[{hsk:1,sections:[dl(`listening`,15,[[`듣고 세 그림 중 알맞은 것 고르기`,5],[`듣고 알맞은 대답 고르기`,5],[`짧은 대화를 듣고 알맞은 그림 짝짓기`,5],[`짧은 말을 듣고 질문의 답 고르기`,5]]),dl(`reading`,20,[[`문장에 맞는 그림 짝짓기`,5],[`말에 이어지는 대답 짝짓기`,5],[`빈칸에 알맞은 단어 고르기`,5],[`짧은 글을 읽고 질문의 답 고르기`,5]])],totalScore:200,passScore:120,source:`https://www.chinesetest.cn/HSK/1`,checkedAt:il,note:fl(3,` 쓰기 영역은 없습니다.`)},{hsk:2,sections:[dl(`listening`,20,[[`듣고 세 그림 중 알맞은 것 고르기`,5],[`짧은 대화를 듣고 알맞은 그림 짝짓기`,10],[`대화를 듣고 질문의 답 고르기`,10]]),dl(`reading`,25,[[`문장에 맞는 그림 짝짓기`,5],[`빈칸에 알맞은 단어 고르기`,5],[`서로 이어지는 문장 짝짓기`,10],[`짧은 글을 읽고 질문의 답 고르기`,5]]),dl(`writing`,10,[[`한자의 빠진 부분 고르기`,5],[`병음을 보고 빈칸에 한자 쓰기`,5]])],totalScore:300,passScore:180,source:`https://www.chinesetest.cn/HSK/2`,checkedAt:il,note:fl(3)},{hsk:3,sections:[dl(`listening`,28,[[`짧은 대화를 듣고 알맞은 그림 짝짓기`,10],[`대화를 듣고 질문의 답 고르기`,10],[`짧은 글을 듣고 질문의 답 고르기`,10]]),dl(`reading`,30,[[`서로 이어지는 문장 짝짓기`,10],[`빈칸에 알맞은 단어 고르기`,10],[`글을 읽고 질문의 답 고르기`,10]]),dl(`writing`,20,[[`병음을 보고 빈칸에 한자 쓰기`,5],[`그림과 주어진 단어로 문장 쓰기`,5]])],totalScore:300,passScore:180,source:`https://www.chinesetest.cn/HSK/3`,checkedAt:il,note:fl(5,` 말하기는 별도 시험(HSK 회화)이라 이 구성에 없습니다.`)}],ml=864e5,hl=324e5;function gl(e){return new Date(e+hl).toISOString().slice(0,10)}function _l(e,t){return Math.round((Date.parse(t)-Date.parse(e))/ml)}function eu(e){let[t,n,r]=e.split(`-`).map(Number);return`${t}년 ${n}월 ${r}일(${`일월화수목금토`[new Date(e).getUTCDay()]})`}var tu=6,nu={pbt:`지필(PBT)`,ibt:`컴퓨터(IBT)`},ru={listening:`듣기`,reading:`읽기`,writing:`쓰기`,speaking:`말하기`},iu={before:{icon:`○`,label:`접수 전`},open:{icon:`●`,label:`접수 중`},closed:{icon:`×`,label:`접수 마감`},unknown:{icon:`?`,label:`접수 기간 미확인`}},au=e=>e?eu(e):`미확인`,ou=(e,t)=>e===0?`오늘 ${t}`:`${t}까지 ${e}일`;function su({exam:e,today:t}){let n=function(e,t){let{registrationStart:n,registrationEnd:r}=e;return r&&t>r?`closed`:n&&t<n?`before`:n&&r?`open`:`unknown`}(e,t),{icon:r,label:i}=iu[n],a=n===`open`?ou(_l(t,e.registrationEnd),`접수 마감`):n===`before`?ou(_l(t,e.registrationStart),`접수 시작`):null;return _.jsxs(`li`,{className:`card exam-card`,children:[_.jsx(`h3`,{children:eu(e.testDate)}),_.jsxs(`p`,{className:`exam-tags`,children:[_.jsxs(`span`,{className:`badge exam-${n}`,children:[_.jsxs(`span`,{"aria-hidden":`true`,children:[r,` `]}),i]}),_.jsx(`span`,{children:nu[e.mode]}),_.jsxs(`span`,{children:[e.levels[0],`~`,e.levels.at(-1),`급`]}),_.jsxs(`span`,{children:[`신 HSK `,e.version]})]}),_.jsxs(`p`,{children:[_.jsx(`strong`,{children:ou(_l(t,e.testDate),`시험`)}),a&&` · ${a}`]}),_.jsxs(`dl`,{children:[_.jsx(`dt`,{children:`접수`}),_.jsxs(`dd`,{children:[au(e.registrationStart),` ~ `,au(e.registrationEnd)]}),_.jsx(`dt`,{children:`성적`}),_.jsxs(`dd`,{children:[au(e.resultDate),` 예정`]}),_.jsx(`dt`,{children:`시행`}),_.jsx(`dd`,{children:e.organizer})]}),e.note&&_.jsx(`p`,{className:`muted`,children:e.note})]})}function cu({format:e}){let t=t=>e.sections.reduce((e,n)=>{let r=t(n);return e===null||r===null?null:e+r},0),n=t(e=>e.minutes);return _.jsxs(`details`,{className:`card`,children:[_.jsxs(`summary`,{children:[`HSK `,e.hsk,`급 · `,t(e=>e.questions),`문항`,n!==null&&` · 약 ${n}분`]}),_.jsxs(`div`,{className:`exam-format`,children:[_.jsxs(`p`,{children:[`총점 `,e.totalScore??`미확인`,`점 · 합격 `,e.passScore??`미확인`,`점 이상`]}),e.sections.map(e=>_.jsxs(`section`,{children:[_.jsxs(`h4`,{children:[ru[e.id],` `,_.jsxs(`span`,{className:`muted`,children:[e.questions,`문항 · `,e.minutes??`미확인`,`분 · `,e.maxScore??`미확인`,`점`]})]}),_.jsx(`ol`,{children:e.parts.map(e=>_.jsxs(`li`,{children:[e.label,` `,_.jsxs(`span`,{className:`muted`,children:[e.questions,`문항`]})]},e.id))})]},e.id)),e.note&&_.jsx(`p`,{className:`muted`,children:e.note}),_.jsxs(`a`,{href:e.source,target:`_blank`,rel:`noreferrer`,children:[`HSK `,e.hsk,`급 공식 안내(새 창)`]})]})]})}function lu(){let[e,t]=g.useState(()=>gl(Date.now()));return g.useEffect(()=>{let e=()=>t(gl(Date.now()));return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),e}function uu(){let e=lu(),[t,n]=g.useState(``),[r,i]=g.useState(``),[a,o]=g.useState(tu),s=function(e,t){return e.filter(e=>e.testDate>=t).sort((e,t)=>e.testDate.localeCompare(t.testDate))}(ul,e),c=s.filter(e=>(!t||e.levels.includes(Number(t)))&&(!r||e.mode===r));return _.jsxs(`div`,{className:`stack exam-info`,children:[_.jsxs(`section`,{className:`stack`,"aria-labelledby":`exam-schedule-title`,children:[_.jsx(`h2`,{id:`exam-schedule-title`,children:`다가오는 HSK 시험`}),_.jsxs(`div`,{className:`card`,children:[_.jsx(`p`,{children:`일정은 바뀔 수 있으니 접수 전 공식 사이트에서 확인하세요.`}),_.jsxs(`p`,{className:`muted`,children:[`앱에 저장된 정보이며 실시간으로 갱신되지 않아요. 확인일: `,eu(il)]}),_.jsxs(`ul`,{className:`exam-links`,children:[_.jsx(`li`,{children:_.jsx(`a`,{href:al.ibt,target:`_blank`,rel:`noreferrer`,children:`HSK한국사무국 IBT 일정(새 창)`})}),_.jsx(`li`,{children:_.jsx(`a`,{href:al.pbt,target:`_blank`,rel:`noreferrer`,children:`HSK한국사무국 지필 일정(새 창)`})}),_.jsx(`li`,{children:_.jsx(`a`,{href:al.cti,target:`_blank`,rel:`noreferrer`,children:`CTI 2027년 공통 일정(새 창)`})})]})]}),_.jsxs(`div`,{className:`exam-filters`,children:[_.jsxs(`label`,{children:[`급수`,_.jsxs(`select`,{value:t,onChange:e=>{n(e.target.value),o(tu)},children:[_.jsx(`option`,{value:``,children:`전체`}),[1,2,3,4,5,6].map(e=>_.jsxs(`option`,{value:e,children:[e,`급`]},e)),_.jsx(`option`,{value:`7`,children:`7~9급`})]})]}),_.jsxs(`label`,{children:[`방식`,_.jsxs(`select`,{value:r,onChange:e=>{i(e.target.value),o(tu)},children:[_.jsx(`option`,{value:``,children:`전체`}),_.jsx(`option`,{value:`pbt`,children:nu.pbt}),_.jsx(`option`,{value:`ibt`,children:nu.ibt})]})]})]}),_.jsx(`p`,{role:`status`,className:`muted`,children:c.length?`시험 ${c.length}건`:s.length?`조건에 맞는 시험이 없어요. 급수나 방식을 바꿔 보세요.`:`앱에 저장된 남은 일정이 없어요. 공식 사이트에서 새 일정을 확인하세요.`}),c.length>0&&_.jsx(`ul`,{className:`exam-list`,children:c.slice(0,a).map(t=>_.jsx(su,{exam:t,today:e},t.id))}),c.length>a&&_.jsxs(`button`,{type:`button`,className:`btn`,onClick:()=>o(c.length),children:[`나머지 `,c.length-a,`건 보기`]}),_.jsx(`p`,{className:`muted`,children:`홈테스트는 2023년 이후 공개된 일정을 찾지 못해 표시하지 않아요.`})]}),_.jsxs(`section`,{className:`stack`,"aria-labelledby":`exam-format-title`,children:[_.jsx(`h2`,{id:`exam-format-title`,children:`급수별 시험 구성(신 HSK 3.0)`}),pl.map(e=>_.jsx(cu,{format:e},e.hsk))]})]})}var du=new Map(K.map(e=>[e.id,e])),fu=e=>e.idiom?[e]:(e.idioms??[]).flatMap(e=>du.get(e)??[]).filter(e=>e.idiom),pu={chengyu:`사자성어`,guanyongyu:`관용구`};function mu({item:e}){let t=fu(e);return t.length?_.jsx(`div`,{className:`stack ex-idioms`,children:t.map(t=>_.jsxs(`div`,{className:`ex-idiom`,children:[_.jsxs(`p`,{children:[_.jsx(`span`,{className:`badge`,children:pu[t.idiom.type]}),` `,t.id!==e.id&&_.jsxs(_.Fragment,{children:[_.jsx(`strong`,{lang:`zh-CN`,children:t.text}),` `,t.reading,` · `,t.meanings.join(`, `)]})]}),_.jsx(`p`,{children:t.idiom.explanation}),t.id===e.id&&_.jsxs(_.Fragment,{children:[_.jsx(`p`,{className:`ex-line`,lang:`zh-CN`,children:t.idiom.example.text}),_.jsx(`p`,{className:`ex-pinyin`,lang:`zh-Latn`,children:t.idiom.example.reading}),_.jsx(`p`,{children:t.idiom.example.meaning})]})]},t.id))}):null}var hu=`language-learning:keep-awake`,gu=3e-4,_u=new Set,Z=null,ed=0,td=0,nd=null;function rd(){try{return localStorage.getItem(hu)!==`off`}catch{return!0}}function id(e){try{localStorage.setItem(hu,e?`on`:`off`)}catch{}_u.forEach(e=>e()),od()}var ad=()=>ed>0&&!td&&!document.hidden&&rd();function od(){Z&&(ad()?(nd??=performance.now(),Z.state!==`running`&&Z.resume().catch(()=>{})):(nd=null,Z.state===`running`&&Z.suspend().catch(()=>{})))}function sd(){if(!Z){let e=window.AudioContext??window.webkitAudioContext;if(!e||!rd())return;try{Z=new e;let t=Z.createBuffer(1,Z.sampleRate,Z.sampleRate),n=t.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=(Math.random()*2-1)*gu;let r=Z.createBufferSource();r.buffer=t,r.loop=!0,r.connect(Z.destination),r.start()}catch{Z=null;return}}od()}function cd(){let e=[`pointerdown`,`touchend`,`click`,`keydown`];return e.forEach(e=>window.addEventListener(e,sd,!0)),document.addEventListener(`visibilitychange`,od),()=>{e.forEach(e=>window.removeEventListener(e,sd,!0)),document.removeEventListener(`visibilitychange`,od),nd=null,Z?.close().catch(()=>{}),Z=null}}var ld=.6,ud=null,dd=0;function fd(){dd++,ud=null}function pd(t,n,r){let i=()=>e().synthesizer.speak(t,n),a=nd===null?0:Math.max(0,nd+400-performance.now());return a?new Promise(e=>{setTimeout(e,a)}).then(()=>r()?i():{status:`cancelled`}):i()}function md(e){fd();let t=dd,n=pd(e,void 0,()=>t===dd).catch(()=>{}).finally(()=>{ud===n&&(ud=null)});ud=n}function hd(){ud&&(fd(),e().synthesizer.cancel())}function gd(e){let t=!1,n=dd,r=setTimeout(function r(){t||(ud?ud.then(()=>{n===dd&&r()}):e())},0);return()=>{t=!0,clearTimeout(r)}}function _d(){let[t,n]=g.useState(!1),[r,i]=g.useState(!1),[o,s]=g.useState(null),c=g.useRef(0),l=g.useCallback((e,t=1,r=!1)=>{let o=++c.current;fd(),n(!0),s(null),pd(e,{rate:t,onStart:()=>{o===c.current&&i(!0)}},()=>o===c.current).catch(()=>({status:`failed`,reason:`failed`})).then(e=>{o===c.current&&(n(!1),e.status===`ended`&&i(!0),e.status===`failed`&&!r&&s(a[e.reason]))})},[]),u=g.useCallback(()=>{c.current++,fd(),e().synthesizer.cancel(),n(!1)},[]);return g.useEffect(()=>{e().synthesizer.prepare();let t=(ed++,od(),()=>{ed--,Z&&setTimeout(od,0)});return()=>{t(),c.current++,ud||e().synthesizer.cancel()}},[]),{playing:t,heard:r,error:o,play:l,stop:u}}var ef={谢:{kr:`謝`,hun:[[`사례할`,`사`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},客:{kr:`客`,hun:[[`손님`,`객`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},气:{kr:`氣`,hun:[[`기운`,`기`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},没:{kr:`沒`,hun:[[`빠질`,`몰`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},系:{kr:`系`,hun:[[`이어 맬`,`계`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``,words:{关系:`關係`,没关系:`沒關係`},alt:{係:{hun:[[`맬`,`계`]],source:`AI 판단`}}},果:{kr:`果`,hun:[[`열매`,`과`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},苹:{kr:`蘋`,hun:[[`개구리밥`,`빈`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:`중국어 苹果(사과)의 첫 글자. 한국에서는 蘋果를 거의 쓰지 않음`},爸:{kr:`爸`,hun:[[`아비`,`파`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},妈:{kr:`媽`,hun:[[`어미`,`마`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},儿:{kr:`兒`,hun:[[`아이`,`아`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},朋:{kr:`朋`,hun:[[`벗`,`붕`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},友:{kr:`友`,hun:[[`벗`,`우`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},什:{kr:`什`,hun:[[`열 사람`,`십`]],source:`AI 판단(화면용 훈 정리) / 정자: Unihan 대조`,note:``},么:{kr:`麽`,hun:[[`작을`,`마`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:`什麽·怎麽 등 중국어 조사식 용법`},怎:{kr:`怎`,hun:[[`어찌`,`즘`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:`중국어 ‘어떻게’. 한국 훈 근거 없음`},京:{kr:`京`,hun:[[`서울`,`경`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},汉:{kr:`漢`,hun:[[`한수`,`한`],[`한나라`,`한`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},语:{kr:`語`,hun:[[`말씀`,`어`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},习:{kr:`習`,hun:[[`익힐`,`습`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},生:{kr:`生`,hun:[[`날`,`생`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},师:{kr:`師`,hun:[[`스승`,`사`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},同:{kr:`同`,hun:[[`같을`,`동`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},校:{kr:`校`,hun:[[`학교`,`교`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},喜:{kr:`喜`,hun:[[`기쁠`,`희`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},欢:{kr:`歡`,hun:[[`기뻐할`,`환`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},商:{kr:`商`,hun:[[`장사`,`상`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},星:{kr:`星`,hun:[[`별`,`성`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},期:{kr:`期`,hun:[[`기약할`,`기`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},今:{kr:`今`,hun:[[`이제`,`금`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},明:{kr:`明`,hun:[[`밝을`,`명`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},昨:{kr:`昨`,hun:[[`어제`,`작`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},现:{kr:`現`,hun:[[`나타날`,`현`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},钟:{kr:`鐘`,hun:[[`쇠북`,`종`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``,words:{钟情:`鍾情`},alt:{鍾:{hun:[[`쇠북`,`종`]],source:`AI 판단`}}},候:{kr:`候`,hun:[[`기후`,`후`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},午:{kr:`午`,hun:[[`낮`,`오`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},样:{kr:`樣`,hun:[[`모양`,`양`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},租:{kr:`租`,hun:[[`세낼`,`조`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},机:{kr:`機`,hun:[[`틀`,`기`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},兴:{kr:`興`,hun:[[`일`,`흥`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},认:{kr:`認`,hun:[[`알`,`인`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},识:{kr:`識`,hun:[[`알`,`식`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},漂:{kr:`漂`,hun:[[`떠다닐`,`표`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},亮:{kr:`亮`,hun:[[`밝을`,`량`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},衣:{kr:`衣`,hun:[[`옷`,`의`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},服:{kr:`服`,hun:[[`옷`,`복`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},工:{kr:`工`,hun:[[`장인`,`공`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},作:{kr:`作`,hun:[[`지을`,`작`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},觉:{kr:`覺`,hun:[[`깨달을`,`각`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},睡:{kr:`睡`,hun:[[`졸음`,`수`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},医:{kr:`醫`,hun:[[`의원`,`의`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},院:{kr:`院`,hun:[[`집`,`원`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},姐:{kr:`姐`,hun:[[`맏누이`,`저`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},桌:{kr:`桌`,hun:[[`탁자`,`탁`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:`‘탁자 탁’은 AI 판단 (卓의 속자 계열)`},椅:{kr:`椅`,hun:[[`의자`,`의`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},杯:{kr:`杯`,hun:[[`잔`,`배`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},视:{kr:`視`,hun:[[`볼`,`시`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},脑:{kr:`腦`,hun:[[`골`,`뇌`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},影:{kr:`影`,hun:[[`그림자`,`영`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},话:{kr:`話`,hun:[[`말할`,`화`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},韩:{kr:`韓`,hun:[[`한국`,`한`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},咖:{kr:`咖`,hun:[[`커피차`,`가`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},啡:{kr:`啡`,hun:[[`커피`,`배`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:`중국어 咖啡(커피) 음역자`},以:{kr:`以`,hun:[[`써`,`이`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},便:{kr:`便`,hun:[[`편할`,`편`],[`똥오줌`,`변`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},宜:{kr:`宜`,hun:[[`마땅`,`의`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},单:{kr:`單`,hun:[[`홀로`,`단`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},务:{kr:`務`,hun:[[`힘쓸`,`무`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},安:{kr:`安`,hun:[[`편안할`,`안`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},火:{kr:`火`,hun:[[`불`,`화`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},铁:{kr:`鐵`,hun:[[`쇠`,`철`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},场:{kr:`場`,hun:[[`마당`,`장`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},知:{kr:`知`,hun:[[`알`,`지`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},道:{kr:`道`,hun:[[`길`,`도`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},意:{kr:`意`,hun:[[`뜻`,`의`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},思:{kr:`思`,hun:[[`생각할`,`사`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},当:{kr:`當`,hun:[[`마땅`,`당`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},然:{kr:`然`,hun:[[`그럴`,`연`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},心:{kr:`心`,hun:[[`마음`,`심`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},油:{kr:`油`,hun:[[`기름`,`유`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},白:{kr:`白`,hun:[[`흰`,`백`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},超:{kr:`超`,hun:[[`뛰어넘을`,`초`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},弟:{kr:`弟`,hun:[[`아우`,`제`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},房:{kr:`房`,hun:[[`방`,`방`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},非:{kr:`非`,hun:[[`아닐`,`비`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},哥:{kr:`哥`,hun:[[`형`,`가`],[`노래`,`가`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},公:{kr:`公`,hun:[[`공평할`,`공`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},司:{kr:`司`,hun:[[`맡을`,`사`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},孩:{kr:`孩`,hun:[[`어린아이`,`해`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},蛋:{kr:`蛋`,hun:[[`새알`,`단`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},饺:{kr:`餃`,hun:[[`경단`,`교`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},妹:{kr:`妹`,hun:[[`누이`,`매`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},士:{kr:`士`,hun:[[`선비`,`사`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},奶:{kr:`奶`,hun:[[`젖`,`내`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},息:{kr:`息`,hun:[[`쉴`,`식`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},休:{kr:`休`,hun:[[`쉴`,`휴`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},文:{kr:`文`,hun:[[`글월`,`문`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},告:{kr:`告`,hun:[[`알릴`,`고`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},诉:{kr:`訴`,hun:[[`하소연할`,`소`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},始:{kr:`始`,hun:[[`비로소`,`시`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},准:{kr:`準`,hun:[[`준할`,`준`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},备:{kr:`備`,hun:[[`갖출`,`비`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},旅:{kr:`旅`,hun:[[`나그네`,`려`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},运:{kr:`運`,hun:[[`옮길`,`운`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},泳:{kr:`泳`,hun:[[`헤엄칠`,`영`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},舒:{kr:`舒`,hun:[[`펼`,`서`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},已:{kr:`已`,hun:[[`이미`,`이`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},经:{kr:`經`,hun:[[`지날`,`경`],[`글`,`경`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},因:{kr:`因`,hun:[[`인할`,`인`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},所:{kr:`所`,hun:[[`바`,`소`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},身:{kr:`身`,hun:[[`몸`,`신`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},体:{kr:`體`,hun:[[`몸`,`체`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},颜:{kr:`顔`,hun:[[`낯`,`안`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},色:{kr:`色`,hun:[[`빛`,`색`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},助:{kr:`助`,hun:[[`도울`,`조`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},拍:{kr:`拍`,hun:[[`칠`,`박`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},算:{kr:`算`,hun:[[`셈`,`산`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},担:{kr:`擔`,hun:[[`멜`,`담`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},答:{kr:`答`,hun:[[`대답`,`답`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},参:{kr:`參`,hun:[[`참여할`,`참`],[`석`,`삼`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},择:{kr:`擇`,hun:[[`가릴`,`택`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},成:{kr:`成`,hun:[[`이룰`,`성`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},简:{kr:`簡`,hun:[[`간략할`,`간`],[`대쪽`,`간`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},方:{kr:`方`,hun:[[`모`,`방`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},净:{kr:`淨`,hun:[[`깨끗할`,`정`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: AI 판단(한국 자형)`,note:``},静:{kr:`靜`,hun:[[`고요할`,`정`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},鲜:{kr:`鮮`,hun:[[`고울`,`선`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},重:{kr:`重`,hun:[[`무거울`,`중`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},图:{kr:`圖`,hun:[[`그림`,`도`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},护:{kr:`護`,hun:[[`보호할`,`호`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},李:{kr:`李`,hun:[[`오얏`,`리`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},行:{kr:`行`,hun:[[`다닐`,`행`],[`항렬`,`항`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},银:{kr:`銀`,hun:[[`은`,`은`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},饮:{kr:`飮`,hun:[[`마실`,`음`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: AI 판단(한국 자형)`,note:``},料:{kr:`料`,hun:[[`헤아릴`,`료`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},啤:{kr:`啤`,hun:[[`맥주`,`비`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:`중국어 啤酒(맥주) 음역자`},酒:{kr:`酒`,hun:[[`술`,`주`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},音:{kr:`音`,hun:[[`소리`,`음`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},乐:{kr:`樂`,hun:[[`즐길`,`락`],[`노래`,`악`],[`좋아할`,`요`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},业:{kr:`業`,hun:[[`일`,`업`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},末:{kr:`末`,hun:[[`끝`,`말`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},应:{kr:`應`,hun:[[`응할`,`응`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},定:{kr:`定`,hun:[[`정할`,`정`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},直:{kr:`直`,hun:[[`곧을`,`직`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},特:{kr:`特`,hun:[[`특별할`,`특`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},突:{kr:`突`,hun:[[`갑자기`,`돌`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},如:{kr:`如`,hun:[[`같을`,`여`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},烧:{kr:`燒`,hun:[[`불사를`,`소`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},冒:{kr:`冒`,hun:[[`무릅쓸`,`모`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},感:{kr:`感`,hun:[[`느낄`,`감`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},密:{kr:`密`,hun:[[`빽빽할`,`밀`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},码:{kr:`碼`,hun:[[`마노`,`마`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},金:{kr:`金`,hun:[[`쇠`,`금`],[`성`,`김`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},警:{kr:`警`,hun:[[`깨우칠`,`경`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},察:{kr:`察`,hun:[[`살필`,`찰`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},充:{kr:`充`,hun:[[`채울`,`충`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},敏:{kr:`敏`,hun:[[`민첩할`,`민`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},救:{kr:`救`,hun:[[`구원할`,`구`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},命:{kr:`命`,hun:[[`목숨`,`명`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},微:{kr:`微`,hun:[[`작을`,`미`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},退:{kr:`退`,hun:[[`물러갈`,`퇴`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},英:{kr:`英`,hun:[[`꽃부리`,`영`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},馆:{kr:`館`,hun:[[`집`,`관`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},交:{kr:`交`,hun:[[`사귈`,`교`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},黑:{kr:`黑`,hun:[[`검을`,`흑`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},红:{kr:`紅`,hun:[[`붉을`,`홍`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},介:{kr:`介`,hun:[[`낄`,`개`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},绍:{kr:`紹`,hun:[[`이을`,`소`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},裤:{kr:`袴`,hun:[[`바지`,`고`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: AI 판단(한국 자형)`,note:`한국 통용자 袴 (대만 褲)`},篮:{kr:`籃`,hun:[[`바구니`,`람`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},绿:{kr:`綠`,hun:[[`푸를`,`록`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},旁:{kr:`旁`,hun:[[`곁`,`방`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},步:{kr:`步`,hun:[[`걸을`,`보`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},妻:{kr:`妻`,hun:[[`아내`,`처`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},网:{kr:`網`,hun:[[`그물`,`망`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},情:{kr:`情`,hun:[[`뜻`,`정`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},表:{kr:`表`,hun:[[`겉`,`표`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``,words:{手表:`手錶`},alt:{錶:{hun:[[`시계`,`표`]],source:`AI 판단`}}},虽:{kr:`雖`,hun:[[`비록`,`수`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},舞:{kr:`舞`,hun:[[`춤출`,`무`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},希:{kr:`希`,hun:[[`바랄`,`희`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},望:{kr:`望`,hun:[[`바랄`,`망`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},眼:{kr:`眼`,hun:[[`눈`,`안`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},睛:{kr:`睛`,hun:[[`눈동자`,`정`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},爷:{kr:`爺`,hun:[[`아비`,`야`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},丈:{kr:`丈`,hun:[[`어른`,`장`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},夫:{kr:`夫`,hun:[[`지아비`,`부`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},自:{kr:`自`,hun:[[`스스로`,`자`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},己:{kr:`己`,hun:[[`자기`,`기`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},足:{kr:`足`,hun:[[`발`,`족`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},阿:{kr:`阿`,hun:[[`언덕`,`아`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},姨:{kr:`姨`,hun:[[`이모`,`이`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},全:{kr:`全`,hun:[[`온전할`,`전`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},级:{kr:`級`,hun:[[`등급`,`급`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},法:{kr:`法`,hun:[[`법`,`법`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},报:{kr:`報`,hun:[[`갚을`,`보`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},较:{kr:`較`,hun:[[`견줄`,`교`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},赛:{kr:`賽`,hun:[[`굿할`,`새`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},必:{kr:`必`,hun:[[`반드시`,`필`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},须:{kr:`須`,hun:[[`모름지기`,`수`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},化:{kr:`化`,hun:[[`될`,`화`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},演:{kr:`演`,hun:[[`펼칠`,`연`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},宾:{kr:`賓`,hun:[[`손`,`빈`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},激:{kr:`激`,hun:[[`격할`,`격`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},凌:{kr:`凌`,hun:[[`업신여길`,`릉`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},箱:{kr:`箱`,hun:[[`상자`,`상`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},衬:{kr:`襯`,hun:[[`속옷`,`친`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},衫:{kr:`衫`,hun:[[`적삼`,`삼`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},绩:{kr:`績`,hun:[[`길쌈할`,`적`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},城:{kr:`城`,hun:[[`재`,`성`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},迟:{kr:`遲`,hun:[[`더딜`,`지`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},初:{kr:`初`,hun:[[`처음`,`초`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},除:{kr:`除`,hun:[[`덜`,`제`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},春:{kr:`春`,hun:[[`봄`,`춘`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},典:{kr:`典`,hun:[[`법`,`전`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},聪:{kr:`聰`,hun:[[`귀 밝을`,`총`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},概:{kr:`槪`,hun:[[`대개`,`개`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: AI 판단(한국 자형)`,note:``},熊:{kr:`熊`,hun:[[`곰`,`웅`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},糕:{kr:`糕`,hun:[[`떡`,`고`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},处:{kr:`處`,hun:[[`살`,`처`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},到:{kr:`到`,hun:[[`이를`,`도`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},梯:{kr:`梯`,hun:[[`사다리`,`제`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},冬:{kr:`冬`,hun:[[`겨울`,`동`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},物:{kr:`物`,hun:[[`만물`,`물`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},锻:{kr:`鍛`,hun:[[`쇠불릴`,`단`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},炼:{kr:`煉`,hun:[[`달굴`,`련`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},而:{kr:`而`,hun:[[`말 이을`,`이`]],source:`AI 판단(화면용 훈 정리) / 정자: Unihan 대조`,note:``},且:{kr:`且`,hun:[[`또`,`차`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},耳:{kr:`耳`,hun:[[`귀`,`이`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},朵:{kr:`朶`,hun:[[`늘어질`,`타`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: AI 판단(한국 자형)`,note:``},展:{kr:`展`,hun:[[`펼칠`,`전`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},假:{kr:`假`,hun:[[`거짓`,`가`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},附:{kr:`附`,hun:[[`붙을`,`부`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},复:{kr:`復`,hun:[[`돌아올`,`복`],[`다시`,`부`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},趣:{kr:`趣`,hun:[[`뜻`,`취`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},根:{kr:`根`,hun:[[`뿌리`,`근`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},据:{kr:`據`,hun:[[`근거`,`거`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},故:{kr:`故`,hun:[[`연고`,`고`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},于:{kr:`于`,hun:[[`어조사`,`우`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``,words:{关于:`關於`,终于:`終於`},alt:{於:{hun:[[`어조사`,`어`]],source:`AI 판단`}}},注:{kr:`注`,hun:[[`부을`,`주`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},害:{kr:`害`,hun:[[`해할`,`해`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},合:{kr:`合`,hun:[[`합할`,`합`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},适:{kr:`適`,hun:[[`맞을`,`적`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},板:{kr:`板`,hun:[[`널빤지`,`판`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},迎:{kr:`迎`,hun:[[`맞을`,`영`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},环:{kr:`環`,hun:[[`고리`,`환`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},境:{kr:`境`,hun:[[`지경`,`경`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},黄:{kr:`黃`,hun:[[`누를`,`황`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},议:{kr:`議`,hun:[[`의논할`,`의`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},者:{kr:`者`,hun:[[`놈`,`자`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},乎:{kr:`乎`,hun:[[`어조사`,`호`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},坚:{kr:`堅`,hun:[[`굳을`,`견`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},持:{kr:`持`,hun:[[`가질`,`지`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},检:{kr:`檢`,hun:[[`검사할`,`검`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},健:{kr:`健`,hun:[[`굳셀`,`건`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},康:{kr:`康`,hun:[[`편안할`,`강`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},目:{kr:`目`,hun:[[`눈`,`목`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},结:{kr:`結`,hun:[[`맺을`,`결`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},婚:{kr:`婚`,hun:[[`혼인할`,`혼`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},束:{kr:`束`,hun:[[`묶을`,`속`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},解:{kr:`解`,hun:[[`풀`,`해`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},决:{kr:`決`,hun:[[`결단할`,`결`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},理:{kr:`理`,hun:[[`다스릴`,`리`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},空:{kr:`空`,hun:[[`빌`,`공`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},调:{kr:`調`,hun:[[`고를`,`조`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},筷:{kr:`筷`,hun:[[`젓가락`,`쾌`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:`한국 훈음 근거 자료 없음`},矿:{kr:`鑛`,hun:[[`쇳돌`,`광`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: AI 판단(한국 자형)`,note:``},泉:{kr:`泉`,hun:[[`샘`,`천`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},礼:{kr:`禮`,hun:[[`예도`,`례`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},历:{kr:`歷`,hun:[[`지날`,`력`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},史:{kr:`史`,hun:[[`사기`,`사`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},凉:{kr:`涼`,hun:[[`서늘할`,`량`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},邻:{kr:`隣`,hun:[[`이웃`,`린`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: AI 판단(한국 자형)`,note:``},居:{kr:`居`,hun:[[`살`,`거`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},留:{kr:`留`,hun:[[`머무를`,`류`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},满:{kr:`滿`,hun:[[`찰`,`만`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},轻:{kr:`輕`,hun:[[`가벼울`,`경`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},努:{kr:`努`,hun:[[`힘쓸`,`노`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},力:{kr:`力`,hun:[[`힘`,`력`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},盘:{kr:`盤`,hun:[[`소반`,`반`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},平:{kr:`平`,hun:[[`평탄할`,`평`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},瓶:{kr:`甁`,hun:[[`병`,`병`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: AI 판단(한국 자형)`,note:``},其:{kr:`其`,hun:[[`그`,`기`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},实:{kr:`實`,hun:[[`열매`,`실`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},奇:{kr:`奇`,hun:[[`기이할`,`기`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},怪:{kr:`怪`,hun:[[`기이할`,`괴`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},汽:{kr:`汽`,hun:[[`김`,`기`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},铅:{kr:`鉛`,hun:[[`납`,`연`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},清:{kr:`淸`,hun:[[`맑을`,`청`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: AI 판단(한국 자형)`,note:``},楚:{kr:`楚`,hun:[[`초나라`,`초`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},秋:{kr:`秋`,hun:[[`가을`,`추`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},裙:{kr:`裙`,hun:[[`치마`,`군`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},容:{kr:`容`,hun:[[`얼굴`,`용`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},易:{kr:`易`,hun:[[`쉬울`,`이`],[`바꿀`,`역`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},沙:{kr:`沙`,hun:[[`모래`,`사`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},勺:{kr:`勺`,hun:[[`구기`,`작`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},活:{kr:`活`,hun:[[`살`,`활`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},世:{kr:`世`,hun:[[`인간`,`세`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},界:{kr:`界`,hun:[[`지경`,`계`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},叔:{kr:`叔`,hun:[[`아재비`,`숙`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},数:{kr:`數`,hun:[[`셈`,`수`],[`자주`,`삭`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},阳:{kr:`陽`,hun:[[`볕`,`양`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},提:{kr:`提`,hun:[[`끌`,`제`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},育:{kr:`育`,hun:[[`기를`,`육`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},卫:{kr:`衛`,hun:[[`지킬`,`위`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},屋:{kr:`屋`,hun:[[`집`,`옥`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},瓜:{kr:`瓜`,hun:[[`오이`,`과`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},惯:{kr:`慣`,hun:[[`버릇`,`관`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},澡:{kr:`澡`,hun:[[`씻을`,`조`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},夏:{kr:`夏`,hun:[[`여름`,`하`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},相:{kr:`相`,hun:[[`서로`,`상`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},香:{kr:`香`,hun:[[`향기`,`향`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},蕉:{kr:`蕉`,hun:[[`파초`,`초`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},区:{kr:`區`,hun:[[`구분할`,`구`],[`지경`,`구`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},闻:{kr:`聞`,hun:[[`들을`,`문`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},需:{kr:`需`,hun:[[`쓰일`,`수`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},求:{kr:`求`,hun:[[`구할`,`구`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},般:{kr:`般`,hun:[[`가지`,`반`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},共:{kr:`共`,hun:[[`함께`,`공`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},响:{kr:`響`,hun:[[`울릴`,`향`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},邮:{kr:`郵`,hun:[[`우편`,`우`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},戏:{kr:`戲`,hun:[[`놀이`,`희`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},羽:{kr:`羽`,hun:[[`깃`,`우`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},言:{kr:`言`,hun:[[`말씀`,`언`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},遇:{kr:`遇`,hun:[[`만날`,`우`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},愿:{kr:`願`,hun:[[`원할`,`원`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},咱:{kr:`咱`,hun:[[`나`,`찰`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:`중국어 ‘우리’. 한국에서 쓰지 않음`},顾:{kr:`顧`,hun:[[`돌아볼`,`고`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},片:{kr:`片`,hun:[[`조각`,`편`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},终:{kr:`終`,hun:[[`마칠`,`종`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},主:{kr:`主`,hun:[[`주인`,`주`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},模:{kr:`模`,hun:[[`본뜰`,`모`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},祝:{kr:`祝`,hun:[[`빌`,`축`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},顺:{kr:`順`,hun:[[`순할`,`순`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},乱:{kr:`亂`,hun:[[`어지러울`,`란`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},糟:{kr:`糟`,hun:[[`지게미`,`조`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},各:{kr:`各`,hun:[[`각각`,`각`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},虎:{kr:`虎`,hun:[[`범`,`호`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},由:{kr:`由`,hun:[[`말미암을`,`유`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},异:{kr:`異`,hun:[[`다를`,`이`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},招:{kr:`招`,hun:[[`부를`,`초`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},呼:{kr:`呼`,hun:[[`부를`,`호`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},夜:{kr:`夜`,hun:[[`밤`,`야`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},醋:{kr:`醋`,hun:[[`초`,`초`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},吹:{kr:`吹`,hun:[[`불`,`취`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},碟:{kr:`碟`,hun:[[`가죽다룰`,`설`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},鸽:{kr:`鴿`,hun:[[`비둘기`,`합`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:`libhangul에 훈 없음`},炒:{kr:`炒`,hun:[[`볶을`,`초`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},鱿:{kr:`魷`,hun:[[`오징어`,`우`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:`libhangul에 魷 훈 없음`},屁:{kr:`屁`,hun:[[`방귀`,`비`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},倒:{kr:`倒`,hun:[[`넘어질`,`도`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},入:{kr:`入`,hun:[[`들`,`입`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},乡:{kr:`鄕`,hun:[[`시골`,`향`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: AI 판단(한국 자형)`,note:``},随:{kr:`隨`,hun:[[`따를`,`수`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},俗:{kr:`俗`,hun:[[`풍속`,`속`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},途:{kr:`途`,hun:[[`길`,`도`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},废:{kr:`廢`,hun:[[`폐할`,`폐`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},功:{kr:`功`,hun:[[`공`,`공`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},虚:{kr:`虛`,hun:[[`빌`,`허`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},传:{kr:`傳`,hun:[[`전할`,`전`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},烤:{kr:`烤`,hun:[[`구울`,`고`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:`한국 훈음 근거 자료 없음`},鸭:{kr:`鴨`,hun:[[`오리`,`압`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},津:{kr:`津`,hun:[[`나루`,`진`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},味:{kr:`味`,hun:[[`맛`,`미`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},迫:{kr:`迫`,hun:[[`닥칠`,`박`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},及:{kr:`及`,hun:[[`미칠`,`급`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},待:{kr:`待`,hun:[[`기다릴`,`대`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},莫:{kr:`莫`,hun:[[`없을`,`막`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},妙:{kr:`妙`,hun:[[`묘할`,`묘`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},与:{kr:`與`,hun:[[`더불`,`여`],[`줄`,`여`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},众:{kr:`衆`,hun:[[`무리`,`중`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},计:{kr:`計`,hun:[[`셀`,`계`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},美:{kr:`美`,hun:[[`아름다울`,`미`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},举:{kr:`擧`,hun:[[`들`,`거`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: AI 판단(한국 자형)`,note:``},省:{kr:`省`,hun:[[`살필`,`성`],[`덜`,`생`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},熟:{kr:`熟`,hun:[[`익힐`,`숙`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},巧:{kr:`巧`,hun:[[`공교할`,`교`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},蛇:{kr:`蛇`,hun:[[`뱀`,`사`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},添:{kr:`添`,hun:[[`더할`,`첨`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},弹:{kr:`彈`,hun:[[`쏠`,`탄`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},琴:{kr:`琴`,hun:[[`거문고`,`금`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},碰:{kr:`碰`,hun:[[`부딪칠`,`팽`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:`한국 훈음 근거 자료 없음`},钉:{kr:`釘`,hun:[[`못`,`정`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},泼:{kr:`潑`,hun:[[`뿌릴`,`발`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},露:{kr:`露`,hun:[[`이슬`,`로`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},洋:{kr:`洋`,hun:[[`큰 바다`,`양`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},占:{kr:`占`,hun:[[`점령할`,`점`],[`점칠`,`점`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},堂:{kr:`堂`,hun:[[`집`,`당`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},鼓:{kr:`鼓`,hun:[[`북`,`고`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},困:{kr:`困`,hun:[[`곤할`,`곤`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},守:{kr:`守`,hun:[[`지킬`,`수`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},株:{kr:`株`,hun:[[`그루`,`주`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},兔:{kr:`兎`,hun:[[`토끼`,`토`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: AI 판단(한국 자형)`,note:``},亡:{kr:`亡`,hun:[[`망할`,`망`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},补:{kr:`補`,hun:[[`기울`,`보`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},牢:{kr:`牢`,hun:[[`우리`,`뢰`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},掩:{kr:`掩`,hun:[[`가릴`,`엄`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},盗:{kr:`盜`,hun:[[`도둑`,`도`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},铃:{kr:`鈴`,hun:[[`방울`,`령`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},拔:{kr:`拔`,hun:[[`뺄`,`발`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},苗:{kr:`苗`,hun:[[`모`,`묘`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},井:{kr:`井`,hun:[[`우물`,`정`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},底:{kr:`底`,hun:[[`밑`,`저`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},之:{kr:`之`,hun:[[`갈`,`지`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},蛙:{kr:`蛙`,hun:[[`개구리`,`와`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},弓:{kr:`弓`,hun:[[`활`,`궁`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},胸:{kr:`胸`,hun:[[`가슴`,`흉`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},竹:{kr:`竹`,hun:[[`대`,`죽`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},塞:{kr:`塞`,hun:[[`변방`,`새`],[`막힐`,`색`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},翁:{kr:`翁`,hun:[[`늙은이`,`옹`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},失:{kr:`失`,hun:[[`잃을`,`실`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},矛:{kr:`矛`,hun:[[`창`,`모`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},盾:{kr:`盾`,hun:[[`방패`,`순`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},龙:{kr:`龍`,hun:[[`용`,`룡`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},破:{kr:`破`,hun:[[`깨뜨릴`,`파`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},釜:{kr:`釜`,hun:[[`가마`,`부`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},沉:{kr:`沈`,hun:[[`잠길`,`침`],[`성`,`심`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: AI 판단(한국 자형)`,note:``},舟:{kr:`舟`,hun:[[`배`,`주`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},炭:{kr:`炭`,hun:[[`숯`,`탄`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},锦:{kr:`錦`,hun:[[`비단`,`금`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},愚:{kr:`愚`,hun:[[`어리석을`,`우`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},移:{kr:`移`,hun:[[`옮길`,`이`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},精:{kr:`精`,hun:[[`정할`,`정`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},神:{kr:`神`,hun:[[`귀신`,`신`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},踏:{kr:`踏`,hun:[[`밟을`,`답`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},反:{kr:`反`,hun:[[`돌이킬`,`반`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},背:{kr:`背`,hun:[[`등`,`배`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},锅:{kr:`鍋`,hun:[[`노구솥`,`과`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},戴:{kr:`戴`,hun:[[`일`,`대`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},帽:{kr:`帽`,hun:[[`모자`,`모`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},钻:{kr:`鑽`,hun:[[`뚫을`,`찬`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},尖:{kr:`尖`,hun:[[`뾰족할`,`첨`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},挖:{kr:`挖`,hun:[[`후빌`,`알`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:`한국 훈음 근거 자료 없음`},墙:{kr:`墻`,hun:[[`담`,`장`]],source:`AI 판단(화면용 훈 정리) / 정자: Unihan 대조`,note:``},圆:{kr:`圓`,hun:[[`둥글`,`원`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},悔:{kr:`悔`,hun:[[`뉘우칠`,`회`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},稀:{kr:`稀`,hun:[[`드물`,`희`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},泥:{kr:`泥`,hun:[[`진흙`,`니`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},王:{kr:`王`,hun:[[`임금`,`왕`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},刀:{kr:`刀`,hun:[[`칼`,`도`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},消:{kr:`消`,hun:[[`사라질`,`소`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},一:{kr:`一`,hun:[[`한`,`일`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},这:{kr:`這`,hun:[[`이`,`저`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:`중국어 ‘이’. 한국 훈 ‘이 저’`},两:{kr:`兩`,hun:[[`두`,`량`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},件:{kr:`件`,hun:[[`물건`,`건`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},路:{kr:`路`,hun:[[`길`,`로`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},天:{kr:`天`,hun:[[`하늘`,`천`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},你:{kr:`你`,hun:[[`너`,`니`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:`중국어 2인칭. 한국에서 쓰지 않음`},回:{kr:`回`,hun:[[`돌아올`,`회`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},国:{kr:`國`,hun:[[`나라`,`국`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},风:{kr:`風`,hun:[[`바람`,`풍`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},再:{kr:`再`,hun:[[`두 번`,`재`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},见:{kr:`見`,hun:[[`볼`,`견`],[`뵈올`,`현`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},七:{kr:`七`,hun:[[`일곱`,`칠`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},八:{kr:`八`,hun:[[`여덟`,`팔`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},我:{kr:`我`,hun:[[`나`,`아`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},的:{kr:`的`,hun:[[`과녁`,`적`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},间:{kr:`間`,hun:[[`사이`,`간`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},五:{kr:`五`,hun:[[`다섯`,`오`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},六:{kr:`六`,hun:[[`여섯`,`륙`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},园:{kr:`園`,hun:[[`동산`,`원`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},里:{kr:`裏`,hun:[[`속`,`리`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},花:{kr:`花`,hun:[[`꽃`,`화`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},人:{kr:`人`,hun:[[`사람`,`인`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},山:{kr:`山`,hun:[[`뫼`,`산`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},海:{kr:`海`,hun:[[`바다`,`해`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},节:{kr:`節`,hun:[[`마디`,`절`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},日:{kr:`日`,hun:[[`날`,`일`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},时:{kr:`時`,hun:[[`때`,`시`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},车:{kr:`車`,hun:[[`수레`,`거`],[`수레`,`차`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},站:{kr:`站`,hun:[[`우두커니 설`,`참`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:`중국어 ‘역, 서다’`},不:{kr:`不`,hun:[[`아닐`,`불`],[`아닐`,`부`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},了:{kr:`了`,hun:[[`마칠`,`료`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:`了解는 한국에서도 了解`},种:{kr:`種`,hun:[[`씨`,`종`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},店:{kr:`店`,hun:[[`가게`,`점`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},有:{kr:`有`,hun:[[`있을`,`유`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},水:{kr:`水`,hun:[[`물`,`수`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},他:{kr:`他`,hun:[[`다를`,`타`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},个:{kr:`個`,hun:[[`낱`,`개`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},在:{kr:`在`,hun:[[`있을`,`재`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},那:{kr:`那`,hun:[[`어찌`,`나`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},马:{kr:`馬`,hun:[[`말`,`마`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},中:{kr:`中`,hun:[[`가운데`,`중`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},万:{kr:`萬`,hun:[[`일만`,`만`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},事:{kr:`事`,hun:[[`일`,`사`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},新:{kr:`新`,hun:[[`새`,`신`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},年:{kr:`年`,hun:[[`해`,`년`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},好:{kr:`好`,hun:[[`좋을`,`호`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},您:{kr:`您`,hun:[[`너`,`니`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:`중국어 2인칭 높임. 한국에서 쓰지 않음`},想:{kr:`想`,hun:[[`생각할`,`상`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},快:{kr:`快`,hun:[[`쾌할`,`쾌`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},四:{kr:`四`,hun:[[`넉`,`사`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},面:{kr:`面`,hun:[[`낯`,`면`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:`국수 뜻(麵)은 단어 예외`,words:{面包:`麵包`,面条:`麵條`,方便面:`方便麵`},alt:{麵:{hun:[[`밀가루`,`면`]],source:`libhangul hanja.txt`}}},大:{kr:`大`,hun:[[`클`,`대`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},家:{kr:`家`,hun:[[`집`,`가`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},从:{kr:`從`,hun:[[`좇을`,`종`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},来:{kr:`來`,hun:[[`올`,`래`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},北:{kr:`北`,hun:[[`북녘`,`북`],[`달아날`,`배`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},她:{kr:`她`,hun:[[`그녀`,`저`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:`중국어 여성 3인칭. 한국에서 쓰지 않음`},地:{kr:`地`,hun:[[`땅`,`지`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},学:{kr:`學`,hun:[[`배울`,`학`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},三:{kr:`三`,hun:[[`석`,`삼`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},二:{kr:`二`,hun:[[`두`,`이`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},做:{kr:`做`,hun:[[`지을`,`주`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},能:{kr:`能`,hun:[[`능할`,`능`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},上:{kr:`上`,hun:[[`위`,`상`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},下:{kr:`下`,hun:[[`아래`,`하`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},考:{kr:`考`,hun:[[`상고할`,`고`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},试:{kr:`試`,hun:[[`시험`,`시`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},前:{kr:`前`,hun:[[`앞`,`전`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},小:{kr:`小`,hun:[[`작을`,`소`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},鸟:{kr:`鳥`,hun:[[`새`,`조`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},飞:{kr:`飛`,hun:[[`날`,`비`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},手:{kr:`手`,hun:[[`손`,`수`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},开:{kr:`開`,hun:[[`열`,`개`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},玩:{kr:`玩`,hun:[[`희롱할`,`완`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},笑:{kr:`笑`,hun:[[`웃음`,`소`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},别:{kr:`別`,hun:[[`다를`,`별`],[`나눌`,`별`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},是:{kr:`是`,hun:[[`옳을`,`시`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},打:{kr:`打`,hun:[[`칠`,`타`]],source:`AI 판단(화면용 훈 정리) / 정자: Unihan 대조`,note:``},着:{kr:`着`,hun:[[`붙을`,`착`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:`한국 통용 着 (本字 著)`},跟:{kr:`跟`,hun:[[`발뒤꿈치`,`근`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},要:{kr:`要`,hun:[[`요긴할`,`요`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},吃:{kr:`喫`,hun:[[`먹을`,`끽`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: AI 판단(한국 자형)`,note:`중국어 ‘먹다’. 한국 한자음 훈은 정자 喫(끽) 기준`},女:{kr:`女`,hun:[[`계집`,`녀`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},丢:{kr:`丟`,hun:[[`아주 갈`,`주`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},脸:{kr:`臉`,hun:[[`뺨`,`검`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:`중국어 ‘얼굴’`},哭:{kr:`哭`,hun:[[`울`,`곡`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},太:{kr:`太`,hun:[[`클`,`태`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},牛:{kr:`牛`,hun:[[`소`,`우`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},菜:{kr:`菜`,hun:[[`나물`,`채`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},饭:{kr:`飯`,hun:[[`밥`,`반`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},对:{kr:`對`,hun:[[`마주볼`,`대`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},说:{kr:`說`,hun:[[`말씀`,`설`],[`달랠`,`세`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},放:{kr:`放`,hun:[[`놓을`,`방`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},子:{kr:`子`,hun:[[`아들`,`자`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},又:{kr:`又`,hun:[[`또`,`우`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},鱼:{kr:`魚`,hun:[[`물고기`,`어`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},被:{kr:`被`,hun:[[`이불`,`피`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},很:{kr:`很`,hun:[[`매우`,`흔`]],source:`AI 판단(화면용 훈 정리) / 정자: Unihan 대조`,note:`중국어 ‘매우’ 뜻은 한국 훈에 없음`},会:{kr:`會`,hun:[[`모일`,`회`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},帮:{kr:`幫`,hun:[[`도울`,`방`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},忙:{kr:`忙`,hun:[[`바쁠`,`망`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},可:{kr:`可`,hun:[[`옳을`,`가`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},爱:{kr:`愛`,hun:[[`사랑`,`애`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},们:{kr:`們`,hun:[[`들`,`문`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},也:{kr:`也`,hun:[[`어조사`,`야`],[`잇기`,`야`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},用:{kr:`用`,hun:[[`쓸`,`용`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},吧:{kr:`吧`,hun:[[`어조사`,`파`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:`중국어 어기 조사`},半:{kr:`半`,hun:[[`반`,`반`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},比:{kr:`比`,hun:[[`견줄`,`비`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},名:{kr:`名`,hun:[[`이름`,`명`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},真:{kr:`眞`,hun:[[`참`,`진`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: AI 판단(한국 자형)`,note:``},听:{kr:`聽`,hun:[[`들을`,`청`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},得:{kr:`得`,hun:[[`얻을`,`득`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},总:{kr:`總`,hun:[[`다`,`총`],[`거느릴`,`총`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},千:{kr:`千`,hun:[[`일천`,`천`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},百:{kr:`百`,hun:[[`일백`,`백`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},让:{kr:`讓`,hun:[[`사양할`,`양`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},十:{kr:`十`,hun:[[`열`,`십`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},走:{kr:`走`,hun:[[`달릴`,`주`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},班:{kr:`班`,hun:[[`나눌`,`반`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},钱:{kr:`錢`,hun:[[`돈`,`전`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},多:{kr:`多`,hun:[[`많을`,`다`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},练:{kr:`練`,hun:[[`익힐`,`련`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},长:{kr:`長`,hun:[[`긴`,`장`],[`어른`,`장`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},画:{kr:`畫`,hun:[[`그림`,`화`],[`그을`,`획`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},句:{kr:`句`,hun:[[`글귀`,`구`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},九:{kr:`九`,hun:[[`아홉`,`구`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},毛:{kr:`毛`,hun:[[`털`,`모`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},点:{kr:`點`,hun:[[`점`,`점`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},后:{kr:`後`,hun:[[`뒤`,`후`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},门:{kr:`門`,hun:[[`문`,`문`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},找:{kr:`找`,hun:[[`찾을`,`조`]],source:`AI 판단(화면용 훈 정리) / 정자: Unihan 대조`,note:`중국어 ‘찾다’ 뜻은 한국 훈과 다름`},去:{kr:`去`,hun:[[`갈`,`거`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},问:{kr:`問`,hun:[[`물을`,`문`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},冷:{kr:`冷`,hun:[[`찰`,`랭`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},高:{kr:`高`,hun:[[`높을`,`고`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},脚:{kr:`脚`,hun:[[`다리`,`각`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},就:{kr:`就`,hun:[[`나아갈`,`취`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},出:{kr:`出`,hun:[[`날`,`출`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},跳:{kr:`跳`,hun:[[`뛸`,`도`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},难:{kr:`難`,hun:[[`어려울`,`난`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},边:{kr:`邊`,hun:[[`가`,`변`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},把:{kr:`把`,hun:[[`잡을`,`파`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},拿:{kr:`拿`,hun:[[`붙잡을`,`나`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},碗:{kr:`碗`,hun:[[`그릇`,`완`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},羊:{kr:`羊`,hun:[[`양`,`양`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},还:{kr:`還`,hun:[[`돌아올`,`환`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},晚:{kr:`晩`,hun:[[`늦을`,`만`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: AI 판단(한국 자형)`,note:`한국 자형 晩`},看:{kr:`看`,hun:[[`볼`,`간`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},次:{kr:`次`,hun:[[`버금`,`차`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},关:{kr:`關`,hun:[[`관계할`,`관`],[`빗장`,`관`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},刮:{kr:`刮`,hun:[[`긁을`,`괄`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},最:{kr:`最`,hun:[[`가장`,`최`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},斤:{kr:`斤`,hun:[[`근`,`근`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},都:{kr:`都`,hun:[[`도읍`,`도`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},常:{kr:`常`,hun:[[`항상`,`상`]],source:`AI 판단(화면용 훈 정리) / 정자: Unihan 대조`,note:``},雪:{kr:`雪`,hun:[[`눈`,`설`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},送:{kr:`送`,hun:[[`보낼`,`송`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},更:{kr:`更`,hun:[[`다시`,`갱`],[`고칠`,`경`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},穿:{kr:`穿`,hun:[[`뚫을`,`천`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},鞋:{kr:`鞋`,hun:[[`신`,`혜`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},给:{kr:`給`,hun:[[`줄`,`급`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},怕:{kr:`怕`,hun:[[`두려울`,`파`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},灯:{kr:`燈`,hun:[[`등잔`,`등`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},动:{kr:`動`,hun:[[`움직일`,`동`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},唱:{kr:`唱`,hun:[[`노래`,`창`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},角:{kr:`角`,hun:[[`뿔`,`각`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},卖:{kr:`賣`,hun:[[`팔`,`매`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},药:{kr:`藥`,hun:[[`약`,`약`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},和:{kr:`和`,hun:[[`화할`,`화`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},扫:{kr:`掃`,hun:[[`쓸`,`소`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},吗:{kr:`嗎`,hun:[[`어조사`,`마`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:`중국어 의문 조사`},哪:{kr:`哪`,hun:[[`어찌`,`나`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:`중국어 ‘어느’ 용법. 한국 훈 근거 없음`},起:{kr:`起`,hun:[[`일어날`,`기`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},为:{kr:`爲`,hun:[[`할`,`위`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},题:{kr:`題`,hun:[[`제목`,`제`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},病:{kr:`病`,hun:[[`병`,`병`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},早:{kr:`早`,hun:[[`이를`,`조`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},久:{kr:`久`,hun:[[`오랠`,`구`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},加:{kr:`加`,hun:[[`더할`,`가`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},呢:{kr:`呢`,hun:[[`어조사`,`니`]],source:`AI 판단(화면용 훈 정리) / 정자: Unihan 대조`,note:`중국어 어기 조사 용법은 별개`},请:{kr:`請`,hun:[[`청할`,`청`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},坐:{kr:`坐`,hun:[[`앉을`,`좌`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},喝:{kr:`喝`,hun:[[`마실`,`갈`]],source:`AI 판단(화면용 훈 정리) / 정자: Unihan 대조`,note:`중국어 ‘마시다’ 뜻은 한국 훈에 없음`},员:{kr:`員`,hun:[[`인원`,`원`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},买:{kr:`買`,hun:[[`살`,`매`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},辣:{kr:`辣`,hun:[[`매울`,`랄`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},饱:{kr:`飽`,hun:[[`배부를`,`포`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},包:{kr:`包`,hun:[[`쌀`,`포`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},几:{kr:`幾`,hun:[[`몇`,`기`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},位:{kr:`位`,hun:[[`벼슬`,`위`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},鸡:{kr:`鷄`,hun:[[`닭`,`계`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},少:{kr:`少`,hun:[[`적을`,`소`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},贵:{kr:`貴`,hun:[[`귀할`,`귀`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},换:{kr:`換`,hun:[[`바꿀`,`환`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},远:{kr:`遠`,hun:[[`멀`,`원`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},票:{kr:`票`,hun:[[`표`,`표`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},错:{kr:`錯`,hun:[[`어긋날`,`착`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},懂:{kr:`懂`,hun:[[`알`,`동`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:`중국어 ‘이해하다’ 뜻은 한국에서 쓰지 않음`},遍:{kr:`遍`,hun:[[`두루`,`편`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},慢:{kr:`慢`,hun:[[`느릴`,`만`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},洗:{kr:`洗`,hun:[[`씻을`,`세`],[`조촐할`,`선`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},字:{kr:`字`,hun:[[`글자`,`자`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},读:{kr:`讀`,hun:[[`읽을`,`독`],[`구절`,`두`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},照:{kr:`照`,hun:[[`비칠`,`조`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},写:{kr:`寫`,hun:[[`베낄`,`사`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},住:{kr:`住`,hun:[[`살`,`주`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},楼:{kr:`樓`,hun:[[`다락`,`루`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},热:{kr:`熱`,hun:[[`뜨거울`,`열`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},喂:{kr:`喂`,hun:[[`먹일`,`위`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},信:{kr:`信`,hun:[[`믿을`,`신`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},卡:{kr:`卡`,hun:[[`관`,`잡`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:`중국어 ‘카드’ 뜻은 한국 훈과 다름`},电:{kr:`電`,hun:[[`번개`,`전`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},谁:{kr:`誰`,hun:[[`누구`,`수`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},外:{kr:`外`,hun:[[`바깥`,`외`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},等:{kr:`等`,hun:[[`무리`,`등`],[`기다릴`,`등`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},周:{kr:`週`,hun:[[`주일`,`주`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},叫:{kr:`叫`,hun:[[`부르짖을`,`규`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},游:{kr:`游`,hun:[[`헤엄칠`,`유`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``,words:{旅游:`旅遊`,游戏:`遊戲`,游客:`遊客`},alt:{遊:{hun:[[`놀`,`유`]],source:`libhangul hanja.txt`}}},第:{kr:`第`,hun:[[`차례`,`제`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},疼:{kr:`疼`,hun:[[`아플`,`동`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},发:{kr:`發`,hun:[[`필`,`발`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:`머리카락 뜻은 髮(터럭 발)`,words:{头发:`頭髮`},alt:{髮:{hun:[[`터럭`,`발`]],source:`libhangul hanja.txt`}}},过:{kr:`過`,hun:[[`지날`,`과`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},块:{kr:`塊`,hun:[[`흙덩이`,`괴`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},分:{kr:`分`,hun:[[`나눌`,`분`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},零:{kr:`零`,hun:[[`떨어질`,`령`],[`영`,`령`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},东:{kr:`東`,hun:[[`동녘`,`동`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},西:{kr:`西`,hun:[[`서녘`,`서`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},近:{kr:`近`,hun:[[`가까울`,`근`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},月:{kr:`月`,hun:[[`달`,`월`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},搬:{kr:`搬`,hun:[[`옮길`,`반`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},米:{kr:`米`,hun:[[`쌀`,`미`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},茶:{kr:`茶`,hun:[[`차`,`다`],[`차`,`차`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},蓝:{kr:`藍`,hun:[[`쪽`,`람`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},书:{kr:`書`,hun:[[`쓸`,`서`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},离:{kr:`離`,hun:[[`떠날`,`리`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},往:{kr:`往`,hun:[[`갈`,`왕`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},口:{kr:`口`,hun:[[`입`,`구`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},右:{kr:`右`,hun:[[`오른쪽`,`우`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},急:{kr:`急`,hun:[[`급할`,`급`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},记:{kr:`記`,hun:[[`기록할`,`기`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},刚:{kr:`剛`,hun:[[`굳셀`,`강`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},才:{kr:`才`,hun:[[`재주`,`재`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},坏:{kr:`壞`,hun:[[`무너질`,`괴`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},先:{kr:`先`,hun:[[`먼저`,`선`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},累:{kr:`累`,hun:[[`여러`,`루`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},干:{kr:`幹`,hun:[[`줄기`,`간`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:`앱 단어별 정자는 words 참조`,words:{干净:`乾淨`,干什么:`幹什麽`},alt:{幹:{hun:[[`줄기`,`간`]],source:`libhangul hanja.txt`}}},号:{kr:`號`,hun:[[`이름`,`호`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},爬:{kr:`爬`,hun:[[`긁을`,`파`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},啊:{kr:`啊`,hun:[[`어조사`,`아`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:`중국어 감탄 조사`},球:{kr:`球`,hun:[[`공`,`구`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},头:{kr:`頭`,hun:[[`머리`,`두`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},只:{kr:`只`,hun:[[`다만`,`지`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:`마리(隻)는 단어 예외`,words:{一只:`一隻`,两只:`兩隻`},alt:{隻:{hun:[[`외짝`,`척`]],source:`AI 판단`}}},老:{kr:`老`,hun:[[`늙을`,`로`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},忘:{kr:`忘`,hun:[[`잊을`,`망`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},它:{kr:`它`,hun:[[`다를`,`타`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:`중국어 사물 3인칭`},猫:{kr:`猫`,hun:[[`고양이`,`묘`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},本:{kr:`本`,hun:[[`밑`,`본`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},岁:{kr:`歲`,hun:[[`해`,`세`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},课:{kr:`課`,hun:[[`공부할`,`과`],[`과정`,`과`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},些:{kr:`些`,hun:[[`적을`,`사`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},狗:{kr:`狗`,hun:[[`개`,`구`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},条:{kr:`條`,hun:[[`가지`,`조`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},歌:{kr:`歌`,hun:[[`노래`,`가`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},男:{kr:`男`,hun:[[`사내`,`남`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},正:{kr:`正`,hun:[[`바를`,`정`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},元:{kr:`元`,hun:[[`으뜸`,`원`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},市:{kr:`市`,hun:[[`저자`,`시`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},雨:{kr:`雨`,hun:[[`비`,`우`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},床:{kr:`床`,hun:[[`평상`,`상`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},左:{kr:`左`,hun:[[`왼`,`좌`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},笔:{kr:`筆`,hun:[[`붓`,`필`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},张:{kr:`張`,hun:[[`베풀`,`장`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},词:{kr:`詞`,hun:[[`말`,`사`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},但:{kr:`但`,hun:[[`다만`,`단`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},跑:{kr:`跑`,hun:[[`달릴`,`포`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:`한국 훈음 근거 자료 없음`},教:{kr:`敎`,hun:[[`가르칠`,`교`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: AI 판단(한국 자형)`,note:``},室:{kr:`室`,hun:[[`집`,`실`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},进:{kr:`進`,hun:[[`나아갈`,`진`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},每:{kr:`每`,hun:[[`매양`,`매`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},树:{kr:`樹`,hun:[[`나무`,`수`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},晴:{kr:`晴`,hun:[[`갤`,`청`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},肉:{kr:`肉`,hun:[[`고기`,`육`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},踢:{kr:`踢`,hun:[[`찰`,`척`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:`한국 훈음 근거 자료 없음`},完:{kr:`完`,hun:[[`완전할`,`완`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},姓:{kr:`姓`,hun:[[`성`,`성`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},阴:{kr:`陰`,hun:[[`그늘`,`음`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},借:{kr:`借`,hun:[[`빌릴`,`차`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},选:{kr:`選`,hun:[[`가릴`,`선`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},饿:{kr:`餓`,hun:[[`주릴`,`아`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},该:{kr:`該`,hun:[[`마땅`,`해`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},矮:{kr:`矮`,hun:[[`난쟁이`,`왜`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},办:{kr:`辦`,hun:[[`힘들일`,`판`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},纸:{kr:`紙`,hun:[[`종이`,`지`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},变:{kr:`變`,hun:[[`변할`,`변`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},冰:{kr:`氷`,hun:[[`얼음`,`빙`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: AI 판단(한국 자형)`,note:``},草:{kr:`草`,hun:[[`풀`,`초`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},层:{kr:`層`,hun:[[`겹`,`층`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},查:{kr:`査`,hun:[[`조사할`,`사`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: AI 판단(한국 자형)`,note:``},差:{kr:`差`,hun:[[`어긋날`,`차`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},尝:{kr:`嘗`,hun:[[`맛볼`,`상`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},船:{kr:`船`,hun:[[`배`,`선`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},带:{kr:`帶`,hun:[[`띠`,`대`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},南:{kr:`南`,hun:[[`남녘`,`남`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},短:{kr:`短`,hun:[[`짧을`,`단`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},段:{kr:`段`,hun:[[`층계`,`단`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},向:{kr:`向`,hun:[[`향할`,`향`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},封:{kr:`封`,hun:[[`봉할`,`봉`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},收:{kr:`收`,hun:[[`거둘`,`수`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},讲:{kr:`講`,hun:[[`강론할`,`강`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},像:{kr:`像`,hun:[[`형상`,`상`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},河:{kr:`河`,hun:[[`물`,`하`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},或:{kr:`或`,hun:[[`혹`,`혹`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},极:{kr:`極`,hun:[[`극진할`,`극`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},季:{kr:`季`,hun:[[`계절`,`계`]],source:`AI 판단(libhangul 표기와 불일치 또는 없음) / 정자: Unihan 대조`,note:``},接:{kr:`接`,hun:[[`이을`,`접`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},街:{kr:`街`,hun:[[`거리`,`가`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},旧:{kr:`舊`,hun:[[`옛`,`구`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},渴:{kr:`渴`,hun:[[`목마를`,`갈`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},刻:{kr:`刻`,hun:[[`새길`,`각`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},双:{kr:`雙`,hun:[[`짝`,`쌍`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},辆:{kr:`輛`,hun:[[`수레`,`량`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},聊:{kr:`聊`,hun:[[`애오라지`,`료`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},胖:{kr:`胖`,hun:[[`살찔`,`반`]],source:`AI 판단(화면용 훈 정리) / 정자: Unihan 대조`,note:``},骑:{kr:`騎`,hun:[[`말탈`,`기`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},伞:{kr:`傘`,hun:[[`우산`,`산`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},声:{kr:`聲`,hun:[[`소리`,`성`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},受:{kr:`受`,hun:[[`받을`,`수`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},瘦:{kr:`瘦`,hun:[[`파리할`,`수`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},刷:{kr:`刷`,hun:[[`인쇄할`,`쇄`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},糖:{kr:`糖`,hun:[[`엿`,`당`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},甜:{kr:`甜`,hun:[[`달`,`첨`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:`한국 훈음 근거 자료 없음`},挺:{kr:`挺`,hun:[[`빼어날`,`정`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},腿:{kr:`腿`,hun:[[`넓적다리`,`퇴`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},牙:{kr:`牙`,hun:[[`어금니`,`아`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},养:{kr:`養`,hun:[[`기를`,`양`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},页:{kr:`頁`,hun:[[`머리`,`혈`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},越:{kr:`越`,hun:[[`넘을`,`월`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},脏:{kr:`髒`,hun:[[`더러울`,`장`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``,words:{脏了:`髒了`},alt:{髒:{hun:[],source:`훈음 근거 없음`}}},嘴:{kr:`嘴`,hun:[[`부리`,`취`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan 대조`,note:``},排:{kr:`排`,hun:[[`밀칠`,`배`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},按:{kr:`按`,hun:[[`누를`,`안`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},棒:{kr:`棒`,hun:[[`몽둥이`,`봉`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},保:{kr:`保`,hun:[[`지킬`,`보`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},证:{kr:`證`,hun:[[`증거`,`증`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},抱:{kr:`抱`,hun:[[`안을`,`포`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},歉:{kr:`歉`,hun:[[`흉년들`,`겸`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},部:{kr:`部`,hun:[[`떼`,`부`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},倍:{kr:`倍`,hun:[[`곱`,`배`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},科:{kr:`科`,hun:[[`과목`,`과`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},笨:{kr:`笨`,hun:[[`거칠`,`분`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},鼻:{kr:`鼻`,hun:[[`코`,`비`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},毕:{kr:`畢`,hun:[[`마칠`,`필`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},标:{kr:`標`,hun:[[`표시할`,`표`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},格:{kr:`格`,hun:[[`격식`,`격`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},示:{kr:`示`,hun:[[`보일`,`시`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},扬:{kr:`揚`,hun:[[`날릴`,`양`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},饼:{kr:`餅`,hun:[[`떡`,`병`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},并:{kr:`竝`,hun:[[`나란히`,`병`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},播:{kr:`播`,hun:[[`뿌릴`,`파`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},博:{kr:`博`,hun:[[`넓을`,`박`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},断:{kr:`斷`,hun:[[`끊을`,`단`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},够:{kr:`夠`,hun:[[`많을`,`구`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},管:{kr:`管`,hun:[[`주관할`,`관`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},光:{kr:`光`,hun:[[`빛`,`광`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},仅:{kr:`僅`,hun:[[`겨우`,`근`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},擦:{kr:`擦`,hun:[[`문지를`,`찰`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},材:{kr:`材`,hun:[[`재목`,`재`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},观:{kr:`觀`,hun:[[`볼`,`관`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},餐:{kr:`餐`,hun:[[`먹을`,`찬`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},厅:{kr:`廳`,hun:[[`관청`,`청`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},操:{kr:`操`,hun:[[`잡을`,`조`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},厕:{kr:`厠`,hun:[[`뒷간`,`측`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},叶:{kr:`葉`,hun:[[`잎`,`엽`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},产:{kr:`産`,hun:[[`낳을`,`산`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},厂:{kr:`廠`,hun:[[`헛간`,`창`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},速:{kr:`速`,hun:[[`빠를`,`속`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},诚:{kr:`誠`,hun:[[`정성`,`성`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},乘:{kr:`乘`,hun:[[`오를`,`승`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},惊:{kr:`驚`,hun:[[`놀랄`,`경`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},厨:{kr:`廚`,hun:[[`부엌`,`주`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},窗:{kr:`窗`,hun:[[`창`,`창`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},户:{kr:`戶`,hun:[[`지게`,`호`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},此:{kr:`此`,hun:[[`이`,`차`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},粗:{kr:`粗`,hun:[[`거칠`,`조`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},村:{kr:`村`,hun:[[`마을`,`촌`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},存:{kr:`存`,hun:[[`있을`,`존`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},误:{kr:`誤`,hun:[[`그릇할`,`오`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},达:{kr:`達`,hun:[[`통달할`,`달`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},案:{kr:`案`,hun:[[`책상`,`안`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},败:{kr:`敗`,hun:[[`패할`,`패`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},扰:{kr:`擾`,hun:[[`시끄러울`,`요`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},印:{kr:`印`,hun:[[`도장`,`인`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},折:{kr:`折`,hun:[[`꺾을`,`절`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},针:{kr:`針`,hun:[[`바늘`,`침`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},巴:{kr:`巴`,hun:[[`꼬리`,`파`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},量:{kr:`量`,hun:[[`헤아릴`,`량`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},约:{kr:`約`,hun:[[`맺을`,`약`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},袋:{kr:`袋`,hun:[[`자루`,`대`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},导:{kr:`導`,hun:[[`이끌`,`도`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},登:{kr:`登`,hun:[[`오를`,`등`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},低:{kr:`低`,hun:[[`낮을`,`저`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},价:{kr:`價`,hun:[[`값`,`가`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},温:{kr:`溫`,hun:[[`따뜻할`,`온`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},址:{kr:`址`,hun:[[`터`,`지`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},剧:{kr:`劇`,hun:[[`심할`,`극`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},掉:{kr:`掉`,hun:[[`흔들`,`도`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},订:{kr:`訂`,hun:[[`바로잡을`,`정`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},堵:{kr:`堵`,hun:[[`담`,`도`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},肚:{kr:`肚`,hun:[[`밥통`,`두`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},度:{kr:`度`,hun:[[`법도`,`도`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},队:{kr:`隊`,hun:[[`군대`,`대`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},顿:{kr:`頓`,hun:[[`조아릴`,`돈`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},童:{kr:`童`,hun:[[`아이`,`동`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},律:{kr:`律`,hun:[[`법`,`률`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},翻:{kr:`翻`,hun:[[`날`,`번`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},译:{kr:`譯`,hun:[[`번역할`,`역`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},烦:{kr:`煩`,hun:[[`번거로울`,`번`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},恼:{kr:`惱`,hun:[[`괴로워할`,`뇌`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},式:{kr:`式`,hun:[[`법`,`식`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},弃:{kr:`棄`,hun:[[`버릴`,`기`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},松:{kr:`松`,hun:[[`소나무`,`송`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},费:{kr:`費`,hun:[[`쓸`,`비`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},份:{kr:`份`,hun:[],source:`음: libhangul / 훈: AI 판단(통용 훈음) / 정자: Unihan`,note:``},丰:{kr:`豐`,hun:[[`풍년`,`풍`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},富:{kr:`富`,hun:[[`부유할`,`부`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},景:{kr:`景`,hun:[[`볕`,`경`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},否:{kr:`否`,hun:[[`아닐`,`부`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},则:{kr:`則`,hun:[[`법칙`,`칙`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},符:{kr:`符`,hun:[[`부신`,`부`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},幅:{kr:`幅`,hun:[[`폭`,`폭`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},父:{kr:`父`,hun:[[`아비`,`부`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},母:{kr:`母`,hun:[[`어미`,`모`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},亲:{kr:`親`,hun:[[`친할`,`친`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},付:{kr:`付`,hun:[[`줄`,`부`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},负:{kr:`負`,hun:[[`질`,`부`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},责:{kr:`責`,hun:[[`꾸짖을`,`책`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},杂:{kr:`雜`,hun:[[`섞일`,`잡`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},改:{kr:`改`,hun:[[`고칠`,`개`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},赶:{kr:`趕`,hun:[[`쫓을`,`간`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},紧:{kr:`緊`,hun:[[`긴할`,`긴`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},敢:{kr:`敢`,hun:[[`감히`,`감`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},钢:{kr:`鋼`,hun:[[`강철`,`강`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},胳:{kr:`胳`,hun:[[`겨드랑이`,`각`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},膊:{kr:`膊`,hun:[[`팔뚝`,`박`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},资:{kr:`資`,hun:[[`재물`,`자`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},购:{kr:`購`,hun:[[`살`,`구`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},估:{kr:`估`,hun:[[`값`,`고`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},姑:{kr:`姑`,hun:[[`시어미`,`고`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},娘:{kr:`娘`,hun:[[`아가씨`,`낭`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},励:{kr:`勵`,hun:[[`힘쓸`,`려`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},挂:{kr:`掛`,hun:[[`걸`,`괘`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},键:{kr:`鍵`,hun:[[`열쇠`,`건`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},广:{kr:`廣`,hun:[[`넓을`,`광`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},逛:{kr:`逛`,hun:[[`거닐`,`광`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},规:{kr:`規`,hun:[[`법`,`규`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},籍:{kr:`籍`,hun:[[`문서`,`적`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},际:{kr:`際`,hun:[[`사이`,`제`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},汁:{kr:`汁`,hun:[[`즙`,`즙`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},程:{kr:`程`,hun:[[`한도`,`정`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},羞:{kr:`羞`,hun:[[`부끄러울`,`수`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},寒:{kr:`寒`,hun:[[`찰`,`한`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},喊:{kr:`喊`,hun:[[`소리칠`,`함`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},汗:{kr:`汗`,hun:[[`땀`,`한`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},航:{kr:`航`,hun:[[`배`,`항`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},盒:{kr:`盒`,hun:[[`소반 뚜껑`,`합`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},厚:{kr:`厚`,hun:[[`두터울`,`후`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},忽:{kr:`忽`,hun:[[`갑자기`,`홀`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},互:{kr:`互`,hun:[[`서로`,`호`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},联:{kr:`聯`,hun:[[`잇달`,`련`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},怀:{kr:`懷`,hun:[[`품을`,`회`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},疑:{kr:`疑`,hun:[[`의심할`,`의`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},忆:{kr:`憶`,hun:[[`생각`,`억`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},货:{kr:`貨`,hun:[[`재화`,`화`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},获:{kr:`獲`,hun:[[`얻을`,`획`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},奖:{kr:`奬`,hun:[[`장려할`,`장`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},取:{kr:`取`,hun:[[`가질`,`취`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},积:{kr:`積`,hun:[[`쌓을`,`적`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},基:{kr:`基`,hun:[[`터`,`기`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},础:{kr:`礎`,hun:[[`주춧돌`,`초`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},即:{kr:`卽`,hun:[[`곧`,`즉`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},使:{kr:`使`,hun:[[`하여금`,`사`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},划:{kr:`劃`,hun:[[`그을`,`획`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},技:{kr:`技`,hun:[[`재주`,`기`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},术:{kr:`術`,hun:[[`재주`,`술`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},既:{kr:`旣`,hun:[[`이미`,`기`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},继:{kr:`繼`,hun:[[`이을`,`계`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},续:{kr:`續`,hun:[[`이을`,`속`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},寄:{kr:`寄`,hun:[[`부칠`,`기`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},强:{kr:`强`,hun:[[`강할`,`강`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},具:{kr:`具`,hun:[[`갖출`,`구`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},庭:{kr:`庭`,hun:[[`뜰`,`정`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},减:{kr:`減`,hun:[[`덜`,`감`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},建:{kr:`建`,hun:[[`세울`,`건`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},江:{kr:`江`,hun:[[`가람`,`강`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},将:{kr:`將`,hun:[[`장차`,`장`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},降:{kr:`降`,hun:[[`내릴`,`강`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},落:{kr:`落`,hun:[[`떨어질`,`락`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},流:{kr:`流`,hun:[[`흐를`,`류`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},通:{kr:`通`,hun:[[`통할`,`통`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},郊:{kr:`郊`,hun:[[`들`,`교`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},骄:{kr:`驕`,hun:[[`교만할`,`교`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},傲:{kr:`傲`,hun:[[`거만할`,`오`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},授:{kr:`授`,hun:[[`줄`,`수`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},账:{kr:`賬`,hun:[[`치부책`,`장`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},释:{kr:`釋`,hun:[[`풀`,`석`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},尽:{kr:`盡`,hun:[[`다할`,`진`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},禁:{kr:`禁`,hun:[[`금할`,`금`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},止:{kr:`止`,hun:[[`그칠`,`지`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},济:{kr:`濟`,hun:[[`건널`,`제`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},验:{kr:`驗`,hun:[[`시험할`,`험`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},彩:{kr:`彩`,hun:[[`채색`,`채`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},竞:{kr:`競`,hun:[[`겨룰`,`경`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},争:{kr:`爭`,hun:[[`다툴`,`쟁`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},竟:{kr:`竟`,hun:[[`마침내`,`경`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},镜:{kr:`鏡`,hun:[[`거울`,`경`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},究:{kr:`究`,hun:[[`궁리할`,`구`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},例:{kr:`例`,hun:[[`법식`,`례`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},拒:{kr:`拒`,hun:[[`막을`,`거`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},绝:{kr:`絶`,hun:[[`끊을`,`절`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},距:{kr:`距`,hun:[[`상거할`,`거`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},聚:{kr:`聚`,hun:[[`모을`,`취`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},虑:{kr:`慮`,hun:[[`생각할`,`려`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},棵:{kr:`棵`,hun:[],source:`훈음: 없음 / 정자: Unihan (자동 선택, 미검수)`,note:``},咳:{kr:`咳`,hun:[[`기침`,`해`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},嗽:{kr:`嗽`,hun:[[`기침할`,`수`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},惜:{kr:`惜`,hun:[[`아낄`,`석`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},克:{kr:`克`,hun:[[`이길`,`극`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},肯:{kr:`肯`,hun:[[`즐길`,`긍`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},恐:{kr:`恐`,hun:[[`두려울`,`공`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},苦:{kr:`苦`,hun:[[`쓸`,`고`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},递:{kr:`遞`,hun:[[`갈마들`,`체`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},垃:{kr:`垃`,hun:[],source:`훈음: 없음 / 정자: Unihan (자동 선택, 미검수)`,note:``},圾:{kr:`圾`,hun:[[`위태할`,`급`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},拉:{kr:`拉`,hun:[[`끌`,`랍`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},懒:{kr:`懶`,hun:[[`게으를`,`라`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},浪:{kr:`浪`,hun:[[`물결`,`낭`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},漫:{kr:`漫`,hun:[[`질펀할`,`만`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},貌:{kr:`貌`,hun:[[`얼굴`,`모`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},厉:{kr:`厲`,hun:[[`갈`,`려`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},俩:{kr:`倆`,hun:[[`재주`,`량`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},连:{kr:`連`,hun:[[`잇닿을`,`련`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},列:{kr:`列`,hun:[[`벌일`,`렬`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},食:{kr:`食`,hun:[[`밥`,`식`],[`먹을`,`식`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},另:{kr:`另`,hun:[[`나눌`,`령`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},利:{kr:`利`,hun:[[`이로울`,`리`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},麻:{kr:`麻`,hun:[[`삼`,`마`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},馒:{kr:`饅`,hun:[[`만두`,`만`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},巾:{kr:`巾`,hun:[[`수건`,`건`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},丽:{kr:`麗`,hun:[[`고울`,`려`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},梦:{kr:`夢`,hun:[[`꿈`,`몽`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},免:{kr:`免`,hun:[[`면할`,`면`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},秒:{kr:`秒`,hun:[[`분초`,`초`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},民:{kr:`民`,hun:[[`백성`,`민`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},族:{kr:`族`,hun:[[`겨레`,`족`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},耐:{kr:`耐`,hun:[[`견딜`,`내`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},性:{kr:`性`,hun:[[`성품`,`성`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},内:{kr:`內`,hun:[[`안`,`내`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},龄:{kr:`齡`,hun:[[`나이`,`령`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},农:{kr:`農`,hun:[[`농사`,`농`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},弄:{kr:`弄`,hun:[[`희롱할`,`농`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},暖:{kr:`暖`,hun:[[`따뜻할`,`난`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},偶:{kr:`偶`,hun:[[`짝지울`,`우`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},尔:{kr:`爾`,hun:[[`너`,`이`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},牌:{kr:`牌`,hun:[[`패`,`패`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},判:{kr:`判`,hun:[[`판단할`,`판`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},陪:{kr:`陪`,hun:[[`모실`,`배`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},批:{kr:`批`,hun:[[`비평할`,`비`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},评:{kr:`評`,hun:[[`평론할`,`평`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},皮:{kr:`皮`,hun:[[`가죽`,`피`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},肤:{kr:`膚`,hun:[[`살갗`,`부`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},脾:{kr:`脾`,hun:[[`지라`,`비`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},篇:{kr:`篇`,hun:[[`책`,`편`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},乒:{kr:`乒`,hun:[],source:`훈음: 없음 / 정자: Unihan (자동 선택, 미검수)`,note:``},乓:{kr:`乓`,hun:[],source:`훈음: 없음 / 정자: Unihan (자동 선택, 미검수)`,note:``},葡:{kr:`葡`,hun:[[`포도`,`포`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},萄:{kr:`萄`,hun:[[`포도`,`도`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},普:{kr:`普`,hun:[[`널리`,`보`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},签:{kr:`簽`,hun:[[`농`,`첨`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},敲:{kr:`敲`,hun:[[`두드릴`,`고`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},桥:{kr:`橋`,hun:[[`다리`,`교`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},戚:{kr:`戚`,hun:[[`친척`,`척`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},青:{kr:`靑`,hun:[[`푸를`,`청`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},况:{kr:`況`,hun:[[`하물며`,`황`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},庆:{kr:`慶`,hun:[[`경사`,`경`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},迷:{kr:`迷`,hun:[[`미혹할`,`미`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},缺:{kr:`缺`,hun:[[`이지러질`,`결`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},却:{kr:`却`,hun:[[`물리칠`,`각`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},确:{kr:`確`,hun:[[`굳을`,`확`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},闹:{kr:`鬧`,hun:[[`시끄러울`,`뇨`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},任:{kr:`任`,hun:[[`맡길`,`임`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},何:{kr:`何`,hun:[[`어찌`,`하`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},扔:{kr:`扔`,hun:[[`던질`,`잉`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},仍:{kr:`仍`,hun:[[`인할`,`잉`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},散:{kr:`散`,hun:[[`흩을`,`산`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},森:{kr:`森`,hun:[[`수풀`,`삼`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},林:{kr:`林`,hun:[[`수풀`,`림`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},伤:{kr:`傷`,hun:[[`상처`,`상`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},品:{kr:`品`,hun:[[`물건`,`품`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},稍:{kr:`稍`,hun:[[`점점`,`초`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},社:{kr:`社`,hun:[[`모일`,`사`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},摄:{kr:`攝`,hun:[[`몰아 잡을`,`섭`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},氏:{kr:`氏`,hun:[[`성`,`씨`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},申:{kr:`申`,hun:[[`펼`,`신`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},深:{kr:`深`,hun:[[`깊을`,`심`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},甚:{kr:`甚`,hun:[[`심할`,`심`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},至:{kr:`至`,hun:[[`이를`,`지`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},剩:{kr:`剩`,hun:[[`남을`,`잉`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},傅:{kr:`傅`,hun:[[`스승`,`부`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},纪:{kr:`紀`,hun:[[`벼리`,`기`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},频:{kr:`頻`,hun:[[`자주`,`빈`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},拾:{kr:`拾`,hun:[[`주울`,`습`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},首:{kr:`首`,hun:[[`머리`,`수`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},售:{kr:`售`,hun:[[`팔`,`수`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},输:{kr:`輸`,hun:[[`보낼`,`수`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},悉:{kr:`悉`,hun:[[`모두`,`실`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},暑:{kr:`暑`,hun:[[`더울`,`서`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},帅:{kr:`帥`,hun:[[`장수`,`수`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},序:{kr:`序`,hun:[[`차례`,`서`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},硕:{kr:`碩`,hun:[[`클`,`석`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},死:{kr:`死`,hun:[[`죽을`,`사`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},塑:{kr:`塑`,hun:[[`흙 빚을`,`소`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},酸:{kr:`酸`,hun:[[`실`,`산`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},孙:{kr:`孫`,hun:[[`손자`,`손`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},台:{kr:`臺`,hun:[[`대`,`대`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},抬:{kr:`擡`,hun:[[`들`,`대`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},态:{kr:`態`,hun:[[`모양`,`태`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},谈:{kr:`談`,hun:[[`말씀`,`담`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},汤:{kr:`湯`,hun:[[`물 끓일`,`탕`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},躺:{kr:`躺`,hun:[[`누울`,`당`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},趟:{kr:`趟`,hun:[],source:`훈음: 없음 / 정자: Unihan (자동 선택, 미검수)`,note:``},讨:{kr:`討`,hun:[[`칠`,`토`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},论:{kr:`論`,hun:[[`말할`,`논`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},厌:{kr:`厭`,hun:[[`싫어할`,`염`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},供:{kr:`供`,hun:[[`이바지할`,`공`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},醒:{kr:`醒`,hun:[[`깰`,`성`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},填:{kr:`填`,hun:[[`메울`,`전`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},停:{kr:`停`,hun:[[`머무를`,`정`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},桶:{kr:`桶`,hun:[[`엿되들이 통`,`통`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},痛:{kr:`痛`,hun:[[`아플`,`통`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},土:{kr:`土`,hun:[[`흙`,`토`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},推:{kr:`推`,hun:[[`밀`,`추`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},脱:{kr:`脫`,hun:[[`벗어날`,`탈`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},袜:{kr:`襪`,hun:[[`버선`,`말`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},套:{kr:`套`,hun:[[`씌울`,`투`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},危:{kr:`危`,hun:[[`위태할`,`위`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},险:{kr:`險`,hun:[[`험할`,`험`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},章:{kr:`章`,hun:[[`글`,`장`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},污:{kr:`污`,hun:[[`더러울`,`오`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},染:{kr:`染`,hun:[[`물들`,`염`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},无:{kr:`無`,hun:[[`없을`,`무`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},柿:{kr:`柿`,hun:[[`감`,`시`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},吸:{kr:`吸`,hun:[[`마실`,`흡`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},引:{kr:`引`,hun:[[`끌`,`인`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},细:{kr:`細`,hun:[[`가늘`,`세`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},咸:{kr:`鹹`,hun:[[`짤`,`함`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},线:{kr:`線`,hun:[[`줄`,`선`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},羡:{kr:`羨`,hun:[[`부러워할`,`선`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},慕:{kr:`慕`,hun:[[`그리워할`,`모`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},详:{kr:`詳`,hun:[[`자세할`,`상`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},项:{kr:`項`,hun:[[`항목`,`항`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},伙:{kr:`夥`,hun:[[`많을`,`과`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},组:{kr:`組`,hun:[[`짤`,`조`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},效:{kr:`效`,hun:[[`본받을`,`효`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},辛:{kr:`辛`,hun:[[`매울`,`신`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},奋:{kr:`奮`,hun:[[`떨칠`,`분`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},幸:{kr:`幸`,hun:[[`다행할`,`행`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},福:{kr:`福`,hun:[[`복`,`복`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},兄:{kr:`兄`,hun:[[`맏이`,`형`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},修:{kr:`修`,hun:[[`닦을`,`수`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},许:{kr:`許`,hun:[[`허락할`,`허`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},压:{kr:`壓`,hun:[[`누를`,`압`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},膏:{kr:`膏`,hun:[[`기름`,`고`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},亚:{kr:`亞`,hun:[[`버금`,`아`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},洲:{kr:`洲`,hun:[[`섬`,`주`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},烟:{kr:`煙`,hun:[[`연기`,`연`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},严:{kr:`嚴`,hun:[[`엄할`,`엄`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},研:{kr:`研`,hun:[[`갈`,`연`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},盐:{kr:`鹽`,hun:[[`소금`,`염`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},邀:{kr:`邀`,hun:[[`맞을`,`요`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},钥:{kr:`鑰`,hun:[[`자물쇠`,`약`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},匙:{kr:`匙`,hun:[[`숟가락`,`시`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},切:{kr:`切`,hun:[[`끊을`,`절`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},艺:{kr:`藝`,hun:[[`재주`,`예`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},象:{kr:`象`,hun:[[`코끼리`,`상`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},赢:{kr:`贏`,hun:[[`이길`,`영`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},聘:{kr:`聘`,hun:[[`부를`,`빙`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},永:{kr:`永`,hun:[[`길`,`영`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},勇:{kr:`勇`,hun:[[`날랠`,`용`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},优:{kr:`優`,hun:[[`넉넉할`,`우`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},秀:{kr:`秀`,hun:[[`빼어날`,`수`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},幽:{kr:`幽`,hun:[[`그윽할`,`유`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},默:{kr:`默`,hun:[[`묵묵할`,`묵`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},尤:{kr:`尤`,hun:[[`더욱`,`우`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},谊:{kr:`誼`,hun:[[`정`,`의`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},愉:{kr:`愉`,hun:[[`즐거울`,`유`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},预:{kr:`預`,hun:[[`미리`,`예`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},原:{kr:`原`,hun:[[`근본`,`원`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},谅:{kr:`諒`,hun:[[`믿을`,`량`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},阅:{kr:`閱`,hun:[[`볼`,`열`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},云:{kr:`雲`,hun:[[`구름`,`운`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},允:{kr:`允`,hun:[[`미쁠`,`윤`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},志:{kr:`志`,hun:[[`뜻`,`지`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},暂:{kr:`暫`,hun:[[`잠깐`,`잠`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},晨:{kr:`晨`,hun:[[`새벽`,`신`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},增:{kr:`增`,hun:[[`더할`,`증`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},整:{kr:`整`,hun:[[`가지런할`,`정`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},支:{kr:`支`,hun:[[`지탱할`,`지`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},值:{kr:`值`,hun:[[`값`,`치`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},职:{kr:`職`,hun:[[`벼슬`,`직`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},植:{kr:`植`,hun:[[`심을`,`식`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},指:{kr:`指`,hun:[[`가리킬`,`지`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},质:{kr:`質`,hun:[[`바탕`,`질`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},围:{kr:`圍`,hun:[[`에워쌀`,`위`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},贺:{kr:`賀`,hun:[[`축하할`,`하`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},著:{kr:`著`,hun:[[`나타날`,`저`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},专:{kr:`專`,hun:[[`오로지`,`전`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},转:{kr:`轉`,hun:[[`구를`,`전`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},赚:{kr:`賺`,hun:[[`속일`,`잠`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},装:{kr:`裝`,hun:[[`꾸밀`,`장`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},仔:{kr:`仔`,hun:[[`자세할`,`자`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},尊:{kr:`尊`,hun:[[`존귀할`,`존`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},座:{kr:`座`,hun:[[`자리`,`좌`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},哎:{kr:`哎`,hun:[],source:`훈음: 없음 / 정자: Unihan (자동 선택, 미검수)`,note:``},呀:{kr:`呀`,hun:[[`입 벌릴`,`하`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},唉:{kr:`唉`,hun:[[`대답하는 소리`,`애`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},慰:{kr:`慰`,hun:[[`위로할`,`위`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},暗:{kr:`暗`,hun:[[`어두울`,`암`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},熬:{kr:`熬`,hun:[[`볶을`,`오`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},握:{kr:`握`,hun:[[`잡을`,`악`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},傍:{kr:`傍`,hun:[[`곁`,`방`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},裹:{kr:`裹`,hun:[[`쌀`,`과`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},含:{kr:`含`,hun:[[`머금을`,`함`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},括:{kr:`括`,hun:[[`묶을`,`괄`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},薄:{kr:`薄`,hun:[[`엷을`,`박`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},宝:{kr:`寶`,hun:[[`보배`,`보`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},贝:{kr:`貝`,hun:[[`조개`,`패`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},怨:{kr:`怨`,hun:[[`원망할`,`원`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},暴:{kr:`暴`,hun:[[`사나울`,`포`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},领:{kr:`領`,hun:[[`거느릴`,`령`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},喻:{kr:`喻`,hun:[[`깨우칠`,`유`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},彼:{kr:`彼`,hun:[[`저`,`피`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},闭:{kr:`閉`,hun:[[`닫을`,`폐`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},幕:{kr:`幕`,hun:[[`장막`,`막`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},避:{kr:`避`,hun:[[`피할`,`피`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},拨:{kr:`撥`,hun:[[`다스릴`,`발`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},玻:{kr:`玻`,hun:[[`유리`,`파`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},璃:{kr:`璃`,hun:[[`유리`,`리`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},良:{kr:`良`,hun:[[`어질`,`량`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},采:{kr:`採`,hun:[[`캘`,`채`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},访:{kr:`訪`,hun:[[`찾을`,`방`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},藏:{kr:`藏`,hun:[[`감출`,`장`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},册:{kr:`冊`,hun:[[`책`,`책`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},测:{kr:`測`,hun:[[`측량할`,`측`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},曾:{kr:`曾`,hun:[[`일찍`,`증`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},叉:{kr:`叉`,hun:[[`깍지낄`,`차`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},插:{kr:`插`,hun:[[`꽂을`,`삽`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},拆:{kr:`拆`,hun:[[`터질`,`탁`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},朝:{kr:`朝`,hun:[[`아침`,`조`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},吵:{kr:`吵`,hun:[[`떠들`,`초`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},祸:{kr:`禍`,hun:[[`재앙`,`화`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},库:{kr:`庫`,hun:[[`곳집`,`고`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},厢:{kr:`廂`,hun:[[`행랑`,`상`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},彻:{kr:`徹`,hun:[[`통할`,`철`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},称:{kr:`稱`,hun:[[`일컬을`,`칭`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},赞:{kr:`讚`,hun:[[`기릴`,`찬`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},立:{kr:`立`,hun:[[`설`,`립`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},承:{kr:`承`,hun:[[`이을`,`승`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},橙:{kr:`橙`,hun:[[`등자나무`,`등`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},池:{kr:`池`,hun:[[`못`,`지`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},尺:{kr:`尺`,hun:[[`자`,`척`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},翅:{kr:`翅`,hun:[[`날개`,`시`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},膀:{kr:`膀`,hun:[[`오줌통`,`방`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},冲:{kr:`衝`,hun:[[`찌를`,`충`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},虫:{kr:`蟲`,hun:[[`벌레`,`충`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},宠:{kr:`寵`,hun:[[`사랑할`,`총`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},抽:{kr:`抽`,hun:[[`뺄`,`추`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},丑:{kr:`醜`,hun:[[`추할`,`추`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},臭:{kr:`臭`,hun:[[`냄새`,`취`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},版:{kr:`版`,hun:[[`판목`,`판`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},席:{kr:`席`,hun:[[`자리`,`석`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},夕:{kr:`夕`,hun:[[`저녁`,`석`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},统:{kr:`統`,hun:[[`거느릴`,`통`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},创:{kr:`創`,hun:[[`비롯할`,`창`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},造:{kr:`造`,hun:[[`지을`,`조`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},汇:{kr:`匯`,hun:[[`물돌`,`회`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},辞:{kr:`辭`,hun:[[`말`,`사`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},刺:{kr:`刺`,hun:[[`찌를`,`자`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},促:{kr:`促`,hun:[[`재촉할`,`촉`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},销:{kr:`銷`,hun:[[`녹을`,`소`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},催:{kr:`催`,hun:[[`재촉할`,`최`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},款:{kr:`款`,hun:[[`항목`,`관`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},措:{kr:`措`,hun:[[`둘`,`조`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},施:{kr:`施`,hun:[[`베풀`,`시`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},扮:{kr:`扮`,hun:[[`꾸밀`,`분`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},胆:{kr:`膽`,hun:[[`쓸개`,`담`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},厦:{kr:`廈`,hun:[[`큰 집`,`하`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},型:{kr:`型`,hun:[[`거푸집`,`형`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},代:{kr:`代`,hun:[[`대신할`,`대`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},替:{kr:`替`,hun:[[`바꿀`,`체`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},独:{kr:`獨`,hun:[[`홀로`,`독`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},淡:{kr:`淡`,hun:[[`맑을`,`담`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},挡:{kr:`挡`,hun:[[`막을`,`당`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},致:{kr:`致`,hun:[[`이를`,`치`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},录:{kr:`錄`,hun:[[`기록할`,`록`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},敌:{kr:`敵`,hun:[[`대적할`,`적`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},震:{kr:`震`,hun:[[`벼락`,`진`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},器:{kr:`器`,hun:[[`그릇`,`기`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},冻:{kr:`凍`,hun:[[`얼`,`동`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},洞:{kr:`洞`,hun:[[`골`,`동`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},豆:{kr:`豆`,hun:[[`콩`,`두`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},腐:{kr:`腐`,hun:[[`썩을`,`부`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},浆:{kr:`漿`,hun:[[`미음`,`장`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},堆:{kr:`堆`,hun:[[`쌓을`,`퇴`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},伍:{kr:`伍`,hun:[[`五의`,`갖은자`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},吨:{kr:`噸`,hun:[[`톤`,`돈`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},躲:{kr:`躲`,hun:[[`피할`,`타`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},维:{kr:`維`,hun:[[`벼리`,`유`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},布:{kr:`布`,hun:[[`베`,`포`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},挥:{kr:`揮`,hun:[[`휘두를`,`휘`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},罚:{kr:`罰`,hun:[[`벌할`,`벌`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},番:{kr:`番`,hun:[[`차례`,`번`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},茄:{kr:`茄`,hun:[[`가지`,`가`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},繁:{kr:`繁`,hun:[[`많을`,`번`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},荣:{kr:`榮`,hun:[[`영화로울`,`영`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},映:{kr:`映`,hun:[[`비칠`,`영`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},返:{kr:`返`,hun:[[`돌이킬`,`반`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},范:{kr:`範`,hun:[[`법`,`범`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},防:{kr:`防`,hun:[[`막을`,`방`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},仿:{kr:`倣`,hun:[[`본뜰`,`방`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},佛:{kr:`佛`,hun:[[`부처`,`불`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},类:{kr:`類`,hun:[[`무리`,`류`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},配:{kr:`配`,hun:[[`짝`,`배`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},析:{kr:`析`,hun:[[`가를`,`석`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},享:{kr:`享`,hun:[[`누릴`,`향`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},纷:{kr:`紛`,hun:[[`어지러울`,`분`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},斗:{kr:`鬪`,hun:[[`싸울`,`투`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},疯:{kr:`瘋`,hun:[[`두풍`,`풍`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},狂:{kr:`狂`,hun:[[`미칠`,`광`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},扶:{kr:`扶`,hun:[[`도울`,`부`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},妇:{kr:`婦`,hun:[[`며느리`,`부`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},制:{kr:`制`,hun:[[`억제할`,`제`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},副:{kr:`副`,hun:[[`버금`,`부`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},革:{kr:`革`,hun:[[`가죽`,`혁`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},善:{kr:`善`,hun:[[`착할`,`선`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},盖:{kr:`蓋`,hun:[[`덮을`,`개`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},念:{kr:`念`,hun:[[`생각`,`념`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},档:{kr:`檔`,hun:[[`책상`,`당`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},搞:{kr:`搞`,hun:[],source:`훈음: 없음 / 정자: Unihan (자동 선택, 미검수)`,note:``},曲:{kr:`曲`,hun:[[`굽을`,`곡`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},隔:{kr:`隔`,hun:[[`사이 뜰`,`격`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},寓:{kr:`寓`,hun:[[`부칠`,`우`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},恭:{kr:`恭`,hun:[[`공손할`,`공`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},贡:{kr:`貢`,hun:[[`바칠`,`공`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},献:{kr:`獻`,hun:[[`바칠`,`헌`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},沟:{kr:`溝`,hun:[[`개천`,`구`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},构:{kr:`構`,hun:[[`얽을`,`구`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},古:{kr:`古`,hun:[[`옛`,`고`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},掌:{kr:`掌`,hun:[[`손바닥`,`장`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},固:{kr:`固`,hun:[[`굳을`,`고`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},冠:{kr:`冠`,hun:[[`갓`,`관`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},军:{kr:`軍`,hun:[[`군사`,`군`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},临:{kr:`臨`,hun:[[`임할`,`림`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},泛:{kr:`泛`,hun:[[`뜰`,`범`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},柜:{kr:`櫃`,hun:[[`상자`,`궤`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},滚:{kr:`滾`,hun:[[`흐를`,`곤`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},哈:{kr:`哈`,hun:[[`한 모금`,`합`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},猴:{kr:`猴`,hun:[[`원숭이`,`후`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},胡:{kr:`胡`,hun:[[`오랑캐`,`호`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},湖:{kr:`湖`,hun:[[`호수`,`호`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},蝴:{kr:`蝴`,hun:[[`나비`,`호`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},蝶:{kr:`蝶`,hun:[[`나비`,`접`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},滑:{kr:`滑`,hun:[[`미끄러울`,`활`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},缓:{kr:`緩`,hun:[[`느릴`,`완`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},灰:{kr:`灰`,hun:[[`재`,`회`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},恢:{kr:`恢`,hun:[[`넓을`,`회`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},率:{kr:`率`,hun:[[`비율`,`률`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},伴:{kr:`伴`,hun:[[`짝`,`반`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},肌:{kr:`肌`,hun:[[`살`,`기`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},烈:{kr:`烈`,hun:[[`매울`,`렬`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},诊:{kr:`診`,hun:[[`볼`,`진`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},疾:{kr:`疾`,hun:[[`병`,`질`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},集:{kr:`集`,hun:[[`모일`,`집`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},挤:{kr:`擠`,hun:[[`물리칠`,`제`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},载:{kr:`載`,hun:[[`실을`,`재`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},嘉:{kr:`嘉`,hun:[[`아름다울`,`가`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},甲:{kr:`甲`,hun:[[`갑옷`,`갑`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},驾:{kr:`駕`,hun:[[`멍에`,`가`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},驶:{kr:`駛`,hun:[[`달릴`,`사`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},架:{kr:`架`,hun:[[`시렁`,`가`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},艰:{kr:`艱`,hun:[[`어려울`,`간`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},捡:{kr:`撿`,hun:[[`잡을`,`검`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},肥:{kr:`肥`,hun:[[`살찔`,`비`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},剪:{kr:`剪`,hun:[[`가위`,`전`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},设:{kr:`設`,hun:[[`베풀`,`설`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},筑:{kr:`築`,hun:[[`쌓을`,`축`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},渐:{kr:`漸`,hun:[[`점점`,`점`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},述:{kr:`述`,hun:[[`펼`,`술`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},浇:{kr:`澆`,hun:[[`물 댈`,`요`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},阶:{kr:`階`,hun:[[`섬돌`,`계`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},触:{kr:`觸`,hun:[[`닿을`,`촉`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},届:{kr:`屆`,hun:[[`이를`,`계`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},谨:{kr:`謹`,hun:[[`삼갈`,`근`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},慎:{kr:`慎`,hun:[[`삼갈`,`신`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},营:{kr:`營`,hun:[[`경영할`,`영`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},橘:{kr:`橘`,hun:[[`귤나무`,`귤`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},巨:{kr:`巨`,hun:[[`클`,`거`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},捐:{kr:`捐`,hun:[[`버릴`,`연`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},靠:{kr:`靠`,hun:[[`기댈`,`고`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},颗:{kr:`顆`,hun:[[`낟알`,`과`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},控:{kr:`控`,hun:[[`당길`,`공`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},宽:{kr:`寬`,hun:[[`너그러울`,`관`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},亏:{kr:`虧`,hun:[[`이지러질`,`휴`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},昆:{kr:`昆`,hun:[[`형`,`곤`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},扩:{kr:`擴`,hun:[[`넓힐`,`확`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},源:{kr:`源`,hun:[[`근원`,`원`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},劳:{kr:`勞`,hun:[[`수고할`,`노`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},婆:{kr:`婆`,hun:[[`할머니`,`파`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},姥:{kr:`姥`,hun:[[`할미`,`모`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},泪:{kr:`淚`,hun:[[`눈물`,`루`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},似:{kr:`似`,hun:[[`같을`,`사`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},厘:{kr:`釐`,hun:[[`다스릴`,`리`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},梨:{kr:`梨`,hun:[[`배나무`,`리`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},润:{kr:`潤`,hun:[[`불을`,`윤`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},益:{kr:`益`,hun:[[`더할`,`익`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},恋:{kr:`戀`,hun:[[`사모할`,`련`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},粮:{kr:`糧`,hun:[[`양식`,`량`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},灵:{kr:`靈`,hun:[[`신령`,`령`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},域:{kr:`域`,hun:[[`경계`,`역`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},令:{kr:`令`,hun:[[`하여금`,`령`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},浏:{kr:`瀏`,hun:[[`맑을`,`류`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},览:{kr:`覽`,hun:[[`볼`,`람`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},漏:{kr:`漏`,hun:[[`샐`,`누`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},陆:{kr:`陸`,hun:[[`뭍`,`륙`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},逻:{kr:`邏`,hun:[[`순라`,`라`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},辑:{kr:`輯`,hun:[[`모을`,`집`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},骂:{kr:`罵`,hun:[[`욕할`,`매`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},碌:{kr:`碌`,hun:[[`녹록할`,`록`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},玫:{kr:`玫`,hun:[[`매괴`,`매`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},瑰:{kr:`瑰`,hun:[[`슬이름`,`괴`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},媒:{kr:`媒`,hun:[[`중매`,`매`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},魅:{kr:`魅`,hun:[[`도깨비`,`매`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},秘:{kr:`秘`,hun:[[`숨길`,`비`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},描:{kr:`描`,hun:[[`그릴`,`묘`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},显:{kr:`顯`,hun:[[`나타날`,`현`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},摸:{kr:`摸`,hun:[[`찾을`,`모`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},糊:{kr:`糊`,hun:[[`풀`,`호`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},陌:{kr:`陌`,hun:[[`두렁`,`맥`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},某:{kr:`某`,hun:[[`아무`,`모`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},木:{kr:`木`,hun:[[`나무`,`목`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},浓:{kr:`濃`,hun:[[`짙을`,`농`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},哦:{kr:`哦`,hun:[[`놀람의 어조사`,`아`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},欧:{kr:`歐`,hun:[[`토할`,`구`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},派:{kr:`派`,hun:[[`물 갈래`,`파`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},培:{kr:`培`,hun:[[`북돋을`,`배`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},训:{kr:`訓`,hun:[[`가르칠`,`훈`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},赔:{kr:`賠`,hun:[[`물어줄`,`배`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},盆:{kr:`盆`,hun:[[`동이`,`분`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},匹:{kr:`匹`,hun:[[`짝`,`필`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},骗:{kr:`騙`,hun:[[`속일`,`편`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},拼:{kr:`拼`,hun:[],source:`훈음: 없음 / 정자: Unihan (자동 선택, 미검수)`,note:``},衡:{kr:`衡`,hun:[[`저울대`,`형`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},均:{kr:`均`,hun:[[`고를`,`균`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},凭:{kr:`憑`,hun:[[`기댈`,`빙`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},屏:{kr:`屛`,hun:[[`병풍`,`병`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},齐:{kr:`齊`,hun:[[`가지런할`,`제`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},余:{kr:`餘`,hun:[[`남을`,`여`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},迹:{kr:`跡`,hun:[[`자취`,`적`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},企:{kr:`企`,hun:[[`꾀할`,`기`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},浅:{kr:`淺`,hun:[[`얕을`,`천`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},欠:{kr:`欠`,hun:[[`하품`,`흠`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},抢:{kr:`搶`,hun:[[`빼앗을`,`창`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},悄:{kr:`悄`,hun:[[`근심할`,`초`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},勤:{kr:`勤`,hun:[[`부지런할`,`근`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},绪:{kr:`緖`,hun:[[`실마리`,`서`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},穷:{kr:`窮`,hun:[[`다할`,`궁`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},趋:{kr:`趨`,hun:[[`달아날`,`추`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},势:{kr:`勢`,hun:[[`형세`,`세`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},权:{kr:`權`,hun:[[`권세`,`권`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},劝:{kr:`勸`,hun:[[`권할`,`권`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},乏:{kr:`乏`,hun:[[`모자랄`,`핍`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},群:{kr:`群`,hun:[[`무리`,`군`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},燃:{kr:`燃`,hun:[[`탈`,`연`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},绕:{kr:`繞`,hun:[[`두를`,`요`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},币:{kr:`幣`,hun:[[`폐백`,`폐`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},忍:{kr:`忍`,hun:[[`참을`,`인`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},软:{kr:`軟`,hun:[[`부드러울`,`연`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},弱:{kr:`弱`,hun:[[`약할`,`약`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},洒:{kr:`灑`,hun:[[`뿌릴`,`쇄`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},漠:{kr:`漠`,hun:[[`사막`,`막`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},傻:{kr:`傻`,hun:[[`어리석을`,`사`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},晒:{kr:`曬`,hun:[[`쬘`,`쇄`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},删:{kr:`刪`,hun:[[`깎을`,`산`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},扇:{kr:`扇`,hun:[[`부채`,`선`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},擅:{kr:`擅`,hun:[[`멋대로`,`천`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},赏:{kr:`賞`,hun:[[`상줄`,`상`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},升:{kr:`升`,hun:[[`되`,`승`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},涨:{kr:`漲`,hun:[[`불을`,`창`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},舍:{kr:`捨`,hun:[[`버릴`,`사`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},置:{kr:`置`,hun:[[`둘`,`치`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},伸:{kr:`伸`,hun:[[`펼`,`신`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},肖:{kr:`肖`,hun:[[`닮을`,`초`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},胜:{kr:`勝`,hun:[[`이길`,`승`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},眠:{kr:`眠`,hun:[[`잘`,`면`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},诗:{kr:`詩`,hun:[[`시`,`시`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},湿:{kr:`濕`,hun:[[`젖을`,`습`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},石:{kr:`石`,hun:[[`돌`,`석`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},践:{kr:`踐`,hun:[[`밟을`,`천`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},卷:{kr:`捲`,hun:[[`말`,`권`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},蔬:{kr:`蔬`,hun:[[`나물`,`소`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},属:{kr:`屬`,hun:[[`무리`,`속`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},鼠:{kr:`鼠`,hun:[[`쥐`,`서`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},摔:{kr:`摔`,hun:[],source:`훈음: 없음 / 정자: Unihan (자동 선택, 미검수)`,note:``},税:{kr:`稅`,hun:[[`구실`,`세`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},私:{kr:`私`,hun:[[`사사`,`사`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},搜:{kr:`搜`,hun:[[`찾을`,`수`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},索:{kr:`索`,hun:[[`찾을`,`색`],[`동아줄`,`삭`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},宿:{kr:`宿`,hun:[[`잘`,`숙`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},碎:{kr:`碎`,hun:[[`부술`,`쇄`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},损:{kr:`損`,hun:[[`덜`,`손`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},缩:{kr:`縮`,hun:[[`줄일`,`축`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},锁:{kr:`鎖`,hun:[[`자물쇠`,`쇄`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},桃:{kr:`桃`,hun:[[`복숭아`,`도`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},殊:{kr:`殊`,hun:[[`다를`,`수`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},征:{kr:`徵`,hun:[[`부를`,`징`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},倡:{kr:`倡`,hun:[[`부를`,`창`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},挑:{kr:`挑`,hun:[[`돋울`,`도`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},战:{kr:`戰`,hun:[[`싸움`,`전`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},贴:{kr:`貼`,hun:[[`붙을`,`첩`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},投:{kr:`投`,hun:[[`던질`,`투`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},团:{kr:`團`,hun:[[`둥글`,`단`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},荐:{kr:`薦`,hun:[[`천거할`,`천`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},拖:{kr:`拖`,hun:[[`끌`,`타`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},形:{kr:`形`,hun:[[`모양`,`형`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},弯:{kr:`彎`,hun:[[`굽을`,`만`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},络:{kr:`絡`,hun:[[`얽을`,`락`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},威:{kr:`威`,hun:[[`위엄`,`위`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},胁:{kr:`脅`,hun:[[`위협할`,`협`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},违:{kr:`違`,hun:[[`어길`,`위`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},唯:{kr:`唯`,hun:[[`오직`,`유`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},伟:{kr:`偉`,hun:[[`클`,`위`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},尾:{kr:`尾`,hun:[[`꼬리`,`미`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},未:{kr:`未`,hun:[[`아닐`,`미`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},胃:{kr:`胃`,hun:[[`밥통`,`위`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},稳:{kr:`穩`,hun:[[`편안할`,`온`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},卧:{kr:`臥`,hun:[[`누울`,`와`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},奈:{kr:`奈`,hun:[[`어찌`,`내`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},限:{kr:`限`,hun:[[`한정할`,`한`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},武:{kr:`武`,hun:[[`굳셀`,`무`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},蹈:{kr:`蹈`,hun:[[`밟을`,`도`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},雾:{kr:`霧`,hun:[[`안개`,`무`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},闲:{kr:`閑`,hun:[[`한가할`,`한`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},县:{kr:`縣`,hun:[[`매달릴`,`현`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},状:{kr:`狀`,hun:[[`형상`,`상`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},橡:{kr:`橡`,hun:[[`상수리나무`,`상`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},协:{kr:`協`,hun:[[`조화할`,`협`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},斜:{kr:`斜`,hun:[[`비낄`,`사`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},欣:{kr:`欣`,hun:[[`기뻐할`,`흔`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},郎:{kr:`郎`,hun:[[`사나이`,`낭`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},宣:{kr:`宣`,hun:[[`베풀`,`선`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},寻:{kr:`尋`,hun:[[`찾을`,`심`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},询:{kr:`詢`,hun:[[`물을`,`순`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},迅:{kr:`迅`,hun:[[`빠를`,`신`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},押:{kr:`押`,hun:[[`누를`,`압`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},齿:{kr:`齒`,hun:[[`이`,`치`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},延:{kr:`延`,hun:[[`늘일`,`연`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},肃:{kr:`肅`,hun:[[`엄숙할`,`숙`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},沿:{kr:`沿`,hun:[[`따를`,`연`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},腰:{kr:`腰`,hun:[[`허리`,`요`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},摇:{kr:`搖`,hun:[[`흔들`,`요`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},咬:{kr:`咬`,hun:[[`물`,`교`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},旦:{kr:`旦`,hun:[[`아침`,`단`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},疗:{kr:`療`,hun:[[`병고칠`,`료`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},依:{kr:`依`,hun:[[`의지할`,`의`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},遗:{kr:`遺`,hun:[[`남길`,`유`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},憾:{kr:`憾`,hun:[[`섭섭할`,`감`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},乙:{kr:`乙`,hun:[[`새`,`을`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},亿:{kr:`億`,hun:[[`억`,`억`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},义:{kr:`義`,hun:[[`옳을`,`의`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},素:{kr:`素`,hun:[[`본디`,`소`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},硬:{kr:`硬`,hun:[[`굳을`,`경`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},拥:{kr:`擁`,hun:[[`안을`,`옹`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},惠:{kr:`惠`,hun:[[`은혜`,`혜`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},悠:{kr:`悠`,hun:[[`멀`,`유`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},局:{kr:`局`,hun:[[`판`,`국`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},犹:{kr:`猶`,hun:[[`오히려`,`유`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},豫:{kr:`豫`,hun:[[`미리`,`예`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},幼:{kr:`幼`,hun:[[`어릴`,`유`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},娱:{kr:`娛`,hun:[[`즐거울`,`오`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},玉:{kr:`玉`,hun:[[`구슬`,`옥`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},赠:{kr:`贈`,hun:[[`줄`,`증`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},炸:{kr:`炸`,hun:[[`터질`,`작`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},摘:{kr:`摘`,hun:[[`딸`,`적`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},窄:{kr:`窄`,hun:[[`좁을`,`착`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},召:{kr:`召`,hun:[[`부를`,`소`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},扣:{kr:`扣`,hun:[[`두드릴`,`구`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},哲:{kr:`哲`,hun:[[`밝을`,`철`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},珍:{kr:`珍`,hun:[[`보배`,`진`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},阵:{kr:`陣`,hun:[[`진 칠`,`진`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},政:{kr:`政`,hun:[[`정사`,`정`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},府:{kr:`府`,hun:[[`관청`,`부`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},治:{kr:`治`,hun:[[`다스릴`,`치`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},挣:{kr:`掙`,hun:[[`찌를`,`쟁`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},执:{kr:`執`,hun:[[`잡을`,`집`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},智:{kr:`智`,hun:[[`슬기`,`지`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},慧:{kr:`慧`,hun:[[`슬기로울`,`혜`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},华:{kr:`華`,hun:[[`꽃`,`화`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},猪:{kr:`豬`,hun:[[`돼지`,`저`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},逐:{kr:`逐`,hun:[[`쫓을`,`축`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},煮:{kr:`煮`,hun:[[`삶을`,`자`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},抓:{kr:`抓`,hun:[[`긁을`,`조`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},饰:{kr:`飾`,hun:[[`꾸밀`,`식`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},撞:{kr:`撞`,hun:[[`두드릴`,`당`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},追:{kr:`追`,hun:[[`쫓을`,`추`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},咨:{kr:`諮`,hun:[[`물을`,`자`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},姿:{kr:`姿`,hun:[[`맵시`,`자`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},紫:{kr:`紫`,hun:[[`자줏빛`,`자`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},综:{kr:`綜`,hun:[[`모을`,`종`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},阻:{kr:`阻`,hun:[[`막힐`,`조`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},织:{kr:`織`,hun:[[`짤`,`직`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},佳:{kr:`佳`,hun:[[`아름다울`,`가`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},醉:{kr:`醉`,hun:[[`취할`,`취`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},敬:{kr:`敬`,hun:[[`공경할`,`경`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},遵:{kr:`遵`,hun:[[`좇을`,`준`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},岸:{kr:`岸`,hun:[[`언덕`,`안`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},摩:{kr:`摩`,hun:[[`갈`,`마`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},昂:{kr:`昂`,hun:[[`높을`,`앙`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},摆:{kr:`擺`,hun:[[`열`,`파`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},拜:{kr:`拜`,hun:[[`절`,`배`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},榜:{kr:`榜`,hun:[[`매`,`방`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},障:{kr:`障`,hun:[[`막을`,`장`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},刊:{kr:`刊`,hun:[[`책 펴낼`,`간`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},爆:{kr:`爆`,hun:[[`불터질`,`폭`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},悲:{kr:`悲`,hun:[[`슬플`,`비`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},奔:{kr:`奔`,hun:[[`달릴`,`분`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},逼:{kr:`逼`,hun:[[`핍박할`,`핍`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},编:{kr:`編`,hun:[[`엮을`,`편`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},捷:{kr:`捷`,hun:[[`이길`,`첩`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},兵:{kr:`兵`,hun:[[`군사`,`병`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},毒:{kr:`毒`,hun:[[`독`,`독`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},脖:{kr:`脖`,hun:[[`배꼽`,`발`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},偿:{kr:`償`,hun:[[`갚을`,`상`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},骤:{kr:`驟`,hun:[[`몰아갈`,`취`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},猜:{kr:`猜`,hun:[[`의심낼`,`시`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},财:{kr:`財`,hun:[[`재물`,`재`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},纳:{kr:`納`,hun:[[`들일`,`납`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},虹:{kr:`虹`,hun:[[`무지개`,`홍`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},踩:{kr:`踩`,hun:[[`밟을`,`채`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},残:{kr:`殘`,hun:[[`남을`,`잔`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},仓:{kr:`倉`,hun:[[`곳집`,`창`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},侧:{kr:`側`,hun:[[`곁`,`측`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},策:{kr:`策`,hun:[[`채찍`,`책`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},略:{kr:`略`,hun:[[`간략할`,`략`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},寿:{kr:`壽`,hun:[[`목숨`,`수`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},肠:{kr:`腸`,hun:[[`창자`,`장`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},畅:{kr:`暢`,hun:[[`펼`,`창`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},抄:{kr:`抄`,hun:[[`베낄`,`초`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},嘲:{kr:`嘲`,hun:[[`조롱할`,`조`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},潮:{kr:`潮`,hun:[[`조수`,`조`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},股:{kr:`股`,hun:[[`넓적다리`,`고`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},撤:{kr:`撤`,hun:[[`거둘`,`철`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},趁:{kr:`趁`,hun:[[`좇을`,`진`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},撑:{kr:`撐`,hun:[[`버틸`,`탱`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},呈:{kr:`呈`,hun:[[`보일`,`정`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},诺:{kr:`諾`,hun:[[`대답할`,`낙`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},镇:{kr:`鎭`,hun:[[`진압할`,`진`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},惩:{kr:`懲`,hun:[[`징계할`,`징`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},寸:{kr:`寸`,hun:[[`마디`,`촌`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},击:{kr:`擊`,hun:[[`칠`,`격`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},崇:{kr:`崇`,hun:[[`높을`,`숭`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},愁:{kr:`愁`,hun:[[`근심`,`수`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},筹:{kr:`籌`,hun:[[`투호 살`,`주`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},储:{kr:`儲`,hun:[[`쌓을`,`저`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},蓄:{kr:`蓄`,hun:[[`쌓을`,`축`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},串:{kr:`串`,hun:[[`꿸`,`관`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},闯:{kr:`闖`,hun:[[`엿볼`,`틈`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},垂:{kr:`垂`,hun:[[`드리울`,`수`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},纯:{kr:`純`,hun:[[`순수할`,`순`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},瓷:{kr:`瓷`,hun:[[`오지그릇`,`자`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},匆:{kr:`匆`,hun:[[`바쁠`,`총`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},脆:{kr:`脆`,hun:[[`연할`,`취`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},庄:{kr:`莊`,hun:[[`엄할`,`장`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},挫:{kr:`挫`,hun:[[`꺾을`,`좌`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},搭:{kr:`搭`,hun:[[`탈`,`탑`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},雷:{kr:`雷`,hun:[[`우레`,`뢰`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},仗:{kr:`仗`,hun:[[`병장기`,`장`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},臣:{kr:`臣`,hun:[[`신하`,`신`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},呆:{kr:`呆`,hun:[[`어리석을`,`매`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},贷:{kr:`貸`,hun:[[`빌릴`,`대`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},忧:{kr:`憂`,hun:[[`근심`,`우`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},耽:{kr:`耽`,hun:[[`즐길`,`탐`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},诞:{kr:`誕`,hun:[[`낳을`,`탄`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},岛:{kr:`島`,hun:[[`섬`,`도`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},德:{kr:`德`,hun:[[`큰`,`덕`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},笼:{kr:`籠`,hun:[[`대그릇`,`농`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},碳:{kr:`碳`,hun:[[`탄소`,`탄`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},滴:{kr:`滴`,hun:[[`물방울`,`적`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},抵:{kr:`抵`,hun:[[`막을`,`저`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},抗:{kr:`抗`,hun:[[`막을`,`항`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},铺:{kr:`鋪`,hun:[[`펼`,`포`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},钓:{kr:`釣`,hun:[[`낚시`,`조`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},跌:{kr:`跌`,hun:[[`넘어질`,`질`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},顶:{kr:`頂`,hun:[[`이마`,`정`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},栋:{kr:`棟`,hun:[[`용마루`,`동`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},逗:{kr:`逗`,hun:[[`머무를`,`두`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},渡:{kr:`渡`,hun:[[`건널`,`도`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},端:{kr:`端`,hun:[[`끝`,`단`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},蹲:{kr:`蹲`,hun:[[`걸터앉을`,`준`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},夺:{kr:`奪`,hun:[[`빼앗을`,`탈`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},恶:{kr:`惡`,hun:[[`악할`,`악`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},劣:{kr:`劣`,hun:[[`못할`,`렬`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},氧:{kr:`氧`,hun:[[`산소`,`양`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},炎:{kr:`炎`,hun:[[`불꽃`,`염`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},官:{kr:`官`,hun:[[`벼슬`,`관`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},凡:{kr:`凡`,hun:[[`무릇`,`범`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},殖:{kr:`殖`,hun:[[`불릴`,`식`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},馈:{kr:`饋`,hun:[[`먹일`,`궤`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},犯:{kr:`犯`,hun:[[`범할`,`범`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},妨:{kr:`妨`,hun:[[`방해할`,`방`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},碍:{kr:`礙`,hun:[[`거리낄`,`애`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},沃:{kr:`沃`,hun:[[`기름질`,`옥`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},肺:{kr:`肺`,hun:[[`허파`,`폐`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},氛:{kr:`氛`,hun:[[`기운`,`분`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},粉:{kr:`粉`,hun:[[`가루`,`분`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},愤:{kr:`憤`,hun:[[`분할`,`분`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},怒:{kr:`怒`,hun:[[`성낼`,`노`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},奉:{kr:`奉`,hun:[[`받들`,`봉`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},浮:{kr:`浮`,hun:[[`뜰`,`부`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},辅:{kr:`輔`,hun:[[`도울`,`보`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},赋:{kr:`賦`,hun:[[`구실`,`부`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},予:{kr:`予`,hun:[[`줄`,`여`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},裕:{kr:`裕`,hun:[[`넉넉할`,`유`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},覆:{kr:`覆`,hun:[[`뒤집힐`,`복`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},旱:{kr:`旱`,hun:[[`가물`,`한`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},燥:{kr:`燥`,hun:[[`마를`,`조`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},肝:{kr:`肝`,hun:[[`간`,`간`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},尴:{kr:`尷`,hun:[],source:`훈음: 없음 / 정자: Unihan (자동 선택, 미검수)`,note:``},尬:{kr:`尬`,hun:[[`절름발이`,`개`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},岗:{kr:`崗`,hun:[[`언덕`,`강`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},港:{kr:`港`,hun:[[`항구`,`항`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},峰:{kr:`峰`,hun:[[`봉우리`,`봉`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},尚:{kr:`尙`,hun:[[`오히려`,`상`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},稿:{kr:`稿`,hun:[[`원고`,`고`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},割:{kr:`割`,hun:[[`벨`,`할`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},壁:{kr:`壁`,hun:[[`벽`,`벽`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},踪:{kr:`踪`,hun:[[`자취`,`종`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},攻:{kr:`攻`,hun:[[`칠`,`공`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},宫:{kr:`宮`,hun:[[`집`,`궁`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},巩:{kr:`鞏`,hun:[[`굳을`,`공`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},孤:{kr:`孤`,hun:[[`외로울`,`고`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},拐:{kr:`拐`,hun:[[`속일`,`괴`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},罐:{kr:`罐`,hun:[[`두레박`,`관`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},阔:{kr:`闊`,hun:[[`넓을`,`활`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},归:{kr:`歸`,hun:[[`돌아올`,`귀`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},矩:{kr:`矩`,hun:[[`곡척`,`구`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},轨:{kr:`軌`,hun:[[`수레바퀴 사이`,`궤`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},跪:{kr:`跪`,hun:[[`꿇어앉을`,`궤`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},棍:{kr:`棍`,hun:[[`몽둥이`,`곤`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},旗:{kr:`旗`,hun:[[`기`,`기`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},罕:{kr:`罕`,hun:[[`드물`,`한`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},灾:{kr:`災`,hun:[[`재앙`,`재`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},毫:{kr:`毫`,hun:[[`가는 털`,`호`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},谐:{kr:`諧`,hun:[[`조화할`,`해`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},核:{kr:`核`,hun:[[`씨`,`핵`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},嘿:{kr:`嘿`,hun:[[`고요할`,`묵`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},痕:{kr:`痕`,hun:[[`흉터`,`흔`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},狠:{kr:`狠`,hun:[[`사나울`,`한`]],source:`음: libhangul / 훈: AI 판단(통용 훈음) / 정자: Unihan`,note:``},恨:{kr:`恨`,hun:[[`한탄할`,`한`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},横:{kr:`橫`,hun:[[`가로`,`횡`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},宏:{kr:`宏`,hun:[[`클`,`굉`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},洪:{kr:`洪`,hun:[[`큰물`,`홍`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},壶:{kr:`壺`,hun:[[`병`,`호`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},妆:{kr:`粧`,hun:[[`단장할`,`장`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},筒:{kr:`筒`,hun:[[`통`,`통`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},孕:{kr:`孕`,hun:[[`아이밸`,`잉`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},幻:{kr:`幻`,hun:[[`헛보일`,`환`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},患:{kr:`患`,hun:[[`근심`,`환`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},皇:{kr:`皇`,hun:[[`임금`,`황`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},帝:{kr:`帝`,hun:[[`임금`,`제`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},尘:{kr:`塵`,hun:[[`티끌`,`진`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},绘:{kr:`繪`,hun:[[`그림`,`회`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},姻:{kr:`姻`,hun:[[`혼인`,`인`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},混:{kr:`混`,hun:[[`섞을`,`혼`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},跃:{kr:`躍`,hun:[[`뛸`,`약`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},饥:{kr:`飢`,hun:[[`주릴`,`기`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},械:{kr:`械`,hun:[[`기계`,`계`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},吉:{kr:`吉`,hun:[[`길할`,`길`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},祥:{kr:`祥`,hun:[[`상서로울`,`상`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},寂:{kr:`寂`,hun:[[`고요할`,`적`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},寞:{kr:`寞`,hun:[[`쓸쓸할`,`막`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},夹:{kr:`夾`,hun:[[`낄`,`협`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},嫁:{kr:`嫁`,hun:[[`시집갈`,`가`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},肩:{kr:`肩`,hun:[[`어깨`,`견`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},监:{kr:`監`,hun:[[`볼`,`감`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},督:{kr:`督`,hun:[[`감독할`,`독`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},兼:{kr:`兼`,hun:[[`겸할`,`겸`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},剑:{kr:`劍`,hun:[[`칼`,`검`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},鉴:{kr:`鑑`,hun:[[`거울`,`감`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},箭:{kr:`箭`,hun:[[`화살`,`전`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},酱:{kr:`醬`,hun:[[`장`,`장`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},胶:{kr:`膠`,hun:[[`아교`,`교`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},焦:{kr:`焦`,hun:[[`그슬릴`,`초`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},奏:{kr:`奏`,hun:[[`아뢸`,`주`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},杰:{kr:`傑`,hun:[[`호걸`,`걸`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},截:{kr:`截`,hun:[[`끊을`,`절`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},戒:{kr:`戒`,hun:[[`경계할`,`계`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},额:{kr:`額`,hun:[[`이마`,`액`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},融:{kr:`融`,hun:[[`녹을`,`융`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},讶:{kr:`訝`,hun:[[`의심할`,`아`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},颈:{kr:`頸`,hun:[[`목`,`경`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},椎:{kr:`椎`,hun:[[`등골`,`추`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},纠:{kr:`糾`,hun:[[`얽힐`,`규`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},援:{kr:`援`,hun:[[`도울`,`원`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},舅:{kr:`舅`,hun:[[`외삼촌`,`구`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},菊:{kr:`菊`,hun:[[`국화`,`국`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},俱:{kr:`俱`,hun:[[`함께`,`구`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},匀:{kr:`勻`,hun:[[`고를`,`균`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},启:{kr:`啓`,hun:[[`열`,`계`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},砍:{kr:`砍`,hun:[[`벨`,`감`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},怜:{kr:`憐`,hun:[[`불쌍히 여길`,`련`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},惧:{kr:`懼`,hun:[[`두려워할`,`구`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},腔:{kr:`腔`,hun:[[`창자`,`강`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},枯:{kr:`枯`,hun:[[`마를`,`고`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},酷:{kr:`酷`,hun:[[`독할`,`혹`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},夸:{kr:`誇`,hun:[[`자랑할`,`과`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},椒:{kr:`椒`,hun:[[`산초나무`,`초`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},啦:{kr:`啦`,hun:[[`어조사`,`랍`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},赖:{kr:`賴`,hun:[[`힘 입을`,`뢰`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},兰:{kr:`蘭`,hun:[[`난초`,`난`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},拦:{kr:`攔`,hun:[[`막을`,`란`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},栏:{kr:`欄`,hun:[[`난간`,`난`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},烂:{kr:`爛`,hun:[[`문드러질`,`난`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},狼:{kr:`狼`,hun:[[`이리`,`낭`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},朗:{kr:`朗`,hun:[[`밝을`,`낭`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},粒:{kr:`粒`,hun:[[`알`,`립`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},链:{kr:`鏈`,hun:[[`쇠사슬`,`련`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},晾:{kr:`晾`,hun:[[`말릴`,`량`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},淋:{kr:`淋`,hun:[[`물뿌릴`,`림`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},履:{kr:`履`,hun:[[`신`,`리`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},轮:{kr:`輪`,hun:[[`바퀴`,`륜`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},坛:{kr:`壇`,hun:[[`제터`,`단`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},蚂:{kr:`螞`,hun:[[`말거머리`,`마`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},蚁:{kr:`蟻`,hun:[[`왕개미`,`의`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},嘛:{kr:`嘛`,hun:[[`어조사`,`마`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},迈:{kr:`邁`,hun:[[`갈`,`매`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},麦:{kr:`麥`,hun:[[`보리`,`맥`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},盲:{kr:`盲`,hun:[[`눈멀`,`맹`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},贸:{kr:`貿`,hun:[[`무역할`,`무`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},眉:{kr:`眉`,hun:[[`눈썹`,`미`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},梅:{kr:`梅`,hun:[[`매화나무`,`매`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},煤:{kr:`煤`,hun:[[`그을음`,`매`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},弥:{kr:`彌`,hun:[[`두루`,`미`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},蜜:{kr:`蜜`,hun:[[`꿀`,`밀`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},蜂:{kr:`蜂`,hun:[[`벌`,`봉`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},棉:{kr:`棉`,hun:[[`목화`,`면`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},疫:{kr:`疫`,hun:[[`염병`,`역`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},勉:{kr:`勉`,hun:[[`힘쓸`,`면`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},灭:{kr:`滅`,hun:[[`멸할`,`멸`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},拟:{kr:`擬`,hun:[[`비길`,`의`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},托:{kr:`托`,hun:[[`맡길`,`탁`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},涵:{kr:`涵`,hun:[[`젖을`,`함`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},扭:{kr:`扭`,hun:[[`비틀`,`뉴`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},田:{kr:`田`,hun:[[`밭`,`전`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},盼:{kr:`盼`,hun:[[`곁눈질 할`,`반`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},庞:{kr:`龐`,hun:[[`클`,`방`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},抛:{kr:`拋`,hun:[[`던질`,`포`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},泡:{kr:`泡`,hun:[[`물거품`,`포`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},佩:{kr:`佩`,hun:[[`패옥`,`패`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},捧:{kr:`捧`,hun:[[`받들`,`봉`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},披:{kr:`披`,hun:[[`헤칠`,`피`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},疲:{kr:`疲`,hun:[[`피곤할`,`피`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},飘:{kr:`飄`,hun:[[`나부낄`,`표`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},贫:{kr:`貧`,hun:[[`가난할`,`빈`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},坡:{kr:`坡`,hun:[[`언덕`,`파`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},扑:{kr:`撲`,hun:[[`칠`,`박`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},朴:{kr:`朴`,hun:[[`순박할`,`박`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},欺:{kr:`欺`,hun:[[`속일`,`기`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},棋:{kr:`棋`,hun:[[`바둑`,`기`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},恰:{kr:`恰`,hun:[[`마치`,`흡`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},牵:{kr:`牽`,hun:[[`당길`,`견`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},谦:{kr:`謙`,hun:[[`사양할`,`겸`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},潜:{kr:`潛`,hun:[[`잠길`,`잠`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},枪:{kr:`槍`,hun:[[`창`,`창`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},壮:{kr:`壯`,hun:[[`씩씩할`,`장`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},梁:{kr:`梁`,hun:[[`들보`,`량`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},瞧:{kr:`瞧`,hun:[[`볼`,`초`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},倾:{kr:`傾`,hun:[[`기울`,`경`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},洁:{kr:`潔`,hun:[[`깨끗할`,`결`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},晰:{kr:`晰`,hun:[[`밝을`,`석`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},渠:{kr:`渠`,hun:[[`개천`,`거`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},娶:{kr:`娶`,hun:[[`장가들`,`취`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},圈:{kr:`圈`,hun:[[`둥글`,`권`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},券:{kr:`券`,hun:[[`문서`,`권`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},陷:{kr:`陷`,hun:[[`빠질`,`함`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},誉:{kr:`譽`,hun:[[`칭찬할`,`예`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},柔:{kr:`柔`,hun:[[`부드러울`,`유`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},撒:{kr:`撒`,hun:[[`뿌릴`,`살`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},嗓:{kr:`嗓`,hun:[[`목구멍`,`상`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},丧:{kr:`喪`,hun:[[`잃을`,`상`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},杀:{kr:`殺`,hun:[[`죽일`,`살`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},刹:{kr:`刹`,hun:[[`절`,`찰`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},鲨:{kr:`鯊`,hun:[[`상어`,`사`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},筛:{kr:`篩`,hun:[[`체`,`사`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},闪:{kr:`閃`,hun:[[`번쩍할`,`섬`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},旬:{kr:`旬`,hun:[[`열흘`,`순`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},舌:{kr:`舌`,hun:[[`혀`,`설`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},射:{kr:`射`,hun:[[`쏠`,`사`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},涉:{kr:`涉`,hun:[[`물 건널`,`섭`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},审:{kr:`審`,hun:[[`살필`,`심`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},狮:{kr:`獅`,hun:[[`사자`,`사`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},欲:{kr:`欲`,hun:[[`하고자 할`,`욕`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},劲:{kr:`勁`,hun:[[`굳셀`,`경`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},臂:{kr:`臂`,hun:[[`팔`,`비`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},薯:{kr:`薯`,hun:[[`참마`,`서`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},竖:{kr:`竪`,hun:[[`세울`,`수`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},衰:{kr:`衰`,hun:[[`쇠할`,`쇠`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},稻:{kr:`稻`,hun:[[`벼`,`도`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},艘:{kr:`艘`,hun:[[`배`,`소`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},塔:{kr:`塔`,hun:[[`탑`,`탑`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},探:{kr:`探`,hun:[[`더듬을`,`탐`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},烫:{kr:`燙`,hun:[[`데울`,`탕`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},掏:{kr:`掏`,hun:[[`가릴`,`도`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},逃:{kr:`逃`,hun:[[`달아날`,`도`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},淘:{kr:`淘`,hun:[[`일`,`도`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},汰:{kr:`汰`,hun:[[`일`,`태`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},径:{kr:`徑`,hun:[[`지름길`,`경`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},讯:{kr:`訊`,hun:[[`물을`,`신`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},铜:{kr:`銅`,hun:[[`구리`,`동`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},偷:{kr:`偷`,hun:[[`훔칠`,`투`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},透:{kr:`透`,hun:[[`통할`,`투`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},徒:{kr:`徒`,hun:[[`무리`,`도`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},壤:{kr:`壤`,hun:[[`흙`,`양`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},吐:{kr:`吐`,hun:[[`토할`,`토`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},吞:{kr:`吞`,hun:[[`삼킬`,`탄`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},哇:{kr:`哇`,hun:[[`토할`,`와`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},娃:{kr:`娃`,hun:[[`예쁠`,`왜`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},歪:{kr:`歪`,hun:[[`비뚤`,`왜`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},甥:{kr:`甥`,hun:[[`생질`,`생`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},顽:{kr:`頑`,hun:[[`완고할`,`완`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},委:{kr:`委`,hun:[[`맡길`,`위`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},屈:{kr:`屈`,hun:[[`굽을`,`굴`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},乌:{kr:`烏`,hun:[[`까마귀`,`오`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},龟:{kr:`龜`,hun:[[`거북`,`귀`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},谓:{kr:`謂`,hun:[[`이를`,`위`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},媳:{kr:`媳`,hun:[[`며느리`,`식`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},漱:{kr:`漱`,hun:[[`양치질할`,`수`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},胞:{kr:`胞`,hun:[[`태보`,`포`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},菌:{kr:`菌`,hun:[[`버섯`,`균`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},吓:{kr:`嚇`,hun:[[`놀라게 할`,`하`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},艳:{kr:`艷`,hun:[[`고울`,`염`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},嫌:{kr:`嫌`,hun:[[`싫어할`,`혐`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},耗:{kr:`耗`,hun:[[`소모할`,`모`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},歇:{kr:`歇`,hun:[[`쉴`,`헐`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},携:{kr:`携`,hun:[[`끌`,`휴`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},颖:{kr:`穎`,hun:[[`이삭`,`영`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},薪:{kr:`薪`,hun:[[`섶`,`신`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},袖:{kr:`袖`,hun:[[`소매`,`수`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},叙:{kr:`敍`,hun:[[`펼`,`서`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},旋:{kr:`旋`,hun:[[`돌`,`선`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},血:{kr:`血`,hun:[[`피`,`혈`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},液:{kr:`液`,hun:[[`즙`,`액`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},循:{kr:`循`,hun:[[`좇을`,`순`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},淹:{kr:`淹`,hun:[[`담글`,`엄`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},症:{kr:`症`,hun:[[`증세`,`증`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},宴:{kr:`宴`,hun:[[`잔치할`,`연`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},仰:{kr:`仰`,hun:[[`우러를`,`앙`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},痒:{kr:`痒`,hun:[[`가려울`,`양`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},遥:{kr:`遙`,hun:[[`멀`,`요`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},野:{kr:`野`,hun:[[`들판`,`야`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},辈:{kr:`輩`,hun:[[`무리`,`배`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},帆:{kr:`帆`,hun:[[`돛`,`범`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},贯:{kr:`貫`,hun:[[`꿸`,`관`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},仪:{kr:`儀`,hun:[[`거동`,`의`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},惑:{kr:`惑`,hun:[[`미혹할`,`혹`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},抑:{kr:`抑`,hun:[[`누를`,`억`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},隐:{kr:`隱`,hun:[[`숨을`,`은`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},雄:{kr:`雄`,hun:[[`수컷`,`웅`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},婴:{kr:`嬰`,hun:[[`어릴`,`영`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},涌:{kr:`湧`,hun:[[`물 솟을`,`용`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},绒:{kr:`絨`,hun:[[`삶은 실`,`융`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},浴:{kr:`浴`,hun:[[`목욕할`,`욕`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},宵:{kr:`宵`,hun:[[`밤`,`소`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},晕:{kr:`暈`,hun:[[`어지러울`,`훈`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},遭:{kr:`遭`,hun:[[`만날`,`조`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},噪:{kr:`噪`,hun:[[`떠들썩할`,`조`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},扎:{kr:`扎`,hun:[[`찌를`,`찰`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},崭:{kr:`嶄`,hun:[[`높을`,`참`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},珠:{kr:`珠`,hun:[[`구슬`,`주`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},枕:{kr:`枕`,hun:[[`베개`,`침`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},睁:{kr:`睜`,hun:[[`눈 뜰`,`정`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},枝:{kr:`枝`,hun:[[`가지`,`지`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},脂:{kr:`脂`,hun:[[`기름`,`지`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},肪:{kr:`肪`,hun:[[`기름`,`방`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},侄:{kr:`姪`,hun:[[`조카`,`질`]],source:`AI 검수·수정(원어민/전문가 검수 아님)`,note:``},秩:{kr:`秩`,hun:[[`차례`,`질`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},肿:{kr:`腫`,hun:[[`부스럼`,`종`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},州:{kr:`州`,hun:[[`고을`,`주`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},粥:{kr:`粥`,hun:[[`죽`,`죽`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},诸:{kr:`諸`,hun:[[`모든`,`제`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},宅:{kr:`宅`,hun:[[`집`,`댁`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},稼:{kr:`稼`,hun:[[`심을`,`가`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},捉:{kr:`捉`,hun:[[`잡을`,`착`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},豪:{kr:`豪`,hun:[[`호걸`,`호`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},棕:{kr:`棕`,hun:[[`종려나무`,`종`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},裁:{kr:`裁`,hun:[[`마름질할`,`재`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},粽:{kr:`粽`,hun:[[`주악`,`종`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},廊:{kr:`廊`,hun:[[`복도`,`낭`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},祖:{kr:`祖`,hun:[[`조상`,`조`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},罪:{kr:`罪`,hun:[[`허물`,`죄`]],source:`libhangul hanja.txt (BSD-3-Clause) / 정자: Unihan (자동 선택, 미검수)`,note:``},嗯:{kr:`嗯`,hun:[],source:`훈음: 없음 / 정자: AI 판단`,note:`한국에서 쓰지 않는 감탄사 글자라 훈음을 비움`},捕:{kr:`捕`,hun:[[`잡을`,`포`]],source:`AI 판단 / 정자: Unihan 대조`,note:``},盛:{kr:`盛`,hun:[[`성할`,`성`]],source:`AI 판단 / 정자: Unihan 대조`,note:``},吊:{kr:`弔`,hun:[[`조상할`,`조`]],source:`AI 판단 / 정자: Unihan 대조`,note:``},埋:{kr:`埋`,hun:[[`묻을`,`매`]],source:`AI 판단 / 정자: Unihan 대조`,note:``},喷:{kr:`噴`,hun:[[`뿜을`,`분`]],source:`AI 판단 / 정자: Unihan 대조`,note:``},粘:{kr:`粘`,hun:[[`붙을`,`점`]],source:`AI 판단 / 정자: Unihan 대조`,note:``},砖:{kr:`磚`,hun:[[`벽돌`,`전`]],source:`AI 판단 / 정자: Unihan 대조`,note:``},骨:{kr:`骨`,hun:[[`뼈`,`골`]],source:`AI 판단 / 정자: Unihan 대조`,note:``},柴:{kr:`柴`,hun:[[`섶`,`시`]],source:`AI 판단 / 정자: Unihan 대조`,note:``},瞬:{kr:`瞬`,hun:[[`눈 깜짝일`,`순`]],source:`AI 판단 / 정자: Unihan 대조`,note:``},央:{kr:`央`,hun:[[`가운데`,`앙`]],source:`AI 판단 / 정자: Unihan 대조`,note:``}},tf={words:{只:`隻`,面:`麵`,大伙儿:`大伙兒`,便于:`便於`,低于:`低於`,对于:`對於`,高于:`高於`,用于:`用於`,由于:`由於`,于是:`於是`,处于:`處於`,大于:`大於`,等于:`等於`,敢于:`敢於`,过于:`過於`,善于:`善於`,属于:`屬於`,位于:`位於`,小于:`小於`,有助于:`有助於`,在于:`在於`,不至于:`不至於`,出于:`出於`,乐于:`樂於`,限于:`限於`,易于:`易於`,勇于:`勇於`,源于:`源於`,至于:`至於`,仿佛:`彷彿`,批准:`批准`,复印:`複印`,复杂:`複雜`,重复:`重複`,复制:`複製`,反复:`反覆`,答复:`答覆`,研制:`硏製`,制造:`製造`,制作:`製作`,定制:`定製`,录制:`錄製`,制品:`製品`,精致:`精緻`,细致:`細緻`,台风:`颱風`,台灯:`檯燈`,宿舍:`宿舍`,试卷:`試卷`,问卷:`問卷`,日历:`日曆`,理发:`理髮`,饼干:`餅乾`,干杯:`乾杯`,干脆:`乾脆`,干旱:`乾旱`,干燥:`乾燥`,干扰:`干擾`,心脏:`心臟`,放松:`放鬆`,轻松:`輕鬆`,老板:`老闆`,联系:`聯繫`,食欲:`食慾`,欲望:`慾望`,词汇:`詞彙`,收获:`收穫`,锻炼:`鍛鍊`,注册:`註冊`,杂志:`雜誌`,标志:`標誌`,奇迹:`奇蹟`,古迹:`古蹟`,尽管:`儘管`,尽快:`儘快`,尽量:`儘量`,周围:`周圍`,四周:`四周`,众所周知:`衆所周知`,周边:`周邊`,周到:`周到`,胡子:`鬍子`,赞成:`贊成`,赞同:`贊同`,兴高采烈:`興高采烈`,公里:`公里`,向往:`嚮往`,委托:`委託`,一见钟情:`一見鍾情`,导游:`導遊`,游玩:`遊玩`,游览:`遊覽`,出游:`出遊`,游人:`遊人`,面粉:`麵粉`,面条儿:`麵條兒`,船只:`船隻`},hun:{覆:[[`다시`,`복`]],複:[[`겹칠`,`복`]],製:[[`지을`,`제`]],緻:[[`빽빽할`,`치`]],颱:[[`태풍`,`태`]],舍:[[`집`,`사`]],卷:[[`책`,`권`]],曆:[[`책력`,`력`]],乾:[[`마를`,`건`]],干:[[`방패`,`간`]],臟:[[`오장`,`장`]],鬆:[[`더부룩할`,`송`]],繫:[[`맬`,`계`]],慾:[[`욕심`,`욕`]],彙:[[`무리`,`휘`]],穫:[[`거둘`,`확`]],鍊:[[`단련할`,`련`]],註:[[`주낼`,`주`]],誌:[[`기록할`,`지`]],蹟:[[`자취`,`적`]],儘:[[`다할`,`진`]],周:[[`두루`,`주`]],鬍:[[`수염`,`호`]],贊:[[`도울`,`찬`]],采:[[`풍채`,`채`]],里:[[`마을`,`리`]],嚮:[[`향할`,`향`]],託:[[`부탁할`,`탁`]],彷:[[`비슷할`,`방`]],彿:[[`비슷할`,`불`]],准:[[`승인할`,`준`]],伙:[[`세간`,`화`]],闆:[],檯:[]}},nf=ef,rf=Object.values(nf),af=new Map([...rf.flatMap(e=>Object.entries(e.words??{})),...Object.entries(tf.words)]),of=new Map([...Object.entries(tf.hun),...rf.flatMap(e=>Object.entries(e.alt??{}).map(([e,t])=>[e,t.hun])),...rf.map(e=>[e.kr,e.hun])]),sf=/\p{Script=Han}/u;function cf(e){let t=[...af.get(e)??``],n=!1,r=[],i=[...e].map((e,i)=>{if(!sf.test(e))return e;let a=nf[e],o=t[i]??a?.kr??e,s=(o===a?.kr?a.hun:of.get(o))??[];return a&&(n=!0),r.push({char:e,kr:o,hun:s.map(e=>e.join(` `)).join(`, `)}),o}).join(``);return n?{text:i,differs:i!==e,chars:r}:null}var lf=`language-learning:text-size`,uf=`language-learning:listening-pinyin`,df=[{id:`normal`,label:`보통`},{id:`large`,label:`크게`},{id:`xlarge`,label:`아주 크게`}],ff=new Set,pf=new Map;function mf(e){try{return pf.get(e)??localStorage.getItem(e)}catch{return pf.get(e)??null}}function hf(e,t){try{localStorage.setItem(e,t),pf.delete(e)}catch{pf.set(e,t)}ep(),ff.forEach(e=>e())}function gf(e){return ff.add(e),()=>{ff.delete(e)}}var _f=()=>df.find(e=>e.id===mf(`language-learning:text-size`))?.id??`normal`;function ep(){document.documentElement.dataset.textSize=_f()}function tp(){let e=g.useSyncExternalStore(gf,_f);return _.jsxs(`label`,{className:`text-size`,children:[_.jsx(`span`,{children:`글씨 크기`}),_.jsx(`select`,{value:e,onChange:e=>hf(lf,e.target.value),children:df.map(e=>_.jsx(`option`,{value:e.id,children:e.label},e.id))})]})}var np=`language-learning:listening-show`,rp=[{id:`hanzi`,label:`한자`},{id:`meaning`,label:`한글`},{id:`both`,label:`둘 다`}],ip=()=>rp.find(e=>e.id===mf(`language-learning:listening-show`))?.id??`both`,ap=`language-learning:auto-sound`,op=()=>mf(ap)!==`off`,sp=`language-learning:hanja`;function cp(){return[g.useSyncExternalStore(gf,()=>mf(sp)!==`off`),e=>hf(sp,e?`on`:`off`)]}function lp({className:e=`option`}){let[t,n]=cp();return _.jsxs(`label`,{className:e,children:[_.jsx(`input`,{type:`checkbox`,checked:t,onChange:e=>n(e.target.checked)}),_.jsx(`span`,{children:`한국 정자·훈음`})]})}function up(e,t){return K.filter(n=>n.kind===`word`&&n.text!==t&&n.text.includes(e)).sort((e,t)=>(e.hsk??99)-(t.hsk??99)||e.order-t.order).slice(0,5)}function dp({char:e,exclude:t,open:n,onToggle:r}){let i=up(e,t);return i.length?_.jsxs(`div`,{className:`hanja-related`,children:[_.jsxs(`button`,{type:`button`,className:`btn hanja-toggle`,"aria-expanded":n,onClick:r,children:[_.jsx(`span`,{lang:`zh-CN`,children:e}),` 관련 단어 `,i.length,` `,n?`▴`:`▾`]}),n&&_.jsx(fp,{list:i})]}):null}function fp({list:e}){let t=_d(),[n]=g.useState(()=>ho(void 0).load().logs);return _.jsxs(_.Fragment,{children:[_.jsx(`ul`,{className:`hanja-words`,children:e.map(e=>_.jsx(`li`,{children:_.jsxs(`button`,{type:`button`,className:`hanja-word`,onClick:()=>t.play(e.text),children:[_.jsx(`strong`,{lang:`zh-CN`,children:e.text}),_.jsx(`span`,{lang:`zh-Latn`,children:e.reading}),_.jsx(`span`,{children:e.meanings.slice(0,2).join(`, `)}),_.jsx(`span`,{className:`badge`,children:e.hsk?`HSK ${e.hsk}급`:`HSK 목록 밖`}),!n.has(e.id)&&_.jsx(`span`,{className:`badge hanja-new`,children:`안 배움`})]})},e.id))}),t.error&&_.jsx(`p`,{role:`alert`,children:t.error})]})}function pp({text:e,related:t=!0}){let[n]=cp(),r=n?cf(e):null,i=r?.chars.some(e=>e.hun);return _.jsxs(`div`,{className:`hanja`,children:[r&&(r.differs||i)&&_.jsxs(`p`,{className:`hanja-line`,lang:`ko`,"aria-label":`한국 한자`,children:[r.differs&&_.jsxs(`span`,{className:`hanja-form`,children:[_.jsx(`span`,{className:`muted`,children:`정자 `}),[...r.text].map((t,n)=>t===[...e][n]?t:_.jsx(`b`,{children:t},n))]}),r.chars.filter(e=>e.hun).map((e,t)=>_.jsxs(`span`,{className:`hanja-hun`,children:[r.chars.length>1&&_.jsxs(_.Fragment,{children:[e.kr,` `]}),e.hun]},t))]}),t&&_.jsx(mp,{text:e})]})}function mp({text:e}){let t=[...new Set(e.match(/\p{Script=Han}/gu)??[])],[n,r]=g.useState(()=>new Set);return _.jsx(_.Fragment,{children:t.map(t=>_.jsx(dp,{char:t,exclude:e,open:n.has(t),onToggle:()=>r(e=>{let n=new Set(e);return n.delete(t)||n.add(t),n})},t))})}var hp=[1,2,3];function gp({items:e,stats:t,onQuiz:n}){let r=e.filter(e=>e.idiom),i=new Map(t.map(e=>[e.itemId,e])),a=e=>r.filter(t=>t.idiom.level===e),[o,s]=g.useState(()=>hp.find(e=>a(e).some(e=>!i.has(e.id)))??1),c=_d(),l=a(o),u=l.filter(e=>i.has(e.id)).length,d=l.filter(e=>i.get(e.id)?.known).length;return _.jsxs(`div`,{className:`stack idioms`,children:[_.jsx(`div`,{className:`idiom-steps`,role:`group`,"aria-label":`단계`,children:hp.map(e=>_.jsxs(`button`,{type:`button`,className:`btn${e===o?` primary`:``}`,"aria-pressed":e===o,onClick:()=>s(e),children:[e,`단계`]},e))}),_.jsxs(`section`,{className:`card stack`,children:[_.jsx(`progress`,{max:Math.max(1,l.length),value:u,"aria-label":`${o}단계 학습한 표현`}),_.jsxs(`p`,{className:`muted`,children:[`학습 `,u,`/`,l.length,` · 익힘 `,d,`개`]}),_.jsxs(`button`,{type:`button`,className:`btn primary`,onClick:()=>n(l.map(e=>e.id),`사자성어·관용구 ${o}단계`),children:[o,`단계 문제 풀기`]})]}),c.error&&_.jsx(`p`,{role:`alert`,children:c.error}),_.jsx(`ul`,{className:`idiom-list`,children:l.map(e=>_.jsx(`li`,{className:`card`,children:_.jsxs(`details`,{children:[_.jsxs(`summary`,{children:[_.jsx(`strong`,{className:`hanzi idiom-text`,lang:`zh-CN`,children:e.text}),_.jsx(`span`,{lang:`zh-Latn`,children:e.reading}),_.jsx(`span`,{children:e.meanings.join(`, `)}),i.has(e.id)&&_.jsx(`span`,{className:`badge`,children:i.get(e.id).known?`익힘`:`학습함`})]}),_.jsx(pp,{text:e.text}),_.jsx(mu,{item:e}),_.jsxs(`div`,{className:`idiom-actions`,children:[_.jsx(`button`,{type:`button`,className:`btn`,onClick:()=>c.play(e.text),children:`표현 듣기`}),_.jsx(`button`,{type:`button`,className:`btn`,onClick:()=>c.play(e.idiom.example.text),children:`예문 듣기`})]})]})},e.id))}),_.jsx(`p`,{className:`muted`,children:`뜻풀이·설명·예문은 AI가 작성했고 원어민 검수를 거치지 않았어요.`})]})}var _p=`language-learning:range`,em=20,tm=e=>e.kind===`sentence`||e.kind===`dialogue`;function nm(e,{kind:t,level:n,topic:r}){return e.filter(e=>t===`hsk`?!tm(e)&&e.hsk===n:tm(e)&&e.stage===n&&(r===null||e.topic===r)).sort((e,t)=>e.order-t.order)}function rm(e,t=20){return fi(e,t)}var im=(e,t)=>e===`hsk`&&t<1e4?t:20;function am(e,t,n,r,i=20){let a=new Map(r.map(e=>[e.itemId,e]));if(t===`chunks`){let t=rm(e,i);return[...n].sort((e,t)=>e-t).flatMap(e=>t[e]??[]).map(e=>e.id)}let o=e.map(e=>e.id);return t===`new`?o.filter(e=>!a.has(e)):t===`wrong`?o.filter(e=>(a.get(e)?.wrong??0)>0):t===`recent`?o.filter(e=>a.has(e)).sort((e,t)=>(a.get(t).firstAt??0)-(a.get(e).firstAt??0)).slice(0,em):o}function om(e,t,n){let r=[];for(let i of[...e].sort((e,t)=>e-t)){let e=i*n+1,a=Math.min(t,(i+1)*n),o=r.at(-1);o&&o[1]+1===e?o[1]=a:r.push([e,a])}return r.map(([e,t])=>`${e}–${t}`).join(`, `)}var sm={all:`전체`,new:`안 배운 것`,wrong:`틀린 것`,recent:`최근 것`};function cm(e,t,n){return`${e.kind===`hsk`?`HSK ${e.level}급`:`회화 ${e.level}수준${e.topic?` ${n.find(t=>t.id===e.topic)?.title??``}`:``}`} · ${e.pick===`chunks`?om(e.chunks,nm(t,e).length,e.size??20):sm[e.pick]} · ${e.ids.length}개`}function lm(e){try{let t=JSON.parse(localStorage.getItem(`language-learning:range`)??`null`);if(!t||t.kind!==`hsk`&&t.kind!==`talk`||!Array.isArray(t.ids)||!Array.isArray(t.chunks))return null;let n=new Set(e.map(e=>e.id)),r=t.ids.filter(e=>typeof e==`string`&&n.has(e));return r.length?{...t,ids:r}:null}catch{return null}}var um=8,dm=64,fm=14;function pm(e,t,n){let r=null,i=null;for(let a of e.querySelectorAll(`[data-chunk]`)){let e=a.getBoundingClientRect();if(i!==null&&e.top>i||(r=Number(a.dataset.chunk),n<=e.bottom&&(i=e.top,t<=e.right)))break}return r}function mm(e,t){let n=g.useRef(null),r=g.useRef(null),i=g.useRef(!1),a=g.useRef(0),o=g.useRef(t);o.current=t,g.useEffect(()=>{let e=n.current,t=e=>{r.current?.active&&e.cancelable&&e.preventDefault()};return e?.addEventListener(`touchmove`,t,{passive:!1}),()=>{e?.removeEventListener(`touchmove`,t),cancelAnimationFrame(a.current)}},[]);function s(){let e=r.current;if(!e?.active||!n.current)return;let t=pm(n.current,e.x,e.y);if(t===null||t===e.to)return;e.to=t;let[i,a]=[Math.min(e.from,t),Math.max(e.from,t)],s=new Set(e.base);for(let t=i;t<=a;t++)e.on?s.add(t):s.delete(t);o.current([...s])}function c(e){let t=n.current?.parentElement?.querySelector(`.range-bulk`)?.getBoundingClientRect(),r=document.querySelector(`.range-footer`)?.getBoundingClientRect(),i=Math.max(0,t?.bottom??0)+dm,a=(r?.top||window.innerHeight)-dm,o=e=>Math.ceil(Math.min(1,e/dm)*fm);return e.y>a&&e.y-e.startY>um?o(e.y-a):e.y<i&&e.startY-e.y>um?-o(i-e.y):0}function l(){a.current=0;let e=r.current;if(!e?.active)return;let t=c(e);t&&window.scrollBy(0,t),s(),t&&u()}function u(){a.current||=requestAnimationFrame(l)}function d(){cancelAnimationFrame(a.current),a.current=0,r.current?.active&&(s(),i.current=!0,setTimeout(()=>{i.current=!1})),r.current=null}return{ref:n,onPointerDown(t){let n=t.target.closest(`[data-chunk]`);if(!n||t.button>0||t.isPrimary===!1)return;let i=Number(n.dataset.chunk),a=e();r.current={pointer:t.pointerId,from:i,to:null,on:!a.includes(i),base:a,startX:t.clientX,startY:t.clientY,x:t.clientX,y:t.clientY,active:!1}},onPointerMove(e){let t=r.current;if(t&&t.pointer===e.pointerId){if(e.pointerType===`mouse`&&!(e.buttons&1))return d();if(t.x=e.clientX,t.y=e.clientY,!t.active){let i=t.x-t.startX,a=t.y-t.startY;if(Math.hypot(i,a)<um)return;if(e.pointerType===`touch`&&Math.abs(a)>=Math.abs(i)){r.current=null;return}t.active=!0,n.current?.setPointerCapture?.(t.pointer),s()}u()}},onPointerUp(e){let t=r.current;t&&t.pointer===e.pointerId&&(t.x=e.clientX,t.y=e.clientY,d())},onPointerCancel:d,onClickCapture(e){i.current&&(i.current=!1,e.preventDefault(),e.stopPropagation())}}}var hm=[{pick:`new`,label:`안 배운 것`},{pick:`wrong`,label:`틀린 것`},{pick:`recent`,label:`최근 것`},{pick:`all`,label:`전체`}],gm=g.memo(function({n:e,from:t,to:n,head:r,pressed:i,onToggle:a}){return _.jsxs(`button`,{"data-chunk":e,type:`button`,className:`btn range-chunk`,"aria-pressed":i,onClick:()=>a(e),children:[_.jsxs(`span`,{children:[t,`–`,n]}),_.jsx(`span`,{className:`muted`,lang:`zh-CN`,children:r})]})});function _m(e){let{items:t,stats:n,levels:r,stages:i,topics:a,value:o,stepSize:s=20,defaultPick:c=`chunks`}=e,[l,u]=g.useState(()=>o?{kind:o.kind,level:o.level,topic:o.topic}:{kind:`hsk`,level:e.defaultLevel,topic:null}),[d,f]=g.useState(o?.pick??c),[p,m]=g.useState(o&&(o.size??20)===im(o.kind,s)?o.chunks:[]),[h,v]=g.useState(!1),[y,b]=g.useState(null),[x]=g.useState(()=>({source:l,pick:d,chunks:p})),S=g.useMemo(()=>nm(t,l),[t,l]),C=im(l.kind,s),w=g.useMemo(()=>{let e=0;return rm(S,C).map(t=>{let n=e+1;return e+=t.length,{from:n,to:e,head:t[0].text.split(`
`)[0]}})},[S,C]),T=g.useMemo(()=>hm.map(e=>am(S,e.pick,[],n).length),[S,n]),E=d===`chunks`?p:[],D=new Set(E),O=d!==x.pick||l.kind!==x.source.kind||l.level!==x.source.level||l.topic!==x.source.topic||[...p].sort().join()!==[...x.chunks].sort().join(),k=am(S,d,p,n,C),A={...l,pick:d,chunks:d===`chunks`?p:[],size:C,ids:k},j=g.useMemo(()=>a.filter(e=>nm(t,{...l,topic:e.id}).length>0),[t,a,l]);function M(e){u(e),m([]),b(null),f(c)}function N(e){let t=d===`chunks`?p:[];if(f(`chunks`),h&&y!==null){let[n,r]=[Math.min(y,e),Math.max(y,e)],i=Array.from({length:r-n+1},(e,t)=>n+t);m([...new Set([...t,...i])]),b(null)}else h&&b(e),m(t.includes(e)&&!h?t.filter(t=>t!==e):[...new Set([...t,e])])}let P=e=>{f(`chunks`),b(null),m(e)},F=mm(()=>E,P),I=g.useRef(N);I.current=N;let L=g.useCallback(e=>I.current(e),[]),R=(e,t,n,r=e)=>_.jsx(`button`,{type:`button`,className:`btn range-tab`,"aria-pressed":t,onClick:n,children:e},r);return{range:A,picker:_.jsxs(_.Fragment,{children:[_.jsxs(`div`,{className:`range-tabs`,role:`group`,"aria-label":`급수와 회화`,children:[r.map(e=>R(`HSK ${e}급`,l.kind===`hsk`&&l.level===e,()=>M({kind:`hsk`,level:e,topic:null}))),i.map(({stage:e})=>R(`회화 ${e}`,l.kind===`talk`&&l.level===e,()=>M({kind:`talk`,level:e,topic:null})))]}),l.kind===`talk`&&_.jsxs(`label`,{className:`row`,children:[_.jsx(`span`,{children:`주제`}),_.jsxs(`select`,{value:l.topic??``,onChange:e=>M({...l,topic:e.target.value||null}),children:[_.jsx(`option`,{value:``,children:`전체 주제`}),j.map(e=>_.jsx(`option`,{value:e.id,children:e.title},e.id))]})]}),_.jsx(`div`,{className:`range-tabs`,role:`group`,"aria-label":`빠른 선택`,children:hm.map((e,t)=>R(`${e.label} ${T[t]}`,d===e.pick,()=>{f(e.pick),m([]),b(null)},e.pick))}),_.jsxs(`section`,{className:`stack`,"aria-labelledby":`range-chunks`,children:[_.jsxs(`div`,{className:`row`,children:[_.jsx(`h2`,{id:`range-chunks`,className:`range-title`,children:`묶음 고르기`}),_.jsxs(`label`,{className:`chip`,children:[_.jsx(`input`,{type:`checkbox`,checked:h,onChange:e=>{v(e.target.checked),b(null)}}),`구간 선택(시작·끝만 누르기)`]})]}),h&&_.jsxs(`p`,{className:`muted`,role:`status`,children:[`첫 묶음과 끝 묶음만 누르면 사이가 모두 골라져요. `,y===null?`시작 묶음을 누르세요.`:`끝 묶음을 누르세요.`]}),_.jsx(`p`,{className:`muted range-hint`,children:`옆으로 끌면 시작한 곳부터 손가락이 있는 곳까지 한 번에 고르거나 해제해요.`}),_.jsxs(`div`,{className:`range-bulk`,role:`group`,"aria-label":`묶음 한 번에 바꾸기`,children:[_.jsx(`button`,{type:`button`,className:`btn`,disabled:!w.length||D.size===w.length,onClick:()=>P(w.map((e,t)=>t)),children:`전체 선택`}),_.jsx(`button`,{type:`button`,className:`btn`,disabled:d===`chunks`&&!p.length,onClick:()=>P([]),children:`전체 해제`}),_.jsx(`button`,{type:`button`,className:`btn`,disabled:!O,onClick:function(){u(x.source),f(x.pick),m(x.chunks),b(null)},children:`되돌리기`})]}),_.jsx(`div`,{className:`range-chunks`,...F,children:w.map((e,t)=>_.jsx(gm,{n:t,...e,pressed:D.has(t),onToggle:L},t))})]})]})}}function eh(e){let{value:t}=e,{range:n,picker:r}=_m(e),{ids:i}=n,a=g.useRef(null);return g.useEffect(()=>a.current?.focus({preventScroll:!0}),[]),_.jsxs(`main`,{className:`stack range-screen`,children:[_.jsxs(`header`,{className:`study-toolbar`,children:[_.jsx(`h1`,{ref:a,tabIndex:-1,children:`범위 골라 학습`}),_.jsx(`button`,{className:`btn study-back`,onClick:e.onBack,children:`홈으로`})]}),r,_.jsxs(`footer`,{className:`range-footer`,children:[_.jsxs(`p`,{role:`status`,children:[_.jsxs(`strong`,{children:[i.length,`개`]}),` 선택`]}),t&&_.jsx(`button`,{type:`button`,className:`btn`,onClick:e.onClear,children:`전체 범위로`}),_.jsx(`button`,{type:`button`,className:`btn`,disabled:!i.length,onClick:()=>e.onSave(n),children:`범위만 저장`}),_.jsx(`button`,{type:`button`,className:`btn primary`,disabled:!i.length,onClick:()=>e.onStart(n),children:`바로 시작`})]})]})}var th=`language-learning:browse-marks`,nh=`language-learning:browse-view`,rh=[.6,.8,1,1.2];function ih(e){try{return JSON.parse(localStorage.getItem(e)??`null`)}catch{return null}}function ah(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch{}}function oh(){let e=ih(th);return new Set(Array.isArray(e)?e.filter(e=>typeof e==`string`):[])}function sh(e){let t=ih(`language-learning:browse-view`)??{},n=t.last;return{last:(n===`saved`?e:n&&(n.kind===`hsk`||n.kind===`talk`)&&typeof n.level==`number`&&Array.isArray(n.chunks)&&Array.isArray(n.ids))?n:null,pinyin:t.pinyin!==!1,meaning:t.meaning!==!1,rate:rh.includes(t.rate)?t.rate:1,repeat:t.repeat===!0}}var ch=e=>e.kind===`sentence`||e.kind===`dialogue`,lh=e=>e.tags.includes(`no-listening`)&&d(e.text)===e.text&&e.examples?.[0]?.text||e.text;function uh(t,n,r){let[i,o]=g.useState(null),[s,c]=g.useState(null),l=g.useRef({list:t,repeat:r});l.current={list:t,repeat:r};let u=!!i?.playing,d=i?.run;g.useEffect(()=>{if(!i?.playing)return;let t=l.current.list.find(e=>e.id===i.id);if(!t)return o(null);let r=!0,s,u=e().synthesizer,d=()=>o(e=>e&&{...e,playing:!1}),f=setTimeout(()=>{u.speak(lh(t),{rate:n}).catch(()=>({status:`failed`,reason:`failed`})).then(e=>{if(r){if(e.status===`failed`&&c(a[e.reason]),e.status!==`ended`||!i.all)return d();s=setTimeout(()=>{let{list:e,repeat:t}=l.current,n=e.findIndex(e=>e.id===i.id),r=e[n+1]??(t?e[0]:void 0);if(n<0||!r)return o(null);o({...i,id:r.id,run:i.run+1})},600)}})},0);return()=>{r=!1,clearTimeout(f),clearTimeout(s),u.cancel()}},[u,d,n]);let f=g.useCallback(()=>o(e=>e&&{...e,playing:!1}),[]);g.useEffect(()=>{e().synthesizer.prepare();let t=()=>{document.hidden&&f()};return document.addEventListener(`visibilitychange`,t),()=>document.removeEventListener(`visibilitychange`,t)},[f]);let p=g.useCallback((e,t)=>{c(null),o(n=>({id:e,all:t,playing:!0,run:(n?.run??0)+1}))},[]),m=g.useCallback(()=>o(null),[]);return{current:i?.id??null,playingAll:u&&!!i?.all,paused:!!i?.all&&!u,error:s,start:p,pause:f,stop:m}}var dh=[{skills:[`reading`],label:`읽기`},{skills:[`writing`],label:`쓰기`},{skills:[`listening`],label:`듣기`},{skills:[`speaking`],label:`말하기`}];function fh(){let[e,t]=g.useState(!1);return g.useEffect(()=>{let e=()=>t(window.scrollY>300);return e(),window.addEventListener(`scroll`,e,{passive:!0}),()=>window.removeEventListener(`scroll`,e)},[]),e?_.jsx(`button`,{type:`button`,className:`btn br-top`,onClick:()=>window.scrollTo({top:0,behavior:`smooth`}),children:`↑ 맨 위로`}):null}var ph=g.memo(function({item:e,pinyin:t,meaning:n,current:r,marked:i,checked:a,onCheck:o,onPlay:s,onMark:c}){let l=e=>e?void 0:`br-hidden`,u=e.lines??[{speaker:``,text:e.text,reading:e.reading,meaning:e.meanings.join(`, `)}],d=lh(e);return _.jsxs(`li`,{className:`br-item${r?` br-current`:``}${i?` br-marked`:``}${a?` br-checked`:``}`,"data-id":e.id,"aria-current":r||void 0,children:[_.jsxs(`button`,{type:`button`,className:`br-play`,onClick:()=>s(e.id),children:[u.map((e,r)=>_.jsxs(`span`,{className:`br-row`,children:[_.jsxs(`span`,{className:`br-text`,lang:`zh-CN`,children:[e.speaker&&`${e.speaker}: `,e.text]}),_.jsx(`span`,{className:`br-reading muted ${l(t)??``}`,children:e.reading}),_.jsx(`span`,{className:l(n),children:e.meaning})]},r)),d!==e.text&&_.jsxs(`span`,{className:`muted br-note`,children:[`발음 예: `,_.jsx(`span`,{lang:`zh-CN`,children:d})]})]}),n&&!ch(e)&&_.jsx(pp,{text:e.text}),_.jsxs(`div`,{className:`br-actions`,children:[_.jsxs(`label`,{className:`br-check`,children:[_.jsx(`input`,{type:`checkbox`,checked:a,"aria-label":`${e.text} 선택`,onChange:()=>o(e.id)}),`선택`]}),_.jsx(`button`,{type:`button`,className:`br-mark`,"aria-pressed":i,"aria-label":`${e.text} 모르겠음`,onClick:()=>c(e.id),children:i?`✓ 모르겠음`:`모르겠음`})]})]})});function mh(e){let{range:t}=e,[n,r]=g.useState(()=>sh(!!t)),[i,a]=g.useState(!0);g.useEffect(()=>ah(nh,n),[n]);let o=e=>{a(e),window.scrollTo(0,0)},s=g.useCallback(e=>r(t=>({...t,...e})),[]);return i||!n.last?_.jsx(hh,{...e,last:n.last,onView:e=>{s({last:e}),o(!1)}}):_.jsx(gh,{...e,view:n,picked:n.last,change:s,onRepick:()=>o(!0)})}function hh({items:e,stats:t,levels:n,stages:r,topics:i,range:a,defaultLevel:o,last:s,onView:c}){let{range:l,picker:u}=_m({items:e,stats:t,levels:n,stages:r,topics:i,defaultLevel:o,defaultPick:`all`,value:s===`saved`?null:s});return _.jsxs(`div`,{className:`stack br-picker`,children:[u,_.jsxs(`footer`,{className:`range-footer`,children:[_.jsx(fh,{}),_.jsxs(`p`,{role:`status`,children:[_.jsxs(`strong`,{children:[l.ids.length,`개`]}),` 선택`]}),a&&_.jsxs(`button`,{type:`button`,className:`btn`,onClick:()=>c(`saved`),children:[`저장한 범위 `,a.ids.length,`개 보기`]}),_.jsx(`button`,{type:`button`,className:`btn primary`,disabled:!l.ids.length,onClick:()=>c(l),children:`보기`})]})]})}function gh({items:e,topics:t,range:n,onQuiz:r,view:i,picked:a,change:o,onRepick:s}){let[c,l]=g.useState(oh),[u,d]=g.useState(!1),[f,p]=g.useState(()=>new Set),[m,h]=g.useState(!1),{pinyin:v,meaning:y,rate:b,repeat:x}=i,S=a===`saved`?n:a,C=g.useMemo(()=>{let t=new Set(S?.ids);return e.filter(e=>t.has(e.id)).sort((e,t)=>e.order-t.order)},[e,S]),w=C.filter(e=>c.has(e.id)),T=u?w:C,E=C.some(ch),D=E?20:60,[O,k]=g.useState(D),A=uh(T,b,x),{current:j,start:M,stop:N}=A,P=T.findIndex(e=>e.id===j),F=Math.max(O,P+1),I=g.useCallback(e=>M(e,!1),[M]),L=g.useCallback(e=>l(t=>{let n=new Set(t);return n.delete(e)||n.add(e),ah(th,[...n]),n}),[]),R=g.useCallback(e=>p(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}),[]),z=f.size?C.filter(e=>f.has(e.id)):T,ee=(e,t,n)=>r(e.map(e=>e.id),t,n,S?.kind===`hsk`?S.level:void 0),B=Math.max(F,D),te=B<T.length,V=g.useRef(null);g.useEffect(()=>{let e=V.current;if(!e||typeof IntersectionObserver>`u`)return;let t=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&k(B+D)},{rootMargin:`300px`});return t.observe(e),()=>t.disconnect()},[te,B,D]);let ne=g.useRef(null);return g.useEffect(()=>{ne.current?.querySelector(`.br-current`)?.scrollIntoView?.({block:`nearest`})},[j]),_.jsxs(_.Fragment,{children:[_.jsxs(`div`,{className:`br-range`,children:[_.jsxs(`p`,{children:[a===`saved`&&`저장한 범위 · `,S&&cm(S,e,t)]}),_.jsx(`button`,{type:`button`,className:`btn br-tab`,onClick:s,children:`범위 다시 고르기`})]}),_.jsxs(`div`,{className:`br-options`,children:[_.jsxs(`label`,{className:`chip`,children:[_.jsx(`input`,{type:`checkbox`,checked:v,onChange:e=>o({pinyin:e.target.checked})}),`병음`]}),_.jsxs(`label`,{className:`chip`,children:[_.jsx(`input`,{type:`checkbox`,checked:y,onChange:e=>o({meaning:e.target.checked})}),`뜻`]}),_.jsx(lp,{className:`chip`}),_.jsxs(`button`,{type:`button`,className:`btn br-tab`,"aria-pressed":u,disabled:!u&&!w.length,onClick:()=>{N(),d(!u)},children:[`모르겠음만 `,w.length]}),_.jsx(`button`,{type:`button`,className:`btn br-tab`,disabled:!w.length,onClick:()=>ee(w,[`reading`,`listening`],`모르겠음 ${w.length}개`),children:`모르는 것 문제 풀기`}),_.jsx(`button`,{type:`button`,className:`btn br-tab`,disabled:!T.length||T.every(e=>f.has(e.id)),onClick:()=>p(new Set([...f,...T.map(e=>e.id)])),children:`전체 선택`}),_.jsx(`button`,{type:`button`,className:`btn br-tab`,disabled:!f.size,onClick:()=>p(new Set),children:`선택 해제`})]}),T.length?_.jsx(`ul`,{ref:ne,className:E?`br-list`:`br-grid`,children:T.slice(0,B).map(e=>_.jsx(ph,{item:e,pinyin:v,meaning:y,current:e.id===j,marked:c.has(e.id),checked:f.has(e.id),onCheck:R,onPlay:I,onMark:L},e.id))}):_.jsx(`p`,{className:`muted`,children:u?`표시한 항목이 없어요.`:`이 범위에는 항목이 없어요.`}),te&&_.jsxs(`button`,{ref:V,type:`button`,className:`btn`,onClick:()=>k(B+D),children:[`더 보기 (`,B,`/`,T.length,`)`]}),_.jsxs(`div`,{className:`br-player`,children:[_.jsx(fh,{}),m&&_.jsx(`div`,{className:`br-learn`,role:`group`,"aria-label":`학습 방법`,children:dh.map(e=>_.jsx(`button`,{type:`button`,className:`btn`,disabled:!z.length,onClick:()=>ee(z,e.skills,`훑어보기 ${z.length}개`),children:e.label},e.label))}),A.error&&_.jsx(`p`,{role:`alert`,children:A.error}),_.jsx(`button`,{type:`button`,className:`btn primary`,disabled:!T.length,onClick:()=>A.playingAll?A.pause():M(P>=0?j:T[0].id,!0),children:A.playingAll?`일시정지`:A.paused?`계속 듣기`:`이어 듣기`}),_.jsx(`button`,{type:`button`,className:`btn`,disabled:P<0,onClick:N,children:`처음부터`}),_.jsx(`select`,{"aria-label":`재생 속도`,value:b,onChange:e=>o({rate:Number(e.target.value)}),children:rh.map(e=>_.jsxs(`option`,{value:e,children:[e,`배`]},e))}),_.jsxs(`label`,{className:`chip`,children:[_.jsx(`input`,{type:`checkbox`,checked:x,onChange:e=>o({repeat:e.target.checked})}),`반복`]}),_.jsxs(`button`,{type:`button`,className:`btn primary`,"aria-expanded":m,disabled:!z.length,onClick:()=>h(!m),children:[f.size?`선택`:`전체`,` `,z.length,`개 학습`]}),_.jsxs(`span`,{className:`muted br-position`,children:[P>=0?P+1:0,`/`,T.length]})]})]})}function _h({exercise:e,onComplete:t}){let[n]=g.useState(()=>performance.now()),r=g.useRef(!1),i=(e,t)=>({score:e,correct:t,durationMs:Math.max(0,Math.round(performance.now()-n)),answeredAt:Date.now()}),a=(n,i,a)=>{if(r.current)return;r.current=!0;let o={itemId:e.item.id,skill:e.skill,...n,...i};a?t(o,!0):t(o)};return{grade:i,complete:(e,t)=>a(e,void 0,t),skip:()=>a(i(0,!1),{skipped:!0})}}function eg(e,t=[]){let n=[...new Map(t.map(e=>[e.id,e])).values()];return n.some(t=>t.id===e.id)||n.splice(e.id.length%(n.length+1),0,e),n.length<2?[]:n}function tg(e){return e.meanings.slice(0,2).join(`, `)}function ng(e,t){return e.id===t.id||!!e.meanings[0]&&e.meanings[0]===t.meanings[0]}function rg(e,t){let n=e=>e.reading.normalize(`NFC`).toLowerCase().replace(/[^\p{L}\p{N}]/gu,``);return e.id===t.id||n(e)!==``&&n(e)===n(t)}function ig(e){return e.lines?.length?e.lines:[{speaker:``,text:e.text,reading:e.reading,meaning:e.meanings.join(`, `)}]}function ag(e,t=[]){let n=Array(e.length).fill(-1),r=[...new Set(t.map(e=>e.text))].filter(Boolean).sort((e,t)=>t.length-e.length),i=0;for(let t of r)for(let r=e.indexOf(t);r!==-1;r=e.indexOf(t,r+1)){let e=r+t.length;n.slice(r,e).every(e=>e===-1)&&n.fill(i++,r,e)}let a=[];for(let t=0;t<e.length;t++)t>0&&n[t]===n[t-1]?a[a.length-1].text+=e[t]:a.push({text:e[t],isNew:n[t]!==-1});return a}var og=4,sg=1,cg=e=>[...e].reduce((e,t)=>Math.imul(e^t.codePointAt(0),16777619)>>>0,0x811c9dc5);function lg(e,t,n=[]){let r=ig(t),i=cg(e)%r.length,a=e=>Math.abs(e.length-r[i].meaning.length),o=e=>e.map(e=>e.meaning).sort((e,t)=>a(e)-a(t)),s=o(r.filter((e,t)=>t!==i)),c=o(n.filter(e=>e.id!==t.id).flatMap(ig)),l=[{id:`answer`,meaning:r[i].meaning}];for(let e of[...s.slice(0,sg),...c,...s.slice(sg)]){if(l.length>=og)break;l.some(t=>ri(t.meaning,e))||l.push({id:`other-${l.length}`,meaning:e})}return l.sort((t,n)=>cg(e+t.meaning)-cg(e+n.meaning)),{target:i,options:l.length<2?[]:l}}function ug({text:e,newWords:t}){return ag(e,t).map((e,t)=>e.isNew?_.jsxs(`span`,{className:`ex-new`,children:[e.text,_.jsx(`span`,{className:`ex-sr`,lang:`ko`,children:` (안 배운 단어) `})]},t):e.text)}function dg({text:e,newWords:t}){let n=e.length>18?` long`:e.length>6?` medium`:``;return _.jsx(`p`,{className:`hanzi ex-text${n}`,lang:`zh-CN`,children:_.jsx(ug,{text:e,newWords:t})})}function fg({lines:e,newWords:t,current:n,currentLabel:r,detail:i}){return _.jsx(`ol`,{className:`ex-dialogue`,children:e.map((e,a)=>_.jsxs(`li`,{className:a===n?`current`:void 0,"aria-current":a===n||void 0,children:[_.jsx(`span`,{className:`ex-speaker`,lang:`zh-CN`,children:e.speaker}),_.jsxs(`div`,{children:[a===n&&r&&_.jsxs(`strong`,{className:`ex-small`,children:[`▶ `,r]}),_.jsx(`p`,{className:`ex-line`,lang:`zh-CN`,children:_.jsx(ug,{text:e.text,newWords:t})}),i?.(e,a)]})]},a))})}function pg({children:e}){return _.jsx(`p`,{className:`ex-pinyin`,lang:`zh-Latn`,children:e})}function mg({options:e,isCorrect:t,picked:n,answered:r,disabled:i,onPick:a,render:o}){return _.jsx(`div`,{className:`ex-choices`,role:`group`,"aria-label":`보기`,children:e.map(e=>{let s=r&&t(e),c=e.id===n,l=[c&&`내가 고른 답`,s&&`정답`].filter(Boolean).join(` · `);return _.jsxs(`button`,{type:`button`,className:`choice${s?` correct`:r&&c?` wrong`:``}${r&&c?` ex-chosen`:``}`,disabled:r||i,onClick:()=>a(e),children:[o(e),r&&l&&_.jsxs(`span`,{className:`ex-note`,children:[s?`✓`:`✗`,` `,l]})]},e.id)})})}function hg({disabled:e,onAnswer:t}){return _.jsxs(`div`,{className:`stack`,children:[_.jsx(`p`,{className:`muted`,children:`보기가 부족해서 스스로 확인하는 문제예요. 뜻을 떠올려 보세요.`}),_.jsxs(`div`,{className:`ex-actions`,children:[_.jsx(`button`,{type:`button`,className:`btn`,disabled:e,onClick:()=>t(!0),children:`알아요`}),_.jsx(`button`,{type:`button`,className:`btn`,disabled:e,onClick:()=>t(!1),children:`모르겠어요`})]})]})}function gg({item:e,newWords:t,correct:n,title:r,speaker:i,onNext:a,children:o}){let s=g.useRef(null);g.useEffect(()=>s.current?.focus(),[]);let c=(e.lines?.length??0)>1;return _.jsxs(`section`,{ref:s,className:`card stack ex-panel`,tabIndex:-1,"aria-label":`정답 풀이`,children:[_.jsxs(`h2`,{className:n?`correct`:`wrong`,children:[n?`✓`:`✗`,` `,r]}),o,e.lines?.length?_.jsx(fg,{lines:e.lines,newWords:t,detail:(e,t)=>_.jsxs(_.Fragment,{children:[_.jsx(pg,{children:e.reading}),_.jsx(`p`,{children:e.meaning}),c&&_.jsx(`button`,{type:`button`,className:`btn`,"aria-label":`${t+1}번째 줄 발음 듣기`,onClick:()=>i.play(e.text),children:`발음 듣기`})]})}):_.jsxs(`div`,{children:[_.jsx(dg,{text:e.text,newWords:t}),_.jsx(pg,{children:e.reading}),_.jsx(`p`,{className:`ex-pre`,children:e.meanings.join(`, `)}),(e.kind===`char`||e.kind===`word`)&&_.jsx(pp,{text:e.text},e.id)]}),!e.idiom&&!!e.examples?.length&&_.jsxs(`div`,{className:`stack`,children:[_.jsx(`strong`,{children:`예문`}),e.examples.slice(0,2).map((e,t)=>_.jsxs(`div`,{children:[_.jsx(`p`,{className:`ex-line`,lang:`zh-CN`,children:e.text}),_.jsx(pg,{children:e.reading}),_.jsx(`p`,{children:e.meaning})]},t))]}),_.jsx(mu,{item:e}),i.error&&_.jsx(`p`,{role:`alert`,children:i.error}),_.jsxs(`div`,{className:`ex-actions`,children:[_.jsx(`button`,{type:`button`,className:`btn`,onClick:()=>i.play(e.text),children:c?`전체 발음 듣기`:`발음 듣기`}),_.jsx(`button`,{type:`button`,className:`btn primary`,onClick:a,children:`다음`})]})]})}function Q(e,t,n){let[r,i]=g.useState(()=>e&&t in e?e[t]:n);return[r,n=>{e&&(e[t]=n),i(n)}]}var _g=.8,e_=4;function t_(e){let{item:t,choices:n,newWords:r}=e.exercise,i=t.kind===`sentence`||t.kind===`dialogue`,a=t.lines??[],[o]=g.useState(()=>eg(t,n)),{grade:s,complete:c,skip:l}=_h(e),u=_d(),{play:d,stop:f}=u,[p,m]=Q(e.memo,`picked`,null),[h,v]=Q(e.memo,`answer`,null),[y,b]=Q(e.memo,`heard`,!1),x=y||u.heard,S=!!h,[C,w]=[g.useSyncExternalStore(gf,ip),e=>hf(np,e)],[T,E]=[g.useSyncExternalStore(gf,()=>mf(uf)===`on`),e=>hf(uf,e?`on`:`off`)],[D,O]=Q(e.memo,`hinted`,!1),k=T&&!i&&o.length>0&&!S,A=D||k;g.useEffect(()=>{k&&!D&&O(!0)});let j=e=>o.some(t=>t.id!==e.id&&tg(t)===tg(e));g.useEffect(()=>{u.heard&&!y&&b(!0)});let M=e=>rg(e,t)||i&&ng(e,t);g.useEffect(()=>{if(!S)return gd(()=>d(t.text))},[t.text,d]);function N(n,r=null){if(h)return;f();let i=s(n?A?_g:1:0,n);m(r),v(i),e.explanations?.[n?`correct`:`wrong`]===!1?c(i,!0):e.onPending?.({itemId:t.id,skill:e.exercise.skill,...i})}return _.jsxs(`div`,{className:`stack`,children:[!h&&_.jsxs(`section`,{className:`card stack`,children:[_.jsx(`p`,{className:`muted`,children:`잘 듣고 알맞은 것을 고르세요.`}),_.jsxs(`div`,{className:`ex-actions`,children:[_.jsx(`button`,{type:`button`,className:`btn primary`,onClick:()=>d(t.text),children:x?`다시 듣기`:`듣기`}),_.jsx(`button`,{type:`button`,className:`btn`,onClick:()=>d(t.text,.6),children:`느리게 듣기`})]}),a.length>1&&_.jsx(`div`,{className:`ex-actions`,role:`group`,"aria-label":`줄별 다시 듣기`,children:a.map((e,t)=>_.jsxs(`button`,{type:`button`,className:`btn ex-line-btn`,onClick:()=>d(e.text),children:[t+1,`번째 줄`]},t))}),_.jsx(`p`,{className:`muted`,role:`status`,children:u.playing?`재생 중이에요.`:x?``:`소리를 들으면 보기를 고를 수 있어요.`}),u.error&&_.jsx(`p`,{role:`alert`,children:u.error}),_.jsx(`button`,{type:`button`,className:`btn`,onClick:l,children:`들을 수 없어요 (건너뛰기)`})]}),!i&&o.length>0&&_.jsxs(`div`,{className:`ex-display`,children:[_.jsx(`div`,{className:`ex-show`,role:`group`,"aria-label":`보기에 표시할 글`,children:rp.map(e=>_.jsx(`button`,{type:`button`,className:`btn`,"aria-pressed":C===e.id,onClick:()=>w(e.id),children:e.label},e.id))}),_.jsxs(`label`,{className:`option`,children:[_.jsx(`input`,{type:`checkbox`,checked:T,onChange:e=>E(e.target.checked)}),_.jsx(`span`,{children:`병음`})]}),!S&&_.jsx(`p`,{className:`muted ex-small`,children:`병음을 보고 맞히면 점수가 조금 낮아져요.`})]}),o.length?_.jsx(mg,{options:o,isCorrect:M,picked:p,answered:!!h,disabled:!x,onPick:e=>N(M(e),e.id),render:e=>_.jsxs(_.Fragment,{children:[!i&&(C!==`meaning`||j(e))&&_.jsx(`span`,{className:e.text.length<=e_?`ex-line ex-word`:`ex-line`,lang:`zh-CN`,children:e.text}),!i&&T&&_.jsx(`span`,{className:`ex-pinyin`,lang:`zh-Latn`,children:e.reading}),(i||C!==`hanzi`)&&_.jsx(`span`,{children:tg(e)})]})}):!h&&_.jsx(hg,{disabled:!x,onAnswer:e=>N(e)}),h&&_.jsx(gg,{item:t,newWords:r,correct:h.correct,title:h.correct?`맞았어요`:`틀렸어요`,speaker:u,onNext:()=>c(h),children:p&&p!==t.id&&h.correct&&_.jsxs(`p`,{children:[`고른 보기와 `,rg(o.find(e=>e.id===p),t)?`발음이`:`뜻이`,` 같아서 정답으로 처리했어요.`]})})]})}var n_=`minitest-history-v1`,r_=20,i_=e=>typeof e==`number`&&Number.isFinite(e),a_=e=>{let t=e;return!!t&&typeof t==`object`&&i_(t.at)&&Math.abs(t.at)<864e13&&i_(t.level)&&i_(t.correct)&&i_(t.total)&&[t.estimate,t.maxScore].every(e=>e===null||i_(e))};function o_(){try{let e=JSON.parse(localStorage.getItem(`minitest-history-v1`)??`[]`);return Array.isArray(e)?e.filter(a_).slice(0,r_):[]}catch{return[]}}var s_=[`listening`,`reading`,`writing`,`speaking`],c_={listening:`듣기`,reading:`읽기`,writing:`쓰기`,speaking:`말하기`},l_=[{questions:10,label:`짧게 (약 10문항)`},{questions:20,label:`보통 (약 20문항)`},{questions:40,label:`길게 (약 40문항)`}],u_={listening:1,reading:1,writing:.5},d_=60,f_=(e,t)=>e?.sections.find(e=>e.id===t&&e.questions>0);function p_(e,t){return!!t&&!f_(t,e)}function m_(e,t){let n=t.reduce((e,t)=>e+t,0);if(!n)return t.map(()=>0);let r=t.map(t=>t/n*e),i=r.map(e=>Math.max(1,Math.floor(e))),a=r.map((e,t)=>[e-Math.floor(e),t]).sort((e,t)=>t[0]-e[0]),o=e-i.reduce((e,t)=>e+t,0);for(let[,e]of a){if(o<=0)break;i[e]++,o--}for(;o<0&&Math.max(...i)>1;)i[i.indexOf(Math.max(...i))]--,o++;return i}var h_=.25;function g_(e,t,n){let r=(e?e.sections.map(e=>e.id):s_).filter(n=>t.includes(n)&&!p_(n,e)),i=s_.filter(n=>t.includes(n)&&p_(n,e)),a=Math.ceil(r.length?n*h_:n/Math.max(1,i.length)),o=r.map(t=>(e?f_(e,t)?.questions:u_[t])??0);return[...m_(e?Math.min(n,o.reduce((e,t)=>e+t,0)):n,o).map((e,t)=>({id:r[t],questions:e})),...i.map(e=>({id:e,questions:a}))]}function __(e,t){let n=!0,r=t.reduce((t,{id:r,questions:i})=>{let a=f_(e,r);return a?.minutes?t+a.minutes*60*i/a.questions:(n=!1,t+i*d_)},0);return{seconds:Math.ceil(r),official:n}}var e1={"hear-word":`단어를 듣고 뜻 고르기`,"hear-sentence":`문장을 듣고 뜻 고르기`,"hear-dialogue":`대화를 듣고 대화에 나온 말 고르기`,"read-word":`단어의 뜻 고르기`,"read-sentence":`문장의 뜻 고르기`,blank:`빈칸에 알맞은 단어 고르기`,reply:`대화에 이어질 말 고르기`,spell:`병음을 보고 한자 고르기`},t1={listening:[{match:/대화|대답/,kind:`hear-dialogue`},{match:/그림/,kind:`hear-word`},{match:/./,kind:`hear-sentence`}],reading:[{match:/빈칸/,kind:`blank`,same:!0},{match:/이어지는|이어질/,kind:`reply`,same:!0},{match:/./,kind:`read-sentence`}],writing:[{match:/./,kind:`spell`}],speaking:[]},n1=(e,t)=>t1[e].find(e=>e.match.test(t));function r1(e,t){let n={};for(let r of e?.sections.find(e=>e.id===t)?.parts??[]){let e=n1(t,r.label);e&&r.questions>0&&(n[e.kind]=(n[e.kind]??0)+r.questions)}return Object.keys(n).length?n:null}var i1=4,a1=3;function o1(e,t){let n=[...e];for(let e=n.length-1;e>0;e--){let r=Math.min(e,Math.floor(t()*(e+1)));[n[e],n[r]]=[n[r],n[e]]}return n}var s1=e=>e.normalize(`NFC`).toLowerCase().replace(/[^\p{L}\p{N}]/gu,``),c1=(e,t)=>e===t||e.length>1&&t.includes(e)||t.length>1&&e.includes(t),l1=e=>new Set(e.match(/\p{Script=Han}/gu)??[]);function u1(e,t){let n=l1(e),r=l1(t),i=[...n].filter(e=>r.has(e)).length;return i/Math.max(1,n.size+r.size-i)}var d1=new WeakMap;function f1(e){let t=d1.get(e);return t||(t=e.meanings.flatMap(e=>[e,...e.replace(/\([^)]*\)|（[^）]*）/g,``).split(/[,;/·、，；]/)]).map(s1).filter(Boolean),d1.set(e,t)),t}var p1=(e,t)=>s1(e.reading)===s1(t.reading);function m1(e,t){return u1(e.text,t.text)>0||p1(e,t)||f1(e).some(e=>f1(t).some(t=>c1(e,t)))}var h1=(e,t)=>e.text===t.text||p1(e,t)||f1(e).some(e=>f1(t).includes(e));function g1(e,t){return c1(s1(e.text),s1(t.text))||c1(s1(e.meaning),s1(t.meaning))||u1(e.text,t.text)>=.7}function _1(e,t,n,r,i=()=>!1){let a=[e];for(let e of o1(t,r)){if(a.length>=i1)break;!i(e)&&!a.some(t=>n(t,e))&&a.push(e)}return a.length<a1?null:o1(a,r)}var e0=/[。！？]/;function t0(e){return e.kind===`word`||e.kind===`char`&&e0.test(e.examples?.[0]?.text??``)}function n0(e,t){return e.filter(e=>e.hsk===t&&t0(e))}var r0=e=>({text:e.text,reading:e.reading,meaning:e.meanings.join(`, `)}),i0=e=>/^[~(（]|조사|어기/.test(e.meanings[0]??`~`);function a0({items:e,level:t,counts:n,format:r=null,scope:i,stats:a,random:o=Math.random}){let s=new Map(e.map(e=>[e.id,e])),c=new Map(a.filter(e=>e.attempts>0).map(e=>[e.itemId,e])),l=n0(e,t),u=e.filter(e=>e.hsk!==void 0&&e.hsk<=t&&t0(e)),d=e=>e.words?.length?Math.max(...e.words.map(e=>s.get(e)?.hsk??1/0)):e.hsk??1/0,f=e.filter(e=>(e.kind===`sentence`||e.kind===`dialogue`)&&d(e)<=t),p=e=>c.has(e.id)||!!e.words?.length&&e.words.every(e=>c.has(e)),m=e=>{let t=c.get(e.id);if(t)return t.wrong/t.attempts;let n=(e.words??[]).map(e=>c.get(e)).filter(e=>e!==void 0);return n.length?Math.max(...n.map(e=>e.wrong/e.attempts)):0},h=e=>{let n=o1(i===`learned`?e.filter(p):e,o),r=e=>(i===`mistakes`?m(e)*10:0)+(e.words&&d(e)===t?1:0);return n.map(e=>[r(e),e]).sort((e,t)=>t[0]-e[0]).map(([,e])=>e)},g=h(l),_=h(f.filter(e=>e.kind===`sentence`)),v=h(f.filter(e=>e.lines?.length)),y=f.flatMap(e=>e.lines?.length?e.lines:[r0(e)]),b=e=>e.meanings.slice(0,2).join(`, `),x=(e,t,n,r=m1,i=u)=>{let a=_1(e,i,r,o);return a&&{itemId:e.id,options:a.map(e=>({id:e.id,label:t(e),lang:n})),answerId:e.id,review:{text:e.text,reading:e.reading,meaning:e.meanings.join(`, `)}}},S=(e,t,n)=>{let r=e.lines??[r0(e)],i=_1(t,y,g1,o,e=>r.some(t=>g1(t,e)));return i&&{itemId:e.id,options:i.map((e,t)=>({id:`o${t}`,label:e[n],lang:n===`text`?`zh-CN`:`ko`})),answerId:`o${i.indexOf(t)}`}},C={listening:[{id:`hear-word`,pool:g.filter(e=>!e.tags.includes(`no-listening`)),make:e=>{let t=x(e,b,`ko`);return t&&{...t,audio:e.text}}},{id:`hear-sentence`,pool:_,make:e=>{let t=S(e,r0(e),`meaning`);return t&&{...t,audio:e.text,review:r0(e)}}},{id:`hear-dialogue`,pool:v.filter(e=>e.lines.length>1),make:e=>{let t=e.lines[Math.floor(o()*e.lines.length)]??e.lines[0],n=S(e,t,`meaning`);return n&&{...n,audio:e.text,review:{text:e.text,reading:e.reading,meaning:`정답: ${t.meaning}
전체 뜻:
${e.meanings[0]}`}}}}],reading:[{id:`read-word`,pool:g,make:e=>{let t=x(e,b,`ko`);return t&&{...t,text:e.text}}},{id:`read-sentence`,pool:_,make:e=>{let t=S(e,r0(e),`meaning`);return t&&{...t,text:e.text,review:r0(e)}}},{id:`blank`,note:`정답이 하나가 되도록 실제 시험과 달리 뜻을 함께 보여 줘요.`,pool:g.filter(e=>!i0(e)),make:e=>{let t=t=>t.split(e.text).length===2,n=_.find(n=>n.words?.includes(e.id)&&t(n.text)),r=e.text.length>1?e.examples?.find(e=>t(e.text)):void 0,i=n?r0(n):r;if(!i||l1(i.text).size<=l1(e.text).size)return null;let a=x(e,e=>e.text,`zh-CN`,m1,u.filter(e=>!i0(e)));return a&&{...a,text:i.text.replace(e.text,`＿＿`),cue:`뜻: ${i.meaning}`,review:{text:`${e.text} — ${i.text}`,reading:`${e.reading} — ${i.reading}`,meaning:`${b(e)} — ${i.meaning}`}}}},{id:`reply`,note:`정답이 하나가 되도록 실제 시험과 달리 이어질 말의 뜻을 보여 줘요.`,pool:v.filter(e=>e.lines.length>1),make:e=>{let t=e.lines,n=1+Math.min(t.length-2,Math.floor(o()*(t.length-1))),r=S(e,t[n],`text`);return r&&{...r,lines:t.slice(0,n),cue:`이어질 말의 뜻: ${t[n].meaning}`,review:t[n]}}}],writing:[{id:`spell`,note:`실제 시험에는 한자를 직접 쓰는 문제도 있지만 여기서는 고르기로 대신해요.`,pool:g,make:e=>{let t=x(e,e=>e.text,`zh-CN`,h1);return t&&{...t,cue:`${e.reading} · ${b(e)}`}}}],speaking:[]},w=new Set;return n.flatMap(({id:e,questions:t})=>{let n=C[e],i=n.map(()=>[]),a=new Set,o=n.map(e=>[...e.pool]),s=(t,r)=>{for(let s=0;s<o[t].length;s++){let c=o[t][s];if(a.has(c.id)||!r&&w.has(c.id))continue;o[t].splice(s--,1);let l=n[t].make(c);if(l)return a.add(c.id),w.add(c.id),i[t].push({...l,id:`${e}-${t}-${c.id}`,section:e,part:e1[n[t].id],note:n[t].note}),!0}return!1},c=0,l=(e,r)=>{for(let a=!0;a&&c<t;){a=!1;for(let o=0;o<n.length&&c<t;o++)i[o].length<r(o)&&s(o,e)&&(c++,a=!0)}},u=r1(r,e);if(u){let e=n.map(e=>u[e.id]??0),r=e.map((e,t)=>t).filter(t=>e[t]>0),i=m_(t,r.map(t=>e[t])),a=e=>i[r.indexOf(e)]??0;l(!1,a),l(!0,a)}return l(!1,()=>1/0),l(!0,()=>1/0),i.flat()})}function o0(e,t,n,r){let i=e.filter(e=>!n.has(e.id));return[...new Set(i.map(e=>e.section))].map(e=>{let n=i.filter(t=>t.section===e),a=n.filter(e=>t[e.id]===e.answerId).length,o=a/n.length,s=r?.sections.find(t=>t.id===e)?.maxScore??null;return{id:e,extra:p_(e,r),correct:a,total:n.length,accuracy:o,guess:n.reduce((e,t)=>e+1/t.options.length,0)/n.length,estimate:s===null?null:Math.round(o*s),maxScore:s}})}var s0=2592e6;function c0(e,t,n,r){let i=new Map(t.map(e=>[e.itemId,e])),a=n0(e,n),o=a.map(e=>i.get(e.id)).filter(e=>e!==void 0&&e.attempts>0),s=o.filter(e=>r-Math.max(e.lastCorrectAt??0,e.lastWrongAt??0)<=s0);return{words:a.length,learned:o.length,coverage:a.length?o.length/a.length:0,recentAccuracy:s.length?s.filter(e=>(e.lastCorrectAt??0)>(e.lastWrongAt??0)).length/s.length:null}}var l0=.75,u0=1.28,d0=8;function f0(e,t,n){let r=e.reduce((e,t)=>e+t.total,0),i=e.every(e=>e.maxScore),a=e.map(e=>i?e.maxScore:e.total),o=a.reduce((e,t)=>e+t,0)||1,s=t=>e.reduce((e,n,r)=>e+a[r]/o*t(n),0),c=s(e=>e.guess),l=Math.max(0,(s(e=>e.accuracy)-c)/(1-c||1)),u=t.coverage*(t.recentAccuracy??0),d=l0*l+.25*u,f=d+(1-d)*c,p=e.reduce((e,t,n)=>{let r=(t.correct+2)/(t.total+4);return e+(a[n]/o)**2*(r*(1-r)/(t.total+4))},0),m=u0*Math.sqrt(p);return{likelihood:r<d0?`borderline`:f-m>=n?`high`:f+m<n?`low`:`borderline`,confidence:r<15?`low`:r<30?`medium`:`high`,expected:f}}var p0=.6,m0=e=>`${Math.round(e*100)}%`;function h0(e){var t;let{level:n,questions:r,answers:i,excluded:a,format:o,scope:s,partial:c,items:l,stats:u,now:d}=e,f=o0(r,i,a,o),p=c0(l,u,n,d),m=f.filter(e=>!e.extra),h=[],g=((t=o)?t.sections.filter(e=>e.questions>0).map(e=>e.id):[`listening`,`reading`]).filter(e=>!f.some(t=>t.id===e));g.length&&h.push(`${g.map(e=>c_[e]).join(`·`)} 영역을 보지 않았어요.`),a.size&&h.push(`소리가 나지 않은 듣기 ${a.size}문항을 뺐어요.`),c&&h.push(`앱에 ${n}급 단어가 아직 일부만 있어요.`),!o&&n>=4&&h.push(`${n}급은 시험 구성 자료가 없어요.`),s!==`all`&&h.push(`급수 전체가 아니라 고른 범위에서만 문제를 냈어요.`);let _=!h.length&&m.length>0,v=_&&!!o?.totalScore&&m.every(e=>e.maxScore!==null),y=!!o?.passScore&&!!o.totalScore;return{level:n,sections:f,correct:f.reduce((e,t)=>e+t.correct,0),total:f.reduce((e,t)=>e+t.total,0),estimate:v?Math.round(m.reduce((e,t)=>e+t.accuracy*t.maxScore,0)):null,maxScore:v?o.totalScore:null,passScore:o?.passScore??null,judgement:_?f0(m,p,y?o.passScore/o.totalScore:p0):null,limits:h,evidence:[...m.map(e=>`${c_[e.id]} ${m0(e.accuracy)}`),`${n}급 단어 중 ${m0(p.coverage)} 학습`,p.recentAccuracy===null?`최근 학습 기록 없음`:`최근 30일 정답률 ${m0(p.recentAccuracy)}`],officialPass:y}}function g0(e,t,n,r,i){return e.filter(e=>!n.has(e.id)).map(e=>{let n=e.id in t,a=t[e.id]===e.answerId;return{itemId:e.itemId,skill:e.section===`writing`?`reading`:e.section,score:+!!a,correct:a,durationMs:r[e.id]?.durationMs??0,answeredAt:r[e.id]?.answeredAt??i,...!n&&{skipped:!0}}})}var _0={high:`✓ 가능성 높음`,borderline:`△ 경계`,low:`✗ 더 준비 필요`},ev={low:`낮음 (문항 수가 적어요)`,medium:`보통`,high:`비교적 높음`};function tv({report:e,questions:t,outcome:n,onRestart:r,onStudyMistakes:i}){let a=g.useRef(null),o=_d();g.useEffect(()=>a.current?.focus(),[]);let{answers:s,excluded:c,timedOut:l}=n,{judgement:u}=e,d=t.filter(e=>!c.has(e.id)&&s[e.id]!==e.answerId),f=d.some(e=>e.id in s);return _.jsxs(`div`,{className:`stack`,children:[_.jsxs(`h1`,{ref:a,tabIndex:-1,children:[`HSK `,e.level,`급 미니 테스트 결과`]}),l&&_.jsx(`p`,{role:`status`,children:`시간이 다 되어 자동으로 채점했어요.`}),_.jsxs(`section`,{className:`card stack`,children:[e.total?_.jsx(`p`,{children:_.jsxs(`strong`,{children:[e.total,`문항 중 `,e.correct,`문항 정답`]})}):_.jsx(`p`,{children:`채점할 문제가 없어요.`}),_.jsx(`ul`,{className:`mt-list`,children:e.sections.map(e=>_.jsxs(`li`,{children:[_.jsxs(`div`,{className:`row`,children:[_.jsxs(`span`,{children:[c_[e.id],` `,e.correct,`/`,e.total,e.extra&&` (연습용, 판정에서 제외)`]}),_.jsxs(`strong`,{children:[Math.round(e.accuracy*100),`%`,e.estimate!==null&&` · 예상 ${e.estimate}/${e.maxScore}점`]})]}),_.jsx(`progress`,{max:1,value:e.accuracy,"aria-label":`${c_[e.id]} 정답률`})]},e.id))}),e.estimate!==null&&_.jsxs(`p`,{children:[`전체 예상 점수 `,_.jsxs(`strong`,{children:[e.estimate,`/`,e.maxScore,`점`]}),e.passScore!==null&&` (합격점 ${e.passScore}점)`]})]}),_.jsxs(`section`,{className:`card stack`,children:[_.jsx(`h2`,{className:`mt-title`,children:`합격 가능성`}),u?_.jsxs(_.Fragment,{children:[_.jsx(`p`,{className:u.likelihood===`high`?`correct`:u.likelihood===`low`?`wrong`:void 0,children:_.jsx(`strong`,{children:_0[u.likelihood]})}),_.jsxs(`p`,{children:[`확신 정도: `,ev[u.confidence]]}),!e.officialPass&&_.jsxs(`p`,{className:`muted`,children:[`실제 합격점을 확인하지 못해 앱 기준인 정답률 `,60,`%와 비교했어요.`]})]}):_.jsxs(_.Fragment,{children:[_.jsx(`p`,{children:`전체 합격 가능성은 판정하지 않았어요. 고른 영역의 결과만 참고해 주세요.`}),_.jsx(`ul`,{children:e.limits.map(e=>_.jsx(`li`,{children:e},e))})]}),_.jsxs(`p`,{children:[`근거: `,e.evidence.join(`, `)]}),_.jsx(`p`,{className:`muted mt-small`,children:`앱이 추정한 값이며 공식 시험 결과가 아니에요.`})]}),!!d.length&&_.jsxs(`section`,{className:`card stack`,children:[_.jsxs(`h2`,{className:`mt-title`,children:[`틀린 문제 `,d.length,`개`]}),o.error&&_.jsx(`p`,{role:`alert`,children:o.error}),_.jsx(`ol`,{className:`mt-list`,children:d.map(e=>{let t=t=>e.options.find(e=>e.id===t),n=t(s[e.id]),r=t(e.answerId);return _.jsxs(`li`,{className:`mt-wrong`,children:[_.jsxs(`p`,{className:`muted mt-small`,children:[c_[e.section],` · `,e.part]}),_.jsx(`p`,{className:`ex-line ex-pre`,lang:`zh-CN`,children:e.review.text}),_.jsx(`p`,{className:`ex-pinyin`,lang:`zh-Latn`,children:e.review.reading}),_.jsx(`p`,{className:`ex-pre`,children:e.review.meaning}),_.jsxs(`p`,{className:`wrong`,children:[`✗ 내 답: `,n?_.jsx(`span`,{lang:n.lang,children:n.label}):`답하지 않음`]}),_.jsxs(`p`,{className:`correct`,children:[`✓ 정답: `,_.jsx(`span`,{lang:r.lang,children:r.label})]}),e.audio&&_.jsx(`button`,{type:`button`,className:`btn`,onClick:()=>o.play(e.audio),children:`다시 듣기`})]},e.id)})})]}),f&&_.jsx(`button`,{type:`button`,className:`btn primary`,onClick:i,children:`틀린 단어 집중 학습`}),_.jsx(`button`,{type:`button`,className:`btn`,onClick:r,children:`시험 설정으로 돌아가기`})]})}var nv=60,rv=`.writing-pad, .writing-picker, input[type="range"], select, textarea`;function iv(e,t){let n=g.useRef(null);return{onTouchStart(e){let t=e.target instanceof Element&&e.target.closest(rv);n.current=e.touches.length===1&&!t?{x:e.touches[0].clientX,y:e.touches[0].clientY}:null},onTouchEnd(r){let i=n.current;if(n.current=null,!i)return;let a=r.changedTouches[0].clientX-i.x,o=r.changedTouches[0].clientY-i.y;Math.abs(a)<nv||Math.abs(a)<Math.abs(o)*1.5||(a<0?t:e)()},onTouchCancel(){n.current=null}}}var av=e=>`${Math.floor(e/60)}:${String(e%60).padStart(2,`0`)}`;function ov({level:e,questions:t,seconds:n,onFinish:r,onQuit:i}){let[a,o]=g.useState(t[0].id),[s,c]=g.useState({}),[l,u]=g.useState(new Set),[d,f]=g.useState({}),[p,m]=g.useState(null),[h]=g.useState(()=>n===null?null:Date.now()+n*1e3),[v,y]=g.useState(n),b=g.useRef(!1),x=g.useRef({}),S=g.useRef(performance.now()),C=g.useRef({}),w=t.filter(e=>!l.has(e.id)),T=Math.max(0,w.findIndex(e=>e.id===a)),E=w[T],D=w.filter(e=>!(e.id in s));function O(e=!1,n=l){if(b.current)return;b.current=!0;let i=t.filter(e=>d[e.id]===`failed`&&!(e.id in s)).map(e=>e.id);r({answers:s,excluded:new Set([...n,...i]),times:C.current,timedOut:e})}let k=g.useRef(O);g.useEffect(()=>{k.current=O}),g.useEffect(()=>{if(h===null)return;let e=setInterval(()=>{let e=Math.max(0,Math.ceil((h-Date.now())/1e3));y(e),e===0&&k.current(!0)},500);return()=>clearInterval(e)},[h]);function A(e){let t=performance.now();x.current[E.id]=(x.current[E.id]??0)+t-S.current,S.current=t,m(null),o(e)}let j=iv(()=>{!p&&T>0&&A(w[T-1].id)},()=>{!p&&T<w.length-1&&A(w[T+1].id)}),M=(e,t)=>f(n=>n[e]===`heard`||n[e]===t?n:{...n,[e]:t});return _.jsxs(`div`,{className:`stack mt-swipe`,...j,children:[_.jsxs(`div`,{className:`row`,children:[_.jsxs(`span`,{children:[`HSK `,e,`급 · `,c_[E.section]]}),_.jsx(`span`,{role:`timer`,children:v===null?`시간 제한 없음`:`남은 시간 ${av(v)}`})]}),_.jsx(`p`,{className:`mt-sr`,role:`status`,children:v!==null&&v>0&&v<=60?`1분 이하로 남았어요.`:``}),_.jsx(`progress`,{max:w.length,value:w.length-D.length,"aria-label":`답한 문제`}),p?_.jsx(sv,{kind:p,unanswered:D.length,onBack:()=>m(null),onFirstUnanswered:()=>A(D[0].id),onFinish:()=>O(),onQuit:i}):_.jsxs(_.Fragment,{children:[_.jsx(cv,{question:E,number:T+1,total:w.length,picked:s[E.id]??null,heard:d[E.id]===`heard`,onAudio:e=>M(E.id,e),onPick:function(e){C.current[E.id]={durationMs:Math.max(0,Math.round((x.current[E.id]??0)+performance.now()-S.current)),answeredAt:Date.now()},c({...s,[E.id]:e})},onDropListening:function(){let e=new Set([...l,...D.filter(e=>e.audio).map(e=>e.id)]),t=w.filter(t=>!e.has(t.id));if(!t.length)return O(!1,e);A((w.slice(T).find(t=>!e.has(t.id))??t[0]).id),u(e)}},E.id),_.jsxs(`div`,{className:`mt-nav`,children:[_.jsx(`button`,{type:`button`,className:`btn`,disabled:T===0,onClick:()=>A(w[T-1].id),children:`이전`}),T<w.length-1?_.jsx(`button`,{type:`button`,className:`btn primary`,onClick:()=>A(w[T+1].id),children:`다음`},`next`):_.jsx(`button`,{type:`button`,className:`btn primary`,onClick:()=>D.length?m(`finish`):O(),children:`채점하기`},`finish`)]}),_.jsx(`button`,{type:`button`,className:`btn`,onClick:()=>m(`quit`),children:`시험 끝내기`})]})]})}function sv({kind:e,unanswered:t,onBack:n,onFirstUnanswered:r,onFinish:i,onQuit:a}){let o=g.useRef(null);return g.useEffect(()=>o.current?.focus(),[]),_.jsxs(`section`,{ref:o,className:`card stack`,role:`alertdialog`,"aria-labelledby":`mt-confirm`,tabIndex:-1,onKeyDown:e=>{e.key===`Escape`&&n()},children:[_.jsx(`h2`,{id:`mt-confirm`,className:`mt-title`,children:e===`quit`?`시험을 끝낼까요?`:`답하지 않은 문제가 ${t}개 있어요.`}),t>0&&_.jsx(`p`,{children:`답하지 않은 문제는 시험 점수에서 오답으로 계산해요.`}),_.jsx(`button`,{type:`button`,className:`btn primary`,onClick:n,children:`계속 풀기`}),e===`finish`&&_.jsx(`button`,{type:`button`,className:`btn`,onClick:r,children:`안 푼 문제로 가기`}),_.jsx(`button`,{type:`button`,className:`btn`,onClick:i,children:`지금까지 푼 것으로 채점하기`}),e===`quit`&&_.jsx(`button`,{type:`button`,className:`btn`,onClick:a,children:`기록 없이 나가기`})]})}function cv({question:e,number:t,total:n,picked:r,heard:i,onAudio:a,onPick:o,onDropListening:s}){let c=g.useRef(null),l=_d(),{play:u,error:d}=l,{audio:f}=e,[p]=g.useState(!i),m=g.useRef(a);g.useEffect(()=>{m.current=a}),g.useEffect(()=>c.current?.focus(),[]),g.useEffect(()=>{if(!f||!p)return;let e=setTimeout(()=>u(f),0);return()=>clearTimeout(e)},[f,p,u]),g.useEffect(()=>{l.heard&&m.current(`heard`)},[l.heard]),g.useEffect(()=>{d&&m.current(`failed`)},[d]);let h=!!f&&!i&&!l.heard;return _.jsxs(`section`,{className:`stack`,children:[_.jsxs(`div`,{className:`card stack`,children:[_.jsxs(`h2`,{ref:c,tabIndex:-1,className:`mt-title`,children:[t,`/`,n,`. `,e.part]}),e.note&&_.jsx(`p`,{className:`muted mt-small`,children:e.note}),f&&_.jsxs(_.Fragment,{children:[_.jsxs(`div`,{className:`mt-nav`,children:[_.jsx(`button`,{type:`button`,className:`btn`,onClick:()=>u(f),children:h?`듣기`:`다시 듣기`}),_.jsx(`button`,{type:`button`,className:`btn`,onClick:()=>u(f,.6),children:`느리게 듣기`})]}),_.jsx(`p`,{className:`muted`,role:`status`,children:l.playing?`재생 중이에요.`:h?`소리를 들으면 답을 고를 수 있어요.`:``})]}),d&&_.jsx(`p`,{role:`alert`,children:d}),d&&h&&_.jsx(`button`,{type:`button`,className:`btn`,onClick:s,children:`소리가 안 나요 (남은 듣기 문제 빼기)`}),e.lines&&_.jsx(fg,{lines:e.lines}),e.text&&_.jsx(dg,{text:e.text}),e.cue&&_.jsx(`p`,{children:e.cue})]}),_.jsxs(`fieldset`,{className:`mt-options`,disabled:h,children:[_.jsx(`legend`,{className:`mt-sr`,children:`보기`}),e.options.map(t=>_.jsxs(`label`,{className:`choice mt-option${r===t.id?` picked`:``}`,children:[_.jsx(`input`,{type:`radio`,name:e.id,checked:r===t.id,onChange:()=>o(t.id)}),_.jsx(`span`,{lang:t.lang,className:t.lang===`zh-CN`?`ex-line`:void 0,children:t.label})]},t.id))]})]})}function lv(e){let{levels:t,formats:n,stats:r,partialLevels:i,audioProblem:a,checkingAudio:o,message:s,settings:c,onChange:l,onStart:u}=e,[d]=g.useState(o_),f=e=>l({...c,...e}),p=function(e,t){let n=e.find(e=>e.hsk===t);return n?.sections.some(e=>e.questions>0)?n:null}(n,c.level),m=s_.map(e=>{let t=function(e,t,n){return e===`speaking`?`음성 인식만으로는 시험처럼 채점할 수 없어 내지 않아요. 말하기 연습을 이용해 주세요.`:e===`listening`?n:null}(e,p,a);return{id:e,block:t,extra:p_(e,p),on:!t&&(c.selected[e]??function(e,t){return t?!p_(e,t):e===`listening`||e===`reading`}(e,p))}}),h=g_(p,m.filter(e=>e.on).map(e=>e.id),c.size),v=__(p,h),y=function(e,t){return(e?.sections??[]).filter(e=>t.includes(e.id)).flatMap(e=>e.parts.flatMap(t=>{let n=n1(e.id,t.label);return n&&!n.same?[{from:t.label,to:e1[n.kind]}]:[]}))}(p,h.map(e=>e.id)),b=r.some(e=>e.attempts>0),x=r.some(e=>e.wrong>0),S=[{id:`all`,label:`급수 전체`,block:null},{id:`learned`,label:`배운 단어만`,block:b?null:`아직 배운 단어가 없어요.`},{id:`mistakes`,label:`오답률 높은 단어 위주`,block:x?null:`아직 틀린 단어가 없어요.`}];return _.jsxs(`form`,{className:`stack`,onSubmit:e=>{e.preventDefault(),h.length&&!o&&u({counts:h,format:p})},children:[_.jsx(`h1`,{children:`HSK 미니 테스트`}),_.jsx(`p`,{className:`muted`,children:`실제 시험을 줄인 연습이에요. 기본값으로 바로 시작해도 돼요.`}),s&&_.jsx(`p`,{role:`alert`,children:s}),_.jsx(`button`,{type:`submit`,className:`btn primary`,disabled:!h.length||o,children:o?`음성 확인 중…`:`시험 시작`}),!h.length&&_.jsx(`p`,{role:`status`,children:`영역을 하나 이상 켜 주세요.`}),_.jsxs(`section`,{className:`card stack`,children:[_.jsxs(`label`,{className:`row`,children:[_.jsx(`span`,{children:`급수`}),_.jsx(`select`,{value:c.level,onChange:e=>f({level:Number(e.target.value),selected:{}}),children:t.map(e=>_.jsxs(`option`,{value:e,children:[`HSK `,e,`급`,i.includes(e)?` (단어 일부)`:``]},e))})]}),i.includes(c.level)&&_.jsx(`p`,{className:`muted`,children:`이 급수는 단어가 일부만 있어서 합격 가능성은 판정하지 않아요.`}),p?_.jsxs(`div`,{className:`muted`,children:[`실제 구성: `,p.sections.map(e=>`${c_[e.id]} ${e.questions}문항`).join(`, `),` (`,p.checkedAt,` 확인)`,p.note&&_.jsxs(`details`,{className:`mt-small`,children:[_.jsx(`summary`,{children:`구성 출처 설명`}),p.note]})]}):_.jsx(`p`,{className:`muted`,children:`실제 구성을 확인하지 못해 기본 구성으로 진행해요.`}),!!y.length&&_.jsxs(`div`,{children:[_.jsx(`p`,{children:`그림 문제처럼 앱이 그대로 낼 수 없는 유형은 비슷한 유형으로 바꿔 내요.`}),_.jsxs(`details`,{className:`mt-small`,children:[_.jsxs(`summary`,{children:[`바뀐 유형 `,y.length,`개 보기`]}),_.jsx(`ul`,{className:`mt-swap`,children:y.map((e,t)=>_.jsxs(`li`,{children:[e.from,` → `,e.to]},t))})]})]})]}),_.jsxs(`fieldset`,{className:`card mt-field`,children:[_.jsx(`legend`,{children:`영역`}),m.map(({id:e,block:t,extra:n,on:r})=>{let i=h.find(t=>t.id===e),a=[n&&`이 급수의 실제 시험에는 없음.`,n&&!t&&`연습용으로만 켤 수 있고, 합격 판정과 예상 점수에서 빼요.`,t].filter(Boolean).join(` `);return _.jsxs(`div`,{children:[_.jsxs(`label`,{className:`mt-check`,children:[_.jsx(`input`,{type:`checkbox`,checked:r,disabled:!!t,"aria-describedby":a?`mt-block-${e}`:void 0,onChange:t=>f({selected:{...c.selected,[e]:t.target.checked}})}),_.jsxs(`span`,{children:[c_[e],i?` (${i.questions}문항)`:``]})]}),a&&_.jsx(`p`,{id:`mt-block-${e}`,className:`muted mt-small`,children:a})]},e)})]}),_.jsxs(`fieldset`,{className:`card mt-field`,children:[_.jsx(`legend`,{children:`분량`}),l_.map(e=>_.jsxs(`label`,{className:`mt-check`,children:[_.jsx(`input`,{type:`radio`,name:`mt-size`,checked:c.size===e.questions,onChange:()=>f({size:e.questions})}),_.jsx(`span`,{children:e.label})]},e.questions)),_.jsxs(`label`,{className:`mt-check`,children:[_.jsx(`input`,{type:`checkbox`,checked:c.timed,onChange:e=>f({timed:e.target.checked})}),_.jsxs(`span`,{children:[`제한 시간`,h.length?` (약 ${Math.max(1,Math.round(v.seconds/60))}분${v.official?``:p?`, 일부 앱 기본값`:`, 앱 기본값`})`:``]})]})]}),_.jsxs(`fieldset`,{className:`card mt-field`,children:[_.jsx(`legend`,{children:`출제 범위`}),S.map(({id:e,label:t,block:n})=>_.jsxs(`label`,{className:`mt-check`,children:[_.jsx(`input`,{type:`radio`,name:`mt-scope`,checked:c.scope===e,disabled:!!n,onChange:()=>f({scope:e})}),_.jsxs(`span`,{children:[t,n&&_.jsxs(`span`,{className:`muted mt-small`,children:[` · `,n]})]})]},e))]}),_.jsxs(`section`,{className:`card stack`,children:[_.jsx(`h2`,{className:`mt-title`,children:`최근 결과`}),d.length?_.jsx(`ul`,{className:`mt-list`,children:d.slice(0,5).map((e,t)=>_.jsxs(`li`,{className:`row`,children:[_.jsxs(`span`,{children:[new Date(e.at).toLocaleDateString(`ko-KR`),` · HSK `,e.level,`급`]}),_.jsxs(`strong`,{children:[e.correct,`/`,e.total,e.estimate!==null&&e.maxScore!==null&&` · 예상 ${e.estimate}/${e.maxScore}점`]})]},t))}):_.jsx(`p`,{className:`muted`,children:`아직 본 시험이 없어요.`})]})]})}function uv(t){let{items:n,levels:r,defaultLevel:i,partialLevels:o=[],formats:s,stats:c,onResults:l,onStudyMistakes:u}=t,[d,f]=g.useState({level:r.includes(i)?i:r[0]??i,selected:{},size:l_[1].questions,timed:!0,scope:`all`}),[p,m]=g.useState({name:`setup`}),[h,v]=g.useState(void 0);g.useEffect(()=>{let t=!0;return e().synthesizer.checkAvailability().catch(()=>`failed`).then(e=>{t&&v(e)}),()=>{t=!1}},[]);function y(e,t,r){let i=Date.now(),a=h0({level:d.level,questions:e,answers:r.answers,excluded:r.excluded,format:t,scope:d.scope,partial:o.includes(d.level),items:n,stats:c,now:i});if(a.total){let{level:t,correct:n,total:o,estimate:s,maxScore:c}=a;(function(e){try{localStorage.setItem(n_,JSON.stringify([e,...o_()].slice(0,r_)))}catch{}})({at:i,level:t,correct:n,total:o,estimate:s,maxScore:c}),l(g0(e,r.answers,r.excluded,r.times,i))}m({name:`done`,questions:e,outcome:r,report:a})}if(p.name===`running`){let{questions:e,format:t,seconds:n}=p;return _.jsx(ov,{level:d.level,questions:e,seconds:n,onFinish:n=>y(e,t,n),onQuit:()=>m({name:`setup`})})}return p.name===`done`?_.jsx(tv,{report:p.report,questions:p.questions,outcome:p.outcome,onRestart:()=>m({name:`setup`}),onStudyMistakes:u}):_.jsx(lv,{levels:r,formats:s,stats:c,partialLevels:o,audioProblem:h?a[h]:null,checkingAudio:h===void 0,message:p.message??null,settings:d,onChange:f,onStart:function({counts:e,format:t}){let r=a0({items:n,level:d.level,counts:e,format:t,scope:d.scope,stats:c});if(!r.length){m({name:`setup`,message:`고른 범위에서 낼 수 있는 문제가 없어요. 범위나 영역을 바꿔 주세요.`});return}let i=e.map(({id:e})=>({id:e,questions:r.filter(t=>t.section===e).length})).filter(e=>e.questions);m({name:`running`,questions:r,format:t,seconds:d.timed?__(t,i).seconds:null})}})}function dv(e,t){let n=ig(e);return n.map((r,i)=>{let a=new Set(ag(r.text,t).filter(e=>e.isNew).map(e=>e.text));return{key:`${e.id}#${i}`,item:e,line:r,index:i,total:n.length,newWords:t.filter(e=>a.has(e.text))}})}function fv(e,{item:t,line:n}){let r=Object.hasOwn(e,t.id)?e[t.id]:void 0;return r&&Object.hasOwn(r,n.text)?r[n.text]:void 0}function pv(e,t){let n=0,r=0;for(let i of t)for(let t of ig(i))r+=1,fv(e,{item:i,line:t})&&(n+=1);return{known:n,total:r}}function mv(e,t,n,r,i){if(!r)return e[t+n]?t+n:null;for(let r=1;r<=e.length;r++){let a=(t+n*r+e.length*r)%e.length;if(!fv(i,e[a]))return a}return null}function hv(e,t){let n=new Map;for(let r of e){let e=n.get(t(r));e?e.push(r):n.set(t(r),[r])}return n}var gv={1:`̄`,2:`́`,3:`̌`,4:`̀`},_v=/[\u0304\u0301\u030c\u0300]/g,ey=e=>/^\p{Script=Han}/u.test(e);function ty(e){let t=e.normalize(`NFD`).match(_v)?.[0];return[1,2,3,4].find(e=>gv[e]===t)??5}var ny=(e,t)=>e.normalize(`NFD`).replace(_v,gv[t]).normalize(`NFC`),ry=e=>e.normalize(`NFD`).replace(/\p{M}/gu,``).toLowerCase(),iy=e=>/r$/.test(ry(e))&&ry(e)!==`er`;function ay(e,t){let n=t.normalize(`NFC`).split(/[^\p{L}\p{M}\p{N}]+/u).filter(Boolean),r=e.normalize(`NFC`).match(/[\p{Script=Latin}\p{N}]+|./gsu)??[],i=[],a=0;for(let e=0;e<r.length;e++){let t=r[e];if(!ey(t)){/[\p{L}\p{N}]/u.test(t)&&n[a]?.toLowerCase()===t.toLowerCase()&&a++,i.push({text:t});continue}let o=n[a++];if(!o||(o.normalize(`NFD`).match(_v)?.length??0)>1)return null;let s=t;if(iy(o)){if(r[e+1]!==`儿`)return null;s+=r[++e]}i.push({text:s,syllable:o,tone:ty(o)})}return a===n.length?i:null}var oy=`零〇一二三四五六七八九十百千万亿两`,sy=new Set(`${oy}第初期周拜统唯之`),cy=new Set([...`${oy}点月号日楼层班路级等`]);function ly(e){let t=e.map(()=>null);e.forEach((n,r)=>{let i=e[r+1];if(i?.tone&&(n.text===`不`&&n.tone===4&&i.tone===4&&(t[r]=2),n.text===`一`&&n.tone===1)){let n=e[r-1]?.text??``;if(sy.has(n)||/[\p{N}\p{Script=Latin}]$/u.test(n)||cy.has(i.text)||n===i.text||i.text===`年`&&e[r+2]?.text===`级`)return;i.tone===4||i.text===`个`?t[r]=2:i.tone!==5&&(t[r]=4)}});for(let n=0;n<e.length;n++){let r=n;for(;e[r]?.tone===3;)r++;r-n===2&&(t[n]=2),r>n&&(n=r)}return t}var uy={1:`1성`,2:`2성`,3:`3성`,4:`4성`,5:`경성`},dy={1:`M3 3H21`,2:`M3 11L21 2`,3:`M3 4L10 11L21 3`,4:`M3 2L21 11`};function fy({tone:e}){return _.jsx(`svg`,{className:`tp-shape tone-${e}`,viewBox:`0 0 24 13`,"aria-hidden":`true`,children:e===5?_.jsx(`circle`,{cx:`12`,cy:`7`,r:`2.5`}):_.jsx(`path`,{d:dy[e]})})}function py(e){let t=[],n=!1;return e.forEach((r,i)=>{let a=!r.syllable&&/^[\p{P}\p{S}]$/u.test(r.text),o=a&&/^[\p{Ps}\p{Pi}]$/u.test(r.text),s=t.at(-1),c=e[i-1]?.text===`
`;s&&!c&&(n||a&&!o)?s.push(i):t.push([i]),n=o}),t}function my({text:e,reading:t,tones:n=!0,hanzi:r=!0,pinyin:i=!0}){let{cells:a,spoken:o,units:s}=g.useMemo(()=>{let n=ay(e,t);return{cells:n,spoken:n?ly(n):[],units:n?py(n):[]}},[e,t]);if(!r&&!i)return null;if(!a)return _.jsxs(`div`,{className:`tp`,children:[r&&_.jsx(`p`,{className:`tp-plain-text`,lang:`zh-CN`,children:e}),i&&_.jsx(`p`,{className:`tp-plain-reading`,lang:`zh-Latn`,children:t})]});let c=n&&i,l=c?a.flatMap((e,t)=>{let n=o[t];return n?[{text:e.text,from:e.syllable,to:ny(e.syllable,n),tone:n}]:[]}):[],u=e=>{let{text:t,syllable:n,tone:s}=a[e],l=c&&n?o[e]:null;return _.jsxs(`span`,{className:`tp-cell`,children:[i&&_.jsxs(`span`,{className:`tp-top${c&&s?` tone-${s}`:``}`,children:[c&&s&&_.jsx(fy,{tone:s}),_.jsx(`span`,{className:`tp-syllable`,children:n})]}),(r||!n)&&_.jsx(`span`,{className:`tp-hanzi`,children:t}),l&&_.jsxs(`span`,{className:`tp-spoken tone-${l}`,children:[_.jsx(fy,{tone:l}),ny(n,l)]})]},e)};return _.jsxs(`div`,{className:`tp`,children:[_.jsxs(`p`,{className:`tp-sr`,children:[r&&_.jsx(`span`,{lang:`zh-CN`,children:e}),` `,i&&_.jsx(`span`,{lang:`zh-Latn`,children:t})]}),_.jsx(`div`,{className:`tp-line`,"aria-hidden":`true`,children:s.map(e=>a[e[0]].text===`
`?_.jsx(`span`,{className:`tp-break`},e[0]):_.jsx(`span`,{className:`tp-unit`,children:e.map(u)},e[0]))}),l.length>0&&_.jsxs(`p`,{className:`tp-note`,children:[_.jsx(`span`,{className:`tp-note-label`,children:`실제 발음`}),` `,l.map((e,t)=>_.jsxs(`span`,{children:[t>0&&`, `,r&&_.jsxs(`span`,{lang:`zh-CN`,children:[e.text,` `]}),_.jsxs(`span`,{lang:`zh-Latn`,children:[e.from,` → `,e.to]}),` (`,uy[e.tone],`)`]},t))]})]})}var hy=[{part:`hanzi`,label:`한자`},{part:`pinyin`,label:`병음·성조`},{part:`meaning`,label:`뜻`}];function gy({entry:e,shown:t,tones:n}){let{line:r,newWords:i}=e,[a,o]=g.useState({}),s={hanzi:t.hanzi||!!a.hanzi,pinyin:t.pinyin||!!a.pinyin,meaning:t.meaning||!!a.meaning},c=hy.filter(({part:e})=>!t[e]),l=s.hanzi&&s.pinyin&&s.meaning;return _.jsxs(`div`,{className:`pr-line`,children:[_.jsx(my,{text:r.text,reading:r.reading,tones:n,hanzi:s.hanzi,pinyin:s.pinyin}),s.meaning&&_.jsx(`p`,{className:`pr-meaning`,children:r.meaning}),c.length>0&&_.jsx(`div`,{className:`pr-peeks`,children:c.map(({part:e,label:t})=>_.jsxs(`button`,{type:`button`,className:`btn pr-peek`,onClick:()=>o(t=>({...t,[e]:!t[e]})),children:[t,` `,a[e]?`다시 가리기`:`잠깐 보기`]},e))}),i.length>0&&_.jsxs(`details`,{className:`pr-new`,open:l,children:[_.jsxs(`summary`,{children:[`안 배운 단어 `,i.length,`개`,!l&&` (펼치면 답이 보여요)`]}),_.jsx(`ul`,{children:i.map(e=>_.jsxs(`li`,{children:[_.jsx(`strong`,{lang:`zh-CN`,children:e.text}),` `,_.jsx(`span`,{lang:`zh-Latn`,children:e.reading}),` `,_.jsx(`span`,{children:e.meanings.slice(0,2).join(`, `)}),` `,_.jsx(`span`,{className:`badge`,children:e.hsk?`HSK ${e.hsk}급`:`HSK 목록 밖`}),_.jsx(pp,{text:e.text,related:!1})]},e.id))})]},String(l))]})}var _y=`language-learning:practice`,e2=`language-learning:practice-counted`,t2=[2,3,5,10],n2=()=>({shown:{hanzi:!0,pinyin:!0,meaning:!0},tones:!0,repeat:3,memory:{}}),r2=e=>typeof e==`object`&&!!e&&!Array.isArray(e),i2=(e,t)=>typeof e==`boolean`?e:t;function a2(e){let t=n2(),n;try{n=JSON.parse(e??`null`)}catch{return t}if(!r2(n))return t;let r=r2(n.shown)?n.shown:{},i=Object.entries(r2(n.memory)?n.memory:{}).flatMap(([e,t])=>{let n=Object.entries(r2(t)?t:{}).filter(([,e])=>typeof e==`boolean`);return n.length?[[e,Object.fromEntries(n)]]:[]});return{shown:{hanzi:i2(r.hanzi,!0),pinyin:i2(r.pinyin,!0),meaning:i2(r.meaning,!0)},tones:i2(n.tones,!0),repeat:t2.includes(n.repeat)?n.repeat:t.repeat,memory:Object.fromEntries(i)}}function o2(){try{return a2(localStorage.getItem(_y))}catch{return n2()}}function s2(){let[e,t]=g.useState(o2),[n,r]=g.useState(!1),i=g.useRef(e);function a(e){i.current={...i.current,...e},t(i.current);try{localStorage.setItem(_y,JSON.stringify({version:1,...i.current})),r(!1)}catch{r(!0)}}return{state:e,saveFailed:n,update:a,memorize:function(e,t,n){let{memory:r}=i.current,o=Object.hasOwn(r,e)?r[e]:{};a({memory:{...r,[e]:{...o,[t]:n}}})}}}function c2(){try{let e=JSON.parse(localStorage.getItem(`language-learning:practice-counted`)??`null`);return typeof e?.day==`string`&&Array.isArray(e.lines)?{day:e.day,lines:e.lines}:null}catch{return null}}function l2(){let e=g.useRef(null);return function(t,n){let i=r(Date.now()),a=new Set([c2(),e.current].flatMap(e=>e?.day===i?e.lines:[])),o=JSON.stringify([t,n]);if(a.has(o))return!1;e.current={day:i,lines:[...a,o]};try{localStorage.setItem(e2,JSON.stringify(e.current))}catch{}return!0}}var u2=m();function d2(){let{playing:e,error:t,play:n,stop:r}=_d(),[i,a]=g.useState(null),o=g.useRef(!1),s=g.useRef(void 0);g.useEffect(()=>{let r=o.current&&!e;if(o.current=e,!r||!i)return;if(t)return a(null);let c=i.tracks[i.at+1];if(!c)return a(null);s.current=setTimeout(()=>{u2.flushSync(()=>{a({...i,at:i.at+1}),n(c.text,i.rate)})},600)},[e,t,i,n]),g.useEffect(()=>()=>clearTimeout(s.current),[]);let c=g.useCallback((e,t=1)=>{e.length&&(clearTimeout(s.current),a({tracks:e,at:0,rate:t}),n(e[0].text,t))},[n]),l=g.useCallback(()=>{clearTimeout(s.current),o.current=!1,a(null),r()},[r]);return{active:i!==null,current:i?.tracks[i.at].key??null,at:i?.at??0,total:i?.tracks.length??0,error:t,play:c,stop:l}}var f2=[{label:`모두 보기`,shown:{hanzi:!0,pinyin:!0,meaning:!0}},{label:`뜻만 보고 말하기`,shown:{hanzi:!1,pinyin:!1,meaning:!0}},{label:`한자만 보고 읽기`,shown:{hanzi:!0,pinyin:!1,meaning:!1}},{label:`소리만 듣기`,shown:{hanzi:!1,pinyin:!1,meaning:!1}}],p2=[{part:`hanzi`,label:`한자`},{part:`pinyin`,label:`병음·성조`},{part:`meaning`,label:`뜻`}];function m2({start:e,state:t,update:n,onAnswer:r}){let{lines:i}=e,{shown:a,tones:o,memory:s}=t,[c,l]=g.useState(e.at),[u,d]=g.useState(0),[f,p]=g.useState(e.onlyUnknown),[m,h]=g.useState(!1),v=d2(),y=g.useRef(null),b=i[c];g.useEffect(()=>{u&&y.current?.focus()},[u]);let x=mv(i,c,-1,f,s),S=mv(i,c,1,f,s),C=fv(s,b),w=i.filter(e=>fv(s,e)).length,T=({key:e,line:t})=>({key:e,text:t.text});function E(e){e!==null&&(v.stop(),l(e),d(e=>e+1))}function D(e){p(e),e&&C&&E(mv(i,c,1,!0,s))}function O(e){v.stop(),h(e)}let k=iv(()=>{m||E(x)},()=>{m||E(S)}),A=v.active?v.total>1?`재생 중 ${v.at+1}/${v.total}`:`재생 중`:``;return _.jsxs(`div`,{className:`stack`,...k,children:[e.dialogue&&i.length>1&&_.jsxs(`div`,{className:`pr-pair`,role:`group`,"aria-label":`보기 방식`,children:[_.jsx(`button`,{type:`button`,className:`btn`,"aria-pressed":!m,onClick:()=>O(!1),children:`한 줄씩`}),_.jsx(`button`,{type:`button`,className:`btn`,"aria-pressed":m,onClick:()=>O(!0),children:`전체 보기`})]}),m?_.jsxs(_.Fragment,{children:[_.jsx(`button`,{type:`button`,className:`btn primary`,onClick:()=>v.active?v.stop():v.play(i.map(T)),children:v.active?`멈춤`:`이어 듣기`}),_.jsx(`ol`,{className:`pr-whole`,children:i.map((e,t)=>_.jsxs(`li`,{className:`card`,"aria-current":v.current===e.key||void 0,children:[_.jsxs(`p`,{className:`row`,children:[_.jsx(`strong`,{children:_.jsx(h2,{entry:e})}),_.jsx(`span`,{className:`muted`,children:v.current===e.key?`▶ 재생 중`:fv(s,e)?`✓ 외움`:``})]}),_.jsx(gy,{entry:e,shown:a,tones:o}),_.jsxs(`div`,{className:`pr-pair`,children:[_.jsx(`button`,{type:`button`,className:`btn`,"aria-label":`${t+1}번째 줄 듣기`,onClick:()=>v.play([T(e)]),children:`듣기`}),_.jsx(`button`,{type:`button`,className:`btn`,"aria-label":`${t+1}번째 줄 연습하기`,onClick:()=>{h(!1),E(t)},children:`이 줄 연습`})]})]},e.key))})]}):f&&w===i.length?_.jsxs(`section`,{className:`card stack pr-center`,children:[_.jsx(`h3`,{children:`모두 외웠어요`}),_.jsx(`button`,{type:`button`,className:`btn primary`,onClick:()=>D(!1),children:`처음부터 모두 보기`})]}):_.jsxs(_.Fragment,{children:[_.jsxs(`section`,{ref:y,className:`card stack`,tabIndex:-1,"aria-label":`${c+1}번째 줄`,children:[_.jsxs(`p`,{className:`row`,children:[_.jsx(`strong`,{children:_.jsx(h2,{entry:b})}),_.jsxs(`span`,{className:`muted`,children:[c+1,` / `,i.length]})]}),_.jsx(gy,{entry:b,shown:a,tones:o},`${b.key}-${u}`)]}),_.jsxs(`div`,{className:`pr-pair`,children:[_.jsx(`button`,{type:`button`,className:`btn primary`,onClick:()=>v.play([T(b)]),children:`듣기`}),_.jsx(`button`,{type:`button`,className:`btn`,onClick:()=>v.play([T(b)],ld),children:`느리게 듣기`})]}),_.jsxs(`div`,{className:`pr-pair`,children:[_.jsx(`button`,{type:`button`,className:`btn`,onClick:()=>v.active?v.stop():v.play(Array(t.repeat).fill(T(b))),children:v.active?`멈춤`:`반복 듣기`}),_.jsxs(`label`,{className:`pr-repeat`,children:[_.jsx(`span`,{children:`반복`}),_.jsx(`select`,{value:t.repeat,onChange:e=>n({repeat:Number(e.target.value)}),children:t2.map(e=>_.jsxs(`option`,{value:e,children:[e,`번`]},e))})]})]})]}),fu((b??i[0]).item).length>0&&_.jsxs(`details`,{className:`card`,children:[_.jsxs(`summary`,{children:[`표현 설명`,!a.meaning&&` (펼치면 답이 보여요)`]}),_.jsx(mu,{item:(b??i[0]).item})]},(b??i[0]).item.id),_.jsx(`p`,{className:`pr-status muted`,role:`status`,children:A}),v.error&&_.jsxs(`p`,{role:`alert`,children:[v.error,` 소리 없이도 나머지 연습은 할 수 있어요.`]}),!m&&!(f&&w===i.length)&&_.jsxs(_.Fragment,{children:[_.jsxs(`div`,{className:`pr-pair`,role:`group`,"aria-label":`스스로 확인`,children:[_.jsxs(`button`,{type:`button`,className:`btn${C===!0?` correct`:``}`,"aria-pressed":C===!0,onClick:()=>r(b,!0),children:[C===!0&&`✓ `,`외웠어요`]}),_.jsxs(`button`,{type:`button`,className:`btn${C===!1?` wrong`:``}`,"aria-pressed":C===!1,onClick:()=>r(b,!1),children:[C===!1&&`✓ `,`아직이에요`]})]}),_.jsxs(`div`,{className:`pr-pair`,children:[_.jsx(`button`,{type:`button`,className:`btn`,disabled:x===null,onClick:()=>E(x),children:`이전`}),_.jsx(`button`,{type:`button`,className:`btn`,disabled:S===null,onClick:()=>E(S),children:`다음`})]})]}),!m&&_.jsxs(`label`,{className:`option`,children:[_.jsx(`input`,{type:`checkbox`,checked:f,onChange:e=>D(e.target.checked)}),_.jsxs(`span`,{children:[`아직 못 외운 것만 반복 (`,i.length-w,`줄 남음)`]})]}),_.jsxs(`section`,{className:`card stack`,"aria-label":`가리기 설정`,children:[_.jsx(`div`,{className:`pr-triple`,role:`group`,"aria-label":`보이는 내용`,children:p2.map(({part:e,label:t})=>_.jsxs(`button`,{type:`button`,className:`btn`,"aria-pressed":a[e],onClick:()=>n({shown:{...a,[e]:!a[e]}}),children:[t,_.jsx(`small`,{children:a[e]?`보임`:`가림`})]},e))}),_.jsx(`div`,{className:`pr-pair`,role:`group`,"aria-label":`빠른 선택`,children:f2.map(e=>_.jsx(`button`,{type:`button`,className:`btn`,"aria-pressed":p2.every(({part:t})=>a[t]===e.shown[t]),onClick:()=>n({shown:e.shown}),children:e.label},e.label))}),_.jsxs(`label`,{className:`option`,children:[_.jsx(`input`,{type:`checkbox`,checked:o,onChange:e=>n({tones:e.target.checked})}),_.jsx(`span`,{children:`성조 색·모양과 실제 발음 표시`})]})]})]})}function h2({entry:{line:e,total:t}}){return e.speaker?_.jsx(`span`,{lang:`zh-CN`,children:e.speaker}):t>1?`회화`:`문장`}var g2={3:`꼭 필요`,2:`자주 씀`,1:`알면 좋음`},_2=``;function e4({texts:e,vocabulary:t,stages:n,topics:r,stats:i,onPracticed:a,random:o}){let[s]=g.useState(()=>new Map(o?e.map(e=>[e.id,o()]):[])),{state:c,saveFailed:l,update:u,memorize:d}=s2(),[f,p]=g.useState(null),[m,h]=g.useState(null),[v,y]=g.useState(null),b=l2(),x=g.useMemo(()=>{let n=function(e,t){let n=new Map(e.map(e=>[e.id,e])),r=new Set(t.filter(e=>e.firstAt!=null).map(e=>e.itemId));return e=>(e.words??[]).filter(e=>!r.has(e)).flatMap(e=>n.get(e)??[])}(t,i);return new Map(e.map(e=>[e.id,n(e)]))},[e,t,i]),S=g.useMemo(()=>{let e=new Set(r.map(e=>e.id));return t=>t.topic!==void 0&&e.has(t.topic)?t.topic:_2},[r]),C=g.useMemo(()=>hv(e,e=>e.stage??0),[e]),w=g.useRef(null),T=v?`session`:`${f}/${m}`,E=g.useRef(T);g.useEffect(()=>{E.current!==T&&(E.current=T,w.current?.focus())},[T]);let D=e=>e.flatMap(e=>dv(e,x.get(e.id)??[])),O=e=>{let{known:t,total:n}=pv(c.memory,e);return`외움 ${t}/${n}줄`},k=e=>new Set(e.flatMap(e=>x.get(e.id)??[]).map(e=>e.id)).size,A=e=>n.find(t=>t.stage===e)?.title??`기타`,j=e=>r.find(t=>t.id===e)?.title??`기타`,M=(e,t)=>_.jsxs(`header`,{className:`pr-header`,children:[t&&_.jsx(`button`,{type:`button`,className:`btn`,onClick:t,children:`뒤로`}),_.jsx(`h2`,{ref:w,tabIndex:-1,children:e})]}),N=l&&_.jsx(`p`,{role:`alert`,children:`이 브라우저에 저장할 수 없어 화면을 닫으면 기록이 사라져요.`});if(v)return _.jsxs(`div`,{className:`stack pr`,children:[M(v.title,()=>y(null)),N,_.jsx(m2,{start:v,state:c,update:u,onAnswer:function(e,t){d(e.item.id,e.line.text,t),b(e.item.id,e.line.text)&&a?.(1)}})]});if(f===null){let e=[...new Set([...n.map(e=>e.stage),...C.keys()])].filter(e=>C.has(e));return _.jsxs(`div`,{className:`stack pr`,children:[M(`회화 연습`),!e.length&&_.jsx(`p`,{children:`연습할 문장이 없어요.`}),_.jsx(`ul`,{className:`pr-list`,children:e.map(e=>{let t=C.get(e);return _.jsx(`li`,{children:_.jsxs(`button`,{type:`button`,className:`choice`,onClick:()=>p(e),children:[_.jsxs(`strong`,{children:[e>0&&`${e}. `,A(e)]}),_.jsxs(`span`,{className:`muted`,children:[t.length,`개 · 안 배운 단어 `,k(t),`개 · `,O(t)]})]})},e)})})]})}let P=hv(C.get(f)??[],S);if(m===null){let e=[...r.map(e=>e.id),_2].filter(e=>P.has(e));return _.jsxs(`div`,{className:`stack pr`,children:[M(A(f),()=>p(null)),_.jsx(`ul`,{className:`pr-list`,children:e.map(e=>{let t=P.get(e);return _.jsx(`li`,{children:_.jsxs(`button`,{type:`button`,className:`choice`,onClick:()=>h(e),children:[_.jsx(`strong`,{children:j(e)}),_.jsxs(`span`,{className:`muted`,children:[t.length,`개 · 안 배운 단어 `,k(t),`개 · `,O(t)]})]})},e)})})]})}let F=[...P.get(m)??[]].sort((e,t)=>(s.get(e.id)??0)-(s.get(t.id)??0)),I=F.filter(e=>e.kind!==`dialogue`),L=F.filter(e=>e.kind===`dialogue`),R=D(F),z=R.filter(e=>!fv(c.memory,e));return _.jsxs(`div`,{className:`stack pr`,children:[M(j(m),()=>h(null)),_.jsx(`button`,{type:`button`,className:`btn primary`,disabled:!z.length,onClick:()=>y({title:`못 외운 것 반복`,lines:R,at:R.indexOf(z[0]),onlyUnknown:!0,dialogue:!1}),children:z.length?`아직 못 외운 것만 반복 (${z.length}줄)`:`모두 외웠어요`}),[{title:`문장`,group:I},{title:`회화`,group:L}].map(({title:e,group:t})=>t.length>0&&_.jsxs(`section`,{className:`stack`,children:[_.jsx(`h3`,{children:e}),_.jsx(`ul`,{className:`pr-list`,children:t.map(e=>_.jsx(`li`,{children:_.jsxs(`button`,{type:`button`,className:`choice`,onClick:()=>function(e,t){let n=e.kind===`dialogue`,r=D(n?[e]:t),i=r.findIndex(t=>t.item.id===e.id);y({title:n?`회화 연습`:`문장 연습`,lines:r,at:i,onlyUnknown:!1,dialogue:n})}(e,I),children:[_.jsx(`strong`,{className:`pr-text`,lang:`zh-CN`,children:e.lines?.[0]?.text??e.text}),_.jsx(`span`,{children:e.lines?.[0]?.meaning??e.meanings.join(`, `)}),_.jsx(`span`,{className:`muted`,children:[e.need&&g2[e.need],`${e.lines?.length??1}줄`,`안 배운 단어 ${k([e])}개`,O([e])].filter(Boolean).join(` · `)})]})},e.id))})]},e))]})}var t4=(e,t)=>`공식 ${e}개 중 ${e-t}개는 낮은 급수와 표기가 같아, 새 표기 ${t}개로 셉니다.`,n4=[{id:`hsk-1`,title:`HSK 1급`,levels:[1],total:300},{id:`hsk-2`,title:`HSK 2급`,levels:[2],total:197,note:t4(200,197)},{id:`hsk-3`,title:`HSK 3급`,levels:[3],total:491,note:t4(500,491)},{id:`hsk-4`,title:`HSK 4급`,levels:[4],total:990,note:t4(1e3,990)},{id:`hsk-5`,title:`HSK 5급`,levels:[5],total:1579,note:`공식 1600개 중 낮은 급수와 표기가 같은 것을 빼고 셉니다.`},{id:`hsk-6`,title:`HSK 6급`,levels:[6],total:1777,note:t4(1800,1777)},{id:`hsk-7-9`,title:`HSK 7~9급`,levels:[7,8,9],total:5480}],r4=14,i4=3;function a4(e){let t=new Date(e);return Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())/864e5}function o4(e,t){let n=a4(t),r=e.map(a4).filter(e=>e<=n),i=r.filter(e=>e>n-r4);if(new Set(i).size<i4)return{pacePerDay:null,paceWindowDays:r4};let a=Math.min(r4,n-Math.min(...r)+1);return{pacePerDay:i.length/a,paceWindowDays:a}}function s4(e,t,n,r,i,a,o=[]){let s=e=>e.reduce((e,t)=>e+t,0),c=s(n.map(e=>e.total)),l=o4(n.flatMap(e=>e.items.flatMap(e=>r.get(e.id)?.firstAt??[])),a),u=e=>Object.hasOwn(i,e.id),d=e=>{let t=ig(e);return t.length>0&&t.every(t=>fv(i,{item:e,line:t})===!0)},f=0,p=n.map(e=>{let t=e.items.length,n=e.items.filter(e=>r.has(e.id)||u(e)).length,i=e.items.filter(e=>r.get(e.id)?.known||d(e)).length,a=e.total>0&&n>=e.total;a||(t===0||t<e.total?f=null:f!==null&&(f+=e.total-n));let s=a?0:f===null||l.pacePerDay===null?null:Math.ceil(f/l.pacePerDay);return{id:e.id,title:e.title,total:e.total,available:t,studied:n,mastered:i,...o.length>0&&{skills:o.map(t=>{let n=t===`listening`?e.items.filter(e=>!e.tags.includes(`no-listening`)):e.items;return{skill:t,total:n.length,known:n.filter(e=>r.get(e.id)?.skills?.[t]).length}})},share:c?e.total/c:0,etaDays:s}});return{id:e,title:t,buckets:p,total:c,studied:s(p.map(e=>e.studied)),mastered:s(p.map(e=>e.mastered)),...l}}function c4(e,t,n,r={}){let i=new Map(t.map(e=>[e.itemId,e])),a=e.filter(e=>e.kind===`word`||e.kind===`char`&&e.tags.includes(`word`)),o=e.filter(e=>e.kind===`sentence`||e.kind===`dialogue`),s=n4.map(({levels:e,...t})=>({...t,items:a.filter(t=>t.hsk!==void 0&&e.includes(t.hsk))})),c=me.map(({stage:e,title:t})=>{let n=o.filter(t=>t.stage===e);return{id:`stage-${e}`,title:t,total:n.length,items:n}});return{hsk:s4(`hsk`,`HSK 단어`,s,i,{},n,[`reading`,`listening`,`writing`,...a.some(e=>i.get(e.id)?.skills?.speaking!==void 0)?[`speaking`]:[]]),conversation:s4(`conversation`,`회화`,c,i,r,n)}}function l4(){let[e]=g.useState(()=>c4(K,function(e,t){return gc(e,ho(t).load())}(K),Date.now(),function(){try{return a2(localStorage.getItem(_y)).memory}catch{return{}}}()));return e}var u4={reading:`읽기`,listening:`듣기`,writing:`쓰기`,speaking:`말하기`},d4=e=>e.toLocaleString(`ko-KR`);function f4(e){let t=Math.min(100,Math.max(0,(Number.isFinite(e)?e:0)*100));return t===0?`0%`:t<.1?`0.1% 미만`:t>99.9&&t<100?`99.9%`:`${t<10?Number(t.toFixed(1)):Math.floor(t)}%`}function p4({etaDays:e,available:t,studied:n,total:r}){if(r>0&&n>=r)return`완료`;if(e===null)return t<=n?`자료 준비 중`:`기록이 더 필요해요`;if(e<=0)return`완료`;let i=Math.ceil(e);return i<60?`약 ${i}일`:i<730?`약 ${Math.round(i/30)}개월`:`약 ${Number((i/365).toFixed(1))}년`}var m4=(e,t)=>t>0?Math.min(1,e/t):0,h4=(e,t)=>`${m4(e,t)*100}%`,g4=(e,t,n)=>e.id===`hsk`?t.title.replace(/^HSK\s*/,``):`${n+1}단계`;function _4({studied:e,mastered:t,total:n}){return _.jsxs(`span`,{className:`pg-meter`,"aria-hidden":`true`,children:[_.jsx(`i`,{className:`pg-studied`,style:{width:h4(e,n)}}),_.jsx(`i`,{className:`pg-mastered`,style:{width:h4(t,n)}})]})}function e3({track:e}){return _.jsxs(_.Fragment,{children:[_.jsxs(`section`,{className:`card pg-share`,"aria-labelledby":`pg-share-heading`,children:[_.jsxs(`h2`,{id:`pg-share-heading`,children:[e.title,` 전체 구성`]}),_.jsx(`p`,{className:`muted`,children:`칸 너비는 비중, 채운 부분은 학습한 양이에요.`}),_.jsx(`div`,{className:`pg-bar`,"aria-hidden":`true`,children:e.buckets.map(e=>_.jsxs(`span`,{className:`pg-segment`,style:{flexGrow:e.share},children:[_.jsx(`i`,{className:`pg-studied`,style:{width:h4(e.studied,e.total)}}),_.jsx(`i`,{className:`pg-mastered`,style:{width:h4(e.mastered,e.total)}})]},e.id))}),_.jsx(`ul`,{className:`pg-legend`,"aria-label":`단계별 비중`,children:e.buckets.map((t,n)=>_.jsxs(`li`,{children:[_.jsx(`span`,{children:g4(e,t,n)}),` `,_.jsx(`strong`,{children:f4(t.share)})]},t.id))}),_.jsxs(`p`,{className:`pg-key muted`,children:[_.jsxs(`span`,{children:[_.jsx(`i`,{className:`pg-studied`,"aria-hidden":`true`}),`학습`]}),_.jsxs(`span`,{children:[_.jsx(`i`,{className:`pg-mastered`,"aria-hidden":`true`}),`익힘(빗금)`]}),_.jsxs(`span`,{children:[_.jsx(`i`,{"aria-hidden":`true`}),`남음`]})]}),e.buckets.some(e=>e.skills)&&_.jsx(`p`,{className:`muted`,children:`영역별 익힘: 그 영역 복습에서 며칠 뒤에도 기억할 만큼 안정된 단어예요.`})]}),_.jsx(`ol`,{className:`pg-rows`,"aria-label":`${e.title} 단계별 현황`,children:e.buckets.map(e=>_.jsxs(`li`,{className:`card pg-row`,children:[_.jsxs(`div`,{className:`pg-row-head`,children:[_.jsx(`h3`,{children:e.title}),_.jsxs(`span`,{className:`muted`,children:[`전체의 `,f4(e.share)]})]}),_.jsx(_4,{studied:e.studied,mastered:e.mastered,total:e.total}),_.jsxs(`p`,{className:`pg-counts`,children:[_.jsxs(`span`,{children:[`학습 `,_.jsx(`strong`,{children:f4(m4(e.studied,e.total))}),` (`,d4(e.studied),`/`,d4(e.total),`)`]}),_.jsxs(`span`,{children:[`익힘 `,_.jsx(`strong`,{children:d4(e.mastered)})]})]}),e.skills&&e.available>0&&_.jsx(`div`,{className:`pg-skills`,role:`group`,"aria-label":`${e.title} 영역별 익힘`,children:e.skills.map(e=>_.jsxs(`p`,{children:[_.jsx(`span`,{children:u4[e.skill]}),_.jsx(_4,{studied:0,mastered:e.known,total:e.total}),_.jsxs(`span`,{children:[`익힘 `,_.jsx(`strong`,{children:d4(e.known)}),`/`,d4(e.total)]})]},e.skill))}),_.jsxs(`p`,{className:`pg-eta`,children:[_.jsx(`span`,{className:`muted`,children:`예상 기간`}),` `,_.jsx(`strong`,{children:p4(e)})]}),e.note&&_.jsx(`p`,{className:`pg-note muted`,children:e.note}),e.available<e.total&&_.jsx(`p`,{className:`pg-note muted`,children:e.available>0?`준비 중 · 지금은 ${d4(e.available)}개 제공`:`준비 중 · 아직 자료가 없어요`})]},e.id))})]})}function t3(){let e=l4(),[t,n]=g.useState(`hsk`),r=e[t];return _.jsxs(`div`,{className:`pg`,children:[_.jsx(`div`,{className:`pg-overview`,role:`group`,"aria-label":`과정 선택`,children:[e.hsk,e.conversation].map(e=>_.jsxs(`button`,{type:`button`,className:`btn pg-total`,"aria-pressed":t===e.id,onClick:()=>n(e.id),children:[_.jsxs(`span`,{className:`pg-total-title`,children:[t===e.id&&_.jsx(`span`,{"aria-hidden":`true`,children:`✓ `}),e.title]}),_.jsx(`strong`,{children:f4(m4(e.studied,e.total))}),_.jsx(_4,{studied:e.studied,mastered:e.mastered,total:e.total}),_.jsxs(`span`,{children:[`학습 `,d4(e.studied),`/`,d4(e.total)]}),_.jsxs(`span`,{className:`muted`,children:[`익힘 `,d4(e.mastered)]}),_.jsx(`span`,{className:`muted`,children:e.pacePerDay===null?`속도: 기록이 더 필요해요`:`최근 ${e.paceWindowDays}일 · 하루 ${Number(e.pacePerDay.toFixed(1))}개`})]},e.id))}),_.jsx(e3,{track:r})]})}function n3({onOpen:e}){let{hsk:t,conversation:n}=l4();return _.jsxs(`button`,{type:`button`,className:`btn pg-home`,onClick:e,children:[_.jsxs(`span`,{children:[_.jsx(`strong`,{children:`학습 현황`}),` HSK `,f4(m4(t.studied,t.total)),` · 회화 `,f4(m4(n.studied,n.total))]}),_.jsx(`span`,{"aria-hidden":`true`,children:`›`})]})}function r3({play:e},t,n){g.useEffect(()=>{if(n&&op())return gd(()=>e(t,1,!0))},[t,n,e])}function i3({speaker:e,text:t,showError:n=!0}){let[r,i]=[g.useSyncExternalStore(gf,op),e=>hf(ap,e?`on`:`off`)];return _.jsxs(_.Fragment,{children:[_.jsxs(`div`,{className:`ex-actions`,children:[_.jsx(`button`,{type:`button`,className:`btn`,"aria-pressed":r,onClick:()=>{r&&e.stop(),i(!r)},children:r?`🔊 자동 소리 켬`:`🔇 자동 소리 끔`}),_.jsx(`button`,{type:`button`,className:`btn`,onClick:()=>e.play(t),children:`다시 듣기`})]}),n&&e.error&&_.jsx(`p`,{role:`alert`,children:e.error})]})}var a3=.8;function o3(e){let{id:t,item:n,choices:r,newWords:i}=e.exercise,[a]=g.useState(()=>n.lines?.length?lg(t,n,r):null),[o]=g.useState(()=>a?[]:eg(n,r)),{grade:s,complete:c}=_h(e),l=_d(),[u,d]=Q(e.memo,`hint`,!1),[f,p]=Q(e.memo,`picked`,null),[m,h]=Q(e.memo,`answer`,null),v=e=>ng(e,n),y=a?n.lines[a.target].text:n.text;function b(t,r=null){if(m)return;let i=s(t?u?a3:1:0,t);p(r),h(i),e.explanations?.[t?`correct`:`wrong`]===!1?(op()&&md(y),c(i,!0)):(op()&&l.play(y,1,!0),e.onPending?.({itemId:n.id,skill:e.exercise.skill,...i}))}let x={picked:f,answered:!!m},S=!m&&_.jsx(hg,{onAnswer:e=>b(e)});return _.jsxs(`div`,{className:`stack`,children:[_.jsxs(`section`,{className:`card stack`,children:[_.jsx(`p`,{className:`muted`,children:a?`표시한 줄의 뜻을 고르세요.`:`뜻을 고르세요.`}),a?_.jsx(fg,{lines:n.lines,newWords:i,current:a.target,currentLabel:`이 줄의 뜻은?`,detail:(e,t)=>u&&!m&&t===a.target&&_.jsx(pg,{children:e.reading})}):_.jsx(dg,{text:n.text,newWords:i}),!m&&(u?!a&&_.jsx(pg,{children:n.reading}):_.jsx(`button`,{type:`button`,className:`btn`,onClick:()=>d(!0),children:`병음 보기 (점수 조금 낮아짐)`})),_.jsx(i3,{speaker:l,text:y,showError:!m})]}),a?a.options.length?_.jsx(mg,{...x,options:a.options,isCorrect:e=>e.id===`answer`,onPick:e=>b(e.id===`answer`,e.id),render:e=>_.jsx(`span`,{children:e.meaning})}):S:o.length?_.jsx(mg,{...x,options:o,isCorrect:v,onPick:e=>b(v(e),e.id),render:e=>_.jsx(`span`,{children:tg(e)})}):S,m&&_.jsx(gg,{item:n,newWords:i,correct:m.correct,title:m.correct?`맞았어요`:`틀렸어요`,speaker:l,onNext:()=>c(m)})]})}var s3=.8,c3=`零一二三四五六七八九`;function l3(e){return[...e].map(e=>c3[Number(e)]).join(``)}function u3(e){let t=Number(e);if(e.length>4||e.length>1&&e[0]===`0`)return l3(e);if(t===0)return`零`;let n=``,r=!1;return[...String(t)].forEach((e,t,i)=>{e===`0`?r=!0:(r&&n&&(n+=`零`),r=!1,n+=c3[Number(e)]+[``,`十`,`百`,`千`][i.length-1-t])}),n.replace(/^一十/,`十`)}function d3(e){return e.normalize(`NFKC`).toLowerCase().replace(/\d{4}(?=\s*年)/g,l3).replace(/\d+/g,u3).replace(/[^\p{L}\p{N}]/gu,``).replace(/〇/g,`零`).replace(/两/g,`二`).replace(/[她它]/g,`他`)}function f3(e,t){let n=[...d3(e)],r=[...d3(t)];if(!n.length||!r.length)return 0;let i=r.map((e,t)=>t+1);return n.forEach((e,t)=>{let n=t,a=t+1;i=i.map((t,i)=>{let o=Math.min(t+1,a+1,n+(e===r[i]?0:1));return n=t,a=o,o})}),Math.floor((1-i[r.length-1]/Math.max(n.length,r.length))*100+1e-9)/100}function p3(e,t){let n={score:0,heard:t[0]??``};for(let r of[...t].sort((t,n)=>Number(n===e)-Number(t===e))){let t=f3(e,r);t>n.score&&(n={score:t,heard:r})}return n}function m3(t){let{item:n,newWords:r}=t.exercise,i=ig(n),{grade:a,complete:o,skip:s}=_h(t),c=_d(),[l,d]=Q(t.memo,`step`,0),[f,p]=Q(t.memo,`passed`,[]),[m,h]=Q(t.memo,`attempt`,null),[v,y]=g.useState(!1),[b,x]=g.useState(null),S=g.useRef(null),C=g.useRef(null),w=g.useRef(m);w.current=m;let T=i[l],E=l===i.length-1;g.useEffect(()=>{let t=!0;return e().recognizer.checkAvailability().catch(()=>`failed`).then(e=>{t&&e&&x(e)}),()=>{t=!1;let e=S.current;S.current=null,e?.abort()}},[]),g.useEffect(()=>v?(td++,od(),()=>{td--,od()}):void 0,[v]);async function D(){c.stop(),x(null),y(!0);let t=e().recognizer.start();S.current=t;let n=await t.result.catch(()=>({status:`failed`,reason:`failed`}));if(S.current===t&&(S.current=null,y(!1),n.status===`failed`&&x(n.reason),n.status===`heard`)){let{score:e,heard:t}=p3(T.text,n.candidates),r={...a(e,e>=s3),heard:t},i=w.current;h(i&&i.score>e?i:r)}}function O(){let e=[...f,m.score],t=Math.floor(e.reduce((e,t)=>e+t,0)/e.length*100+1e-9)/100;return{score:t,correct:t>=s3,durationMs:m.durationMs,answeredAt:m.answeredAt}}g.useEffect(()=>{m&&E&&t.onPending?.({itemId:n.id,skill:t.exercise.skill,...O()})});let k=m&&_.jsxs(_.Fragment,{children:[_.jsx(`p`,{children:m.corrected?`직접 확인한 결과로 바로잡았어요.`:_.jsxs(_.Fragment,{children:[`인식된 말: `,_.jsx(`span`,{lang:`zh-CN`,children:m.heard}),` (글자 일치 `,Math.round(m.score*100),`%)`]})}),m.score<1&&_.jsx(`button`,{type:`button`,className:`btn`,onClick:()=>h({...m,score:1,correct:!0,corrected:!0}),children:`맞게 말했어요`})]}),A=m?m.score===1?`잘 말했어요`:m.correct?`거의 맞았어요`:`다르게 들렸어요`:``;return _.jsxs(`div`,{className:`stack`,children:[_.jsxs(`section`,{className:`card stack`,children:[_.jsxs(`p`,{className:`muted`,children:[`소리 내어 따라 말해 보세요.`,i.length>1&&` (${l+1}/${i.length}줄)`]}),n.lines?.length?_.jsx(fg,{lines:i,newWords:r,current:l,currentLabel:`지금 말할 줄`,detail:(e,t)=>t===l&&_.jsxs(_.Fragment,{children:[_.jsx(pg,{children:e.reading}),_.jsx(`p`,{children:e.meaning})]})}):_.jsxs(`div`,{children:[_.jsx(dg,{text:T.text,newWords:r}),_.jsx(pg,{children:T.reading}),_.jsx(`p`,{className:`ex-pre`,children:T.meaning}),(n.kind===`char`||n.kind===`word`)&&!m&&_.jsx(pp,{text:n.text},n.id)]}),_.jsxs(`div`,{className:`ex-actions`,children:[_.jsx(`button`,{type:`button`,className:`btn`,disabled:v,onClick:()=>c.play(T.text),children:`먼저 듣기`}),_.jsx(`button`,{type:`button`,className:`btn`,disabled:v,onClick:()=>c.play(T.text,ld),children:`느리게 듣기`})]}),_.jsx(`button`,{ref:C,type:`button`,className:`btn primary`,onClick:()=>v?S.current?.stop():void D(),children:v?`말하기 끝`:m?`다시 말하기`:`말하기`}),_.jsx(`p`,{className:`muted`,role:`status`,children:v?`듣고 있어요. 지금 말해 주세요.`:``}),b&&_.jsx(`p`,{role:`alert`,children:u[b]}),!m&&c.error&&_.jsx(`p`,{role:`alert`,children:c.error}),!m&&_.jsx(`button`,{type:`button`,className:`btn`,onClick:s,children:`말할 수 없어요 (건너뛰기)`}),_.jsx(`p`,{className:`muted ex-small`,children:`음성 인식을 위해 목소리가 브라우저 업체의 서버로 전송될 수 있어요. 인식된 글자만 비교하며 성조는 확인하지 않아요.`})]}),m&&!v&&(E?_.jsx(gg,{item:n,newWords:r,correct:m.correct,title:A,speaker:c,onNext:()=>o(O()),children:k}):_.jsxs(`section`,{className:`card stack`,"aria-label":`말하기 결과`,children:[_.jsxs(`h2`,{role:`status`,className:m.correct?`correct`:`wrong`,children:[m.correct?`✓`:`✗`,` `,A]}),k,_.jsx(`button`,{type:`button`,className:`btn primary`,onClick:function(){p([...f,m.score]),h(null),x(null),c.stop(),d(l+1),C.current?.focus()},children:`다음 줄`})]}))]})}var h3=/\p{Script=Han}/u,g3=e=>h3.test(e),_3=e=>Array.from(e).filter(g3),e6=e=>`s${String(e.codePointAt(0)%64).padStart(2,`0`)}`,t6=.5,n6=24,r6=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y),i6=e=>e.slice(1).reduce((t,n,r)=>t+r6(e[r],n),0);function a6(e){let t=i6(e)/23,n=[],r=1,i=0;for(let a=0;a<n6;a++){let o=a*t;for(;r<e.length-1&&i+r6(e[r-1],e[r])<o;)i+=r6(e[r-1],e[r]),r+=1;let s=e[r-1],c=e[r]??s,l=Math.min(1,(o-i)/(r6(s,c)||1));n.push({x:s.x+(c.x-s.x)*l,y:s.y+(c.y-s.y)*l})}return n}function o6({x:e,y:t}){let n=Math.max(Math.abs(e),Math.abs(t))*t6,r=Math.abs(e)<n?``:e>0?`오른쪽`:`왼쪽`,i=Math.abs(t)<n?``:t>0?`위`:`아래`;return`${[r,i].filter(Boolean).join(` `)}${i?`로`:`으로`} 치우침`}function s6(e,t){if(!e.length||!t.length)return{distance:0,shift:{x:0,y:0},lengthRatio:1,issues:[]};let n=a6(e),r=a6(t),i=e=>n.reduce((t,n,r)=>t+e(r),0)/n6,a=i(e=>r6(n[e],r[e])),o={x:i(e=>n[e].x-r[e].x),y:i(e=>n[e].y-r[e].y)},s=i6(n),c=i6(r),l=c?s/c:1,u=[];return Math.hypot(o.x,o.y)>=120&&u.push(o6(o)),Math.abs(s-c)>=100&&(l<=.65?u.push(`짧음`):l>=1.5&&u.push(`긺`)),!u.length&&a>=110&&u.push(`기울기나 모양이 다름`),{distance:a,shift:o,lengthRatio:l,issues:u}}var c6=(e,t)=>e.map((e,n)=>s6(e,(t[n]??[]).map(([e,t])=>({x:e,y:t})))),l6={easy:{label:`너그럽게`,leniency:1.8,mistake:.2,hint:.7,pass:.6},normal:{label:`보통`,leniency:1.4,mistake:.35,hint:.85,pass:.65},strict:{label:`엄격`,leniency:1,mistake:.5,hint:1,pass:.7}},u6=`easy`,d6=.3,f6=e=>({strokes:e,mistakes:0,hinted:[],revealed:!1}),p6=e=>e.revealed||e.strokes>0&&e.hinted.length>=e.strokes;function m6(e,t=u6){let{mistake:n,hint:r}=l6[t],i=(e.mistakes*n+e.hinted.length*r)/Math.max(e.strokes,5),a=Math.max(0,1-i);return p6(e)?Math.min(a,d6):a}function h6(e,t=u6){if(!e.length)return{score:0,correct:!1};let n=e.reduce((e,n)=>e+m6(n,t),0)/e.length;return{score:n,correct:n>=l6[t].pass&&!e.some(p6)}}var g6=`language-learning:writing`;function _6(){let e=null;try{e=JSON.parse(localStorage.getItem(`language-learning:writing`)??`null`)}catch{}return{fresh:e?.fresh===`test`?`test`:`trace`,known:e?.known===`trace`?`trace`:`test`,seen:Array.isArray(e?.seen)?e.seen:[],strictness:e?.strictness&&Object.hasOwn(l6,e.strictness)?e.strictness:u6}}function eb(e){try{localStorage.setItem(g6,JSON.stringify(e))}catch{}}function tb(e,t){try{if(po(localStorage.getItem(`language-learning:engine`)).cards.get(e)?.writing)return!1}catch{}let{seen:n}=_6();return _3(t).some(e=>!n.includes(e))}var nb=e=>_6()[e?`fresh`:`known`],rb=(e,t)=>eb({..._6(),[e?`fresh`:`known`]:t}),ib=()=>_6().strictness,ab=e=>eb({..._6(),strictness:e}),ob=-124,sb=268/1024,cb=({x:e,y:t})=>({x:16+e*sb,y:284-(t-ob)*sb}),lb=cb({x:0,y:0}),ub=`translate(${lb.x} ${lb.y}) scale(${sb} -0.26171875)`,db=()=>_.jsx(`path`,{className:`writing-grid`,d:`M150 0V300M0 150H300M0 0L300 300M300 0L0 300`}),fb=7,pb=11,mb=e=>Math.min(300-pb-1,Math.max(12,e)),hb=e=>`M${e.map(e=>`${e.x} ${e.y}`).join(`L`)}`;function gb({char:e,data:t,drawn:n}){let r=c6(n,t.medians).map(({issues:e},t)=>({number:t+1,issues:e,points:n[t]})).filter(({issues:e})=>e.length),i=new Map;for(let{number:e,issues:t}of r){let n=t.join(`, `);i.set(n,[...i.get(n)??[],e])}let a=e=>r.some(({number:t})=>t===e+1);return _.jsxs(`div`,{className:`writing-compare`,children:[_.jsx(`div`,{className:`writing-pad`,children:_.jsxs(`svg`,{viewBox:`0 0 300 300`,role:`img`,"aria-label":`${e} 표준 글자와 내 글씨 비교`,children:[_.jsx(db,{}),_.jsxs(`g`,{transform:ub,children:[t.strokes.map((e,t)=>_.jsx(`path`,{className:`compare-standard`,d:e},t)),n.map((e,t)=>_.jsx(`path`,{className:`compare-mine${a(t)?` off`:``}`,d:hb(e),strokeWidth:fb/sb},t))]}),r.map(({number:e,points:t})=>{let n=cb(t[0]);return _.jsxs(`g`,{className:`compare-badge`,transform:`translate(${mb(n.x)} ${mb(n.y)})`,children:[_.jsx(`circle`,{r:pb}),_.jsx(`text`,{textAnchor:`middle`,dominantBaseline:`central`,children:e})]},e)})]})}),_.jsxs(`p`,{className:`writing-legend muted`,children:[`옅은 글자는 표준, 진한 선은 내 글씨예요.`,_.jsx(`br`,{}),`참고용이며 점수에는 반영되지 않아요.`]}),r.length?_.jsx(`ul`,{className:`compare-issues`,children:[...i].map(([e,t])=>_.jsxs(`li`,{children:[t.join(`·`),`획: `,e]},e))}):_.jsx(`p`,{className:`compare-good`,children:`많이 어긋난 획 없이 잘 썼어요.`})]})}var _b=typeof window>`u`?global:window,e8=_b.performance&&(()=>_b.performance.now())||(()=>Date.now()),t8=_b.requestAnimationFrame?.bind(_b)||(e=>setTimeout(()=>e(e8()),1e3/60)),n8=_b.cancelAnimationFrame?.bind(_b)||clearTimeout;function r8(e){return e[e.length-1]}var i8=(e,t)=>e<0?t+e:e,a8=(e,t)=>e[i8(t,e.length)];function o8(e,t){let n={...e};for(let r in t){let i=e[r],a=t[r];i!==a&&(n[r]=i&&a&&typeof i==`object`&&typeof a==`object`&&!Array.isArray(a)?o8(i,a):a)}return n}function s8(e,t){let n=e.split(`.`),r={},i=r;for(let e=0;e<n.length;e++){let r=e===n.length-1?t:{};i[n[e]]=r,i=r}return r}var c8=0;function l8(){return++c8}function u8(e){return e.reduce((e,t)=>t+e,0)/e.length}function d8(e){let t=e.toUpperCase().trim();if(/^#([A-F0-9]{3}){1,2}$/.test(t)){let e=t.substring(1).split(``);e.length===3&&(e=[e[0],e[0],e[1],e[1],e[2],e[2]]);let n=`${e.join(``)}`;return{r:parseInt(n.slice(0,2),16),g:parseInt(n.slice(2,4),16),b:parseInt(n.slice(4,6),16),a:1}}let n=t.match(/^RGBA?\((\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*(\d*\.?\d+))?\)$/);if(n)return{r:parseInt(n[1],10),g:parseInt(n[2],10),b:parseInt(n[3],10),a:parseFloat(n[4]||1,10)};throw Error(`Invalid color: ${e}`)}var f8=e=>e.replace(/^\s+/,``).replace(/\s+$/,``);function p8(e,t){let n={};for(let r=0;r<t;r++)n[r]=e;return n}function m8(e,t){let n={};for(let r=0;r<e;r++)n[r]=t(r);return n}var h8=_b.navigator?.userAgent||``,g8=h8.indexOf(`MSIE `)>0||h8.indexOf(`Trident/`)>0||h8.indexOf(`Edge/`)>0,_8=()=>{},ex=class{constructor(e,t,n=_8){this._mutationChains=[],this._onStateChange=n,this.state={options:{drawingFadeDuration:t.drawingFadeDuration,drawingWidth:t.drawingWidth,drawingColor:d8(t.drawingColor),strokeColor:d8(t.strokeColor),outlineColor:d8(t.outlineColor),radicalColor:d8(t.radicalColor||t.strokeColor),highlightColor:d8(t.highlightColor)},character:{main:{opacity:+!!t.showCharacter,strokes:{}},outline:{opacity:+!!t.showOutline,strokes:{}},highlight:{opacity:1,strokes:{}}},userStrokes:null};for(let t=0;t<e.strokes.length;t++)this.state.character.main.strokes[t]={opacity:1,displayPortion:1},this.state.character.outline.strokes[t]={opacity:1,displayPortion:1},this.state.character.highlight.strokes[t]={opacity:0,displayPortion:1}}overwriteOnStateChange(e){this._onStateChange=e}updateState(e){let t=o8(this.state,e);this._onStateChange(t,this.state),this.state=t}run(e,t={}){let n=e.map(e=>e.scope);return this.cancelMutations(n),new Promise(r=>{let i={_isActive:!0,_index:0,_resolve:r,_mutations:e,_loop:t.loop,_scopes:n};this._mutationChains.push(i),this._run(i)})}_run(e){if(!e._isActive)return;let t=e._mutations;if(e._index>=t.length){if(e._loop)e._index=0;else{e._isActive=!1,this._mutationChains=this._mutationChains.filter(t=>t!==e),e._resolve({canceled:!1});return}}e._mutations[e._index].run(this).then(()=>{e._isActive&&(e._index++,this._run(e))})}_getActiveMutations(){return this._mutationChains.map(e=>e._mutations[e._index])}pauseAll(){this._getActiveMutations().forEach(e=>e.pause())}resumeAll(){this._getActiveMutations().forEach(e=>e.resume())}cancelMutations(e){for(let t of this._mutationChains)for(let n of t._scopes)for(let r of e)(n.startsWith(r)||r.startsWith(n))&&this._cancelMutationChain(t)}cancelAll(){this.cancelMutations([``])}_cancelMutationChain(e){var t;e._isActive=!1;for(let t=e._index;t<e._mutations.length;t++)e._mutations[t].cancel(this);(t=e._resolve)==null||t.call(e,{canceled:!0}),this._mutationChains=this._mutationChains.filter(t=>t!==e)}},tx=(e,t)=>({x:e.x-t.x,y:e.y-t.y}),nx=e=>Math.sqrt(e.x**2+e.y**2),rx=(e,t)=>nx(tx(e,t)),ix=(e,t)=>e.x===t.x&&e.y===t.y,ax=(e,t=1)=>{let n=t*10;return{x:Math.round(n*e.x)/n,y:Math.round(n*e.y)/n}},ox=e=>{let t=e[0];return e.slice(1).reduce((e,n)=>{let r=rx(n,t);return t=n,e+r},0)},sx=(e,t)=>(e.x*t.x+e.y*t.y)/nx(e)/nx(t),cx=(e,t,n)=>{let r=tx(t,e),i=n/nx(r);return{x:t.x+i*r.x,y:t.y+i*r.y}},lx=(e,t)=>{let n=e.length>=t.length?e:t,r=e.length>=t.length?t:e,i=(e,t,i,a)=>{if(e===0&&t===0)return rx(n[0],r[0]);if(e>0&&t===0)return Math.max(i[0],rx(n[e],r[0]));let o=a[a.length-1];return e===0&&t>0?Math.max(o,rx(n[0],r[t])):Math.max(Math.min(i[t],i[t-1],o),rx(n[e],r[t]))},a=[];for(let e=0;e<n.length;e++){let t=[];for(let n=0;n<r.length;n++)t.push(i(e,n,a,t));a=t}return a[r.length-1]},ux=(e,t=.05)=>{let n=e.slice(0,1);for(let r of e.slice(1)){let e=n[n.length-1],i=rx(r,e);if(i>t){let a=Math.ceil(i/t),o=i/a;for(let t=0;t<a;t++)n.push(cx(r,e,-1*o*(t+1)))}else n.push(r)}return n},dx=(e,t=30)=>{let n=ox(e)/(t-1),r=[e[0]],i=r8(e),a=e.slice(1);for(let e=0;e<t-2;e++){let e=r8(r),t=n,i=!1;for(;!i;){let n=rx(e,a[0]);if(n<t)t-=n,e=a.shift();else{let o=cx(e,a[0],t-n);r.push(o),i=!0}}}return r.push(i),r},fx=e=>{let t=dx(e),n={x:u8(t.map(e=>e.x)),y:u8(t.map(e=>e.y))},r=t.map(e=>tx(e,n)),i=Math.sqrt(u8([r[0].x**2+r[0].y**2,r8(r).x**2+r8(r).y**2]));return ux(r.map(e=>({x:e.x/i,y:e.y/i})))},px=(e,t)=>e.map(e=>({x:Math.cos(t)*e.x-Math.sin(t)*e.y,y:Math.sin(t)*e.x+Math.cos(t)*e.y})),mx=e=>{if(e.length<3)return e;let t=[e[0],e[1]];return e.slice(2).forEach(e=>{let n=t.length,r=tx(e,t[n-1]),i=tx(t[n-1],t[n-2]);r.y*i.x-r.x*i.y===0&&t.pop(),t.push(e)}),t};function hx(e,t=!1){let n=ax(e[0]),r=e.slice(1),i=`M ${n.x} ${n.y}`;return r.forEach(e=>{let t=ax(e);i+=` L ${t.x} ${t.y}`}),t&&(i+=`Z`),i}var gx=(e,t)=>{let n=mx(e);if(n.length<2)return n;let r=cx(n[1],n[0],t),i=n.slice(1);return i.unshift(r),i},_x=class{constructor(e,t,n,r=!1){this.path=e,this.points=t,this.strokeNum=n,this.isInRadical=r}getStartingPoint(){return this.points[0]}getEndingPoint(){return this.points[this.points.length-1]}getLength(){return ox(this.points)}getVectors(){let e=this.points[0];return this.points.slice(1).map(t=>{let n=tx(t,e);return e=t,n})}getDistance(e){let t=this.points.map(t=>rx(t,e));return Math.min(...t)}getAverageDistance(e){return e.reduce((e,t)=>e+this.getDistance(t),0)/e.length}},e5=class{constructor(e,t){this.symbol=e,this.strokes=t}};function t5({radStrokes:e,strokes:t,medians:n}){let r=t=>(e?.indexOf(t)??-1)>=0;return t.map((e,t)=>new _x(e,n[t].map(e=>{let[t,n]=e;return{x:t,y:n}}),t,r(t)))}function n5(e,t){return new e5(e,t5(t))}var[r5,i5]=[{x:0,y:-124},{x:1024,y:900}],a5=i5.x-r5.x,o5=i5.y-r5.y,s5=class{constructor(e){let{padding:t,width:n,height:r}=e;this.padding=t,this.width=n,this.height=r;let i=n-2*t,a=r-2*t,o=i/a5,s=a/o5;this.scale=Math.min(o,s);let c=t+(i-this.scale*a5)/2,l=t+(a-this.scale*o5)/2;this.xOffset=-1*r5.x*this.scale+c,this.yOffset=-1*r5.y*this.scale+l}convertExternalPoint(e){return{x:(e.x-this.xOffset)/this.scale,y:(this.height-this.yOffset-e.y)/this.scale}}},c5=0,l5=250,u5=.4,d5=.35;function f5(e,t,n,r={}){let i=t.strokes,a=_5(e.points);if(a.length<2)return{isMatch:!1,meta:{isStrokeBackwards:!1}};let{isMatch:o,meta:s,avgDist:c}=n7(a,i[n],r);if(!o)return{isMatch:o,meta:s};let l=i.slice(n+1),u=c;for(let e=0;e<l.length;e++){let{isMatch:t,avgDist:n}=n7(a,l[e],{...r,checkBackwards:!1});t&&n<u&&(u=n)}if(u<c){let e=.6*(u+c)/(2*c),{isMatch:t,meta:o}=n7(a,i[n],{...r,leniency:(r.leniency||1)*e});return{isMatch:t,meta:o}}return{isMatch:o,meta:s}}var p5=(e,t,n)=>{let r=rx(t.getStartingPoint(),e[0]),i=rx(t.getEndingPoint(),e[e.length-1]);return r<=l5*n&&i<=l5*n},m5=e=>{let t=[],n=e[0];return e.slice(1).forEach(e=>{t.push(tx(e,n)),n=e}),t},h5=(e,t)=>{let n=m5(e),r=t.getVectors();return u8(n.map(e=>{let t=r.map(t=>sx(t,e));return Math.max(...t)}))>c5},g5=(e,t,n)=>n*(ox(e)+25)/(t.getLength()+25)>=d5,_5=e=>{if(e.length<2)return e;let[t,...n]=e,r=[t];for(let e of n)ix(e,r[r.length-1])||r.push(e);return r},e7=[Math.PI/16,Math.PI/32,0,-1*Math.PI/32,-1*Math.PI/16],t7=(e,t,n)=>{let r=fx(e),i=fx(t),a=1/0;return e7.forEach(e=>{let t=lx(r,px(i,e));t<a&&(a=t)}),a<=u5*n},n7=(e,t,n)=>{let{leniency:r=1,isOutlineVisible:i=!1,checkBackwards:a=!0,averageDistanceThreshold:o=350}=n,s=t.getAverageDistance(e),c=s<=o*(i||t.strokeNum>0?.5:1)*r;if(!c)return{isMatch:!1,avgDist:s,meta:{isStrokeBackwards:!1}};let l=p5(e,t,r),u=h5(e,t),d=t7(e,t.points,r),f=g5(e,t,r),p=c&&l&&u&&d&&f;return a&&!p&&n7([...e].reverse(),t,{...n,checkBackwards:!1}).isMatch?{isMatch:p,avgDist:s,meta:{isStrokeBackwards:!0}}:{isMatch:p,avgDist:s,meta:{isStrokeBackwards:!1}}},r7=class{constructor(e,t,n){this.id=e,this.points=[t],this.externalPoints=[n]}appendPoint(e,t){this.points.push(e),this.externalPoints.push(t)}},i7=class{constructor(e){this._duration=e,this._startTime=null,this._paused=!1,this.scope=`delay.${e}`}run(){return this._startTime=e8(),this._runningPromise=new Promise(e=>{this._resolve=e,this._timeout=setTimeout(()=>this.cancel(),this._duration)}),this._runningPromise}pause(){if(this._paused)return;let e=performance.now()-(this._startTime||0);this._duration=Math.max(0,this._duration-e),clearTimeout(this._timeout),this._paused=!0}resume(){this._paused&&=(this._startTime=performance.now(),this._timeout=setTimeout(()=>this.cancel(),this._duration),!1)}cancel(){clearTimeout(this._timeout),this._resolve&&this._resolve(),this._resolve=void 0}},$=class{constructor(e,t,n={}){this._tick=e=>{if(this._startPauseTime!==null)return;let t=Math.min(1,(e-this._startTime-this._pausedDuration)/this._duration);if(t===1)this._renderState.updateState(this._values),this._frameHandle=void 0,this.cancel(this._renderState);else{let e=s7(t),n=a7(this._startState,this._values,e);this._renderState.updateState(n),this._frameHandle=t8(this._tick)}},this.scope=e,this._valuesOrCallable=t,this._duration=n.duration||0,this._force=n.force,this._pausedDuration=0,this._startPauseTime=null}run(e){return this._values||this._inflateValues(e),this._duration===0&&e.updateState(this._values),this._duration===0||o7(e.state,this._values)?Promise.resolve():(this._renderState=e,this._startState=e.state,this._startTime=performance.now(),this._frameHandle=t8(this._tick),new Promise(e=>{this._resolve=e}))}_inflateValues(e){let t=this._valuesOrCallable;typeof this._valuesOrCallable==`function`&&(t=this._valuesOrCallable(e.state)),this._values=s8(this.scope,t)}pause(){this._startPauseTime===null&&(this._frameHandle&&n8(this._frameHandle),this._startPauseTime=performance.now())}resume(){this._startPauseTime!==null&&(this._frameHandle=t8(this._tick),this._pausedDuration+=performance.now()-this._startPauseTime,this._startPauseTime=null)}cancel(e){var t;(t=this._resolve)==null||t.call(this),this._resolve=void 0,n8(this._frameHandle||-1),this._frameHandle=void 0,this._force&&(this._values||this._inflateValues(e),e.updateState(this._values))}};$.Delay=i7;function a7(e,t,n){let r={};for(let i in t){let a=t[i],o=e?.[i];r[i]=typeof o==`number`&&typeof a==`number`&&a>=0?n*(a-o)+o:a7(o,a,n)}return r}function o7(e,t){for(let n in t){let r=t[n],i=e?.[n];if(r>=0){if(r!==i)return!1}else if(!o7(i,r))return!1}return!0}var s7=e=>-Math.cos(e*Math.PI)/2+.5,c7=(e,t,n)=>[new $(`character.${e}.strokes`,p8({opacity:1,displayPortion:1},t.strokes.length),{duration:n,force:!0})],l7=(e,t,n)=>[new $(`character.${e}`,{opacity:1,strokes:p8({opacity:1,displayPortion:1},t.strokes.length)},{duration:n,force:!0})],u7=(e,t,n)=>[new $(`character.${e}.opacity`,0,{duration:n,force:!0}),...c7(e,t,0)],d7=(e,t,n)=>[new $(`options.${e}`,t,{duration:n})],f7=(e,t,n)=>{let r=e.strokeNum,i=(e.getLength()+600)/(3*n);return[new $(`options.highlightColor`,t),new $(`character.highlight`,{opacity:1,strokes:{[r]:{displayPortion:0,opacity:0}}}),new $(`character.highlight.strokes.${r}`,{displayPortion:1,opacity:1},{duration:i}),new $(`character.highlight.strokes.${r}.opacity`,0,{duration:i,force:!0})]},p7=(e,t,n)=>{let r=t.strokeNum,i=(t.getLength()+600)/(3*n);return[new $(`character.${e}`,{opacity:1,strokes:{[r]:{displayPortion:0,opacity:1}}}),new $(`character.${e}.strokes.${r}.displayPortion`,1,{duration:i})]},m7=(e,t,n,r)=>{let i=n=>{let r=n.character[e],i={opacity:1,strokes:{}};for(let e=0;e<t.strokes.length;e++)i.strokes[e]={opacity:r.opacity*r.strokes[e].opacity};return i},a=t.strokes[n];return[new $(`character.${e}`,i),...p7(e,a,r)]},h7=(e,t,n)=>[new $(`character.${e}.strokes.${t}`,{displayPortion:1,opacity:1},{duration:n,force:!0})],g7=(e,t,n,r,i)=>{let a=u7(e,t,n);return(a=a.concat(c7(e,t,0))).push(new $(`character.${e}`,{opacity:1,strokes:p8({opacity:0},t.strokes.length)},{force:!0})),t.strokes.forEach((t,n)=>{n>0&&a.push(new $.Delay(i)),a=a.concat(p7(e,t,r))}),a},_7=(e,t,n,r,i,a)=>{let o=g7(e,t,n,r,i);return o.push(new $.Delay(a)),o},e9=(e,t,n)=>[...u7(`main`,e,t),new $(`character.highlight`,{opacity:1,strokes:p8({opacity:0},e.strokes.length)},{force:!0}),new $(`character.main`,{opacity:1,strokes:m8(e.strokes.length,e=>({opacity:+(e<n)}))},{force:!0})],t9=(e,t)=>[new $(`quiz.activeUserStrokeId`,e,{force:!0}),new $(`userStrokes.${e}`,{points:[t],opacity:1},{force:!0})],n9=(e,t)=>[new $(`userStrokes.${e}.points`,t,{force:!0})],r9=(e,t)=>[new $(`userStrokes.${e}.opacity`,0,{duration:t})],i9=e=>e?.map(e=>new $(`userStrokes.${e}`,null,{force:!0}))||[],a9=(e,t,n)=>[new $(`options.highlightColor`,t),...u7(`highlight`,e),...l7(`highlight`,e,n/2),...u7(`highlight`,e,n/2)],o9=e=>({pathString:hx(e.externalPoints),points:e.points.map(e=>ax(e))}),s9=class{constructor(e,t,n){this._currentStrokeIndex=0,this._mistakesOnStroke=0,this._totalMistakes=0,this._character=e,this._renderState=t,this._isActive=!1,this._positioner=n}startQuiz(e){this._userStrokesIds&&this._renderState.run(i9(this._userStrokesIds)),this._userStrokesIds=[],this._isActive=!0,this._options=e;let t=i8(e.quizStartStrokeNum,this._character.strokes.length);return this._currentStrokeIndex=Math.min(t,this._character.strokes.length-1),this._mistakesOnStroke=0,this._totalMistakes=0,this._renderState.run(e9(this._character,e.strokeFadeDuration,this._currentStrokeIndex))}startUserStroke(e){var t;if(!this._isActive)return null;if(this._userStroke)return this.endUserStroke();let n=this._positioner.convertExternalPoint(e),r=l8();return this._userStroke=new r7(r,n,e),(t=this._userStrokesIds)==null||t.push(r),this._renderState.run(t9(r,n))}continueUserStroke(e){if(!this._userStroke)return Promise.resolve();let t=this._positioner.convertExternalPoint(e);this._userStroke.appendPoint(t,e);let n=this._userStroke.points.slice(0);return this._renderState.run(n9(this._userStroke.id,n))}setPositioner(e){this._positioner=e}endUserStroke(){if(!this._userStroke)return;if(this._renderState.run(r9(this._userStroke.id,this._options.drawingFadeDuration??300)),this._userStroke.points.length===1){this._userStroke=void 0;return}let{acceptBackwardsStrokes:e,markStrokeCorrectAfterMisses:t}=this._options,n=this._getCurrentStroke(),{isMatch:r,meta:i}=f5(this._userStroke,this._character,this._currentStrokeIndex,{isOutlineVisible:this._renderState.state.character.outline.opacity>0,leniency:this._options.leniency,averageDistanceThreshold:this._options.averageDistanceThreshold}),a=t&&this._mistakesOnStroke+1>=t;if(r||a||i.isStrokeBackwards&&e)this._handleSuccess(i);else{this._handleFailure(i);let{showHintAfterMisses:e,highlightColor:t,strokeHighlightSpeed:r}=this._options;e!==!1&&this._mistakesOnStroke>=e&&this._renderState.run(f7(n,d8(t),r))}this._userStroke=void 0}cancel(){this._isActive=!1,this._userStrokesIds&&this._renderState.run(i9(this._userStrokesIds))}_getStrokeData({isCorrect:e,meta:t}){return{character:this._character.symbol,strokeNum:this._currentStrokeIndex,mistakesOnStroke:this._mistakesOnStroke,totalMistakes:this._totalMistakes,strokesRemaining:this._character.strokes.length-this._currentStrokeIndex-+!!e,drawnPath:o9(this._userStroke),isBackwards:t.isStrokeBackwards}}nextStroke(){if(!this._options)return;let{strokes:e,symbol:t}=this._character,{onComplete:n,highlightOnComplete:r,strokeFadeDuration:i,highlightCompleteColor:a,highlightColor:o,strokeHighlightDuration:s}=this._options,c=h7(`main`,this._currentStrokeIndex,i);this._mistakesOnStroke=0,this._currentStrokeIndex+=1,this._currentStrokeIndex===e.length&&(this._isActive=!1,n?.({character:t,totalMistakes:this._totalMistakes}),r&&(c=c.concat(a9(this._character,d8(a||o),(s||0)*2)))),this._renderState.run(c)}_handleSuccess(e){if(!this._options)return;let{onCorrectStroke:t}=this._options;t?.({...this._getStrokeData({isCorrect:!0,meta:e})}),this.nextStroke()}_handleFailure(e){var t,n;this._mistakesOnStroke+=1,this._totalMistakes+=1,(t=(n=this._options).onMistake)==null||t.call(n,this._getStrokeData({isCorrect:!1,meta:e}))}_getCurrentStroke(){return this._character.strokes[this._currentStrokeIndex]}};function c9(e){return document.createElementNS(`http://www.w3.org/2000/svg`,e)}function l9(e,t,n){e.setAttributeNS(null,t,n)}function u9(e,t){Object.keys(t).forEach(n=>l9(e,n,t[n]))}function d9(e){let t=``;return window.location&&window.location.href&&(t=window.location.href.replace(/#[^#]*$/,``).replace(/"/gi,`%22`)),`url("${t}#${e}")`}function f9(e){var t;e==null||(t=e.parentNode)==null||t.removeChild(e)}var p9=class e{constructor(t){this.stroke=t,this._pathLength=t.getLength()+e.STROKE_WIDTH/2}_getStrokeDashoffset(e){return this._pathLength*.999*(1-e)}_getColor({strokeColor:e,radicalColor:t}){return t&&this.stroke.isInRadical?t:e}};p9.STROKE_WIDTH=200;var m9=200,h9=class extends p9{constructor(e){super(e),this._oldProps=void 0}mount(e){this._animationPath=c9(`path`),this._clip=c9(`clipPath`),this._strokePath=c9(`path`);let t=`mask-${l8()}`;l9(this._clip,`id`,t),l9(this._strokePath,`d`,this.stroke.path),this._animationPath.style.opacity=`0`,l9(this._animationPath,`clip-path`,d9(t));let n=gx(this.stroke.points,m9/2);return l9(this._animationPath,`d`,hx(n)),u9(this._animationPath,{stroke:`#FFFFFF`,"stroke-width":m9.toString(),fill:`none`,"stroke-linecap":`round`,"stroke-linejoin":`miter`,"stroke-dasharray":`${this._pathLength},${this._pathLength}`}),this._clip.appendChild(this._strokePath),e.defs.appendChild(this._clip),e.svg.appendChild(this._animationPath),this}render(e){if(e===this._oldProps||!this._animationPath)return;e.displayPortion!==this._oldProps?.displayPortion&&(this._animationPath.style.strokeDashoffset=this._getStrokeDashoffset(e.displayPortion).toString());let t=this._getColor(e);if(!this._oldProps||t!==this._getColor(this._oldProps)){let{r:e,g:n,b:r,a:i}=t;u9(this._animationPath,{stroke:`rgba(${e},${n},${r},${i})`})}e.opacity!==this._oldProps?.opacity&&(this._animationPath.style.opacity=e.opacity.toString()),this._oldProps=e}},g9=class{constructor(e){this._oldProps=void 0,this._strokeRenderers=e.strokes.map(e=>new h9(e))}mount(e){let t=e.createSubRenderTarget();this._group=t.svg,this._strokeRenderers.forEach(e=>{e.mount(t)})}render(e){if(e===this._oldProps||!this._group)return;let{opacity:t,strokes:n,strokeColor:r,radicalColor:i=null}=e;t!==this._oldProps?.opacity&&(this._group.style.opacity=t.toString(),!g8)&&(t===0?this._group.style.display=`none`:this._oldProps?.opacity===0&&this._group.style.removeProperty(`display`));let a=!this._oldProps||r!==this._oldProps.strokeColor||i!==this._oldProps.radicalColor;if(a||n!==this._oldProps?.strokes)for(let e=0;e<this._strokeRenderers.length;e++){var o;(a||(o=this._oldProps)==null||!o.strokes||n[e]!==this._oldProps.strokes[e])&&this._strokeRenderers[e].render({strokeColor:r,radicalColor:i,opacity:n[e].opacity,displayPortion:n[e].displayPortion})}this._oldProps=e}},_9=class{constructor(){this._oldProps=void 0}mount(e){this._path=c9(`path`),e.svg.appendChild(this._path)}render(e){if(this._path&&e!==this._oldProps){if(e.strokeColor!==this._oldProps?.strokeColor||e.strokeWidth!==this._oldProps?.strokeWidth){let{r:t,g:n,b:r,a:i}=e.strokeColor;u9(this._path,{fill:`none`,stroke:`rgba(${t},${n},${r},${i})`,"stroke-width":e.strokeWidth.toString(),"stroke-linecap":`round`,"stroke-linejoin":`round`})}e.opacity!==this._oldProps?.opacity&&l9(this._path,`opacity`,e.opacity.toString()),e.points!==this._oldProps?.points&&l9(this._path,`d`,hx(e.points)),this._oldProps=e}}destroy(){f9(this._path)}},eS=class{constructor(e,t){this._character=e,this._positioner=t,this._mainCharRenderer=new g9(e),this._outlineCharRenderer=new g9(e),this._highlightCharRenderer=new g9(e),this._userStrokeRenderers={}}mount(e){let t=e.createSubRenderTarget(),n=t.svg,{xOffset:r,yOffset:i,height:a,scale:o}=this._positioner;l9(n,`transform`,`translate(${r}, ${a-i}) scale(${o}, ${-1*o})`),this._outlineCharRenderer.mount(t),this._mainCharRenderer.mount(t),this._highlightCharRenderer.mount(t),this._positionedTarget=t}render(e){let{main:t,outline:n,highlight:r}=e.character,{outlineColor:i,radicalColor:a,highlightColor:o,strokeColor:s,drawingWidth:c,drawingColor:l}=e.options;this._outlineCharRenderer.render({opacity:n.opacity,strokes:n.strokes,strokeColor:i}),this._mainCharRenderer.render({opacity:t.opacity,strokes:t.strokes,strokeColor:s,radicalColor:a}),this._highlightCharRenderer.render({opacity:r.opacity,strokes:r.strokes,strokeColor:o});let u=e.userStrokes||{};for(let e in this._userStrokeRenderers)if(!u[e]){var d;(d=this._userStrokeRenderers[e])==null||d.destroy(),delete this._userStrokeRenderers[e]}for(let e in u){let t=u[e];if(!t)continue;let n={strokeWidth:c,strokeColor:l,...t};(()=>{if(this._userStrokeRenderers[e])return this._userStrokeRenderers[e];let t=new _9;return t.mount(this._positionedTarget),this._userStrokeRenderers[e]=t,t})().render(n)}}destroy(){f9(this._positionedTarget.svg),this._positionedTarget.defs.innerHTML=``}},tS=class{constructor(e){this.node=e}addPointerStartListener(e){this.node.addEventListener(`mousedown`,t=>{e(this._eventify(t,this._getMousePoint))}),this.node.addEventListener(`touchstart`,t=>{e(this._eventify(t,this._getTouchPoint))})}addPointerMoveListener(e){this.node.addEventListener(`mousemove`,t=>{e(this._eventify(t,this._getMousePoint))}),this.node.addEventListener(`touchmove`,t=>{e(this._eventify(t,this._getTouchPoint))})}addPointerEndListener(e){document.addEventListener(`mouseup`,e),document.addEventListener(`touchend`,e)}getBoundingClientRect(){return this.node.getBoundingClientRect()}updateDimensions(e,t){this.node.setAttribute(`width`,`${e}`),this.node.setAttribute(`height`,`${t}`)}_eventify(e,t){return{getPoint:()=>t.call(this,e),preventDefault:()=>e.preventDefault()}}_getMousePoint(e){let{left:t,top:n}=this.getBoundingClientRect();return{x:e.clientX-t,y:e.clientY-n}}_getTouchPoint(e){let{left:t,top:n}=this.getBoundingClientRect();return{x:e.touches[0].clientX-t,y:e.touches[0].clientY-n}}},nS={HanziWriterRenderer:eS,createRenderTarget:class e extends tS{constructor(e,t){super(e),this.svg=e,this.defs=t,`createSVGPoint`in e&&(this._pt=e.createSVGPoint())}static init(t,n=`100%`,r=`100%`){let i=typeof t==`string`?document.getElementById(t):t;if(!i)throw Error(`HanziWriter target element not found: ${t}`);let a=i.nodeName.toUpperCase(),o=(()=>{if(a===`SVG`||a===`G`)return i;{let e=c9(`svg`);return i.appendChild(e),e}})();u9(o,{width:n,height:r});let s=c9(`defs`);return o.appendChild(s),new e(o,s)}createSubRenderTarget(){let t=c9(`g`);return this.svg.appendChild(t),new e(t,this.defs)}_getMousePoint(e){if(this._pt&&(this._pt.x=e.clientX,this._pt.y=e.clientY,`getScreenCTM`in this.node)){let e=this._pt.matrixTransform(this.node.getScreenCTM()?.inverse());return{x:e.x,y:e.y}}return super._getMousePoint.call(this,e)}_getTouchPoint(e){if(this._pt&&(this._pt.x=e.touches[0].clientX,this._pt.y=e.touches[0].clientY,`getScreenCTM`in this.node)){let e=this._pt.matrixTransform(this.node.getScreenCTM()?.inverse());return{x:e.x,y:e.y}}return super._getTouchPoint(e)}}.init},rS=(e,t)=>{e.beginPath();let n=t[0],r=t.slice(1);e.moveTo(n.x,n.y);for(let t of r)e.lineTo(t.x,t.y);e.stroke()},iS=e=>{let t=e.split(/(^|\s+)(?=[A-Z])/).filter(e=>e!==` `),n=[e=>e.beginPath()];for(let e of t){let[t,...r]=e.split(/\s+/),i=r.map(e=>parseFloat(e));t===`M`?n.push(e=>e.moveTo(...i)):t===`L`?n.push(e=>e.lineTo(...i)):t===`C`?n.push(e=>e.bezierCurveTo(...i)):t===`Q`&&n.push(e=>e.quadraticCurveTo(...i))}return e=>n.forEach(t=>t(e))},aS=class extends p9{constructor(e,t=!0){super(e),t&&Path2D?this._path2D=new Path2D(this.stroke.path):this._pathCmd=iS(this.stroke.path),this._extendedMaskPoints=gx(this.stroke.points,p9.STROKE_WIDTH/2)}render(e,t){if(t.opacity<.05)return;if(e.save(),this._path2D)e.clip(this._path2D);else{var n;(n=this._pathCmd)==null||n.call(this,e),e.globalAlpha=0,e.stroke(),e.clip()}let{r,g:i,b:a,a:o}=this._getColor(t),s=o===1?`rgb(${r},${i},${a})`:`rgb(${r},${i},${a},${o})`,c=this._getStrokeDashoffset(t.displayPortion);e.globalAlpha=t.opacity,e.strokeStyle=s,e.fillStyle=s,e.lineWidth=p9.STROKE_WIDTH,e.lineCap=`round`,e.lineJoin=`round`,e.setLineDash([this._pathLength,this._pathLength],c),e.lineDashOffset=c,rS(e,this._extendedMaskPoints),e.restore()}},oS=class{constructor(e){this._strokeRenderers=e.strokes.map(e=>new aS(e))}render(e,t){if(t.opacity<.05)return;let{opacity:n,strokeColor:r,radicalColor:i,strokes:a}=t;for(let t=0;t<this._strokeRenderers.length;t++)this._strokeRenderers[t].render(e,{strokeColor:r,radicalColor:i,opacity:a[t].opacity*n,displayPortion:a[t].displayPortion||0})}};function sS(e,t){if(t.opacity<.05)return;let{opacity:n,strokeWidth:r,strokeColor:i,points:a}=t,{r:o,g:s,b:c,a:l}=i;e.save(),e.globalAlpha=n,e.lineWidth=r,e.strokeStyle=`rgba(${o},${s},${c},${l})`,e.lineCap=`round`,e.lineJoin=`round`,rS(e,a),e.restore()}var cS={HanziWriterRenderer:class{constructor(e,t){this.destroy=_8,this._character=e,this._positioner=t,this._mainCharRenderer=new oS(e),this._outlineCharRenderer=new oS(e),this._highlightCharRenderer=new oS(e)}mount(e){this._target=e}_animationFrame(e){let{width:t,height:n,scale:r,xOffset:i,yOffset:a}=this._positioner,o=this._target.getContext();o.clearRect(0,0,t,n),o.save(),o.translate(i,n-a),o.transform(1,0,0,-1,0,0),o.scale(r,r),e(o),o.restore(),o.draw&&o.draw()}render(e){let{outline:t,main:n,highlight:r}=e.character,{outlineColor:i,strokeColor:a,radicalColor:o,highlightColor:s,drawingColor:c,drawingWidth:l}=e.options;this._animationFrame(u=>{this._outlineCharRenderer.render(u,{opacity:t.opacity,strokes:t.strokes,strokeColor:i}),this._mainCharRenderer.render(u,{opacity:n.opacity,strokes:n.strokes,strokeColor:a,radicalColor:o}),this._highlightCharRenderer.render(u,{opacity:r.opacity,strokes:r.strokes,strokeColor:s});let d=e.userStrokes||{};for(let e in d){let t=d[e];t&&sS(u,{strokeWidth:l,strokeColor:c,...t})}})}},createRenderTarget:class e extends tS{constructor(e){super(e)}static init(t,n=`100%`,r=`100%`){let i=typeof t==`string`?document.getElementById(t):t;if(!i)throw Error(`HanziWriter target element not found: ${t}`);let a=i.nodeName.toUpperCase(),o=(()=>{if(a===`CANVAS`)return i;let e=document.createElement(`canvas`);return i.appendChild(e),e})();return o.setAttribute(`width`,n),o.setAttribute(`height`,r),new e(o)}getContext(){return this.node.getContext(`2d`)}}.init},lS=`2.0.1`,uS=e=>`https://cdn.jsdelivr.net/npm/hanzi-writer-data@${lS}/${e}.json`,dS={charDataLoader:(e,t,n)=>{let r=new XMLHttpRequest;r.overrideMimeType&&r.overrideMimeType(`application/json`),r.open(`GET`,uS(e),!0),r.onerror=e=>{n(r,e)},r.onreadystatechange=()=>{r.readyState===4&&(r.status===200?t(JSON.parse(r.responseText)):r.status!==0&&n&&n(r))},r.send(null)},onLoadCharDataError:null,onLoadCharDataSuccess:null,showOutline:!0,showCharacter:!0,renderer:`svg`,width:0,height:0,padding:20,strokeAnimationSpeed:1,strokeFadeDuration:400,strokeHighlightDuration:200,strokeHighlightSpeed:2,delayBetweenStrokes:1e3,delayBetweenLoops:2e3,strokeColor:`#555`,radicalColor:null,highlightColor:`#AAF`,outlineColor:`#DDD`,drawingColor:`#333`,leniency:1,showHintAfterMisses:3,highlightOnComplete:!0,highlightCompleteColor:null,markStrokeCorrectAfterMisses:!1,acceptBackwardsStrokes:!1,quizStartStrokeNum:0,averageDistanceThreshold:350,drawingFadeDuration:300,drawingWidth:4,strokeWidth:2,outlineWidth:2,rendererOverride:{}},fS=class{constructor(e){this._loadCounter=0,this._isLoading=!1,this.loadingFailed=!1,this._options=e}_debouncedLoad(e,t){let n=e=>{if(t===this._loadCounter){var n;(n=this._resolve)==null||n.call(this,e)}},r=e=>{if(t===this._loadCounter){var n;(n=this._reject)==null||n.call(this,e)}},i=this._options.charDataLoader(e,n,r);i&&(`then`in i?i.then(n).catch(r):n(i))}_setupLoadingPromise(){return new Promise((e,t)=>{this._resolve=e,this._reject=t}).then(e=>{var t,n;return this._isLoading=!1,(t=(n=this._options).onLoadCharDataSuccess)==null||t.call(n,e),e}).catch(e=>{if(this._isLoading=!1,this.loadingFailed=!0,this._options.onLoadCharDataError){this._options.onLoadCharDataError(e);return}if(e instanceof Error)throw e;let t=Error(`Failed to load char data for ${this._loadingChar}`);throw t.reason=e,t})}loadCharData(e){this._loadingChar=e;let t=this._setupLoadingPromise();return this.loadingFailed=!1,this._isLoading=!0,this._loadCounter++,this._debouncedLoad(e,this._loadCounter),t}},pS=class e{constructor(e,t={}){let{HanziWriterRenderer:n,createRenderTarget:r}=t.renderer===`canvas`?cS:nS,i=t.rendererOverride||{};this._renderer={HanziWriterRenderer:i.HanziWriterRenderer||n,createRenderTarget:i.createRenderTarget||r},this.target=this._renderer.createRenderTarget(e,t.width,t.height),this._options=this._assignOptions(t),this._loadingManager=new fS(this._options),this._setupListeners()}static create(t,n,r){let i=new e(t,r);return i.setCharacter(n),i}static loadCharacterData(t,n={}){let r=(()=>{let{_loadingManager:r,_loadingOptions:i}=e;return r?._loadingChar===t&&i===n?r:new fS({...dS,...n})})();return e._loadingManager=r,e._loadingOptions=n,r.loadCharData(t)}static getScalingTransform(e,t,n=0){let r=new s5({width:e,height:t,padding:n});return{x:r.xOffset,y:r.yOffset,scale:r.scale,transform:f8(`
        translate(${r.xOffset}, ${r.height-r.yOffset})
        scale(${r.scale}, ${-1*r.scale})
      `).replace(/\s+/g,` `)}}showCharacter(e={}){return this._options.showCharacter=!0,this._withData(()=>this._renderState?.run(l7(`main`,this._character,typeof e.duration==`number`?e.duration:this._options.strokeFadeDuration)).then(t=>{var n;return(n=e.onComplete)==null||n.call(e,t),t}))}hideCharacter(e={}){return this._options.showCharacter=!1,this._withData(()=>this._renderState?.run(u7(`main`,this._character,typeof e.duration==`number`?e.duration:this._options.strokeFadeDuration)).then(t=>{var n;return(n=e.onComplete)==null||n.call(e,t),t}))}animateCharacter(e={}){return this.cancelQuiz(),this._withData(()=>this._renderState?.run(g7(`main`,this._character,this._options.strokeFadeDuration,this._options.strokeAnimationSpeed,this._options.delayBetweenStrokes)).then(t=>{var n;return(n=e.onComplete)==null||n.call(e,t),t}))}animateStroke(e,t={}){return this.cancelQuiz(),this._withData(()=>this._renderState?.run(m7(`main`,this._character,i8(e,this._character.strokes.length),this._options.strokeAnimationSpeed)).then(e=>{var n;return(n=t.onComplete)==null||n.call(t,e),e}))}highlightStroke(e,t={}){return this._withData(()=>{if(this._character&&this._renderState)return this._renderState.run(f7(a8(this._character.strokes,e),d8(this._options.highlightColor),this._options.strokeHighlightSpeed)).then(e=>{var n;return(n=t.onComplete)==null||n.call(t,e),e})})}async loopCharacterAnimation(){return this.cancelQuiz(),this._withData(()=>this._renderState.run(_7(`main`,this._character,this._options.strokeFadeDuration,this._options.strokeAnimationSpeed,this._options.delayBetweenStrokes,this._options.delayBetweenLoops),{loop:!0}))}pauseAnimation(){return this._withData(()=>this._renderState?.pauseAll())}resumeAnimation(){return this._withData(()=>this._renderState?.resumeAll())}showOutline(e={}){return this._options.showOutline=!0,this._withData(()=>this._renderState?.run(l7(`outline`,this._character,typeof e.duration==`number`?e.duration:this._options.strokeFadeDuration)).then(t=>{var n;return(n=e.onComplete)==null||n.call(e,t),t}))}hideOutline(e={}){return this._options.showOutline=!1,this._withData(()=>this._renderState?.run(u7(`outline`,this._character,typeof e.duration==`number`?e.duration:this._options.strokeFadeDuration)).then(t=>{var n;return(n=e.onComplete)==null||n.call(e,t),t}))}updateDimensions({width:e,height:t,padding:n}){if(e!==void 0&&(this._options.width=e),t!==void 0&&(this._options.height=t),n!==void 0&&(this._options.padding=n),this.target.updateDimensions(this._options.width,this._options.height),this._character&&this._renderState&&this._hanziWriterRenderer&&this._positioner){this._hanziWriterRenderer.destroy();let e=this._initAndMountHanziWriterRenderer(this._character);this._renderState.overwriteOnStateChange(t=>e.render(t)),e.render(this._renderState.state),this._quiz&&this._quiz.setPositioner(this._positioner)}}updateColor(e,t,n={}){let r=[],i=d8(e===`radicalColor`&&!t?this._options.strokeColor:t);this._options[e]=t;let a=n.duration??this._options.strokeFadeDuration;return r=r.concat(d7(e,i,a)),e===`radicalColor`&&!t&&(r=r.concat(d7(e,null,0))),this._withData(()=>this._renderState?.run(r).then(e=>{var t;return(t=n.onComplete)==null||t.call(n,e),e}))}quiz(e={}){return this._withData(async()=>{this._character&&this._renderState&&this._positioner&&(this.cancelQuiz(),this._quiz=new s9(this._character,this._renderState,this._positioner),this._options={...this._options,...e},this._quiz.startQuiz(this._options))})}skipQuizStroke(){this._quiz&&this._quiz.nextStroke()}cancelQuiz(){this._quiz&&=(this._quiz.cancel(),void 0)}setCharacter(e){return this.cancelQuiz(),this._char=e,this._hanziWriterRenderer&&this._hanziWriterRenderer.destroy(),this._renderState&&this._renderState.cancelAll(),this._hanziWriterRenderer=null,this._withDataPromise=this._loadingManager.loadCharData(e).then(t=>{if(!t||this._loadingManager.loadingFailed)return;this._character=n5(e,t),this._renderState=new ex(this._character,this._options,e=>n.render(e));let n=this._initAndMountHanziWriterRenderer(this._character);n.render(this._renderState.state)}),this._withDataPromise}_initAndMountHanziWriterRenderer(e){let{width:t,height:n,padding:r}=this._options;this._positioner=new s5({width:t,height:n,padding:r});let i=new this._renderer.HanziWriterRenderer(e,this._positioner);return i.mount(this.target),this._hanziWriterRenderer=i,i}async getCharacterData(){if(!this._char)throw Error(`setCharacter() must be called before calling getCharacterData()`);return await this._withData(()=>this._character)}_assignOptions(e){let t={...dS,...e};return e.strokeAnimationDuration&&!e.strokeAnimationSpeed&&(t.strokeAnimationSpeed=500/e.strokeAnimationDuration),e.strokeHighlightDuration&&!e.strokeHighlightSpeed&&(t.strokeHighlightSpeed=500/t.strokeHighlightDuration),e.highlightCompleteColor||(t.highlightCompleteColor=t.highlightColor),this._fillWidthAndHeight(t)}_fillWidthAndHeight(e){let t={...e};if(t.width&&!t.height)t.height=t.width;else if(t.height&&!t.width)t.width=t.height;else if(!t.width&&!t.height){let{width:e,height:n}=this.target.getBoundingClientRect(),r=Math.min(e,n);t.width=r,t.height=r}return t}_withData(e){if(this._loadingManager.loadingFailed)throw Error(`Failed to load character data. Call setCharacter and try again.`);return this._withDataPromise?this._withDataPromise.then(()=>{if(!this._loadingManager.loadingFailed)return e()}):Promise.resolve().then(e)}_setupListeners(){this.target.addPointerStartListener(e=>{this._quiz&&(e.preventDefault(),this._quiz.startUserStroke(e.getPoint()))}),this.target.addPointerMoveListener(e=>{this._quiz&&(e.preventDefault(),this._quiz.continueUserStroke(e.getPoint()))}),this.target.addPointerEndListener(()=>{var e;(e=this._quiz)==null||e.endUserStroke()})}};pS._loadingManager=null,pS._loadingOptions=null;function mS({data:e,stroke:t}){let n=(e.medians[t]??[]).map(([e,t])=>cb({x:e,y:t}));if(!n.length)return null;let[r]=n,i=n[n.length-1],a=[...n].reverse().find(e=>Math.hypot(i.x-e.x,i.y-e.y)>8)??r,o=Math.atan2(i.y-a.y,i.x-a.x)*180/Math.PI;return _.jsxs(`svg`,{className:`writing-guide`,viewBox:`0 0 300 300`,"aria-hidden":`true`,"data-stroke":t,children:[_.jsx(`path`,{className:`guide-stroke`,d:e.strokes[t],transform:ub}),_.jsx(`polyline`,{className:`guide-line`,points:n.map(e=>`${e.x},${e.y}`).join(` `)}),_.jsx(`path`,{className:`guide-arrow`,d:`M9 0L-5 -8L-5 8Z`,transform:`translate(${i.x} ${i.y}) rotate(${o})`}),_.jsxs(`g`,{className:`guide-start`,transform:`translate(${r.x} ${r.y})`,children:[_.jsx(`circle`,{r:10}),_.jsx(`text`,{textAnchor:`middle`,dominantBaseline:`central`,children:t+1})]})]})}var hS=`http://www.w3.org/2000/svg`,gS=4;function _S(e,t){let n=new AbortController,{signal:r}=n,i=document.createElementNS(hS,`g`),a=document.createElementNS(hS,`defs`);e.append(a,i);let o=null,s=!1,c={x:0,y:0},l=n=>({getPoint:()=>{let r=e.getBoundingClientRect();return{x:(n.clientX-r.left)*t/(r.width||t),y:(n.clientY-r.top)*t/(r.height||t)}},preventDefault:()=>n.preventDefault()}),u=e=>({svg:e,defs:a,createSubRenderTarget(){let t=document.createElementNS(hS,`g`);return e.append(t),u(t)}});return{target:{...u(i),node:e,addPointerStartListener(t){e.addEventListener(`pointerdown`,n=>{o===null&&n.button===0&&(o=n.pointerId,s=!1,c={x:n.clientX,y:n.clientY},e.setPointerCapture?.(n.pointerId),t(l(n)))},{signal:r})},addPointerMoveListener(t){e.addEventListener(`pointermove`,e=>{e.pointerId===o&&(s||=Math.hypot(e.clientX-c.x,e.clientY-c.y)>=gS)&&t(l(e))},{signal:r})},addPointerEndListener(t){let n=e=>{e.pointerId===o&&(o=null,t())};e.addEventListener(`pointerup`,n,{signal:r}),e.addEventListener(`pointercancel`,n,{signal:r})},getBoundingClientRect:()=>e.getBoundingClientRect(),updateDimensions(){}},dispose(){n.abort(),i.remove(),a.remove()}}}var eC=3,tC=1500,nC=900,rC={strokeColor:[`--text`,`#1d2023`],drawingColor:[`--accent`,`#0b6b5c`],highlightColor:[`--accent`,`#0b6b5c`],outlineColor:[`--stroke-outline`,`#dcdfe0`]};function iC(e){let t=document.createElement(`span`);e.append(t);let n=Object.entries(rC).map(([e,[n,r]])=>{t.style.color=`var(${n})`;let i=getComputedStyle(t).color;return[e,/^rgba?\(\d/.test(i)?i:r]});return t.remove(),Object.fromEntries(n)}function aC(e){let{char:t,data:n,trace:r=!1,leniency:i=1}=e,a=g.useRef(null),o=g.useRef(null),s=g.useRef(e);g.useEffect(()=>{s.current=e});let[c,l]=g.useState(`writing`),[u,d]=g.useState([]),f=r?`표시된 획을 점에서 화살표 쪽으로 따라 쓰세요.`:`첫 획부터 써 보세요.`,[p,m]=g.useState(f),[h,v]=g.useState(0);return g.useEffect(()=>{let e=a.current,{target:c,dispose:u}=_S(e,300),p=!0,h=0,g=[],_=null,y,b=pS.create(e,t,{width:300,height:300,padding:16,showCharacter:!1,showOutline:r,drawingWidth:10,strokeFadeDuration:200,strokeHighlightSpeed:.5,delayBetweenStrokes:250,...iC(e.parentElement),charDataLoader:()=>n,rendererOverride:{createRenderTarget:()=>c}});function x(){if(_===null)return;let e=Date.now()-_;_=null,clearTimeout(y),s.current.onDone(g,e)}function S(e){h=0,g=[],l(`writing`),v(0),m(e),b.quiz({quizStartStrokeNum:0,leniency:i,showHintAfterMisses:eC,onCorrectStroke:({strokeNum:e,drawnPath:t})=>{p&&(g[e]=t.points,h=e+1,v(h),s.current.onStroke?.(),m(`좋아요. 다음 획을 쓰세요.`))},onMistake:({strokeNum:e,mistakesOnStroke:t,isBackwards:n})=>{p&&(s.current.onMistake(),t>=eC?(r||s.current.onHint(e),m(`표시된 획을 따라 쓰세요.`)):m(n?`쓰는 방향이 반대예요.`:`획의 순서나 모양이 달라요. 다시 써 보세요.`))},onComplete:()=>{p&&(_=Date.now(),d(g),l(`done`),m(`글자를 완성했어요.`),y=setTimeout(x,tC))}})}o.current={hint(){s.current.onHint(h),m(`표시된 획을 따라 쓰세요.`),b.highlightStroke(h)},animate(){s.current.onReveal(),l(`animating`),m(`획순을 보고 있어요.`),b.animateCharacter({onComplete:({canceled:e})=>{p&&!e&&(y=setTimeout(()=>S(r?`이제 따라 써 보세요.`:`이제 직접 써 보세요.`),nC))}})},restart(){clearTimeout(y),S(`처음부터 다시 써 보세요.`)},next:x},S(f);let C=window.matchMedia?.(`(prefers-color-scheme: dark)`),w=()=>{for(let[t,n]of Object.entries(iC(e.parentElement)))b.updateColor(t,n,{duration:0})};return C?.addEventListener(`change`,w),()=>{p=!1,clearTimeout(y),C?.removeEventListener(`change`,w),b.cancelQuiz(),b._renderState?.cancelAll(),u(),o.current=null}},[t,n,r,i,f]),_.jsxs(_.Fragment,{children:[_.jsxs(`div`,{className:`writing-pad`,hidden:c===`done`,children:[_.jsx(`svg`,{ref:a,viewBox:`0 0 300 300`,role:`img`,"aria-label":`한자 쓰기 칸`,children:_.jsx(db,{})}),r&&c===`writing`&&_.jsx(mS,{data:n,stroke:h})]}),c===`done`&&_.jsx(gb,{char:t,data:n,drawn:u}),_.jsx(`p`,{className:`writing-message muted`,role:`status`,children:p}),c===`done`?_.jsx(`button`,{type:`button`,className:`btn`,onClick:()=>o.current?.next(),children:`계속`}):_.jsxs(`div`,{className:`writing-tools${r?` trace`:``}`,children:[!r&&_.jsx(`button`,{type:`button`,className:`btn`,disabled:c!==`writing`,onClick:()=>o.current?.hint(),children:`힌트`}),_.jsx(`button`,{type:`button`,className:`btn`,disabled:c!==`writing`,onClick:()=>o.current?.animate(),children:r?`획순 시범 보기`:`획순 보기`}),_.jsx(`button`,{type:`button`,className:`btn`,onClick:()=>o.current?.restart(),children:`다시 쓰기`})]})]})}var oC=new URL(`ARPHICPL-C5xsLYQm.TXT`,import.meta.url).href,sC=Object.assign({"./strokes/s00.json":()=>f(()=>import(`./s00-DZ-lH1XI.js`).then(e=>e.default),[],import.meta.url),"./strokes/s01.json":()=>f(()=>import(`./s01-5T4W3xAP.js`).then(e=>e.default),[],import.meta.url),"./strokes/s02.json":()=>f(()=>import(`./s02-Blnmce1t.js`).then(e=>e.default),[],import.meta.url),"./strokes/s03.json":()=>f(()=>import(`./s03-DtPf4y1n.js`).then(e=>e.default),[],import.meta.url),"./strokes/s04.json":()=>f(()=>import(`./s04-CUaNrNrc.js`).then(e=>e.default),[],import.meta.url),"./strokes/s05.json":()=>f(()=>import(`./s05-DfFIc2b2.js`).then(e=>e.default),[],import.meta.url),"./strokes/s06.json":()=>f(()=>import(`./s06-C4YoE8sa.js`).then(e=>e.default),[],import.meta.url),"./strokes/s07.json":()=>f(()=>import(`./s07-BH-PMxhH.js`).then(e=>e.default),[],import.meta.url),"./strokes/s08.json":()=>f(()=>import(`./s08-BCaO6q4P.js`).then(e=>e.default),[],import.meta.url),"./strokes/s09.json":()=>f(()=>import(`./s09-BFH73zAi.js`).then(e=>e.default),[],import.meta.url),"./strokes/s10.json":()=>f(()=>import(`./s10-CV73nCt_.js`).then(e=>e.default),[],import.meta.url),"./strokes/s11.json":()=>f(()=>import(`./s11-BJePn-xq.js`).then(e=>e.default),[],import.meta.url),"./strokes/s12.json":()=>f(()=>import(`./s12-CunH_Vfy.js`).then(e=>e.default),[],import.meta.url),"./strokes/s13.json":()=>f(()=>import(`./s13-BR04s-sX.js`).then(e=>e.default),[],import.meta.url),"./strokes/s14.json":()=>f(()=>import(`./s14-BSlOiK1s.js`).then(e=>e.default),[],import.meta.url),"./strokes/s15.json":()=>f(()=>import(`./s15-CbaI05BO.js`).then(e=>e.default),[],import.meta.url),"./strokes/s16.json":()=>f(()=>import(`./s16-BycccAXy.js`).then(e=>e.default),[],import.meta.url),"./strokes/s17.json":()=>f(()=>import(`./s17-vpW71gd8.js`).then(e=>e.default),[],import.meta.url),"./strokes/s18.json":()=>f(()=>import(`./s18-DkIJuYwg.js`).then(e=>e.default),[],import.meta.url),"./strokes/s19.json":()=>f(()=>import(`./s19-aOZcwSHo.js`).then(e=>e.default),[],import.meta.url),"./strokes/s20.json":()=>f(()=>import(`./s20-CStmdcLe.js`).then(e=>e.default),[],import.meta.url),"./strokes/s21.json":()=>f(()=>import(`./s21-Czg63uCQ.js`).then(e=>e.default),[],import.meta.url),"./strokes/s22.json":()=>f(()=>import(`./s22-DBt93PCv.js`).then(e=>e.default),[],import.meta.url),"./strokes/s23.json":()=>f(()=>import(`./s23-Bh-99tm3.js`).then(e=>e.default),[],import.meta.url),"./strokes/s24.json":()=>f(()=>import(`./s24-39ZIA6u6.js`).then(e=>e.default),[],import.meta.url),"./strokes/s25.json":()=>f(()=>import(`./s25-CgK1EL0d.js`).then(e=>e.default),[],import.meta.url),"./strokes/s26.json":()=>f(()=>import(`./s26-DU2HOdvu.js`).then(e=>e.default),[],import.meta.url),"./strokes/s27.json":()=>f(()=>import(`./s27-DH_-Al12.js`).then(e=>e.default),[],import.meta.url),"./strokes/s28.json":()=>f(()=>import(`./s28-DFdSJZhp.js`).then(e=>e.default),[],import.meta.url),"./strokes/s29.json":()=>f(()=>import(`./s29-A_mLaBpZ.js`).then(e=>e.default),[],import.meta.url),"./strokes/s30.json":()=>f(()=>import(`./s30-tTqoBTwW.js`).then(e=>e.default),[],import.meta.url),"./strokes/s31.json":()=>f(()=>import(`./s31-CJLIO8J8.js`).then(e=>e.default),[],import.meta.url),"./strokes/s32.json":()=>f(()=>import(`./s32-Duer86JD.js`).then(e=>e.default),[],import.meta.url),"./strokes/s33.json":()=>f(()=>import(`./s33-BfTxj7ub.js`).then(e=>e.default),[],import.meta.url),"./strokes/s34.json":()=>f(()=>import(`./s34-vCix9ZcP.js`).then(e=>e.default),[],import.meta.url),"./strokes/s35.json":()=>f(()=>import(`./s35-C7RjMFEn.js`).then(e=>e.default),[],import.meta.url),"./strokes/s36.json":()=>f(()=>import(`./s36-BTrpaWVo.js`).then(e=>e.default),[],import.meta.url),"./strokes/s37.json":()=>f(()=>import(`./s37-CGzbaNGw.js`).then(e=>e.default),[],import.meta.url),"./strokes/s38.json":()=>f(()=>import(`./s38-BdG1nPiL.js`).then(e=>e.default),[],import.meta.url),"./strokes/s39.json":()=>f(()=>import(`./s39-Bnik7ZG4.js`).then(e=>e.default),[],import.meta.url),"./strokes/s40.json":()=>f(()=>import(`./s40-C-0E7zb_.js`).then(e=>e.default),[],import.meta.url),"./strokes/s41.json":()=>f(()=>import(`./s41-DXcSWtM6.js`).then(e=>e.default),[],import.meta.url),"./strokes/s42.json":()=>f(()=>import(`./s42-Ex-9_lAn.js`).then(e=>e.default),[],import.meta.url),"./strokes/s43.json":()=>f(()=>import(`./s43-ZdrWCgaY.js`).then(e=>e.default),[],import.meta.url),"./strokes/s44.json":()=>f(()=>import(`./s44-66wbdrup.js`).then(e=>e.default),[],import.meta.url),"./strokes/s45.json":()=>f(()=>import(`./s45-BArEBe1i.js`).then(e=>e.default),[],import.meta.url),"./strokes/s46.json":()=>f(()=>import(`./s46-P-sJW1N-.js`).then(e=>e.default),[],import.meta.url),"./strokes/s47.json":()=>f(()=>import(`./s47-CJLQwNFX.js`).then(e=>e.default),[],import.meta.url),"./strokes/s48.json":()=>f(()=>import(`./s48-ZN38WiME.js`).then(e=>e.default),[],import.meta.url),"./strokes/s49.json":()=>f(()=>import(`./s49-CboPUqTt.js`).then(e=>e.default),[],import.meta.url),"./strokes/s50.json":()=>f(()=>import(`./s50-CthOU0S2.js`).then(e=>e.default),[],import.meta.url),"./strokes/s51.json":()=>f(()=>import(`./s51-C0OI2Woo.js`).then(e=>e.default),[],import.meta.url),"./strokes/s52.json":()=>f(()=>import(`./s52-1jX906Gr.js`).then(e=>e.default),[],import.meta.url),"./strokes/s53.json":()=>f(()=>import(`./s53-B5GIuIvU.js`).then(e=>e.default),[],import.meta.url),"./strokes/s54.json":()=>f(()=>import(`./s54-DVYg89yt.js`).then(e=>e.default),[],import.meta.url),"./strokes/s55.json":()=>f(()=>import(`./s55-CmrR6-Ql.js`).then(e=>e.default),[],import.meta.url),"./strokes/s56.json":()=>f(()=>import(`./s56-DpG0FoS4.js`).then(e=>e.default),[],import.meta.url),"./strokes/s57.json":()=>f(()=>import(`./s57-BH286v4H.js`).then(e=>e.default),[],import.meta.url),"./strokes/s58.json":()=>f(()=>import(`./s58-D0Kbasgj.js`).then(e=>e.default),[],import.meta.url),"./strokes/s59.json":()=>f(()=>import(`./s59-CpbVZ-Gw.js`).then(e=>e.default),[],import.meta.url),"./strokes/s60.json":()=>f(()=>import(`./s60-Dvrtwqzc.js`).then(e=>e.default),[],import.meta.url),"./strokes/s61.json":()=>f(()=>import(`./s61-og_rhkUE.js`).then(e=>e.default),[],import.meta.url),"./strokes/s62.json":()=>f(()=>import(`./s62-DU-BDK0Y.js`).then(e=>e.default),[],import.meta.url),"./strokes/s63.json":()=>f(()=>import(`./s63-D4K4eauq.js`).then(e=>e.default),[],import.meta.url)}),cC=oC;async function lC(e){let t=sC[`./strokes/${e6(e)}.json`];if(!t)return null;let{chars:n}=await t();return Object.hasOwn(n,e)?n[e]:null}var uC={index:0,tallies:[],drawn:[],viewedMs:0,finishedAt:null};function dC(e,t){let n=t=>({...e,tallies:e.tallies.map((n,r)=>r===e.index?t(n):n)});switch(t.type){case`start`:return{...uC,tallies:t.strokes.map(f6)};case`restart`:return{...uC,peeked:e.peeked,tallies:e.tallies.map(n=>({...f6(n.strokes),revealed:n.revealed||t.test&&!!e.peeked}))};case`peek`:return e.peeked?e:{...e,peeked:!0};case`mistake`:return n(e=>({...e,mistakes:e.mistakes+1}));case`hint`:return n(e=>e.hinted.includes(t.stroke)?e:{...e,hinted:[...e.hinted,t.stroke]});case`reveal`:return{...e,tallies:e.tallies.map((n,r)=>r>=e.index&&t.chars[r]===t.chars[e.index]?{...n,revealed:!0}:n)};case`done`:{let n={...e,drawn:[...e.drawn,t.drawn],viewedMs:e.viewedMs+t.viewedMs};return e.index+1<e.tallies.length?{...n,index:e.index+1}:{...n,finishedAt:t.at}}}}var fC={score:0,correct:!1};function pC({chars:e,data:t,drawn:n}){let r=g.useMemo(()=>n.map((e,n)=>c6(e,t[n].medians).filter(e=>e.issues.length).length),[n,t]),[i,a]=g.useState(()=>Math.max(0,r.findIndex(e=>e>0)));return _.jsxs(`section`,{className:`writing-review`,"aria-label":`글자 모양 비교`,children:[_.jsx(`h3`,{children:`글자 모양 비교`}),e.length>1&&_.jsx(`div`,{className:`writing-picker`,children:e.map((e,t)=>_.jsxs(`button`,{type:`button`,className:`btn`,"aria-pressed":t===i,"aria-label":`${t+1}번째 글자 ${e}, 어긋난 획 ${r[t]}개`,onClick:()=>a(t),children:[_.jsx(`span`,{lang:`zh-CN`,children:e}),r[t]>0&&_.jsxs(`small`,{children:[r[t],`획`]})]},t))}),_.jsx(gb,{char:e[i],data:t[i],drawn:n[i]})]})}var mC=e=>`학습 ${e.learned}/${e.total} · 익힘 ${e.known}`;function hC({progress:e,steps:t,stages:n,rangeName:r,onMove:i,onAuto:a,onBack:o}){let[s,c]=g.useState(`hsk`),l=g.useRef(null);g.useEffect(()=>l.current?.focus({preventScroll:!0}),[]);let u=s===`hsk`?e.currentLevel:e.currentStage,d=e.manual[s],f=e=>s===`hsk`?`HSK ${e}급`:`회화 ${e}수준`,p=e=>{let t=s===`stage`&&n.find(t=>t.stage===e)?.title;return t?`${f(e)} · ${t}`:f(e)};return _.jsxs(`main`,{className:`stack step-screen`,children:[_.jsxs(`header`,{className:`study-toolbar`,children:[_.jsx(`h1`,{ref:l,tabIndex:-1,children:`단계 바꾸기`}),_.jsx(`button`,{className:`btn study-back`,onClick:o,children:`홈으로`})]}),_.jsx(`p`,{className:`muted`,children:`고른 단계부터 새 항목을 배워요. 건너뛴 단계는 배운 것으로 치지 않고, 이미 배운 것은 계속 복습에 나와요.`}),r&&_.jsxs(`p`,{className:`card`,children:[`선택 범위(`,r,`)가 켜져 있어요. 단계를 고르면 범위는 해제돼요.`]}),_.jsxs(`div`,{className:`step-tabs`,role:`group`,"aria-label":`과정 선택`,children:[_.jsx(`button`,{type:`button`,className:`btn`,"aria-pressed":s===`hsk`,onClick:()=>c(`hsk`),children:`HSK 급수`}),_.jsx(`button`,{type:`button`,className:`btn`,"aria-pressed":s===`stage`,onClick:()=>c(`stage`),children:`회화 수준`})]}),_.jsxs(`section`,{className:`card stack`,"aria-label":`진행 방식`,children:[_.jsxs(`p`,{children:[_.jsx(`strong`,{children:d?`직접 고른 단계`:`자동 추천`}),` · 지금 `,p(u)]}),d?.held&&_.jsx(`p`,{className:`muted`,children:`이미 마친 단계라 바꾸기 전까지 여기에 머물러요.`}),d&&_.jsx(`button`,{type:`button`,className:`btn`,onClick:()=>a(s),children:`자동 추천으로 돌아가기`}),s===`stage`&&e.goal.conversationShare===0&&_.jsx(`p`,{className:`muted`,children:`새 단어 비율이 회화 0%라서 새 회화는 나오지 않아요. 학습 설정에서 바꿀 수 있어요.`})]}),_.jsx(`ol`,{className:`step-list`,"aria-label":s===`hsk`?`HSK 급수 목록`:`회화 수준 목록`,children:t[s].map(t=>{let n=t.level===u,r=s===`hsk`&&(t.level<e.goal.startHsk||t.level>e.goal.targetHsk);return _.jsxs(`li`,{className:`card stack${n?` step-here`:``}`,"aria-current":n?`step`:void 0,children:[_.jsxs(`h2`,{children:[p(t.level),n&&_.jsx(`span`,{className:`badge`,children:`지금`})]}),_.jsx(`progress`,{max:Math.max(1,t.total),value:t.learned,"aria-label":`${f(t.level)} 학습 진도`}),_.jsxs(`p`,{className:`muted`,children:[mC(t),r&&` · 목표 밖(고르면 목표가 넓어져요)`]}),_.jsxs(`button`,{type:`button`,className:`btn`,onClick:()=>i(s,t.level),children:[f(t.level),`부터 하기`]}),t.units.length>1&&_.jsxs(`details`,{open:n,children:[_.jsxs(`summary`,{children:[`단계 골라 시작하기 (`,t.units.length,`개)`]}),_.jsx(`div`,{className:`step-units`,children:t.units.map((r,a)=>_.jsxs(`button`,{type:`button`,className:`btn step-unit`,"aria-pressed":n&&a===e.currentUnit,onClick:()=>i(s,t.level,a),children:[_.jsx(`span`,{children:pi(t.units,a)}),_.jsxs(`span`,{className:`muted`,children:[r.learned,`/`,r.total]})]},a))})]})]},`${s}-${t.level}`)})})]})}var gC=[{key:`errorRate`,label:`오답률이 높은 것`},{key:`recentMistake`,label:`최근에 틀린 것`},{key:`recentlyLearned`,label:`최근에 처음 배운 것`},{key:`sinceCorrect`,label:`맞힌 지 오래된 것`},{key:`due`,label:`복습할 때가 된 것`}],_C=[10,20,30,di];function ew({label:e,value:t,onChange:n}){let r=Math.round(t*100);return _.jsxs(`label`,{children:[_.jsxs(`span`,{className:`row`,children:[_.jsx(`span`,{children:e}),_.jsxs(`strong`,{children:[r,`%`]})]}),_.jsx(`input`,{type:`range`,min:0,max:100,step:10,value:r,"aria-valuetext":`${r}%`,onChange:e=>n(Number(e.target.value)/100)})]})}function tw({plan:e,presets:t,units:n,currentUnit:r,onChange:i}){let a=[...new Set([..._C,e.unitSize])].sort((e,t)=>e-t);return _.jsxs(`section`,{className:`card stack`,"aria-labelledby":`plan-title`,children:[_.jsx(`h2`,{id:`plan-title`,children:`학습 방법`}),_.jsxs(`fieldset`,{className:`stack plain`,children:[_.jsx(`legend`,{className:`muted`,children:`무엇부터 복습해 볼까요?`}),t.map(t=>_.jsxs(`label`,{className:`option`,children:[_.jsx(`input`,{type:`radio`,name:`plan-mode`,checked:e.mode===t.mode,onChange:()=>i({...e,mode:t.mode})}),_.jsxs(`span`,{children:[_.jsx(`strong`,{children:t.label}),_.jsx(`br`,{}),_.jsx(`span`,{className:`muted`,children:t.description})]})]},t.mode))]}),e.mode===`custom`&&_.jsxs(`div`,{className:`stack`,children:[gC.map(({key:t,label:n})=>_.jsx(ew,{label:n,value:e.weights[t],onChange:n=>i({...e,weights:{...e.weights,[t]:n}})},t)),_.jsx(ew,{label:`새 단어 비율`,value:e.newShare,onChange:t=>i({...e,newShare:t})})]}),_.jsxs(`label`,{className:`row`,children:[_.jsx(`span`,{children:`단계 크기`}),_.jsx(`select`,{value:e.unitSize,onChange:t=>i({...e,unitSize:Number(t.target.value),unit:null}),children:a.map(e=>_.jsx(`option`,{value:e,children:e===1e4?`급수 전체`:`${e}개`},e))})]}),_.jsxs(`label`,{className:`row`,children:[_.jsx(`span`,{children:`집중할 단계`}),_.jsxs(`select`,{value:e.unit??`auto`,onChange:t=>i({...e,unit:t.target.value===`auto`?null:Number(t.target.value)}),children:[_.jsxs(`option`,{value:`auto`,children:[`자동`,n[r]&&` (지금 ${pi(n,r)})`]}),n.map(e=>_.jsxs(`option`,{value:e.index,children:[pi(n,e.index),` (학습 `,e.learned,`/`,e.total,`)`]},e.index))]})]})]})}var nw=[{id:`berry`,label:`딸기 우유`,dark:!1},{id:`matcha`,label:`말차 라떼`,dark:!1},{id:`peach`,label:`살구 소다`,dark:!1},{id:`starlight`,label:`별빛 노트`,dark:!0},{id:`oled`,label:`순검정`,dark:!0},{id:`navy`,label:`남청 밤`,dark:!0},{id:`forest`,label:`짙은 숲`,dark:!0},{id:`sepia`,label:`세피아 밤`,dark:!0}];function rw(e){let t=document.documentElement;t.dataset.studyTheme=e;let n=getComputedStyle(t).getPropertyValue(`--bg`).trim();if(n&&document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,n),!l.isNativePlatform())return;let r=Number(/Chrome\/(\d+)/.exec(navigator.userAgent)?.[1]);if(l.getPlatform()===`android`&&!(r>=140))return;let a=nw.find(({id:t})=>t===e)?.dark?i.Dark:i.Light;s.setStyle({style:a}).catch(()=>{})}var iw=Math.max(...ge.map(e=>e.level)),aw=ge.map(e=>e.level),ow=ge.filter(e=>e.words<e.forms).map(e=>e.level),sw=8,cw=K.filter(e=>e.kind===`sentence`||e.kind===`dialogue`),lw=K.filter(e=>e.kind===`char`||e.kind===`word`),uw=lw.filter(e=>e.kind===`word`||e.tags.includes(`word`)),dw=`language-learning:theme`,fw=`language-learning:explanations`,pw={correct:!1,wrong:!0};function mw(){try{let e=localStorage.getItem(dw);return nw.find(({id:t})=>t===e)?.id??nw[0].id}catch{return nw[0].id}}function hw(){try{let e=JSON.parse(localStorage.getItem(fw)??`null`);return{correct:typeof e?.correct==`boolean`?e.correct:pw.correct,wrong:typeof e?.wrong==`boolean`?e.wrong:pw.wrong}}catch{return pw}}var gw=[{id:`progress`,label:`학습 현황`,hint:`급수별 진도와 예상 기간`,mark:`进`},{id:`browse`,label:`훑어보기`,hint:`보고 들으며 빠르게 익혀요`,mark:`览`},{id:`idioms`,label:`사자성어·관용구`,hint:`3단계로 뜻과 쓰임 익히기`,mark:`成`},{id:`practice`,label:`회화 연습`,hint:`한마디씩 따라 해요`,mark:`话`},{id:`minitest`,label:`HSK 미니 테스트`,hint:`예상 점수와 합격 가능성`,mark:`考`},{id:`schedule`,label:`HSK 시험 일정`,hint:`시험일을 챙겨요`,mark:`历`},{id:`settings`,label:`학습 설정`,hint:`내 방식대로 배워요`,mark:`定`}],_w=gw.filter(({id:e})=>e===`browse`||e===`idioms`||e===`practice`||e===`minitest`),eT=gw.filter(({id:e})=>e===`schedule`||e===`settings`),tT=[{id:`writing`,label:`쓰기`,mark:`写`,view:function({exercise:e,onComplete:t,onPending:n,memo:r}){let{item:i}=e,a=g.useMemo(()=>_3(i.text),[i.text]),[o,s]=g.useState({status:`loading`}),[c,l]=g.useState(0),[u,d]=Q(r,`writing`,uC),[f,p]=g.useReducer(dC,u);g.useEffect(()=>{f!==u&&d(f)});let[m]=g.useState(()=>Date.now()),[h]=g.useState(()=>{let e=r?.writingFresh??tb(i.id,i.text);return r&&(r.writingFresh=e),e}),[v,y]=g.useState(()=>r?.writingMode??nb(h));r&&(r.writingMode=v);let b=v===`trace`,[x,S]=g.useState(ib),C=g.useRef(!1),w=_d();r3(w,i.text,o.status===`ready`&&f.finishedAt===null),g.useEffect(()=>{let e=!0;return s({status:`loading`}),Promise.all(a.map(lC)).then(t=>{if(!e)return;let n=a.filter((e,n)=>!t[n]);if(n.length||!a.length)return s({status:`missing`,chars:[...new Set(n)]});let r=t;u.tallies.length||p({type:`start`,strokes:r.map(e=>e.strokes.length)}),s({status:`ready`,data:r})},()=>e&&s({status:`failed`})),()=>{e=!1}},[a,c]),g.useEffect(()=>{if(f.finishedAt===null)return;{let e=a,t=_6();eb({...t,seen:[...new Set([...t.seen,...e])]})}let{score:e,correct:t}=b?fC:h6(f.tallies,x);n?.({itemId:i.id,skill:`writing`,score:e,correct:t,durationMs:Math.max(0,f.finishedAt-m-f.viewedMs),answeredAt:f.finishedAt,...b&&{traced:!0}})},[f.finishedAt]);function T(e,n,r,a){C.current||(C.current=!0,t({itemId:i.id,skill:`writing`,score:e,correct:n,durationMs:Math.max(0,r-m-f.viewedMs),answeredAt:r,...a&&{skipped:a},...b&&!a&&{traced:!0}}))}function E(e){e!==v&&(rb(h,e),y(e),p({type:`restart`,test:e===`test`}))}let D=()=>T(0,!1,Date.now(),!0),O=i.meanings.join(`, `);if(o.status===`loading`)return _.jsx(`p`,{className:`muted`,role:`status`,children:`불러오는 중`});if(o.status!==`ready`)return _.jsxs(`section`,{className:`card stack`,children:[_.jsx(`p`,{role:`alert`,children:o.status===`failed`?`획 데이터를 읽지 못했습니다.`:o.chars.length?`획 데이터가 없어 채점할 수 없는 글자입니다: ${o.chars.join(` `)}`:`이 문제에는 쓸 한자가 없습니다.`}),_.jsx(`p`,{className:`muted`,children:`건너뛴 문제는 학습 기록에 반영되지 않습니다.`}),o.status===`failed`&&_.jsx(`button`,{type:`button`,className:`btn`,onClick:()=>l(e=>e+1),children:`다시 시도`}),_.jsx(`button`,{type:`button`,className:`btn primary`,onClick:D,children:`건너뛰기`})]});if(f.finishedAt!==null&&b){let e=f.finishedAt;return _.jsxs(`section`,{className:`card stack writing-result`,children:[_.jsx(`h2`,{className:`writing-ok`,children:`따라 쓰기를 마쳤어요`}),_.jsx(`p`,{className:`hanzi`,lang:`zh-CN`,children:i.text}),_.jsx(`p`,{lang:`zh-Latn`,children:i.reading}),_.jsx(`p`,{children:O}),_.jsx(pp,{text:i.text}),_.jsx(mu,{item:i}),_.jsx(`p`,{className:`muted`,children:`연습이라 정답률과 익힘에는 반영되지 않아요. 출석에는 포함돼요.`}),_.jsx(`button`,{type:`button`,className:`btn primary`,onClick:()=>T(fC.score,fC.correct,e),children:`다음`}),_.jsx(pC,{chars:a,data:o.data,drawn:f.drawn}),_.jsx(`a`,{className:`writing-license muted`,href:cC,target:`_blank`,rel:`noreferrer`,children:`획 데이터 © Arphic Technology (라이선스)`})]})}if(f.finishedAt!==null){let{score:e,correct:t}=h6(f.tallies,x),n=f.tallies.reduce((e,t)=>e+t.mistakes,0),r=f.tallies.reduce((e,t)=>e+t.hinted.length,0),s=f.finishedAt;return _.jsxs(`section`,{className:`card stack writing-result`,children:[_.jsx(`h2`,{className:t?`writing-ok`:`writing-bad`,children:t?`잘 썼어요`:`다시 연습해요`}),_.jsx(`p`,{className:`hanzi`,lang:`zh-CN`,children:i.text}),_.jsx(`p`,{lang:`zh-Latn`,children:i.reading}),_.jsx(`p`,{children:O}),_.jsx(pp,{text:i.text}),_.jsx(mu,{item:i}),_.jsxs(`dl`,{className:`writing-stats`,children:[_.jsxs(`div`,{children:[_.jsx(`dt`,{children:`점수`}),_.jsxs(`dd`,{children:[Math.floor(e*100),`점`]})]}),_.jsxs(`div`,{children:[_.jsx(`dt`,{children:`틀린 획`}),_.jsxs(`dd`,{children:[n,`번`]})]}),_.jsxs(`div`,{children:[_.jsx(`dt`,{children:`힌트`}),_.jsxs(`dd`,{children:[r,`번`]})]})]}),f.tallies.some(e=>e.revealed)&&_.jsx(`p`,{className:`muted`,children:`획순이나 따라 쓰기 안내를 본 글자가 있어 점수가 제한됩니다.`}),_.jsx(`button`,{type:`button`,className:`btn primary`,onClick:()=>T(e,t,s),children:`다음`}),_.jsx(pC,{chars:a,data:o.data,drawn:f.drawn}),_.jsx(`a`,{className:`writing-license muted`,href:cC,target:`_blank`,rel:`noreferrer`,children:`획 데이터 © Arphic Technology (라이선스)`})]})}let k=-1;return _.jsxs(`section`,{className:`card stack writing`,children:[_.jsxs(`div`,{className:`writing-prompt`,children:[_.jsx(`h2`,{children:O}),_.jsx(`p`,{lang:`zh-Latn`,children:i.reading}),b&&_.jsx(pp,{text:i.text})]}),_.jsx(i3,{speaker:w,text:i.text}),_.jsxs(`div`,{className:`writing-modes`,role:`group`,"aria-label":`쓰기 방식`,children:[_.jsx(`button`,{type:`button`,className:`btn`,"aria-pressed":b,onClick:()=>E(`trace`),children:`따라 쓰기`}),_.jsx(`button`,{type:`button`,className:`btn`,"aria-pressed":!b,onClick:()=>E(`test`),children:`시험 쓰기`})]}),_.jsxs(`div`,{className:`writing-strictness`,role:`group`,"aria-label":`채점 강도`,children:[_.jsx(`span`,{className:`muted`,children:`채점`}),Object.keys(l6).map(e=>_.jsx(`button`,{type:`button`,className:`btn`,"aria-pressed":e===x,onClick:()=>function(e){ab(e),S(e)}(e),children:l6[e].label},e))]}),_.jsxs(`div`,{className:`writing-progress`,children:[_.jsx(`span`,{className:`writing-slots`,lang:`zh-CN`,"aria-hidden":`true`,children:Array.from(i.text).map((e,t)=>{if(!g3(e))return _.jsx(`span`,{children:e},t);k+=1;let n=k<f.index,r=`writing-slot${k===f.index?` current`:``}`;return _.jsx(`span`,{className:r,children:n?e:``},t)})}),_.jsxs(`span`,{className:`muted`,children:[f.index+1,` / `,a.length,` 글자`]})]}),_.jsx(aC,{trace:b,leniency:l6[x].leniency,onStroke:b?()=>p({type:`peek`}):void 0,char:a[f.index],data:o.data[f.index],onMistake:()=>p({type:`mistake`}),onHint:e=>p({type:`hint`,stroke:e}),onReveal:()=>p(b?{type:`peek`}:{type:`reveal`,chars:a}),onDone:(e,t)=>p({type:`done`,at:Date.now(),drawn:e,viewedMs:t})},`${v}-${x}-${f.index}`)]})}},{id:`reading`,label:`읽기`,mark:`读`,view:function(e){return _.jsx(o3,{...e},e.exercise.id)}},{id:`listening`,label:`듣기`,mark:`听`,view:function(e){return _.jsx(t_,{...e},e.exercise.id)}},{id:`speaking`,label:`말하기`,mark:`说`,view:function(e){return _.jsx(m3,{...e},e.exercise.id)}}],nT=e=>({exercise:e,memo:{}});function rT({words:e,folded:t,hanja:n}){return _.jsxs(`details`,{className:`card`,open:!t,children:[_.jsxs(`summary`,{className:`new-title`,children:[`처음 만나는 단어 `,e.length,`개`,t&&` · 미리 보기`]}),_.jsx(`ul`,{className:`new-words`,children:e.map(e=>_.jsxs(`li`,{children:[_.jsx(`strong`,{lang:`zh-CN`,children:e.text}),` `,e.reading,` · `,e.meanings[0],` `,_.jsx(`span`,{className:`badge`,children:e.hsk?`HSK ${e.hsk}급`:`회화`}),n&&_.jsx(pp,{text:e.text})]},e.id))}),_.jsx(`p`,{className:`muted`,children:`이 문제를 풀면 복습할 때 다시 만날 수 있어요.`})]})}function iT({label:e,track:t}){return _.jsxs(`div`,{className:`track`,children:[_.jsx(`p`,{className:`track-title`,children:e}),_.jsx(`progress`,{max:Math.max(1,t.total),value:t.learned,"aria-label":`${e} 학습한 항목`}),_.jsxs(`div`,{className:`track-counts`,children:[_.jsxs(`span`,{children:[`학습 `,_.jsxs(`strong`,{children:[t.learned,`/`,t.total]})]}),_.jsxs(`span`,{children:[`익힘 `,_.jsxs(`strong`,{children:[t.known,`개`]})]})]})]})}function aT({label:e,links:t,onOpen:n}){return _.jsx(`nav`,{className:`study-menu`,"aria-label":e,children:t.map(e=>_.jsxs(`button`,{className:`btn study-menu-item`,onClick:()=>n(e.id),children:[_.jsx(`span`,{className:`study-mark`,lang:`zh-CN`,"aria-hidden":`true`,children:e.mark}),_.jsxs(`span`,{children:[_.jsx(`span`,{className:`study-action-label`,children:e.label}),_.jsx(`span`,{className:`muted`,children:e.hint})]}),_.jsx(`span`,{className:`study-arrow`,"aria-hidden":`true`,children:`›`})]},e.id))})}function oT({theme:e,onChange:t}){return _.jsxs(`fieldset`,{className:`card study-theme-picker`,children:[_.jsx(`legend`,{children:`어떤 색으로 공부할까요?`}),_.jsx(`div`,{className:`study-theme-options`,children:nw.map(({id:n,label:r})=>_.jsxs(`label`,{className:`study-theme-choice`,children:[_.jsx(`input`,{type:`radio`,name:`study-theme`,checked:e===n,onChange:()=>t(n)}),_.jsxs(`span`,{className:`study-theme-preview`,"data-theme":n,"aria-hidden":`true`,children:[_.jsx(`i`,{}),_.jsx(`i`,{}),_.jsx(`i`,{})]}),_.jsx(`span`,{children:r})]},n))})]})}function sT(){let[e,t]=[g.useSyncExternalStore(e=>(_u.add(e),()=>{_u.delete(e)}),rd),id];return _.jsxs(`section`,{className:`card stack`,"aria-labelledby":`sound-heading`,children:[_.jsx(`h2`,{id:`sound-heading`,children:`소리`}),_.jsxs(`label`,{className:`option`,children:[_.jsx(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),`블루투스 첫소리 끊김 방지`]}),_.jsx(`p`,{className:`muted`,children:`음성을 쓰는 화면에서 들리지 않는 소리를 계속 재생해요. 배터리를 조금 더 쓸 수 있어요.`})]})}function cT({value:e,onChange:t}){return _.jsxs(`fieldset`,{className:`plain study-explanation-options`,children:[_.jsx(`legend`,{className:`ex-sr`,children:`읽기·듣기 해설`}),_.jsxs(`label`,{className:`option`,children:[_.jsx(`input`,{type:`checkbox`,checked:e.correct,onChange:n=>t({...e,correct:n.target.checked})}),`맞았을 때 해설 보기`]}),_.jsxs(`label`,{className:`option`,children:[_.jsx(`input`,{type:`checkbox`,checked:e.wrong,onChange:n=>t({...e,wrong:n.target.checked})}),`틀렸을 때 해설 보기`]})]})}function lT({session:e,after:t,onClose:n}){let r=g.useRef(null);g.useEffect(()=>r.current?.focus(),[]);let{level:i,before:a,maxScore:o,wordIds:s,totalWords:c}=e,l=({points:e})=>e===null?`추정 불가`:`${e}/${o}점`,u=a.points===null||t.points===null?null:t.points-a.points;return _.jsxs(`main`,{className:`stack study-summary`,children:[_.jsxs(`header`,{className:`study-summary-heading`,children:[_.jsxs(`h1`,{ref:r,tabIndex:-1,children:[`HSK `,i,`급 학습 요약`]}),t.answeredWords>a.answeredWords&&_.jsx(`p`,{className:`muted`,children:`새 단어와 조금 더 친해졌어요!`})]}),_.jsxs(`section`,{className:`card stack`,"aria-label":`예상 점수 비교`,children:[_.jsxs(`div`,{className:`study-scores`,children:[_.jsxs(`div`,{children:[_.jsx(`span`,{children:`학습 전 예상 점수`}),_.jsx(`strong`,{children:l(a)})]}),_.jsxs(`div`,{children:[_.jsx(`span`,{children:`학습 후 예상 점수`}),_.jsx(`strong`,{children:l(t)})]}),_.jsxs(`div`,{className:`study-score-change`,children:[_.jsx(`span`,{children:`변화폭`}),_.jsx(`strong`,{children:u===null?`비교 불가`:`${u>0?`+`:``}${u}점`})]})]}),_.jsxs(`p`,{className:`muted`,children:[`답안 기록이 있는 `,i,`급 단어 `,a.answeredWords,`개 → `,t.answeredWords,`개`]}),ow.includes(i)&&_.jsxs(`p`,{className:`muted`,children:[`앱에서 `,i,`급 단어를 일부만 제공해요 (`,s.size,`/`,c,`개).`]}),Math.min(a.answeredWords,t.answeredWords)<sw&&_.jsxs(`p`,{className:`muted`,children:[`답안 기록이 `,sw,`개 미만이면 추정 근거가 부족해요. 조금 더 풀고 다시 확인해요.`]}),o===null&&_.jsx(`p`,{className:`muted`,children:`앱에 이 급수의 시험 총점 정보가 없어요.`}),_.jsxs(`details`,{className:`study-score-method`,children:[_.jsx(`summary`,{children:`예상 점수 계산 방법`}),_.jsx(`p`,{className:`muted`,children:`저장된 답안의 단어별 정답률을 합산하고, 급수 전체 어휘 수와 시험 총점을 기준으로 환산한 참고값이에요.`})]})]}),_.jsx(`button`,{className:`btn primary`,onClick:n,children:`홈으로`})]})}function uT(){let e=g.useMemo(()=>rl({items:K,maxHsk:iw,defaultTargetHsk:3,shuffle:!0}),[]),[t,r]=g.useState(mw),[i,a]=g.useState(hw),[o,s]=g.useState(()=>e.progress()),[c,l]=g.useState({list:[],at:0}),u=c.list[c.at],d=u?.exercise??null,[f,m]=g.useState(null),[h,v]=g.useState(null),[y,b]=g.useState(!1),[x,S]=g.useState(()=>lm(K)),[C,w]=g.useState(`home`),[T,E]=g.useState(null),D=g.useRef(null),O=g.useRef(null),k=d?.id,A=!!h?.after;g.useEffect(()=>p().start(),[]),g.useEffect(ep,[]),g.useEffect(cd,[]),g.useEffect(()=>{rw(t);try{localStorage.setItem(dw,t)}catch{}},[t]),g.useEffect(()=>{A||(D.current??O.current)?.focus({preventScroll:!0})},[k,C,A]);let[j,M]=g.useState(()=>o.plan.mode===`custom`?o.plan:null);function N(t){hd(),s(e.progress()),b(!1),w(t),window.scrollTo(0,0)}function P(t){let n=t.mode===`custom`&&o.plan.mode!==`custom`&&j?{...t,weights:j.weights,newShare:j.newShare}:t;e.setPlan(n);let r=e.progress();r.plan.mode===`custom`&&M(r.plan),s(r)}function F(e){a(e);try{localStorage.setItem(fw,JSON.stringify(e))}catch{}}function I(e){S(e),function(e){try{e?localStorage.setItem(_p,JSON.stringify(e)):localStorage.removeItem(_p)}catch{}}(e),b(!1)}function L(t,n=x,r=null,i=!0){E(r),e.setSkills(t),e.setRange(n?.ids??null);let a=n?.kind===`hsk`?n.level:e.progress().currentLevel,o=e.next();if(m(null),l({list:o?[nT(o)]:[],at:0}),b(!o),!o)return;if(!i){v(null),window.scrollTo(0,0);return}let s=new Set(uw.filter(e=>e.hsk===a).map(e=>e.id)),c=ge.find(e=>e.level===a)?.forms??s.size,u=pl.find(e=>e.hsk===a)?.totalScore??null,d=V(s,e.stats(),c,u);v({level:a,wordIds:s,totalWords:c,maxScore:u,before:d,after:null}),window.scrollTo(0,0)}function R(t,r){t.recorded||(t.recorded=!r.skipped,r.traced||e.submit(r),r.skipped||n().record(r.skill),s(e.progress()))}function z(){u?.pending&&R(u,u.pending)}function ee(){if(c.at<c.list.length-1)l({...c,at:c.at+1});else{let t=e.next();if(!t)return re();let n=[...c.list,nT(t)].slice(-50);l({list:n,at:n.length-1})}window.scrollTo(0,0)}function B(e){if(!(!u||e<0&&c.at===0)){if(z(),m(null),e>0)return ee();l({...c,at:c.at-1}),window.scrollTo(0,0)}}let te=iv(()=>B(-1),()=>B(1));function re(){if(z(),!h){l({list:[],at:0}),N(`idioms`);return}let{wordIds:t,totalWords:n,maxScore:r}=h,i=V(t,e.stats(),n,r);l({list:[],at:0}),v({...h,after:i}),window.scrollTo(0,0)}if(h?.after)return _.jsx(lT,{session:h,after:h.after,onClose:()=>{v(null),N(`home`)}});if(d){let e=tT.find(e=>e.id===d.skill),t=e.view,n=e.id===`reading`||e.id===`listening`;return _.jsxs(`main`,{className:`stack study-exercise`,...te,children:[_.jsxs(`header`,{className:`study-toolbar`,children:[_.jsxs(`div`,{children:[_.jsx(`h1`,{ref:D,tabIndex:-1,children:e.label}),_.jsxs(`p`,{className:`muted`,children:[`오늘 `,o.todayCount,`문제`]}),(T||x)&&_.jsxs(`p`,{className:`muted`,children:[`범위: `,T??cm(x,K,he)]})]}),_.jsx(tp,{}),_.jsx(`button`,{className:`btn study-back`,onClick:()=>{hd(),re()},children:`그만하기`})]}),(f!==null||n)&&_.jsxs(`div`,{className:`study-exercise-tools`,children:[_.jsx(`div`,{className:`study-answer-feedback`,role:`status`,children:f!==null&&_.jsx(`span`,{className:f?`correct`:`wrong`,children:f?`✓ 정답!`:`↺ 오답 · 한 번 더!`},d.id)}),n&&_.jsxs(`details`,{className:`study-explanation-control`,children:[_.jsx(`summary`,{children:`해설 설정`}),_.jsx(cT,{value:i,onChange:F})]})]}),o.saveFailed&&_.jsx(`p`,{className:`card`,role:`alert`,children:`학습 기록을 저장하지 못했어요. 앱을 닫으면 사라질 수 있으니 기기의 저장 공간을 확인해 주세요.`}),_.jsxs(`div`,{className:`stack study-exercise-content`,children:[!!d.newWords?.length&&_.jsx(rT,{words:d.newWords,folded:d.skill===`listening`,hanja:d.skill!==`writing`}),_.jsx(t,{exercise:d,onComplete:function(e,t){u&&(m(t&&!u.recorded?e.correct:null),u.pending=void 0,R(u,e),ee())},onPending:e=>{u.pending=e},memo:u.memo,explanations:i})]},d.id),_.jsxs(`nav`,{className:`study-question-nav`,"aria-label":`문제 이동`,children:[_.jsx(`button`,{type:`button`,className:`btn`,disabled:c.at===0,onClick:()=>B(-1),children:`‹ 이전 문제`}),_.jsx(`button`,{type:`button`,className:`btn`,onClick:()=>B(1),children:`다음 문제 ›`})]})]})}if(C===`range`)return _.jsx(eh,{items:K,stats:e.stats(),levels:aw,stages:me,topics:he,value:x,defaultLevel:o.currentLevel,stepSize:o.plan.unitSize,onStart:e=>{I(e),w(`home`),L(tT.map(e=>e.id),e)},onSave:e=>{I(e),N(`home`)},onClear:()=>{I(null),N(`home`)},onBack:()=>N(`home`)});if(C===`steps`){let t=()=>{I(null),N(`home`)};return _.jsx(hC,{progress:o,steps:e.steps(),stages:me,rangeName:x&&cm(x,K,he),onMove:(n,r,i)=>{e.moveTo(n,r,i),t()},onAuto:t=>{e.moveAuto(t),s(e.progress())},onBack:()=>N(`home`)})}if(C!==`home`)return _.jsxs(`main`,{className:`stack study-page study-page-${C}`,children:[_.jsxs(`header`,{className:`study-toolbar`,children:[C!==`minitest`&&_.jsx(`h1`,{ref:D,tabIndex:-1,children:gw.find(e=>e.id===C).label}),C!==`settings`&&_.jsx(tp,{}),_.jsx(`button`,{ref:O,className:`btn study-back`,onClick:()=>N(`home`),children:`홈으로`})]}),C===`practice`&&_.jsx(e4,{texts:cw,vocabulary:lw,stages:me,topics:he,stats:e.stats(),random:Math.random,onPracticed:e=>n().record(`practice`,e)}),C===`minitest`&&_.jsx(uv,{items:K,levels:aw,partialLevels:ow,defaultLevel:o.currentLevel,formats:pl,stats:e.stats(),onResults:t=>{e.submitAll(t.filter(e=>!e.skipped)),t.length&&n().record(`minitest`),s(e.progress())},onStudyMistakes:()=>{P({...o.plan,mode:`mistakes`}),w(`home`),L(tT.map(e=>e.id),null)}}),C===`browse`&&_.jsx(mh,{items:K,levels:aw,stages:me,topics:he,range:x,stats:e.stats(),defaultLevel:o.currentLevel,onQuiz:(e,t,n,r=o.currentLevel)=>{w(`home`),L(t,{kind:`hsk`,level:r,topic:null,pick:`all`,chunks:[],ids:e},n)}}),C===`idioms`&&_.jsx(gp,{items:K,stats:e.stats(),onQuiz:(e,t)=>{w(`home`),L(tT.map(e=>e.id),{kind:`hsk`,level:o.currentLevel,topic:null,pick:`all`,chunks:[],ids:e},t,!1)}}),C===`progress`&&_.jsx(t3,{}),C===`schedule`&&_.jsx(uu,{}),C===`settings`&&_.jsxs(_.Fragment,{children:[_.jsx(oT,{theme:t,onChange:r}),_.jsxs(`section`,{className:`card stack`,"aria-labelledby":`text-size-heading`,children:[_.jsx(`h2`,{id:`text-size-heading`,children:`글씨`}),_.jsx(tp,{}),_.jsx(`p`,{className:`muted`,children:`단어·문장·병음·뜻·보기의 글씨가 커져요.`}),_.jsx(`p`,{className:`hanzi`,lang:`zh-CN`,children:`你好`}),_.jsx(lp,{})]}),_.jsx(sT,{}),_.jsx(ie,{}),_.jsxs(`section`,{className:`card stack`,"aria-labelledby":`explanation-heading`,children:[_.jsx(`h2`,{id:`explanation-heading`,children:`읽기·듣기 해설`}),_.jsx(cT,{value:i,onChange:F})]}),_.jsx(ne,{goal:o.goal,levels:ge,topics:he,onChange:t=>{e.setGoal(t),s(e.progress())}}),_.jsx(tw,{plan:o.plan,presets:hi,units:o.units,currentUnit:o.currentUnit,onChange:P}),_.jsxs(`details`,{className:`card study-score-method`,children:[_.jsx(`summary`,{children:`학습 자료 출처`}),_.jsx(`p`,{className:`muted`,children:`중국어 어휘와 급수는 공식 신 HSK 요강을 기준으로 해요. 한국어 뜻풀이는 자주 쓰는 의미를 중심으로 정리한 학습용 번역이에요.`})]})]})]});let{hsk:H,conversation:ae}=o.tracks,U=o.units[o.currentUnit],oe=U&&`HSK ${U.hsk}급 · ${pi(o.units,U.index)} (익힘 ${U.known}/${U.total})`,W=U?U.index<o.units.length-1?{level:U.hsk,index:U.index+1}:U.hsk<o.goal.targetHsk?{level:U.hsk+1,index:0}:null:null,se=hi.find(e=>e.mode===o.plan.mode),G=me.find(e=>e.stage===o.currentStage);return _.jsxs(`main`,{className:`study-home`,children:[_.jsxs(`header`,{className:`study-brand`,children:[_.jsx(`span`,{lang:`zh-CN`,"aria-hidden":`true`,children:`汉`}),_.jsx(`h1`,{ref:D,tabIndex:-1,children:`중국어 학습`}),_.jsx(`button`,{className:`btn study-back`,onClick:()=>N(`settings`),children:`테마`})]}),_.jsx(n3,{onOpen:()=>N(`progress`)}),_.jsxs(`section`,{className:`study-hero`,"aria-labelledby":`study-today`,children:[_.jsxs(`div`,{className:`study-hero-copy`,children:[_.jsxs(`button`,{type:`button`,className:`study-level`,"aria-label":`단계 바꾸기: 지금 HSK ${o.currentLevel}급, 회화 ${o.currentStage}수준`,onClick:()=>N(`steps`),children:[_.jsxs(`span`,{children:[`HSK `,o.currentLevel,`급`]}),_.jsxs(`span`,{children:[`회화 `,o.currentStage,`수준`]}),_.jsx(`b`,{"aria-hidden":`true`,children:` ›`})]}),_.jsx(`h2`,{id:`study-today`,children:`오늘도 한 걸음!`}),_.jsx(`p`,{children:oe}),_.jsx(`p`,{className:`muted`,children:se?.label}),W&&!x&&_.jsx(`button`,{type:`button`,className:`btn`,onClick:()=>{e.moveTo(`hsk`,W.level,W.index),b(!1),s(e.progress())},children:`다음 단계로`})]}),_.jsxs(`button`,{className:`btn study-start`,onClick:()=>L(tT.map(e=>e.id)),children:[`학습 시작 `,_.jsx(`span`,{"aria-hidden":`true`,children:`→`})]}),_.jsxs(`div`,{className:`range-current`,children:[x&&_.jsxs(`p`,{children:[`선택 범위: `,cm(x,K,he)]}),_.jsx(`button`,{type:`button`,className:`btn`,onClick:()=>N(`range`),children:x?`범위 바꾸기`:`범위 골라 학습`}),x&&_.jsx(`button`,{type:`button`,className:`btn`,onClick:()=>I(null),children:`전체 범위로`})]}),_.jsxs(`div`,{className:`study-today`,children:[_.jsxs(`p`,{children:[`복습할 문제 `,_.jsx(`strong`,{children:o.due})]}),_.jsxs(`p`,{children:[`오늘 푼 문제 `,_.jsx(`strong`,{children:o.todayCount})]})]}),y&&_.jsx(`p`,{className:`study-empty`,role:`alert`,children:`이 범위에서는 새로 풀 문제가 없어요. 다른 영역이나 단계에서 이어가 볼까요?`})]}),_.jsxs(`section`,{className:`study-skills`,"aria-labelledby":`skill-heading`,children:[_.jsx(`h2`,{id:`skill-heading`,children:`골라서 연습해요`}),_.jsx(`div`,{className:`study-skill-grid`,children:tT.map(e=>_.jsxs(`button`,{className:`btn study-skill study-skill-${e.id}`,onClick:()=>L([e.id]),children:[_.jsx(`span`,{className:`study-mark`,lang:`zh-CN`,"aria-hidden":`true`,children:e.mark}),_.jsx(`span`,{className:`study-action-label`,children:e.label}),_.jsx(`span`,{className:`muted`,children:o.bySkill[e.id].attempts?`정답률 ${Math.round(o.bySkill[e.id].accuracy*100)}%`:`첫 연습 전`})]},e.id))})]}),_.jsx(aT,{label:`회화와 시험 연습`,links:_w,onOpen:N}),_.jsxs(`section`,{className:`card study-progress`,"aria-labelledby":`progress-heading`,children:[_.jsx(`h2`,{id:`progress-heading`,children:`차곡차곡 쌓인 진도`}),_.jsx(iT,{label:`HSK ${o.currentLevel}급 학습 범위`,track:H}),_.jsx(iT,{label:`회화 ${o.currentStage}수준${G?` · ${G.title}`:``}`,track:ae}),U&&_.jsxs(`p`,{className:`track-counts`,children:[`현재 단계 `,_.jsxs(`strong`,{children:[U.learned,`/`,U.total]})]})]}),_.jsx(aT,{label:`일정과 설정`,links:eT,onOpen:N})]})}export{uT as App};