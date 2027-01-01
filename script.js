const $=s=>document.querySelector(s),root=document.documentElement,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
try{const t=localStorage.getItem('tema');if(t)root.dataset.theme=t}catch(e){}
let ganti=false;
$('#theme').onclick=e=>{
 if(ganti)return;
 const dark=root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches,next=dark?'light':'dark';
 const set=()=>{root.dataset.theme=next;try{localStorage.setItem('tema',next)}catch(e){}};
 if(calm||!document.body.animate)return set();
 ganti=true;
 const r=e.currentTarget.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2,R=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))+4;
 // salinan halaman bertemaa baru, dibuka lewat lingkaran, jadi isinya tidak pernah tertutup
 const v=document.createElement('div'),hal=document.createElement('div');v.className='salin';v.dataset.theme=next;v.setAttribute('aria-hidden','true');v.inert=true;
 hal.style.cssText=`position:absolute;left:0;top:${-scrollY}px;width:${root.clientWidth}px`;
 const tetap=[];for(const el of document.body.children){if(el.tagName==='SCRIPT')continue;const c=el.cloneNode(true);if(getComputedStyle(el).position==='fixed')tetap.push(c);else hal.append(c)}
 v.append(hal,...tetap);
 const asli=$('.run'),tiru=v.querySelector('.run');
 v.style.clipPath=`circle(0px at ${x}px ${y}px)`;document.body.append(v);
 // salinan tetap hidup: nama berjalan disamakan waktunya, kursor ditiru tiap bingkai
 v.getAnimations({subtree:true}).forEach(a=>{if(a.effect.target!==tiru)a.finish()});
 if(asli&&tiru){const a=asli.getAnimations()[0],t=tiru.getAnimations()[0];if(a&&t)t.startTime=a.startTime}
 const lay=$('body>.lay'),salinLay=v.querySelector('.lay');
 const ikut=()=>{if(!v.isConnected)return;if(lay&&salinLay){salinLay.className=lay.className;salinLay.innerHTML=lay.innerHTML}requestAnimationFrame(ikut)};ikut();
 requestAnimationFrame(()=>requestAnimationFrame(()=>{v.animate({clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${R}px at ${x}px ${y}px)`]},{duration:600,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'}).onfinish=()=>{set();requestAnimationFrame(()=>{v.remove();ganti=false})};}));
};
const links=[...document.querySelectorAll('.links a')];
addEventListener('scroll',()=>{let cur='';document.querySelectorAll('section').forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.4)cur='#'+s.id});links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')===cur))},{passive:true});
$('#openChat').onclick=()=>{$('#chat').className='open';$('#msg').focus()};
$('#min').onclick=()=>$('#chat').classList.toggle('min');
$('#close').onclick=()=>$('#chat').className='';
$('#msg').oninput=e=>$('#send').href='mailto:igedewahyuananta@gmail.com?subject=Halo%20Wahyu&body='+encodeURIComponent(e.target.value);

const W=[['SCIENTECHN','Satu materi inti diolah menjadi tiga bentuk di tiga akun. Berjalan rutin 20 minggu dengan sekitar 90 konten.'],['Proyek mandiri','Sedang disiapkan.'],['Film tugas akhir','Saya sebagai produser. Cuplikan segera hadir.']],C=[...document.querySelectorAll('.card')];let n=0;
// tautan tiap karya: tambahkan sebagai isian ketiga di daftar W
$('#wd').innerHTML=W.map(w=>'<span>'+w[1]+'</span>').join('');
function show(i){n=(i+3)%3;C.forEach((c,k)=>{let d=(k-n+3)%3;if(d>1)d-=3;c.style.transform=`translateX(${d*48}%) scale(${d?.78:1}) rotateY(${-d*18}deg)`;c.style.zIndex=d?1:2;c.style.opacity=d?.55:1});$('#wt').textContent=W[n][0];[...$('#wd').children].forEach((c,k)=>c.classList.toggle('aktif',k===n));const l=$('#wl');l.style.visibility=W[n][2]?'visible':'hidden';if(W[n][2])l.href=W[n][2]}
C.forEach((c,k)=>c.onclick=()=>show(k));document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>show(n+ +b.dataset.go));show(0);
{const fl=$('#flow');let x0=null,y0,dx=0,v=0,lx,lt,geser=false;
 const gambar=p=>C.forEach((c,k)=>{const d=((k-p+4.5)%3)-1.5,a=Math.min(Math.abs(d),1);c.style.transform=`translateX(${d*48}%) scale(${1-.22*a}) rotateY(${-d*18}deg)`;c.style.zIndex=Math.abs(d)<.5?2:1;c.style.opacity=(1-.45*a)*Math.max(0,1-Math.max(0,Math.abs(d)-1)*2)});
 fl.addEventListener('pointerdown',e=>{x0=e.clientX;y0=e.clientY;dx=v=0;lx=x0;lt=e.timeStamp;geser=false});
 fl.addEventListener('pointermove',e=>{if(x0===null)return;const m=e.clientX-x0;if(!geser){if(Math.abs(m)<8||Math.abs(m)<Math.abs(e.clientY-y0))return;geser=true;fl.setPointerCapture(e.pointerId);fl.classList.add('tarik')}
  v=(e.clientX-lx)/Math.max(1,e.timeStamp-lt);lx=e.clientX;lt=e.timeStamp;dx=m;gambar(n-Math.max(-1,Math.min(1,dx/(fl.clientWidth*.55))))});
 const lepas=()=>{if(x0===null)return;x0=null;if(!geser)return;fl.classList.remove('tarik');show(n+(dx<-60||v<-.4?1:dx>60||v>.4?-1:0))};
 fl.addEventListener('pointerup',lepas);fl.addEventListener('pointercancel',lepas);
 fl.addEventListener('click',e=>{if(geser){e.stopPropagation();e.preventDefault();geser=false}},true);}
const S=['Kreatif','Teliti','Mau belajar'];let s=0;$('#trait').onclick=e=>e.currentTarget.querySelector('b').textContent=S[++s%3];



const nav=$('nav'),reveal=()=>nav.classList.toggle('hide',scrollY<innerHeight*.7);addEventListener('scroll',reveal,{passive:true});reveal();
const EN={"Kreatif":"Creative","Suka mencari cara lain untuk menyampaikan ide.":"I like finding new ways to get an idea across.","Teliti":"Careful","Cek ulang detail sebelum karya dikirim.":"I double-check details before sending work out.","Mau belajar":"Eager to learn","Mencoba hal baru sampai paham.":"I try new things until I understand them.","Ketuk atau lempar kartunya":"Tap or flick the card","Saat ini":"Currently","Membuat":"Building","Web CV dan proyek latihan":"CV site and practice projects","Menjelajah":"Exploring","Google Cloud lewat skill badge":"Google Cloud through skill badges","Mendalami":"Learning","Desain, data, dan presentasi":"Design, data and presentations","Poster dan infografis: atur judul, gambar, dan urutan baca.":"Posters and infographics: headline, imagery and reading order.","Identitas visual: logo, warna, huruf, dan contoh penerapan.":"Visual identity: logo, colour, type and mockups.","Video pendek: potong klip, beri teks dan musik.":"Short video: cuts, captions and music.","Dokumen: proposal dan laporan dengan daftar isi rapi.":"Documents: proposals and reports with a clean table of contents.","Data: tabel, rumus, dan grafik yang mudah dibaca.":"Data: tables, formulas and readable charts.","Presentasi dan web: susun slide, simpan berkas di GitHub.":"Slides and web: build decks, keep files on GitHub.","Menyusun poster, identitas visual, dan video pendek supaya pesannya cepat tertangkap.":"Posters, visual identity and short videos that get the message across quickly.","Merapikan dokumen, data, dan presentasi agar enak dibaca dan mudah dibagikan.":"Tidy documents, data and slides that are easy to read and share.","Belajar mandiri":"Self-taught","3 skill badge Google Cloud":"3 Google Cloud skill badges","Produktivitas dan kolaborasi, komputasi, serta Vision API.":"Productivity and collaboration, compute, and Vision API.","Satu materi inti diolah menjadi tiga bentuk di tiga akun.":"One core topic turned into three formats on three accounts.","Proyek latihan":"Practice projects","Sedang disiapkan: desain, data, presentasi, dan dokumen.":"In progress: design, data, slides and documents.","Produser film tugas akhir, identitas visual, dan poster proyek kelas.":"Final film producer, class visual identity and posters.",'Lihat profil Google Skills ↗':'View Google Skills profile ↗','Tutup':'Close','Pencapaian':'Achievements','Sertifikat & Badge':'Certificates & Badges','Hasil belajar mandiri.':'Self-directed learning.','Lihat bukti ↗':'View proof ↗','Lihat karya ↗':'View work ↗','Karya':'Work','Bisa apa':'Skills','Tentang':'About','Pengalaman':'Experience','Hubungi':'Contact','GULIR KE BAWAH':'SCROLL DOWN','Karya pilihan':'Selected work','Galeri Karya':'Work Gallery','Hal yang saya rancang dan kerjakan.':'Things I have designed and made.','Film tugas akhir':'Final project film','Film tugas akhir(menyusul)':'','Proyek mandiri':'Personal project','(menyusul)':'(coming soon)','Sedang disiapkan.':'In progress.','Saya sebagai produser. Cuplikan segera hadir.':'I was the producer. Clips coming soon.','Satu materi inti diolah menjadi tiga bentuk di tiga akun. Berjalan rutin 20 minggu dengan sekitar 90 konten.':'One core lesson turned into three formats on three accounts. Ran for 20 weeks with about 90 posts.','Kemampuan':'Capabilities','Yang Saya Bisa':'What I Can Do','Merancang, mengedit, sampai menyiapkan hasilnya siap pakai.':'Designing, editing and getting the result ready to use.','Desain & Video':'Design & Video','Identitas visual':'Visual identity','Tipografi':'Typography','Tentang saya':'About me','Ide Gila. Karya Nyata.':'Wild Ideas. Real Work.','JURUSAN':'MAJOR','SEKOLAH':'SCHOOL','KOTA':'CITY','DKV':'Visual Design','Berasal dari dunia humaniora, tetapi gemar menjelajahi dunia saintek. Ide saya pecah jadi beberapa bagian: rencanakan, eksekusi, uji, sampai selesai.':'I come from the humanities but love exploring science and tech. I break ideas into parts: plan, execute, test, until it is done.','Sifat':'Trait','Kreatif':'Creative','Teliti':'Careful','Mau belajar':'Eager to learn','Perjalanan':'Journey','Sekolah':'School','SMKN 3 Singaraja, DKV':'SMKN 3 Singaraja, Visual Design','Produser film tugas akhir':'Producer of the final project film','Identitas visual dan poster proyek kelas':'Visual identity and posters for class projects','Hubungi saya':'Get in touch','Yuk':"Let's",'Kerja':'Work','Bareng':'Together','Punya ide di bidang seni atau teknis?':'Got an art or tech idea?','Kita diskusikan dulu, saya riset, lalu jalankan setelah cocok.':'We talk it through, I research, then we build once it fits.','Kirim pesan →':'Send message →','Kirim pesan':'Send message','Buka di email':'Open in email'};
let en=false;const ID=new WeakMap();
function tr(){const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(/SCRIPT|STYLE/.test(n.parentNode.nodeName))continue;
const t=n.textContent.trim();if(en&&EN[t]){ID.set(n,n.textContent);n.textContent=n.textContent.replace(t,EN[t])}else if(!en&&ID.has(n)){n.textContent=ID.get(n);ID.delete(n)}}
document.querySelectorAll('h2[aria-label]').forEach(e=>e.setAttribute('aria-label',e.textContent.replace('|','')));root.lang=en?'en':'id';$('#msg').placeholder=en?'Tell me your idea…':'Ceritakan idemu…'}
$('#lang').onclick=()=>{en=!en;tr()};
document.addEventListener('click',e=>{if(en&&e.target.closest('[data-go],.card,#trait'))tr()});



if(!calm){const wait=ms=>new Promise(r=>setTimeout(r,ms)),make=(c,html='')=>{const d=document.createElement('div');d.className=c;d.innerHTML=html;return d};
const layer=make('lay'),hud=make('hud','<b></b><b></b><b></b><b></b><b></b><span></span><button aria-label="Matikan animasi rakit">×</button>');document.body.append(layer,hud);
const COL=['#e5484d','#f76b15','#e2a308','#30a46c','#0ea5e9','#8e4ec6'];
const NAMA=['tata letak','huruf','gambar','warna','gerak','Wahyu'];
const cur=COL.map((col,i)=>{const d=make('cr',`<svg viewBox="0 0 16 24"><path fill="${col}" d="M0 0L0 19L5 14L9 23L13 21L9 13L16 13Z"/></svg><u style="background:${col}">${NAMA[i]}</u>`);layer.append(d);d.p=[Math.random()*innerWidth,innerHeight*Math.random()];d.tk=0;return d});
const put=(c,x,y)=>{c.p=[x,y];c.style.transform=`translate(${Math.max(0,Math.min(x,root.clientWidth-18))}px,${y}px)`};
const go=(c,x,y,ms=380,on)=>new Promise(res=>{const id=++c.tk,[x0,y0]=c.p,t0=performance.now(),bend=(Math.random()-.5)*.6,mx=(x0+x)/2-(y-y0)*bend,my=(y0+y)/2+(x-x0)*bend;
 const f=t=>{if(c.tk!==id)return res();const k=Math.max(0,Math.min(1,(t-t0)/ms)),e=1+2.2*(k-1)**3+1.2*(k-1)**2,v=1-e,px=v*v*x0+2*v*e*mx+e*e*x,py=v*v*y0+2*v*e*my+e*e*y;put(c,px,py);on&&on(px,py);k<1?requestAnimationFrame(f):res()};requestAnimationFrame(f)});
const drift=c=>go(c,30+Math.random()*(innerWidth-110),scrollY+90+Math.random()*(innerHeight-150),700+Math.random()*600);cur.forEach(c=>{put(c,...c.p);drift(c)});
const say=(c,t)=>{const u=c.querySelector('u'),n=u.textContent;if(c.busyTalk)return;c.busyTalk=1;u.textContent=t;setTimeout(()=>{u.textContent=n;c.busyTalk=0},900)};
const coret=e=>{const g=document.createRange();g.selectNodeContents(e.firstChild);const r=[...g.getClientRects()].pop();if(!r)return;const b=e.getBoundingClientRect(),w=r.width;
 e.style.position='relative';e.insertAdjacentHTML('beforeend',`<svg class="coret" viewBox="0 0 ${w} 14" preserveAspectRatio="none" height="14" aria-hidden="true"><path pathLength="1" d="M3 8Q${w*.25} 2 ${w*.5} 7T${w-3} 5"/></svg>`)};
const T=[...document.querySelectorAll('.me,.run,.down,.label,h2,.lead,.flow,.info,.icons,.nums .box,.who>img,.who>div>*,#sifat,.mandiri li,.sekolah,.row,#openChat,#kontak p>b,.sert,.profil,.kini li')];
T.forEach(e=>e.classList.add('unbuilt'));
const Q=[],free=[...cur];let done=0,off=false,idle;
const show=e=>{e.classList.remove('unbuilt');if(!/^(H2|P|B)$/.test(e.tagName)&&!e.matches('.run,#trait')){e.classList.add('muncul');e.addEventListener('animationend',()=>e.classList.remove('muncul'),{once:true})}done++;hud.querySelector('span').textContent=done+' / '+T.length+' layer'};
// tempo mengikuti pengunjung: 1 = santai, sampai 4 = ngebut; kembali santai pelan-pelan
let laju=1,py=scrollY,jejakGulir=[];
// dihitung dari jarak gulir 1,2 detik terakhir: satu layar masih santai, lebih dari itu makin cepat
addEventListener('scroll',()=>{const t=performance.now();jejakGulir.push([t,Math.abs(scrollY-py)]);py=scrollY;jejakGulir=jejakGulir.filter(j=>t-j[0]<1200);
 const layar=jejakGulir.reduce((a,j)=>a+j[1],0)/innerHeight;laju=Math.max(laju,Math.min(4,1+Math.max(0,layar-1.15)*1.5))},{passive:true});
setInterval(()=>{laju=1+(laju-1)*.85},200);
const cepat=ms=>wait(ms*.65/laju);
async function build(e,c){
 const r=e.getBoundingClientRect();if(off||!r.width)return show(e);
 const full=e.classList.contains('run'),x=full?12:r.left,w=full?root.clientWidth-24:r.width,y=r.top+scrollY,ht=r.height;
 await go(c,x,y,260/laju);
 const s=make('sel','<i></i><i></i><i></i><i></i><em></em>');s.style.cssText=`left:${x}px;top:${y}px`;layer.append(s);
 const size=(px,py)=>{const a=Math.max(0,px-x),d=Math.max(0,py-y);s.style.width=a+'px';s.style.height=d+'px';s.querySelector('em').textContent=Math.round(a)+' × '+Math.round(d)};
 if(Math.random()<.25){await go(c,x+w*.8,y+ht*1.35+14,170/laju,size);say(c,'eh, kegedean');await cepat(180)}
 await go(c,x+w,y+ht,270/laju,size);
 const n=e.firstChild;
 if(/^(H2|P|B)$/.test(e.tagName)&&e.childNodes.length===1&&n.nodeType===3){const t=n.nodeValue,step=Math.ceil(t.length/22);e.style.minHeight=ht+'px';n.nodeValue='';show(e);
  let salah=e.tagName==='H2'||Math.random()<.2;
  for(let i=step;i<t.length+step;i+=step){n.nodeValue=t.slice(0,i);if(salah&&i>t.length/2){salah=false;n.nodeValue+='xq';await cepat(200);say(c,'typo!');await cepat(160);n.nodeValue=t.slice(0,i)}await cepat(20+Math.random()*30)}
  n.nodeValue=t;e.style.minHeight='';if(e.tagName==='H2')coret(e)}
 else{s.classList.add('fill');await cepat(200);show(e);s.classList.remove('fill')}
 await cepat(140);s.remove();
}
const busy=new Set();
function pump(){clearTimeout(idle);if(Q.length)hud.classList.add('on');
 while(Q.length&&free.length){const c=free.shift();busy.add(c);build(Q.shift(),c).then(()=>{busy.delete(c);free.push(c);drift(c);pump()})}
 if(!Q.length&&!busy.size)idle=setTimeout(()=>{hud.classList.remove('on');layer.classList.add('rest')},1400);else layer.classList.remove('rest')}
const santai=setInterval(()=>{const c=free[Math.floor(Math.random()*free.length)];if(c&&!document.hidden&&!layer.classList.contains('rest'))drift(c)},900);
addEventListener('pointerdown',ev=>{if(off||ev.target.closest('a,button,textarea,.card,.side,nav,#chat'))return;const c=free[free.length-1];if(c)go(c,ev.pageX+4,ev.pageY+4,420).then(()=>say(c,['di sini?','oke, dicatat','hmm, boleh','geser dikit'][Math.random()*4|0]))});
// satu area = satu section: terpicu saat masuk 20% layar, lalu dirakit sampai habis
// terpicu kalau area sudah mengisi kira-kira 65% layar (dihitung sendiri, jalan juga di dalam bingkai)
const tunggu=new Map(),cekArea=()=>tunggu.forEach((fn,area)=>{const r=area.getBoundingClientRect();if(r.top<innerHeight*.35&&r.bottom>innerHeight*.5){tunggu.delete(area);fn(area)}});
const onArea=(area,fn)=>tunggu.set(area,fn);
addEventListener('scroll',cekArea,{passive:true});addEventListener('resize',cekArea);setTimeout(cekArea,0);
document.querySelectorAll('section').forEach(area=>onArea(area,()=>{
 const baru=T.filter(e=>area.contains(e));
 (async()=>{for(const e of baru){const lewat=()=>{const r=e.getBoundingClientRect();return r.bottom<0||r.top>innerHeight*1.2};
   if(off||lewat()){show(e);continue}while(!free.length)await wait(40);
   const c=free.shift();busy.add(c);layer.classList.remove('rest');clearTimeout(idle);build(e,c).then(()=>{busy.delete(c);free.push(c);pump()});
   await wait((e.tagName==='H2'?850:e.matches('.icons,.box,.sert,.flow')?550:380)/laju)}})()}));
hud.querySelector('button').onclick=()=>{off=true;clearInterval(santai);T.forEach(e=>e.classList.remove('unbuilt'));layer.remove();hud.remove()};
}

;

(()=>{const d=document.getElementById('zoom'),q=x=>d.querySelector(x);
document.querySelectorAll('.sert').forEach(c=>{c.tabIndex=0;
 const buka=e=>{e.preventDefault();q('img').src=c.querySelector('img').src;q('img').alt=c.querySelector('b').textContent;q('b').textContent=c.querySelector('b').textContent;q('span').textContent=c.querySelector('span').textContent;const a=q('a');a.hidden=!c.href;if(c.href)a.href=c.href;d.showModal()};
 c.addEventListener('click',buka);c.addEventListener('keydown',e=>{if(e.key==='Enter')buka(e)})});
d.addEventListener('click',e=>{if(e.target===d||e.target.closest('button'))d.close()});})();

;

(()=>{const D={"Word": ["Membuat proposal dan laporan yang rapi.", "Neat proposals and reports."], "Excel": ["Mencatat data, menghitung dengan rumus, dan membuat grafik.", "Recording data, formulas and charts."], "PowerPoint": ["Menyusun slide presentasi yang mudah diikuti.", "Easy-to-follow slide decks."], "Docs": ["Menulis dokumen bersama secara daring.", "Collaborative online documents."], "Sheets": ["Mengolah tabel bersama secara daring.", "Collaborative online spreadsheets."], "Slides": ["Membuat presentasi bersama secara daring.", "Collaborative online presentations."], "Drive": ["Menyimpan, menata, dan membagikan berkas.", "Storing, organising and sharing files."], "Gmail": ["Berkirim email dan lampiran dengan rapi.", "Organised email and attachments."], "CorelDRAW": ["Menggambar vektor untuk logo, poster, dan stiker.", "Vector art for logos, posters and stickers."], "Canva": ["Merancang materi visual dengan cepat.", "Quick visual materials."], "CapCut": ["Memotong dan menyusun video pendek.", "Cutting and arranging short videos."], "Notion": ["Mencatat rencana dan mengatur tugas.", "Planning notes and tasks."], "GitHub": ["Menyimpan versi berkas dan menerbitkan situs.", "Versioning files and publishing sites."], "ibisPaint": ["Menggambar dan mewarnai ilustrasi di HP.", "Drawing and colouring on a phone."], "Meet": ["Mengikuti dan membuat rapat daring.", "Joining and hosting online meetings."]},X={"Word": [["Format judul dan daftar isi otomatis", "Menyisipkan tabel dan gambar", "Menyusun proposal dan laporan"], ["Heading styles and automatic contents", "Tables and images", "Proposals and reports"]], "Excel": [["Rumus dasar seperti SUM, AVERAGE, dan IF", "Mengurutkan dan menyaring data", "Membuat grafik ringkasan"], ["Basic formulas such as SUM, AVERAGE and IF", "Sorting and filtering", "Summary charts"]], "PowerPoint": [["Menata slide dengan satu pesan per halaman", "Menambahkan grafik dan gambar", "Memakai transisi secukupnya"], ["One message per slide", "Charts and images", "Restrained transitions"]], "Docs": [["Mengetik bersama secara daring", "Memberi komentar dan saran", "Mengunduh sebagai PDF atau Word"], ["Real-time co-writing", "Comments and suggestions", "Export to PDF or Word"]], "Sheets": [["Tabel bersama yang tersimpan otomatis", "Rumus dan filter", "Grafik sederhana"], ["Shared, auto-saved tables", "Formulas and filters", "Simple charts"]], "Slides": [["Menyusun presentasi bersama", "Memakai tema yang seragam", "Presentasi langsung dari browser"], ["Collaborative decks", "Consistent themes", "Presenting from the browser"]], "Drive": [["Menata folder", "Mengatur hak akses berkas", "Membagikan lewat tautan"], ["Folder organisation", "File permissions", "Link sharing"]], "Gmail": [["Menulis email dengan subjek yang jelas", "Mengirim lampiran", "Mengelompokkan dengan label"], ["Clear subject lines", "Attachments", "Labels"]], "CorelDRAW": [["Menggambar bentuk vektor", "Mengatur huruf dan tata letak", "Menyiapkan berkas cetak"], ["Vector shapes", "Type and layout", "Print-ready files"]], "Canva": [["Poster dan konten media sosial", "Menyesuaikan templat", "Ekspor PNG atau PDF"], ["Posters and social content", "Adapting templates", "PNG or PDF export"]], "CapCut": [["Memotong dan menggabung klip", "Menambahkan teks dan musik", "Ekspor untuk media sosial"], ["Cutting and joining clips", "Captions and music", "Social media export"]], "Notion": [["Membuat catatan", "Daftar tugas", "Menyusun jadwal proyek"], ["Notes", "Task lists", "Project schedules"]], "GitHub": [["Mengunggah berkas situs", "Menyimpan riwayat perubahan", "Menerbitkan lewat GitHub Pages"], ["Uploading site files", "Change history", "Publishing with GitHub Pages"]], "ibisPaint": [["Sketsa dan garis bersih", "Mewarnai dengan lapisan", "Menyimpan latar transparan untuk stiker"], ["Sketching and line art", "Layered colouring", "Transparent export for stickers"]], "Meet": [["Membuat tautan rapat", "Berbagi layar saat presentasi", "Memakai obrolan selama rapat"], ["Creating meeting links", "Screen sharing", "In-meeting chat"]]},d=document.getElementById('alat'),q=x=>d.querySelector(x);
const F=document.querySelectorAll('#bisa .icons figure');let kini=0;F.forEach(f=>{const n=f.querySelector('figcaption').textContent;if(!D[n])return;f.tabIndex=0;f.setAttribute('aria-label',n);f.title=n;f.setAttribute('role','button');
 const buka=()=>{kini=[...F].indexOf(f);q('.geser span').textContent=(kini+1)+' / '+F.length;q('img').src=f.querySelector('img').src;q('b').textContent=n;const i=document.documentElement.lang==='en'?1:0;q('p').textContent=D[n][i];q('ul').innerHTML=X[n][i].map(t=>'<li>'+t+'</li>').join('');if(!d.open)d.showModal()};
 f.isi=buka.bind(null);f.onclick=buka;f.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();buka()}}});
const pindah=a=>F[(kini+a+F.length)%F.length].isi();
d.onclick=e=>{const g=e.target.closest('[data-a]');if(g)pindah(+g.dataset.a);else if(e.target===d||e.target.closest('.x'))d.close()};
d.onkeydown=e=>{if(e.key==='ArrowLeft')pindah(-1);if(e.key==='ArrowRight')pindah(1)};
let x0=null;d.onpointerdown=e=>x0=e.clientX;d.onpointerup=e=>{if(x0!==null&&Math.abs(e.clientX-x0)>40)pindah(e.clientX<x0?1:-1);x0=null};})();

;

(()=>{const k=document.getElementById('trait');k.addEventListener('click',()=>{k.classList.remove('kocok');k.offsetWidth;k.classList.add('kocok')})})();

;

(()=>{const w=document.getElementById('sifat'),K=[...w.children];let x0=null,y0,dx=0,dy=0,sibuk=false;
const susun=()=>K.forEach((k,i)=>{k.style.zIndex=K.length-i;k.style.transform=`translate(${i*9}px,${i*9}px) rotate(${[-4,3,9][i]}deg)`});
const lempar=a=>{if(sibuk)return;sibuk=true;const k=K[0];k.style.transform=`translate(${a*130}%,${dy-20}px) rotate(${a*22}deg)`;setTimeout(()=>{K.push(K.shift());susun();sibuk=false},240)};
w.onpointerdown=e=>{if(sibuk)return;x0=e.clientX;y0=e.clientY;dx=dy=0;w.setPointerCapture(e.pointerId);w.classList.add('tarik')};
w.onpointermove=e=>{if(x0===null)return;dx=e.clientX-x0;dy=e.clientY-y0;K[0].style.transform=`translate(${dx}px,${dy*.4}px) rotate(${-4+dx/12}deg)`};
w.onpointerup=()=>{if(x0===null)return;x0=null;w.classList.remove('tarik');if(Math.abs(dx)>60||Math.hypot(dx,dy)<8)lempar(dx<0?-1:1);else susun()};
w.onpointercancel=()=>{x0=null;w.classList.remove('tarik');susun()};
w.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();lempar(1)}};susun()})();
