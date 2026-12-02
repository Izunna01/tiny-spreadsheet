import{readFileSync,writeFileSync,mkdirSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const V={e:'#VALUE!'},Z={e:'#DIV/0!'},Q={e:'#REF!'},W={e:'#NAME?'},H={e:'#N/A'},U={e:'#NUM!'},K={e:'#CIRC!'},F=v=>v&&v.e,B=Date.UTC(1899,11,30);
const toN=v=>{if(v==null)return 0;if(typeof v!='string')return typeof v=='number'?v:v?1:0;let s=v.trim(),d=1;if(s.endsWith('%')){s=s.slice(0,-1).trim();d=100}if(!s||/[^0-9eE.+-]/.test(s)||isNaN(+s))throw V;return +s/d};
const toT=v=>v==null?'':typeof v=='string'?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15));
const toB=v=>{if(v==null)return false;if(typeof v!='string')return typeof v=='boolean'?v:v!==0;const s=v.toLowerCase();return s=='true'?true:s=='false'?false:T(V)};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const cm=(a,b,o)=>{if(a==null)a=[0,'',false][rk(b)];if(b==null)b=[0,'',false][rk(a)];let c=rk(a)-rk(b);if(!c){if(typeof a=='string')a=a.toLowerCase(),b=b.toLowerCase();else if(typeof a=='boolean')a=a?1:0,b=b?1:0;c=a<b?-1:a>b?1:0}return o?o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0:c};
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const rg=(a,b)=>{const[c1,r1]=at(a),[c2,r2]=at(b),lo=Math.min(c1,c2),hi=Math.max(c1,c2),to=Math.min(r1,r2),bo=Math.max(r1,r2),cs=[];for(let r=to;r<=bo;r++)for(let c=lo;c<=hi;c++)cs.push(String.fromCharCode(64+c)+r);return cs};
const rng=x=>{if(x[0]!='r'&&x[0]!='g')return null;const a=x[1],b=x[0]=='g'?x[2]:x[1],[c1,r1]=at(a),[c2,r2]=at(b);return{c:rg(a,b),w:Math.abs(c1-c2)+1,h:Math.abs(r1-r2)+1}};
const look=(v,cs,t)=>{let l=-1;for(let i=0;i<cs.length;i++){const c=cs[i];if(c==null||F(c)||typeof c!=typeof v)continue;const k=cm(c,v);if(!t){if(!k)return i}else if(t*k<=0)l=i;else break}return l};
const TR=/\s*(?:(\d+\.?\d*)|"((?:[^"]|"")*)"|(\$?[A-Za-z]\$?\d+)(?![\w.])|([A-Za-z_]\w*)|(<>|<=|>=|[-+*/^&=<>%(),:.]))/y;
const tok=s=>{const t=[];let m;TR.lastIndex=0;while((m=TR.exec(s))){let g=0;while(m[++g]==null);t.push(['vvrwo'[g-1],g==1?+m[1]:g==2?m[2].replace(/""/g,'"'):g==3?m[3].replace(/\$/g,'').toUpperCase():g==4?m[4].toUpperCase():m[5]])}return t};
let PR;
const parse=s=>{PR=[];const T=tok(s);let p=0;const pk=()=>T[p],nx=()=>T[p++],op=c=>pk()&&pk()[0]=='o'&&pk()[1]==c;
const prim=()=>{const t=nx();if(!t)return['w',''];if(t[0]=='v')return['v',t[1]];if(t[0]=='r'){if(op(':')){nx();const u=nx();PR.push(...rg(t[1],u[1]));return['g',t[1],u[1]]}PR.push(t[1]);return['r',t[1]]}if(t[0]=='w'){if(t[1]=='TRUE'||t[1]=='FALSE')return['v',t[1]=='TRUE'];if(op('(')){nx();const a=[];while(pk()&&!op(')')){a.push(ex(0));if(op(','))nx()}nx();return['c',t[1],a]}return['w',t[1]]}if(t[0]=='o'&&t[1]=='('){const e=ex(0);nx();return e}return['w','']};
const BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const ex=m=>{let l=un();while(pk()&&BP[pk()[1]]>=m){const o=nx()[1];l=['o',o,l,ex(BP[o]+1)]}return l};
const un=()=>{if(op('-')){nx();return['u',un()]}if(op('+')){nx();return un()}let e=prim();while(pk()&&pk()[1]=='%'){nx();e=['p',e]}return e};
return[ex(0),PR]};
let L,Fm,Mm,CC;
const get=r=>{let v=Mm.get(r);if(v!==undefined)return v;if(!Fm.has(r))v=L.get(r)??null;else if(CC.has(r))v=K;else{try{v=ev(Fm.get(r))}catch(e){v=e}}Mm.set(r,v);return v};
const intA=x=>Math.trunc(toN(ev(x)));
const av=x=>{const R=rng(x);return R?[R.c.map(r=>get(r)),1]:[[ev(x)],0]};
const bin=n=>{const o=n[1];let a=ev(n[2]),b=ev(n[3]);if(o=='&')return toT(a)+toT(b);if('+-*/^'.indexOf(o)<0)return cm(a,b,o);a=toN(a);b=toN(b);let r;if(o=='/'){if(b==0)throw Z;r=a/b}else if(o=='^'){if(a==0&&b==0)throw U;if(a==0&&b<0)throw Z;r=a**b;if(isNaN(r))throw U}else r={'+':a+b,'-':a-b,'*':a*b}[o];if(!isFinite(r))throw U;return r};
const AM={IF:2,VLOOKUP:3,INDEX:2,MATCH:2,DATE:3};
const T=e=>{throw e};
const fn=(f,A)=>{
if(A.length<(AM[f]||1))throw V;
if(f=='SUM'||f=='AVERAGE'||f=='MIN'||f=='MAX'){
let s=0,n=0,mn=1/0,mx=-1/0;
for(const x of A){const[vs,rf]=av(x);for(const v of vs){if(F(v))throw v;const t=rf?v:toN(v);if(typeof t=='number'){s+=t;n++;if(t<mn)mn=t;if(t>mx)mx=t}}}
return f=='SUM'?(isFinite(s)?s:T(U)):f=='AVERAGE'?(!n?T(Z):isFinite(s)?s/n:T(U)):f=='MIN'?(n?mn:0):(n?mx:0);
}
if(f=='COUNT'){
let n=0;
for(const x of A){const[vs,rf]=av(x);for(const v of vs){if(F(v))continue;if(rf){if(typeof v=='number')n++}else if(v!=null){try{toN(v);n++}catch(e){}}}}
return n;
}
if(f=='CONCAT'){
let s='';
for(const x of A){const[vs]=av(x);for(const v of vs){if(F(v))throw v;s+=toT(v)}}
return s;
}
if(f=='IF'){
const b=toB(ev(A[0]));
return b?ev(A[1]):A.length>2?ev(A[2]):false;
}
if(f=='VLOOKUP'){
const v=ev(A[0]);
const R=rng(A[1]);if(!R)throw V;
let col=intA(A[2]);
let ap=A.length>3?toB(ev(A[3])):true;
if(col<1)throw V;
if(col>R.w)throw Q;
const fc=R.c.filter((_,i)=>i%R.w==0).map(r=>get(r));
const p=look(v,fc,ap?1:0);
if(p<0)throw H;
const w=get(R.c[p*R.w+col-1]);if(F(w))throw w;return w;
}
if(f=='INDEX'){
const R=rng(A[0]);if(!R)throw V;
let row=intA(A[1]),col=A.length==3?intA(A[2]):1;
if(A.length<3&&R.h==1&&R.w>1){col=row;row=1}
if(row<1||col<1)throw V;
if(row>R.h||col>R.w)throw Q;
const w=get(R.c[(row-1)*R.w+col-1]);if(F(w))throw w;return w;
}
if(f=='MATCH'){
const v=ev(A[0]);
const R=rng(A[1]);if(!R)throw V;
let t=1;
if(A.length==3)t=Math.sign(intA(A[2]));
if(R.h>1&&R.w>1)throw H;
const p=look(v,R.c.map(r=>get(r)),t);
return p<0?T(H):p+1;
}
if(f=='LEFT'||f=='RIGHT'||f=='LEN'){
const s=toT(ev(A[0]));
if(f=='LEN')return s.length;
let n=1;
if(A.length==2)n=intA(A[1]);
if(n<0)throw V;
return f=='LEFT'?s.slice(0,n):s.slice(s.length-n);
}
if(f=='DATE'){
const Y=intA(A[0]),M=intA(A[1]),D=intA(A[2]);
if(Y<1900||Y>9999)throw U;
const s=Math.round((Date.UTC(Y,M-1,D)-B)/864e5);
if(s<61||s>2958465)throw U;
return s;
}
if(f=='YEAR'||f=='MONTH'||f=='DAY'){
let s=Math.floor(toN(ev(A[0])));
if(s<61||s>2958465)throw U;
const d=new Date(B+s*864e5);
return f=='YEAR'?d.getUTCFullYear():f=='MONTH'?d.getUTCMonth()+1:d.getUTCDate();
}
throw W;
};
const ev=n=>{const k=n[0];if(k=='v')return n[1];if(k=='r'){const v=get(n[1]);if(F(v))throw v;return v}if(k=='g'||k=='w')throw k=='g'?V:W;if(k=='u'||k=='p'){const b=toN(ev(n[1]));return k=='u'?-b||0:b/100}if(k=='o')return bin(n);return fn(n[1],n[2])};
for(let k=1;k<11;k++){const id='i'+(k<10?'00':'0')+k;
L=new Map();Fm=new Map();Mm=new Map();CC=new Set();
const order=[],RF=new Map();
for(const line of readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){
if(!line)continue;
const[ref,ct]=line.split('\t');
if(ct[0]=='='){const[ast,rf]=parse(ct.slice(1));Fm.set(ref,ast);RF.set(ref,rf);order.push(ref)}
else L.set(ref,ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct);
}
const G=new Map();
for(const[ref,rf]of RF)G.set(ref,rf.filter(r=>Fm.has(r)));
for(const ref of Fm.keys()){const s=new Set(),q=[...(G.get(ref)||[])];while(q.length){const n=q.pop();if(n===ref){CC.add(ref);break}if(!s.has(n)){s.add(n);q.push(...(G.get(n)||[]))}}}
let o='';
for(const ref of order){const v=get(ref);o+=ref+'\t'+(v==null?'0':typeof v=='number'?''+v:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):v.e)+'\n'}
mkdirSync(O+'/'+id,{recursive:true});
writeFileSync(O+'/'+id+'/values.txt',o);
}
