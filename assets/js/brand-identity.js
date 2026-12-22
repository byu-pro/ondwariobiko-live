(()=>{const w={"pelican-social":{title:"Pelican Social",board:"pelicansociallogo_system.png",fallback:"brand-identity/pelicansociallogo_system.png",fonts:["DM Sans","Nunito Sans"],dark:"#0C677A",accent:"#E26853",colors:[["Pelican Deep Teal","#0C677A"],["Caribbean Current","#38B0B5"],["Island Sand","#EEC18D"],["Sunset Coral","#E26853"],["Guava Coral","#EF806A"],["Sea Glass","#8CCECC"]],sketches:[{src:"brand-identity/pelicansocial_sketch.webp",alt:"Pelican Social black-and-color logo sketch studies"}]},"ikon-trailers":{title:"Ikon Trailers",board:"Ikontrailers_logosystem.png",fallback:"ikontrailerscasestudy_thumbnail.png",fonts:["Montserrat","Outfit"],dark:"#000000",accent:"#ED1C24",colors:[["Trailer Black","#000000"],["Ikon Red","#ED1C24"],["Steel Gray","#999999"],["Aluminum","#D2D2D2"],["White Smoke","#F8F8F8"]],sketches:[{src:"brand-identity/ikontrailers_sketch.webp",alt:"Ikon Trailers logo sketch studies"}]},"iron-acre-land-co":{title:"Iron Acre Land Co",board:"ironacre_brand.png",fallback:"ironacre_logo.png",fonts:["Montserrat","Barlow Condensed"],dark:"#1A1F21",accent:"#76805D",colors:[["Iron Slate","#1A1F21"],["Sage Ridge","#76805D"],["Harvest Oak","#A28557"],["Granite","#999999"],["Weathered Steel","#D2D2D2"],["Trail White","#F8F8F8"]],sketches:[{src:"brand-identity/ironacre_sketch.webp?v=2",alt:"Iron Acre Land Co logo sketch studies"}]},"green-essential":{title:"Green Essentials",board:"greenessential_brand.png",fallback:"greenessential_logo.webp",fonts:["Manrope","Lora"],dark:"#193B28",accent:"#457342",colors:[["Turf Green","#193B28"],["Grass Blade","#457342"],["Mosquito Navy","#1D324A"],["Logo Mist","#E6E5E5"],["Pure White","#FFFFFF"]],sketches:[{src:"brand-identity/greenessential_sketch.webp?v=2",alt:"Green Essentials logo sketch studies"}]},"aquapet-kenya":{title:"Aquapet Kenya",board:"aquapet_brand.png",fallback:"aquapetcasestudy_thumbnail.png",fonts:["Fredoka","Nunito"],dark:"#3B3B3B",accent:"#EF852C",colors:[["Aquapet Orange","#EF852C"],["Paw Charcoal","#3B3B3B"],["Ink Black","#000000"],["Soft Silver","#CCCCCC"],["Warm Gray","#808080"],["Pure White","#FFFFFF"]],sketches:[{src:"brand-identity/aquapet_sketch.webp?v=2",alt:"Aquapet logo sketch studies"}]},"friends-of-unionville":{title:"Friends of Unionville",board:"friendsofunionville_brand.png",fallback:"friendsofunioncasestudy_thumbnail.png",fonts:["DM Serif Display","Manrope"],dark:"#123C38",accent:"#F0A841",colors:[["Union Teal","#123C38"],["Township Terracotta","#A45138"],["Harvest Gold","#F0A841"],["Heritage Brown","#653C2B"],["Canopy Sage","#748767"],["Leaf Gold","#AF8D42"]],sketches:[{src:"brand-identity/friendofunionville_sketch.webp",alt:"Friends of Unionville logo sketch studies"}]},"oceanline-freight-forwarders":{title:"Oceanline Freight Forwarders",board:"oceanline_brand.png",fallback:"oceanlinecasestudy_thumbnail.png",fonts:["Sora","Inter"],dark:"#192B49",accent:"#E10B17",colors:[["Harbor Navy","#192B49"],["Flight Red","#E10B17"],["Coastal Blue","#96C1DD"],["Signal Crimson","#C11420"],["Sail White","#FFFFFF"]],sketches:[{src:"brand-identity/oceanline_sketch.webp",alt:"Oceanline logo sketch studies"}]}},u=location.pathname.replace(/\/+$/,"").split("/").pop().replace(/\.html$/i,""),s=w[u];if(!s)return;const k=s.fonts.map(i=>{const n=i.replaceAll(" ","+");return i==="DM Serif Display"?`family=${n}`:`family=${n}:wght@400;500;600;700`}).join("&"),y=document.createElement("link");y.rel="stylesheet",y.href=`https://fonts.googleapis.com/css2?${k}&display=swap`,document.head.appendChild(y);const t=i=>String(i).replace(/[&<>\"]/g,n=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[n]),[a,e]=s.fonts,C=(s.sketches||[]).map(i=>`<figure class="ob-brand-sketch"><img src="/assets/img/${t(i.src)}" alt="${t(i.alt)}" loading="lazy" decoding="async"></figure>`).join(""),v=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 780" role="img" aria-label="${t(s.title)} color palette">
    <rect width="1200" height="780" rx="24" fill="#F5F2EA"/>
    <text x="58" y="76" fill="#181818" font-family="'${t(e)}', sans-serif" font-size="18" font-weight="700" letter-spacing="3">COLOR PALETTE</text>
    <text x="1140" y="76" fill="#77736B" text-anchor="end" font-family="'${t(e)}', sans-serif" font-size="14" letter-spacing="1.3">OFFICIAL BRAND GUIDE</text>
    <rect x="58" y="105" width="1084" height="3" rx="2" fill="${s.accent}"/>
    ${s.colors.map(([i,n],r)=>{const g=1084/s.colors.length,f=58+r*g,E=g-14,l=["#FFFFFF","#FEFEFE","#F5F2EA","#F0F1EF","#E6E6E6","#E6E0D5","#E5E6E6","#BEBFC0","#99A1AC","#939393"].includes(n.toUpperCase());return`<rect x="${f}" y="145" width="${E}" height="450" rx="17" fill="${n}" ${l?'stroke="#D7D2C6" stroke-width="2"':""}/><text x="${f+16}" y="182" fill="${l?"#35342F":"#FFFFFF"}" font-family="'${t(e)}', sans-serif" font-size="14" font-weight="600" letter-spacing="1.5">0${r+1}</text><text x="${f+2}" y="658" fill="#25241F" font-family="'${t(e)}', sans-serif" font-size="17" font-weight="600">${t(i)}</text><text x="${f+2}" y="687" fill="#706D65" font-family="'${t(e)}', sans-serif" font-size="15">${n.toUpperCase()}</text>`}).join("")}
    <text x="58" y="742" fill="#8A867D" font-family="'${t(e)}', sans-serif" font-size="13" letter-spacing=".6">PRIMARY AND SECONDARY COLORS \xB7 HEX VALUES</text>
  </svg>`,p=122+Math.ceil(s.colors.length/2)*220,D=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 ${p}" role="img" aria-label="${t(s.title)} color palette">
    <rect width="360" height="${p}" rx="22" fill="#F5F2EA"/>
    <text x="20" y="43" fill="#181818" font-family="'${t(e)}', sans-serif" font-size="17" font-weight="700" letter-spacing="1.2">COLOR PALETTE</text>
    <text x="340" y="43" fill="#77736B" text-anchor="end" font-family="'${t(e)}', sans-serif" font-size="14">${s.colors.length} COLORS</text>
    <rect x="20" y="61" width="320" height="3" rx="2" fill="${s.accent}"/>
    ${s.colors.map(([i,n],r)=>{const g=Math.floor(r/2),f=r%2,l=s.colors.length%2===1&&g===Math.floor(s.colors.length/2)?104:20+f*168,x=82+g*220,A=["#FFFFFF","#FEFEFE","#F5F2EA","#F0F1EF","#E6E6E6","#E6E0D5","#E5E6E6","#BEBFC0","#99A1AC","#939393"].includes(n.toUpperCase());return`<rect x="${l}" y="${x}" width="152" height="132" rx="14" fill="${n}" ${A?'stroke="#D7D2C6" stroke-width="2"':""}/><text x="${l+12}" y="${x+24}" fill="${A?"#35342F":"#FFFFFF"}" font-family="'${t(e)}', sans-serif" font-size="14" font-weight="700">0${r+1}</text><text x="${l}" y="${x+155}" fill="#25241F" font-family="'${t(e)}', sans-serif" font-size="16" font-weight="700">${t(i)}</text><text x="${l}" y="${x+178}" fill="#706D65" font-family="'${t(e)}', sans-serif" font-size="15">${n.toUpperCase()}</text>`}).join("")}
  </svg>`,z=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 640" role="img" aria-label="${t(s.title)} Google Fonts typography pairing">
    <rect width="1600" height="640" rx="24" fill="${s.dark}"/>
    <rect width="12" height="640" rx="6" fill="${s.accent}"/>
    <text x="66" y="72" fill="${s.accent}" font-family="'${t(e)}', sans-serif" font-size="16" font-weight="700" letter-spacing="3">TYPOGRAPHY \xB7 GOOGLE FONTS</text>
    <text x="66" y="386" fill="#F5F2EA" font-family="'${t(a)}', sans-serif" font-size="250" font-weight="600" letter-spacing="-12">Aa</text>
    <text x="80" y="465" fill="${s.accent}" font-family="'${t(e)}', sans-serif" font-size="14" font-weight="700" letter-spacing="2">HEADLINE</text>
    <text x="80" y="510" fill="#F5F2EA" font-family="'${t(a)}', sans-serif" font-size="34" font-weight="600">${t(a)}</text>
    <text x="80" y="555" fill="#C5C4BE" font-family="'${t(a)}', sans-serif" font-size="19">ABCDEFGHIJKLMNOPQRSTUVWXYZ</text>
    <line x1="795" y1="120" x2="795" y2="560" stroke="#FFFFFF" stroke-opacity=".2" stroke-width="2"/>
    <text x="870" y="350" fill="#F5F2EA" font-family="'${t(e)}', sans-serif" font-size="174" font-weight="500" letter-spacing="-8">Aa</text>
    <text x="885" y="465" fill="${s.accent}" font-family="'${t(e)}', sans-serif" font-size="14" font-weight="700" letter-spacing="2">PARAGRAPH</text>
    <text x="885" y="510" fill="#F5F2EA" font-family="'${t(e)}', sans-serif" font-size="34" font-weight="600">${t(e)}</text>
    <text x="885" y="555" fill="#C5C4BE" font-family="'${t(e)}', sans-serif" font-size="19">abcdefghijklmnopqrstuvwxyz 0123456789</text>
    <text x="1534" y="72" fill="#C5C4BE" text-anchor="end" font-family="'${t(e)}', sans-serif" font-size="13" letter-spacing="1.5">${t(s.title.toUpperCase())}</text>
  </svg>`,S=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 760" role="img" aria-label="${t(s.title)} Google Fonts typography pairing">
    <rect width="360" height="760" rx="22" fill="${s.dark}"/>
    <rect width="6" height="760" rx="3" fill="${s.accent}"/>
    <text x="22" y="39" fill="${s.accent}" font-family="'${t(e)}', sans-serif" font-size="16" font-weight="700" letter-spacing="1.5">TYPOGRAPHY \xB7 GOOGLE FONTS</text>
    <text x="22" y="78" fill="#C5C4BE" font-family="'${t(e)}', sans-serif" font-size="14" font-weight="700" letter-spacing="1.3">HEADLINE</text>
    <text x="22" y="169" fill="#F5F2EA" font-family="'${t(a)}', sans-serif" font-size="86" font-weight="600" letter-spacing="-4">Aa</text>
    <text x="135" y="125" fill="#F5F2EA" font-family="'${t(a)}', sans-serif" font-size="23" font-weight="700">${t(a)}</text>
    <text x="135" y="153" fill="#D7D6D0" font-family="'${t(a)}', sans-serif" font-size="13">ABCDEFGHIJKLMNOPQRSTUVWXYZ</text>
    <text x="135" y="174" fill="#D7D6D0" font-family="'${t(a)}', sans-serif" font-size="13">abcdefghijklmnopqrstuvwxyz</text>
    <line x1="22" y1="207" x2="338" y2="207" stroke="#FFFFFF" stroke-opacity=".22"/>
    <text x="22" y="245" fill="${s.accent}" font-family="'${t(e)}', sans-serif" font-size="14" font-weight="700" letter-spacing="1.3">PARAGRAPH</text>
    <text x="22" y="334" fill="#F5F2EA" font-family="'${t(e)}', sans-serif" font-size="82" font-weight="500" letter-spacing="-4">Aa</text>
    <text x="135" y="286" fill="#F5F2EA" font-family="'${t(e)}', sans-serif" font-size="23" font-weight="700">${t(e)}</text>
    <text x="135" y="314" fill="#D7D6D0" font-family="'${t(e)}', sans-serif" font-size="13">ABCDEFGHIJKLMNOPQRSTUVWXYZ</text>
    <text x="135" y="335" fill="#D7D6D0" font-family="'${t(e)}', sans-serif" font-size="13">abcdefghijklmnopqrstuvwxyz</text>
    <text x="135" y="356" fill="#D7D6D0" font-family="'${t(e)}', sans-serif" font-size="13">0123456789</text>
    <line x1="22" y1="386" x2="338" y2="386" stroke="#FFFFFF" stroke-opacity=".22"/>
    <text x="22" y="421" fill="#AAA9A4" font-family="'${t(e)}', sans-serif" font-size="14">REGULAR</text>
    <text x="22" y="447" fill="#F5F2EA" font-family="'${t(e)}', sans-serif" font-size="16">Semiotics aesthetic freegan pour-over</text>
    <text x="22" y="468" fill="#F5F2EA" font-family="'${t(e)}', sans-serif" font-size="16">jianbing. Artisan blog retro neutra.</text>
    <text x="22" y="510" fill="#AAA9A4" font-family="'${t(e)}', sans-serif" font-size="14">ITALIC</text>
    <text x="22" y="536" fill="#F5F2EA" font-family="'${t(e)}', sans-serif" font-style="italic" font-size="16">Semiotics aesthetic freegan pour-over</text>
    <text x="22" y="578" fill="#AAA9A4" font-family="'${t(e)}', sans-serif" font-size="14">BOLD</text>
    <text x="22" y="604" fill="#F5F2EA" font-family="'${t(e)}', sans-serif" font-weight="700" font-size="16">Semiotics aesthetic freegan pour-over</text>
    <text x="22" y="727" fill="#C5C4BE" font-family="'${t(e)}', sans-serif" font-size="14" letter-spacing="1">${t(s.title.toUpperCase())}</text>
  </svg>`,m=i=>{const n=document.createElement("template");return n.innerHTML=i.trim(),n.content.firstElementChild},$=document.querySelector(".tt-gallery"),h=$&&$.closest(".tt-section");if(!h)return;const o=document.createElement("section");o.className="ob-brand-system tt-section",o.setAttribute("aria-label",`${s.title} brand identity boards`),o.innerHTML=`
    <div class="tt-wrap ob-brand-system-inner">
      <header class="ob-brand-system-heading">
        <div><p class="ob-brand-eyebrow">BRAND IDENTITY / 01</p><h2>Logo &amp; visual system</h2></div>
      </header>
      <div class="ob-brand-feature-grid">
        <figure class="ob-logo-sheet-slot">
          <img src="/assets/img/brand-identity/${t(s.board)}" data-fallback-src="/assets/img/${t(s.fallback)}" alt="${t(s.title)} logo system">
        </figure>
        <figure class="ob-brand-spec-card ob-brand-palette-card"><div class="ob-brand-svg"></div></figure>
      </div>
      <figure class="ob-brand-spec-card ob-brand-type-card"><div class="ob-brand-svg"></div></figure>
      ${C}
    </div>`;const b=o.querySelectorAll(".ob-brand-svg"),d=o.querySelector(".ob-logo-sheet-slot img");d.addEventListener("error",()=>{const i=d.dataset.fallbackSrc;i&&d.src!==new URL(i,location.href).href&&(d.src=i)},{once:!0});const c=window.matchMedia("(max-width: 700px)"),F=()=>{b[0].replaceChildren(m(c.matches?D:v)),b[1].replaceChildren(m(c.matches?S:z))};F(),c.addEventListener?c.addEventListener("change",F):c.addListener(F),h.parentNode.insertBefore(o,h)})();
