let aMult=1,aTimer=null,aCrash=0,aBet=0;
function startA(){aBet=+aS.value;if(aBet>balance||aTimer)return;balance-=aBet;showB();aMult=1;aCrash=1+Math.random()*Math.random()*8;
avi.classList.remove('red');plane.style.transition='all .1s';plane.style.left='5%';plane.style.bottom='10%';plane.style.opacity='1';
aTimer=setInterval(()=>{aMult+=.03;avi.textContent=aMult.toFixed(2)+'x';if(aMult>=2)avi.classList.add('red');
plane.style.left=Math.min(80,5+aMult*12)+'%';plane.style.bottom=Math.min(70,10+aMult*10)+'%';
if(aMult>=aCrash){clearInterval(aTimer);aTimer=null;avi.classList.add('red');avi.textContent='💥 '+aCrash.toFixed(2)+'x';
plane.style.transition='all .6s';plane.style.left='110%';plane.style.bottom='90%';plane.style.opacity='0';aM.textContent='Flew away!'}},100)}
function cashA(){if(!aTimer)return;clearInterval(aTimer);aTimer=null;let w=Math.round(aBet*aMult);balance+=w;showB();aM.textContent='Cashed '+w}
let spinning=false;
function spin(){let s=+sS.value;if(s>balance||spinning)return;spinning=true;balance-=s;showB();slot.classList.remove('jackpot');
let ic=['🍒','🍋','⭐','💎','7️⃣'],f=[0,0,0].map(()=>ic[Math.floor(Math.random()*5)]),sh=['?','?','?'],n=0;
let t=setInterval(()=>{n++;for(let i=0;i<3;i++)sh[i]=n>10+i*8?f[i]:ic[Math.floor(Math.random()*5)];slot.textContent=sh.join(' ');
if(n>30){clearInterval(t);spinning=false;slot.textContent=f.join(' ');
if(f[0]==f[1]&&f[1]==f[2]){balance+=s*10;slot.classList.add('jackpot');sM.textContent='JACKPOT '+(s*10)}
else if(f[0]==f[1]||f[1]==f[2]||f[0]==f[2]){balance+=s*2;sM.textContent='Won '+(s*2)}else sM.textContent='Lost';showB()}},100)}
let mSet=new Set(),mOpen=0,mBet=0,mOn=false,tiles=[];
function startM(){mBet=+mS.value;if(mBet>balance)return;balance-=mBet;showB();mSet=new Set();
while(mSet.size<5)mSet.add(Math.floor(Math.random()*25));mOpen=0;mOn=true;mines.innerHTML='';tiles=[];
mineBar.textContent='Multiplier 1.00x | Win '+mBet;mM.textContent='Pick safe boxes';
for(let i=0;i<25;i++){let b=document.createElement('button');b.className='tile';b.textContent='?';tiles.push(b);
b.onclick=()=>{if(!mOn||b.disabled)return;b.disabled=true;
if(mSet.has(i)){mOn=false;mM.textContent='BOOM! Lost '+mBet;tiles.forEach((x,j)=>{if(mSet.has(j)){x.textContent='💣';x.classList.add('bomb')}})}
else{b.textContent='💎';b.classList.add('safe');mOpen++;let m=1+mOpen*.4;
mineBar.textContent='Multiplier '+m.toFixed(2)+'x | Win '+Math.round(mBet*m);mM.textContent='Safe!'}};
mines.appendChild(b)}}
function cashM(){if(!mOn||!mOpen)return;mOn=false;let w=Math.round(mBet*(1+mOpen*.4));balance+=w;showB();mM.textContent='Cashed '+w;
tiles.forEach((x,j)=>{if(mSet.has(j))x.textContent='💣'})}
function rollDice(){let s=+dS.value;if(s>balance||s<=0)return;balance-=s;let n=0;
let t=setInterval(()=>{dice.textContent='🎲 '+Math.floor(Math.random()*100);n++;
if(n>15){clearInterval(t);let r=Math.floor(Math.random()*100);dice.textContent='🎲 '+r;
if(r>50){balance+=s*2;dM.textContent='Won '+(s*2)}else dM.textContent='Lost '+s;showB()}},80)}
function flip(p){let s=+cS.value;if(s>balance||s<=0)return;balance-=s;let n=0;
let t=setInterval(()=>{coin.textContent=n%2?'🪙 Heads':'🪙 Tails';n++;
if(n>12){clearInterval(t);let r=Math.floor(Math.random()*2);coin.textContent=r?'🪙 Tails':'🪙 Heads';
if(r==p){balance+=s*2;cM.textContent='Won '+(s*2)}else cM.textContent='Lost '+s;showB()}},100)}
function roulette(p){let s=+rS.value;if(s>balance||s<=0)return;balance-=s;let n=0,names=['🔴 Red','⚫ Black','🟢 Green'];
let t=setInterval(()=>{rou.textContent=names[Math.floor(Math.random()*3)]+' '+Math.floor(Math.random()*37);n++;
if(n>20){clearInterval(t);let num=Math.floor(Math.random()*37);let r=num==0?2:num%2;
rou.textContent=names[r]+' '+num;
if(r==p){let w=p==2?s*14:s*2;balance+=w;rM.textContent='Won '+w}else rM.textContent='Lost '+s;showB()}},80)}
