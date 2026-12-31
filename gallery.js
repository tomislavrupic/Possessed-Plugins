const items=[
 ['Parallax','Stereo imaging','Open a mono loop into stereo, centre the bass and move the sound around your headphones.','#9fbeff','0:23','Mac + Windows'],
 ['Eclipse','Granular delay','Turn a recording into 24 planets. Paint a rhythm on the orbit or play the planets with MIDI.','#ff7158','0:15','Mac + Windows'],
 ['Vesper','Vocal harmonizer','Play eight microphones, pull the wings to tune two voices and brush the cables to scatter a syllable.','#ffc36a','0:16','Mac + Windows preview'],
 ['Strata','Compression','Push drums through two stages of compression. Drag the glass to drive the transformer.','#ffc374','0:11','Mac'],
 ['Secret Sauce','Tape effect','Send sound through glass pipes and switch on Wet to hear the tape start to wander.','#77ede2','0:32','Mac'],
 ['Alloy EQ','Equalizer','Solo the transient and tonal parts of a sound. Soften the attack or tame the ringing independently.','#ffaf79','0:10','Mac'],
 ['Analog Core','Saturation','Hear what diode saturation, transformer hysteresis and supply sag do to a drum hit.','#ffe485','0:08','Mac + Windows'],
 ['Space','Tape echo + reverb','Follow one hit through three tape heads and eight reverb taps.','#baacff','0:35','Mac'],
 ['Twinlung','Dual filter','Drag the eyes to sweep two filters, draw a rhythm across 16 lights and push the glass tubes for more drive.','#ffc259','0:30','Mac']
]
const keys=['parallax','eclipse','vesper','strata','sauce','alloy-eq','core','space','twinlung']
const slugs=['Parallax','Eclipse','Vesper','Strata-Possessed','Secret-Sauce','Alloy-EQ','Analog-Core','Space-Site','Twinlung']
const $=q=>document.querySelector(q)
const video=$('video')
const sizes=[[800,1068],[800,1068],[706,760],[800,490],[1086,1448],[1120,792],[800,590],[800,494],[1086,1448]]
const rows=items.map(([name,type,copy,tint,duration,platform],i)=>{
 const row=document.createElement('article')
 row.id=keys[i]
 const url='https://tomislavrupic.github.io/PXL-'+slugs[i]+'/'
 const twin=keys[i]==='twinlung'
 const manuals=twin ?
   `<div class="manuals"><span>Manual · PDF</span><a href="${url}PXL-Twinlung-English.pdf" aria-label="PXL Twinlung English manual PDF">English ↗</a></div>` :
   ['vesper','parallax','eclipse'].includes(keys[i]) ?
   `<div class="manuals"><span>Manuals · PDF</span>${['English','Galactic'].map(lang=>
     `<a href="manuals/PXL-${name}-${lang}.pdf" aria-label="PXL ${name} ${lang} manual PDF">${lang} ↗</a>`).join('')}<a href="manuals/${keys[i]}/">Page images ↗</a></div>` : ''
 row.style.setProperty('--tint',tint)
 const title='PXL '+name+(keys[i]==='strata'?' Possessed':'')
 const [width,height]=sizes[i]
 const poster=twin ? url+'media/garden.jpg' : 'media/'+keys[i]+(['alloy-eq','vesper'].includes(keys[i])?'.png':'.jpg')
 const source=twin ? url+'media/twinlung.mp4' : 'media/'+keys[i]+'.mp4'+(keys[i]==='vesper'?'?performance=2':'')
 row.innerHTML=`<div class="preview" style="--ratio:${width/height}">
   <a class="art" href="${url}"><img width="${width}" height="${height}" src="${poster}" alt="Visit ${title}" loading="lazy"></a>
 </div>
 <div class="details">
   <div class="num">✳ &nbsp; ${type}</div>
   <h3>${title}</h3><p>${copy}</p>
   <div class="links"><button class="demo">▶ Play demo · ${duration}</button><a href="${url}">Explore &amp; download ↗</a></div>
   ${manuals}
   <small>${platform}</small>
 </div>`
 const button=row.querySelector('.demo')
 const label=button.textContent
 button.onclick=()=>current===i ? stopDemo() : playDemo(i)
 $('#released').append(row)
 return {row,button,label,title,source,preview:row.querySelector('.preview'),art:row.querySelector('.art')}
})

// Reuse one player so playback never overlaps, even during a playlist.
let current=-1, continuous=false
function stopDemo(){
 if(current<0)return
 const {button,label,art}=rows[current]
 video.pause()
 video.hidden=true
 video.removeAttribute('src')
 video.load()
 art.hidden=false
 button.textContent=label
 continuous=false
 current=-1
}
function playDemo(i,playlist=false){
 stopDemo()
 current=i
 continuous=playlist
 const {button,preview,art,title}=rows[i]
 button.textContent='■ Stop demo'
 art.hidden=true
 preview.append(video)
 video.hidden=false
 video.setAttribute('aria-label',title+' demo')
 video.poster=art.querySelector('img').src
 video.src=rows[i].source
 video.play().catch(()=>{ /* Native play remains available if autoplay is blocked. */ })
 const bounds=preview.getBoundingClientRect()
 if(playlist || bounds.top<0 || bounds.bottom>innerHeight)preview.scrollIntoView({block:'center'})
}
$('#all').onclick=()=>playDemo(rows.findIndex(({row})=>!row.hidden),true)
video.onended=()=>{
 const next=rows.findIndex(({row},i)=>i>current&&!row.hidden)
 if(continuous&&next>=0)playDemo(next,true)
 else stopDemo()
}
function filter(value){
 document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===value)))
 rows.forEach(({row},i)=>row.hidden=value==='win'&&!items[i][5].includes('Windows'))
 if(current>=0&&rows[current].row.hidden)stopDemo()
}
document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>filter(b.dataset.filter))
$('.win').onclick=()=>filter('win')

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
