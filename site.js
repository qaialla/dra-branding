document.documentElement.classList.add('js');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('show')}),{threshold:.12});
document.querySelectorAll('section').forEach(s=>io.observe(s));
addEventListener('pointermove',e=>{document.body.style.setProperty('--mx',e.clientX/innerWidth*100+'%');document.body.style.setProperty('--my',e.clientY/innerHeight*100+'%')});
document.querySelectorAll('.msg').forEach((m,i)=>setTimeout(()=>m.classList.add('on'),i*1100));
