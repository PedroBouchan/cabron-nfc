import { safeUrl } from '../../server/profile.js';
import { THEMES } from "./themes.js";
const contrast=hex=>{const n=parseInt(hex.slice(1),16);const [r,g,b]=[n>>16,(n>>8)&255,n&255].map(c=>{const v=c/255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;});return .2126*r+.7152*g+.0722*b>.179?'#111111':'#ffffff';};
export default function Profile({profile:p,tier='standard',es=true,id,preview=false}){
 const theme=THEMES[p.theme]||THEMES.midnight,exclusive=tier==='exclusive';const bg=exclusive?p.background||theme.background:theme.background,accent=exclusive?p.accent||theme.accent:theme.accent,fg=exclusive?contrast(bg):theme.foreground;const panel=exclusive?(fg==='#111111'?'rgba(255,255,255,.6)':'rgba(255,255,255,.09)'):theme.panel;
 const actions=[p.phone&&{label:es?'Llamar':'Call',url:'tel:'+p.phone.replace(/[^+\d]/g,'')},p.email&&{label:es?'Correo':'Email',url:'mailto:'+p.email},p.whatsapp&&{label:'WhatsApp',url:'https://wa.me/'+p.whatsapp.replace(/\D/g,'')}].filter(Boolean);
 const links=[p.website&&{label:es?'Sitio web':'Website',url:p.website},...(p.links||[])].filter(l=>l&&l.label&&safeUrl(l.url));
 return <article className="digital-profile" style={{'--card-bg':bg,'--card-fg':fg,'--card-accent':accent,'--card-on-accent':contrast(accent),'--card-panel':panel}}>
  <div className="digital-cover" style={exclusive&&p.banner?{backgroundImage:`url(${p.banner})`}:undefined}>{exclusive&&p.logo&&<img className="digital-logo" src={p.logo} alt={p.company||'Logo'}/>}</div>
  <div className="digital-body"><div className="digital-avatar">{p.photo?<img src={p.photo} alt=""/>:<span>{(p.name||'CN').split(/\s+/).slice(0,2).map(x=>x[0]?.toUpperCase()).join('')}</span>}</div>
   <h1>{p.name||(es?'Tu nombre':'Your name')}</h1>{p.title&&<p className="digital-title">{p.title}</p>}{p.company&&<p className="digital-company">{p.company}</p>}{p.bio&&<p className="digital-bio">{p.bio}</p>}
   {preview?<div className="digital-save">{es?'Guardar contacto':'Save contact'} ↓</div>:<a href={'/api/cards?id='+id+'&format=vcf'} className="digital-save">{es?'Guardar contacto':'Save contact'} ↓</a>}
   {actions.length>0&&<div className="digital-actions">{actions.map(l=>preview?<span key={l.label}>{l.label}</span>:<a key={l.label} href={l.url}>{l.label}</a>)}</div>}
   <div className="digital-links">{links.map((l,i)=>preview?<span key={i}>{l.label}<b>↗</b></span>:<a key={i} href={safeUrl(l.url)} target="_blank" rel="noopener noreferrer">{l.label}<b>↗</b></a>)}</div>
   {!exclusive&&<a href="/" className="digital-brand">CABRÓN <span>NFC</span></a>}
  </div>
 </article>;
}
