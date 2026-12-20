const find = selector => document.querySelector(selector);
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
const band = find('.band');
for(let i=0;i<3;i++) band.append(band.firstElementChild.cloneNode(true));

const weekday = new Intl.DateTimeFormat('en-US',{weekday:'long',timeZone:'America/New_York'});
function highlightToday(){
  document.querySelectorAll('th').forEach(day => day.parentNode.classList.toggle('today',day.textContent===weekday.format(new Date())));
}
highlightToday();
setInterval(highlightToday,60000);

new IntersectionObserver(([entry])=>{
  find('.dock').classList.toggle('visible',entry.boundingClientRect.bottom<0);
}).observe(find('.hero .actions'));

// Example names only, picked from what the placeholder photos show. Not the shop's menu.
const choices=[
  ['Rainbow sprinkle','rainbow','#ffb4c4'],
  ['Chocolate glazed','chocolate','#9ed9b6'],
  ['Pink sprinkle','pink','#ffd36e'],
  ['Glazed','glazed','#9fd3f2'],
  ['Powdered ring','sugar-ring','#9ed9b6'],
  ['Cinnamon sugar','cinnamon','#ffb4c4'],
  ['Caramel drizzle','caramel','#9fd3f2'],
  ['Sugar dusted','powdered','#ffd36e']
];
const tray=find('#tray'), picks=find('#picks'), reset=find('#clear');
const box=Array(12).fill(null);
function cutout(item){
  const image=document.createElement('img');
  image.className='cut';
  image.src='assets/donuts/'+item[1]+'.webp';
  image.alt='';
  return image;
}
function render(){
  const count=box.filter(Boolean).length;
  find('output').textContent=count+' / 12';
  reset.disabled=!count;
  find('#order').textContent=count?'Call to order':'Call the shop';
  const tally={};
  box.forEach(d=>{if(d) tally[d[0]]=(tally[d[0]]||0)+1});
  const list=Object.entries(tally).map(([k,v])=>v+' '+k.toLowerCase()).join(', ');
  find('#summary').textContent=!count?'Your order shows up here, ready to read out on the phone.':count===12?'Read this out on the phone: '+list+'.':'So far: '+list+'. '+(12-count)+' to go.';
  find('#hint').textContent=count===12?'Your dozen is full. Call to check what’s in the case.':'Tap a donut in the box to remove it.';
  Array.from(tray.children).forEach((slot,i)=>{
    const item=box[i];
    slot.disabled=!item;
    slot.setAttribute('aria-label',item?'Remove '+item[0]+' from slot '+(i+1):'Empty slot '+(i+1));
    slot.replaceChildren(...(item?[cutout(item)]:[]));
  });
}
function add(item){
  const i=box.indexOf(null);
  if(i<0){find('#hint').textContent='Box full. Remove a donut to swap flavors.';return false}
  box[i]=item;
  render();
  if(motion.matches) tray.children[i].animate([{transform:'scale(.6) rotate(-20deg)'},{transform:'scale(1.1)'},{transform:'none'}],320);
  return true;
}
box.forEach((_,i)=>{
  const slot=document.createElement('button');
  slot.type='button';
  slot.className='slot';
  slot.onclick=()=>{box[i]=null;render()};
  tray.append(slot);
});
choices.forEach(item=>{
  const li=document.createElement('li');
  const pick=document.createElement('button');
  pick.type='button';
  pick.className='pick';
  pick.setAttribute('aria-label','Add '+item[0]+' to the box');
  const tag=document.createElement('span');
  tag.className='tag';
  tag.style.setProperty('--c',item[2]);
  tag.textContent=item[0];
  pick.append(cutout(item),tag);
  pick.onclick=()=>add(item);
  li.append(pick);
  picks.append(li);
});
find('#fill').onclick=()=>{
  let k=0;
  box.forEach((v,i)=>{
    if(v) return;
    const item=choices[Math.floor(Math.random()*choices.length)];
    if(motion.matches) setTimeout(()=>add(item),k++*70); else add(item);
  });
};
reset.onclick=()=>{box.fill(null);render()};
render();

function loadScript(path){
  return new Promise((resolve,reject)=>{
    const script=document.createElement('script');
    script.src='https://cdn.jsdelivr.net/npm/'+path;
    script.onload=resolve;
    script.onerror=reject;
    document.head.append(script);
  });
}
async function enhance(){
  await Promise.all([loadScript('lenis@1/dist/lenis.min.js'),loadScript('gsap@3/dist/gsap.min.js')]);
  await loadScript('gsap@3/dist/ScrollTrigger.min.js');
  gsap.registerPlugin(ScrollTrigger);
  gsap.matchMedia().add('(min-width: 960px) and (prefers-reduced-motion: no-preference)',()=>{
    const scroll=new Lenis({autoRaf:true,lerp:.17,anchors:true});
    scroll.on('scroll',ScrollTrigger.update);
    gsap.from('.pick',{y:22,rotation:-4,duration:.42,stagger:.06,scrollTrigger:{trigger:picks,start:'top 94%',once:true}});
    return ()=>scroll.destroy();
  });
}
if(motion.matches && innerWidth>=960) window.addEventListener('load',()=>enhance().catch(()=>{}));
