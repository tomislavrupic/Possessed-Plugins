const items=[
 ['Parallax','Stereo imaging','Open a mono loop into stereo, centre the bass and move the sound around your headphones.','#9fbeff','0:23','Mac + Windows'],
 ['Eclipse','Granular delay','Turn a recording into 24 planets. Paint a rhythm on the orbit or play the planets with MIDI.','#ff7158','0:15','Mac + Windows'],
 ['Strata','Compression','Push drums through two stages of compression. Drag the glass to drive the transformer.','#ffc374','0:11','Mac'],
 ['Secret Sauce','Tape effect','Send sound through glass pipes and switch on Wet to hear the tape start to wander.','#77ede2','0:32','Mac'],
 ['Alloy EQ','Equalizer','Route a band through Iron. Compare the weight it adds to the bass and the full mix.','#ffaf79','0:06','Mac'],
 ['Analog Core','Saturation','Hear what diode saturation, transformer hysteresis and supply sag do to a drum hit.','#ffe485','0:08','Mac + Windows'],
 ['Space','Tape echo + reverb','Follow one hit through three tape heads and eight reverb taps.','#baacff','0:35','Mac']
]
const keys=['parallax','eclipse','strata','sauce','alloy','core','space']
const slugs=['Parallax','Eclipse','Strata-Possessed','Secret-Sauce','Alloy-EQ','Analog-Core','Space-Site']
const $=q=>document.querySelector(q),dialog=$('dialog'),video=$('video')
let current=0,continuous=false
function show(i,auto=false){
 current=(i+items.length)%items.length
 continuous=auto
 const key=keys[current]
 $('.bar strong').textContent='PXL '+items[current][0]
 $('#counter').textContent=(current+1)+' / 7'
 video.poster='media/'+key+'.jpg'
 video.src='media/'+key+'.mp4'
 if(!dialog.open)dialog.showModal()
 video.play().catch(()=>{})
}
items.forEach(([name,type,copy,tint,duration,platform],i)=>{
 const art=document.createElement('article')
 art.style.setProperty('--tint',tint)
 const slug=slugs[i]
 art.innerHTML=`<button class="art" aria-label="Play PXL ${name} demo"><img src="media/${keys[i]}.jpg" alt="PXL ${name} controls" loading="lazy"><span>▶ ${duration}</span></button>
 <div class="num">✳ &nbsp; ${type}</div>
 <h3>PXL ${name}${i===2?' Possessed':''}</h3><p>${copy}</p>
 <div class="links"><a href="https://tomislavrupic.github.io/PXL-${slug}/">Explore &amp; download ↗</a><span>${platform}</span></div>`
 art.querySelector('button').onclick=()=>show(i)
 $('#released').append(art)
})
$('#all').onclick=()=>show(0,true)
$('#next').onclick=()=>show(current+1,continuous)
$('#prev').onclick=()=>show(current-1,continuous)
$('#close').onclick=()=>dialog.close()
video.onended=()=>{if(continuous){if(current===6)dialog.close();else show(current+1,true)}}
dialog.onclose=()=>{video.pause();video.removeAttribute('src');video.load()}
function filter(value){
 document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===value)))
 document.querySelectorAll('article').forEach((el,i)=>el.style.display=value==='win'&&!items[i][5].includes('Windows')?'none':'')
 $('#released').classList.toggle('full',value!=='win')
}
document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>filter(b.dataset.filter))
$('.win').onclick=()=>filter('win')

filter('all')

const portrait = $('.boss img')
const original = { src: portrait.src, alt: portrait.alt }
const transformed = {
  src: 'media/oversampling.jpg',
  alt: 'The master bus boss transforms into a four-eyed figure in gold and chrome.'
}
const oversample = $('#oversample')
oversample.onclick = () => {
  const active = oversample.getAttribute('aria-pressed') !== 'true'
  oversample.setAttribute('aria-pressed', String(active))
  Object.assign(portrait, active ? transformed : original)
  $('.boss').classList.toggle('overloaded', active)
  $('.cpu strong').textContent = active ? '2664%' : '666%'
  $('#void-stats').hidden = !active
}
