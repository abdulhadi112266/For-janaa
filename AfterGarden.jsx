import { useState } from 'react'

const letters = [
 {id:'heavy',icon:'☁',title:'When today feels heavy',hint:'A softer place to land',body:"Janaa, take a breath. You don't have to make the whole day better in one go. You can take things slowly, one little task and one little moment at a time. If you feel like talking, I'll listen; if you need quiet, that's okay too. A difficult day is only a difficult day — it doesn't get to define you. I hope you give yourself the same patience you so easily give to other people. And please remember: you don't have to have everything figured out to deserve gentleness."},
 {id:'reassure',icon:'✧',title:'When you need reassurance',hint:'Read this as many times as you need',body:"Jana, you never have to compete with an imaginary version of someone else. You are not a place-holder, a comparison, or a person who has to keep proving her worth. I care about the person you are — the one who laughs at silly things, gets excited, gets annoyed, tells me off, and has a hundred little expressions. We will both have days when we are tired or imperfect. That doesn't make care disappear. Let actions, honest conversations, and time reassure you more than a worried thought ever could."},
 {id:'miss',icon:'☾',title:'When you miss me',hint:'A little note across the distance',body:"Different places, different skies, and miles between our everyday routines. Still, there are ordinary things that remind me of you: a funny little moment, a flower, a quiet evening, or something I can't wait to tell you. I hope you look up at the sky and feel a little less far away. Until the next call, keep a few stories saved for me. I always want to hear about your day — even the tiny, boring details."},
 {id:'smile',icon:'♡',title:'When you need a smile',hint:'An official Jana giggle investigation',body:"Madam Jana, this is an official notice. Your laugh has been reported missing from the atmosphere, and the situation is becoming serious. The investigation team has one suspect: you. Please provide one tiny giggle for scientific purposes. Also, I would like to submit evidence from that one call when you were getting sleepy and made that tiny 'phewwwww' sound. I still think about it and it makes me laugh. Case closed. 😭"}
]
const photos=[
 ['jana-funny-01.jpg','POV: I opened my gallery for one second and got distracted by you again. 😭'],
 ['jana-funny-02.jpg','Two main characters: you, and my inability to stop smiling. 😂'],
 ['jana-funny-03.jpg','Ma’am, please explain how you manage to be this cute without trying.'],
 ['jana-smile-04.jpg','A smile I could never get tired of seeing. ♡'],
 ['jana-smile-05.jpg','How are you this effortlessly lovely?'],
 ['jana-smile-06.jpg','One of those pictures that makes an ordinary day brighter.'],
 ['jana-smile-07.jpg','My favourite view, even from miles away. ♡'],
 ['jana-smile-08.jpg','You have no idea how much happiness this face brings.'],
 ['jana-smile-09.jpg','If pretty had a favourite picture, I would need this whole gallery.'],
 ['jana-smile-10.jpg','Just Jana being Jana — and me being very fond of her.']
]
const quotes=[
 {quote:"I would break my own heart and use its pieces to fix yours. That's how far I would go for you.",note:"Because your difficult days matter to me too. I wish I could take a little of the weight off your shoulders and leave you with more reasons to feel safe, calm, and cared for."},
 {quote:"If I could put a star each time you crossed my mind. The cosmos would be jealous of the galaxy I'd made.",note:"You find your way into the smallest parts of my day — a quiet moment, a silly memory, a song, or something I cannot wait to tell you. Somehow, the sky never seems big enough."},
 {quote:"I hope the thread of your fate is tied to mine.",note:"Out of all the possible tomorrows, this is the little wish I keep close: that life keeps giving our paths reasons to meet, and that we keep choosing kindness and honesty along the way."}
]
function Stars(){return <div className="after-stars" aria-hidden="true">{Array.from({length:26},(_,i)=><i key={i} style={{left:((i*43.7+7)%100)+'%',top:((i*29.1+3)%100)+'%',animationDelay:(-(i%7)*.65)+'s',opacity:.3+(i%4)*.12}} />)}</div>}
export default function AfterGarden({onClose}){
 const [opened,setOpened]=useState('')
 const [photo,setPhoto]=useState(null)
 const [photoErrors,setPhotoErrors]=useState({})
 return <div className="after-world" role="dialog" aria-modal="true" aria-label="Jana's little universe">
  <Stars/>
  <button className="after-exit" onClick={onClose}>Back to the garden <span>↗</span></button>
  <main className="after-content">
   <section className="after-hero">
    <div className="after-eyebrow">BEYOND THE GARDEN · A WORLD FOR JANA</div>
    <div className="after-orbit"><span className="after-planet">✧</span><i/><b/></div>
    <p className="after-script">and then, there's you</p>
    <h1>Jana's little<br/><em>universe.</em></h1>
    <p className="after-lead">A few memories, a few words, and a whole sky full of little things I wanted you to find.</p>
    <a className="after-down" href="#after-memory">wander a little further <span>↓</span></a>
   </section>
   <section className="after-memory" id="after-memory">
    <div className="after-eyebrow">A VERY IMPORTANT SCIENTIFIC DISCOVERY</div>
    <h2>The <em>phewwwww</em> incident.</h2>
    <div className="after-memory-card">
     <div className="after-soundwave"><span>〰</span><b>p h e w w w w w</b><span>〰</span></div>
     <p>There was that call when you were getting sleepy and let out the tiniest little “phewwwww” sound. I don't think you even realised how funny and adorable that moment was. 😭</p>
     <p>Some people have grand stories. I have a whole treasured memory of one sleepy little sound, and honestly, that's very on-brand for us.</p>
     <span className="after-stamp">A MOMENT I STILL REMEMBER ♡</span>
    </div>
   </section>
   <section className="after-quotes">
    <div className="after-eyebrow">THINGS I WANTED THE STARS TO KEEP</div>
    <h2>Little words, <em>big skies.</em></h2>
    <div className="after-quote-grid">{quotes.map((item,i)=><article className="after-quote" key={i}><div className="after-quote-top"><span className="after-quote-star">{['✦','☄','✧'][i]}</span><small> A LITTLE THOUGHT · 0{i+1}</small></div><p className="after-quote-main">“{item.quote}”</p><div className="after-quote-rule"/><p className="after-quote-note">{item.note}</p></article>)}</div>
   </section>
   <section className="after-scrapbook">
    <div className="after-eyebrow">THE LITTLE MOMENTS I KEEP</div>
    <h2>A scrapbook of <em>Jana.</em></h2>
    <p className="after-section-lead">Ten little spaces for the pictures that make me pause and smile.</p>
    <div className="after-photo-grid">{photos.map(([file,caption],i)=><button className={'after-photo after-photo-'+(i%5)} key={file} onClick={()=>setPhoto({file,caption})}>
     {!photoErrors[file]&&<img src={'/assets/'+file} alt={'Jana memory '+(i+1)} loading="lazy" onError={()=>setPhotoErrors(v=>({...v,[file]:true}))}/>}
     {photoErrors[file]&&<span className="after-photo-placeholder"><i>{['♡','✧','☾','✿','☆'][i%5]}</i><small>memory {String(i+1).padStart(2,'0')}</small></span>}
     <span className="after-photo-caption">{caption}</span>
    </button>)}</div>
    <p className="after-photo-note">The photo frames are ready, but Jana’s original image files still need to be added to the site’s assets folder.</p>
   </section>
   <section className="after-letters">
    <div className="after-eyebrow">OPEN WHENEVER YOU NEED A LITTLE REMINDER</div>
    <h2>Four letters, <em>just for you.</em></h2>
    <p className="after-section-lead">Choose an envelope. The words inside will wait for you.</p>
    <div className="after-letter-grid">{letters.map(letter=><article className={'after-letter '+(opened===letter.id?'is-open':'')} key={letter.id}>
     <button className="after-envelope" onClick={()=>setOpened(opened===letter.id?'':letter.id)} aria-expanded={opened===letter.id}>
      <span className="after-envelope-icon">{letter.icon}</span><b>{letter.title}</b><small>{letter.hint}</small><span className="after-open-label">{opened===letter.id?'CLOSE LETTER':'OPEN LETTER'} {opened===letter.id?'−':'＋'}</span>
     </button>
     {opened===letter.id&&<div className="after-letter-body">{letter.body}</div>}
    </article>)}</div>
   </section>
   <section className="after-dream">
    <div className="after-eyebrow">A POCKET-SIZED PLACE IN THE SKY</div>
    <h2>Jana's pocket-sized <em>dreamland.</em></h2>
    <p className="after-section-lead">A tiny world where the clouds are soft, the flowers glow, and there's always a little light in the window.</p>
    <div className="dream-scene" aria-label="Illustrated pastel dreamland with a cottage, moon, floating islands, bunnies and butterflies">
     <div className="dream-moon">☾</div><div className="dream-planet">✧</div><div className="dream-cloud dream-cloud-a">☁</div><div className="dream-cloud dream-cloud-b">☁</div>
     <div className="dream-island dream-island-a"><span>✿ ✧ ✿</span></div><div className="dream-island dream-island-b"><span>✧ ♡ ✧</span></div>
     <div className="dream-cottage"><div className="dream-roof"/><div className="dream-house"><span className="dream-window">✦</span><span className="dream-door"/></div><div className="dream-smoke">· · ·</div></div>
     <div className="dream-bunny dream-bunny-a">🐇</div><div className="dream-bunny dream-bunny-b">🐰</div><div className="dream-butterfly dream-butterfly-a">🦋</div><div className="dream-butterfly dream-butterfly-b">🦋</div>
     <div className="dream-swing">♡</div><div className="dream-mailbox">✉</div><div className="dream-ground">✿　✧　❀　✦　✿　❀　✧　✿</div><div className="dream-name">J A N A</div>
    </div>
    <div className="after-final-note"><span className="after-final-star">✦</span>
     <p>Janaa, I hope you always find little reasons to smile — in the biggest moments and in the tiny, silly ones too. Keep being curious, keep growing, keep laughing that sweetest laugh of yours. The world is a big place, and I hope it keeps opening beautiful doors for you.</p>
     <strong>And whenever you need a little reminder, come back to this sky. ♡</strong>
     <div className="after-thread">“I hope the thread of your fate is tied to mine.”</div>
    </div>
   </section>
   <footer className="after-footer">A little universe, made with care · for Jana <span>✧ ♡ ✧</span></footer>
  </main>
  {photo&&<div className="after-lightbox" onClick={()=>setPhoto(null)}><button onClick={()=>setPhoto(null)} aria-label="Close photo">×</button><img src={'/assets/'+photo.file} alt="Jana memory" onError={e=>{e.currentTarget.style.display='none'}}/><p>{photo.caption}</p></div>}
 </div>
}
