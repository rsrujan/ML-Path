function landscape(c){
const g=c.getContext("2d")
let seed=93
function rnd(){return (seed=seed*16807%2147483647)/2147483647}
function rect(x,y,w,h,col){g.fillStyle=col;g.fillRect(Math.round(x),Math.round(y),w,h)}
function line(x,y,a,b,col,w=1){let n=Math.max(Math.abs(a-x),Math.abs(b-y));for(let i=0;i<=n;i++)rect(x+(a-x)*i/n,y+(b-y)*i/n,w,w,col)}
let sky=g.createLinearGradient(0,0,0,90);sky.addColorStop(0,'#c1baff');sky.addColorStop(1,'#ffede4');rect(0,0,400,100,sky)
for(let i=0;i<40;i++){let x=rnd()*400,y=rnd()*50;rect(x,y,1,1,'#fff');if(i%5==0){rect(x-1,y,3,1,'white');rect(x,y-1,1,3,'white')}}
for(let [x,y] of [[204,35],[242,15],[275,42],[356,25],[386,12],[160,53]]){
for(let i=0;i<7;i++){let h=Math.floor(3+Math.sin(i/6*Math.PI)*rnd()*8);rect(x+4*i,y-h,7,h,'#fff5f1')}
rect(x-6,y,43,2,'#fff5f1');rect(x+4,y+4,18,1,'#fff5f1')}
for(let i=-11;i<=11;i++){let r=Math.round(Math.sqrt(125-i*i));rect(300-r,25+i,2*r,1,'#fffbd7')}
function hill(points,col,fn){for(let j=1;j<points.length;j++){let [x,y]=points[j-1],[a,b]=points[j];for(let i=x;i<a;i++){let t=Math.round(y+(b-y)*(i-x)/(a-x)+rnd()*1.4);rect(i,t,1,100,col);if(fn)fn(i,t)}}}
hill([[100,71],[175,41],[216,65],[260,29],[299,64],[344,28],[360,45],[382,21],[400,43]],'#b1a4ed',(x,y)=>{if(y<44)rect(x,y,1,Math.round((44-y)*rnd()+2),'#f3e8ff')})
hill([[120,90],[211,47],[258,70],[286,53],[306,65],[378,38],[400,55]],'#9084df')
function pine(x,y,h,p,q){rect(x,y-h,2,h,p);for(let i=1;i<h*.91;i++){let w=Math.floor(i*.21+(i%6)*.45);rect(x-w,y-h+i,w+1,1,q);rect(x+1,y-h+i,w,1,p)}}
for(let i=0;i<98;i++){let x=170+rnd()*230;pine(x,78+8*Math.sin(x/22),5+rnd()*14,'#7769c4','#8973d1')}
hill([[100,90],[220,64],[280,79],[336,51],[400,69]],'#6756b3',(x,y)=>rect(x,y,1,3+Math.floor(rnd()*4),'#9380e3'))
rect(335,26,2,27,'#423571');rect(334,25,4,2,'#fff')
for(let i=0;i<17;i++)rect(337+i,28+Math.sin(i/3),1,10-Math.floor(i/4),'#ff617e')
hill([[110,91],[220,74],[256,85],[335,60],[400,82]],'#8671d6',(x,y)=>rect(x,y,1,Math.floor(rnd()*5+2),'#baa1fa'))
for(let y=60;y<100;y++){let d=y-60;let x=335-d*.93+Math.sin(d*.25)*d*.72;rect(x,y,Math.floor(2+d*d/70),1,'#ffe5c0')}
for(let [x,y,h] of [[364,81,34],[384,81,51],[244,87,32],[224,86,44],[207,87,28],[398,80,38]])pine(x,y,h,'#493989','#6151ac')
hill([[110,83],[205,70],[256,92],[276,99],[322,100],[375,79],[400,71]],'#433478',(x,y)=>rect(x,y,1,Math.floor(rnd()*5+2),'#6851b5'))
for(let x of [180,194,217,232,370,391])pine(x,98,25+rnd()*35,'#342862','#4b388e')
for(let i=0;i<180;i++){let x=Math.floor(150+rnd()*250),y=Math.floor(77+rnd()*23);if(x<242+(y-90)*2||x>365-(y-90)*2)rect(x,y,2,1,['#ffc892','#b197fa','#fe91bf'][i%3])}
}
