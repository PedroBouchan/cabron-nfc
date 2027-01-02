const string = (v, max) => typeof v === 'string' ? v.trim().slice(0, max) : '';
export const THEMES = ['midnight', 'ivory', 'ocean'];
export const EMPTY_PROFILE = { name:'', title:'', company:'', bio:'', phone:'', email:'', whatsapp:'', website:'', photo:'', banner:'', logo:'', links:[], theme:'midnight', accent:'#007aff', background:'#101318' };
export function safeUrl(value) {
  const v = string(value, 600); if (!v) return '';
  try { const u = new URL(v); return ['https:', 'http:'].includes(u.protocol) && !u.username && !u.password ? u.href : ''; } catch { return ''; }
}
const jpeg = v => typeof v === 'string' && v.length <= 290000 && /^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]+={0,2}$/.test(v) ? v : '';
const hex = (v, fallback) => /^#[0-9a-f]{6}$/i.test(v) ? v : fallback;
export function cleanProfile(input, tier) {
  const p = input && typeof input === 'object' ? input : {};
  const clean = {...EMPTY_PROFILE};
  for (const [key,max] of Object.entries({name:90,title:100,company:100,bio:500,phone:40,email:180,whatsapp:40})) clean[key] = string(p[key],max);
  if (clean.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean.email)) throw new Error('Invalid email');
  for (const key of ['phone','whatsapp']) if (clean[key] && !/^\+?[0-9 ()-]{5,40}$/.test(clean[key])) throw new Error('Invalid phone number');
  clean.website = safeUrl(p.website);
  clean.photo = jpeg(p.photo);
  clean.links = (Array.isArray(p.links)?p.links:[]).slice(0,20).map(l=>({label:string(l?.label,60),url:safeUrl(l?.url)})).filter(l=>l.label && l.url);
  clean.theme = THEMES.includes(p.theme) ? p.theme : 'midnight';
  if (tier === 'exclusive') { clean.accent=hex(p.accent,clean.accent);clean.background=hex(p.background,clean.background);clean.banner=jpeg(p.banner);clean.logo=jpeg(p.logo); }
  return clean;
}
export function vCard(profile) {
  const p=profile; const esc=v=>String(v||'').replace(/\\/g,'\\\\').replace(/\r\n|\r|\n/g,'\\n').replace(/;/g,'\\;').replace(/,/g,'\\,');
  const lines=['BEGIN:VCARD','VERSION:3.0','FN:'+esc(p.name),'N:'+esc(p.name)+';;;;'];
  for(const [key,tag] of [['company','ORG'],['title','TITLE'],['phone','TEL;TYPE=CELL'],['email','EMAIL;TYPE=INTERNET'],['website','URL']]) if(p[key]) lines.push(tag+':'+esc(p[key]));
  const urls=[...(p.links||[])]; if(p.whatsapp) urls.push({label:'WhatsApp',url:'https://wa.me/'+p.whatsapp.replace(/\D/g,'')});
  urls.forEach((l,i)=>{lines.push(`item${i+1}.URL:${esc(l.url)}`,`item${i+1}.X-ABLabel:${esc(l.label)}`);});
  const note=[p.bio,...urls.map(l=>l.label+': '+l.url)].filter(Boolean).join('\n'); if(note)lines.push('NOTE:'+esc(note));
  if(jpeg(p.photo))lines.push('PHOTO;ENCODING=b;TYPE=JPEG:'+p.photo.split(',')[1]);
  lines.push('END:VCARD');
  // Fold by UTF-8 byte count, without splitting multibyte characters.
  const encoder=new TextEncoder(); return lines.map(line=>{let out='',count=0;for(const c of line){const n=encoder.encode(c).length;if(count+n>75){out+='\r\n ';count=1;}out+=c;count+=n;}return out;}).join('\r\n')+'\r\n';
}
