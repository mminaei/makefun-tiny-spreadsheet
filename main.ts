import fs from"node:fs";
let I=process.env.MAKEFUN_INPUT_DIR||"/input",O=process.env.MAKEFUN_OUTPUT_DIR||"/output";
let X=s=>({e:s}),iE=v=>v!==null&&typeof v=="object",DIV=X("#DIV/0!"),VAL=X("#VALUE!"),REF=X("#REF!"),NAM=X("#NAME?"),NA=X("#N/A"),NUM=X("#NUM!"),CIR=X("#CIRC!");
let TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function parse(s){let t=[],m;TR.lastIndex=0;while(m=TR.exec(s)){if(m[1]!==undefined)t.push(["n",+m[1]]);else if(m[2]!==undefined)t.push(["s",m[2].slice(1,-1).replaceAll('""','"')]);else if(m[3]!==undefined)t.push(["r",m[3].replaceAll("$","")]);else if(m[4]!==undefined){let w=m[4].toUpperCase();t.push(w=="TRUE"?["l",true]:w=="FALSE"?["l",false]:["w",w])}else t.push(["o",m[5]])}
let i=0,op=v=>t[i]&&t[i][0]=="o"&&t[i][1]==v,PR={"=":1,"<>":1,"<":1,">":1,"<=":1,">=":1,"&":2,"+":3,"-":3,"*":4,"/":4,"^":5};
function cmp(p){let a=un();while(t[i]&&t[i][0]=="o"&&PR[t[i][1]]>=p){let o=t[i++][1];a=["b",o,a,cmp(PR[o]+1)]}return a}
function prim(){let x=t[i++];if(x[0]=="n"||x[0]=="s"||x[0]=="l")return["l",x[1]];
if(x[0]=="r"){let[p,q]=x[1].split(":"),A=p.charCodeAt(0)-64,B=+p.slice(1);if(q===undefined)return["c",A,B];let C=q.charCodeAt(0)-64,D=+q.slice(1);return["g",Math.min(A,C),Math.min(B,D),Math.max(A,C),Math.max(B,D)]}
if(x[0]=="w"){if(op("(")){i++;let as=[];if(!op(")")){as.push(cmp(1));while(op(",")){i++;as.push(cmp(1))}}i++;return["f",x[1],as]}return["n",x[1]]}
if(x[0]=="o"){let e=cmp(1);i++;return e}}
function un(){let a;if(op("-")||op("+"))a=["u",t[i++][1],un()];else a=prim();while(op("%")){i++;a=["p",a]}return a}
return cmp(1)}
let M,CI,ST=[],K=(c,r)=>r*32+c;
function cv(c,r){let k=K(c,r),x=M.get(k);if(!x)return null;if(!x.a)return x.k;if(CI.has(k))return CIR;if(x.v!==undefined)return x.v;let ix=ST.indexOf(k);if(ix>=0){for(let j=ix;j<ST.length;j++)CI.add(ST[j]);return CIR}ST.push(k);try{let v=ev(x.a);x.v=CI.has(k)?CIR:v===null?0:v}catch(e){x.v=CI.has(k)?CIR:e}ST.pop();return x.v}
let NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function tN(v){if(typeof v=="number")return v;if(v===null)return 0;if(iE(v))throw v;if(typeof v=="boolean")return v?1:0;let m=NR.exec(v);if(!m)throw VAL;return m[2]?+m[1]/100:+m[1]}
function tT(v){if(typeof v=="string")return v;if(v===null)return"";if(iE(v))throw v;if(typeof v=="boolean")return v?"TRUE":"FALSE";return String(Number(v.toPrecision(15)))}
function tB(v){if(typeof v=="boolean")return v;if(iE(v))throw v;if(v===null)return false;if(typeof v=="number")return v!=0;let u=v.toUpperCase();if(u=="TRUE")return true;if(u=="FALSE")return false;throw VAL}
let rk=v=>typeof v=="number"?0:typeof v=="string"?1:2,fin=x=>Number.isFinite(x)?x:NUM;
let z=(v,o)=>v===null?(typeof o=="number"?0:typeof o=="string"?"":false):v;
function ord(a,b){a=z(a,b);b=z(b,a);let x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0}return+a<+b?-1:+a>+b?1:0}
function bin2(o,a,b){if(o=="&")return tT(a)+tT(b);
if("=<>".includes(o[0])){if(iE(a))throw a;if(iE(b))throw b;let p=ord(a,b);return o=="="?p==0:o=="<>"?p!=0:o=="<"?p<0:o==">"?p>0:o=="<="?p<=0:p>=0}
let x=tN(a),y=tN(b);if(o=="+")return fin(x+y);if(o=="-")return fin(x-y);if(o=="*")return fin(x*y);if(o=="/")return y==0?DIV:fin(x/y);if(x==0)return y==0?NUM:y<0?DIV:0;let p=Math.pow(x,y);return Number.isNaN(p)?NUM:fin(p)}
function ev(n){switch(n[0]){case"l":return n[1];case"c":return cv(n[1],n[2]);case"g":return VAL;case"n":return NAM;
case"u":return n[1]=="+"?ev(n[2]):-tN(ev(n[2]))||0;
case"p":return tN(ev(n[1]))/100;
case"f":{let f=F[n[1]];return f?f(n[2]):NAM}
case"b":return bin2(n[1],ev(n[2]),ev(n[3]))}}
let rO=n=>n[0]=="g"?n.slice(1):n[0]=="c"?[n[1],n[2],n[1],n[2]]:null;
let cO=q=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o};
let W=(a,i)=>Math.trunc(tN(ev(a[i])));
function nums(as){let o=[];for(let a of as){let q=rO(a);if(q)for(let v of cO(q)){if(iE(v))throw v;if(typeof v=="number")o.push(v)}else o.push(tN(ev(a)))}return o}
function lk(v,l,t){let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x===null||iE(x)||rk(x)!=rk(v))continue;let o=ord(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f}
function part(as,k){let n=Math.floor(tN(ev(as[0])));if(n<61||n>2958465)return NUM;let d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
function side(as,l){let t=tT(ev(as[0])),n=as.length==2?W(as,1):1;if(n<0)return VAL;return l?t.slice(0,n):n==0?"":t.slice(-n)}
let RD=x=>x.reduce((s,n)=>s+n,0);
let F={SUM:as=>fin(RD(nums(as))),
AVERAGE:as=>{let x=nums(as);return x.length?fin(RD(x)/x.length):DIV},
MIN:as=>{let x=nums(as);return x.length?Math.min(...x):0},
MAX:as=>{let x=nums(as);return x.length?Math.max(...x):0},
COUNT:as=>{let n=0;for(let a of as){let q=rO(a);if(q){for(let v of cO(q))if(typeof v=="number")n++}else{let v;try{v=ev(a)}catch(e){v=e}if(typeof v=="number"||typeof v=="boolean"||(typeof v=="string"&&NR.test(v)))n++}}return n},
IF:as=>tB(ev(as[0]))?ev(as[1]):as.length==3?ev(as[2]):false,
VLOOKUP:as=>{let[v,q]=VR(as),c=W(as,2),p=as.length==4?tB(ev(as[3])):true;if(c<1)return VAL;if(c>q[2]-q[0]+1)return REF;let k=lk(v,cO([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?NA:cv(q[0]+c-1,q[1]+k)},
INDEX:as=>{let q=rO(as[0]);if(!q)return VAL;let r=W(as,1),c=1;if(as.length==3)c=W(as,2);else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return VAL;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return REF;return cv(q[0]+c-1,q[1]+r-1)},
MATCH:as=>{let[v,q]=VR(as),t=as.length==3?Math.sign(W(as,2)):1;if(q[1]!=q[3]&&q[0]!=q[2])return NA;let k=lk(v,cO(q),t);return k<0?NA:k+1},
CONCAT:as=>{let s="";for(let a of as){let q=rO(a);for(let v of q?cO(q):[ev(a)])s+=tT(v)}return s},
LEFT:as=>side(as,1),RIGHT:as=>side(as,0),LEN:as=>tT(ev(as[0])).length,
DATE:as=>{let[y,m,d]=[W(as,0),W(as,1),W(as,2)];if(y<1900||y>9999)return NUM;let s=Date.UTC(y,m-1,d)/864e5+25569;return s<61||s>2958465?NUM:s},
YEAR:as=>part(as,0),MONTH:as=>part(as,1),DAY:as=>part(as,2)};
let fmt=v=>iE(v)?v.e:typeof v=="boolean"?(v?"TRUE":"FALSE"):typeof v=="string"?JSON.stringify(v):String(v);
let VR=as=>{let v=ev(as[0]);if(iE(v))throw v;if(v===null)throw NA;let q=rO(as[1]);if(!q)throw VAL;return[v,q]};
for(let id of fs.readdirSync(I)){M=new Map();CI=new Set();let cells=[];
for(let ln of fs.readFileSync(I+"/"+id+"/workbook.txt","utf8").split("\n")){if(!ln)continue;let t=ln.indexOf("\t"),s=ln.slice(t+1),x={c:ln.charCodeAt(0)-64,r:+ln.slice(1,t),f:ln.slice(0,t)};
if(s.startsWith("="))x.a=parse(s.slice(1));else x.k=s.startsWith("'")?s.slice(1):s=="TRUE"?true:s=="FALSE"?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
M.set(K(x.c,x.r),x);cells.push(x)}
let out=[];for(let x of cells)if(x.a)out.push(x.f+"\t"+fmt(cv(x.c,x.r))+"\n");
let d=O+"/"+id;fs.mkdirSync(d,{recursive:true});fs.writeFileSync(d+"/values.txt",out.join(""))}
