import Stripe from 'stripe';
export const SHIPPING={standard:{name:'Standard shipping',cents:499},express:{name:'Express shipping',cents:999}};
export const STANDARD_PRICE=3999;
export const uuid=v=>typeof v==='string'&&/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(v);
export function fail(status,message){throw Object.assign(new Error(message),{status});}
export function settings(){const {SUPABASE_URL:url,SUPABASE_ANON_KEY:anon,SUPABASE_SERVICE_ROLE_KEY:service,CABRON_SITE_URL:site,STRIPE_SECRET_KEY:stripe}=process.env;if(!url||!anon||!service||!stripe)fail(503,'Service not configured');return {url:url.replace(/\/$/,''),anon,service,site:(site||'https://cabron-nfc.vercel.app').replace(/\/$/,''),stripe};}
export async function sup(path,{method='GET',body,token,auth=false,prefer}={}){
 const cfg=settings();const key=auth?cfg.anon:cfg.service;
 const result=await fetch(cfg.url+path,{method,headers:{apikey:key,Authorization:'Bearer '+(token||key),'Content-Type':'application/json',...(prefer?{Prefer:prefer}:{})},...(body?{body:JSON.stringify(body)}:{})});
 const data=await result.json().catch(()=>null);if(!result.ok){if(auth)fail(result.status===429?429:result.status>=500?503:401,'Authentication failed');if(result.status===409)fail(409,'Request already exists');fail(502,'Database request failed');}return data;
}
export const db=(table,query='',options={})=>sup('/rest/v1/'+table+(query?'?'+query:''),options);
export const eq=(key,value)=>key+'=eq.'+encodeURIComponent(value);
export const stripeClient=()=>new Stripe(settings().stripe);
export function cookie(req,name){return (req.headers.cookie||'').split(';').map(s=>s.trim()).find(s=>s.startsWith(name+'='))?.slice(name.length+1)||'';}
export async function user(req){const token=cookie(req,'cabron_session');if(!token)fail(401,'Sign in required');const u=await sup('/auth/v1/user',{auth:true,token});if(!u?.id||!u.email_confirmed_at||!u.email)fail(401,'Verified email required');return u;}
export function admin(u){return !!process.env.CABRON_ADMIN_EMAIL&&u.email.toLowerCase()===process.env.CABRON_ADMIN_EMAIL.trim().toLowerCase();}
export function setSession(res,token='',expires=0){res.setHeader('Set-Cookie',`cabron_session=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${Math.max(0,Math.min(Number(expires)||0,86400))}`);}
export function requireOrigin(req){if(req.headers.origin!==settings().site)fail(403,'Invalid origin');}
export function respondError(res,error){if(!error.status)console.error('CABRON NFC request failed',error?.type||error?.name||'error');return res.status(error.status||500).json({error:error.status?error.message:'Request failed'});}
export async function provision(session){
 const m=session.metadata||{}; if(session.mode!=='payment'||session.payment_status!=='paid'||m.product!=='cabron-nfc-v1'||!uuid(m.owner_id)||!['standard','exclusive'].includes(m.tier))return null;
 const price=Number(m.price_cents),shipping=Object.hasOwn(SHIPPING,m.shipping)?SHIPPING[m.shipping]:null;
 if(!shipping||!Number.isInteger(price)||price<100||price>1000000||session.currency!=='usd'||session.amount_subtotal!==price+shipping.cents||!session.customer_email||(m.tier==='standard'&&(price!==STANDARD_PRICE||m.quote_id))||(m.tier==='exclusive'&&!uuid(m.quote_id)))fail(400,'Invalid paid session');
 const row={owner_id:m.owner_id,email:session.customer_email,stripe_session_id:session.id,quote_id:m.quote_id||null,tier:m.tier,amount_cents:session.amount_total};
 await db('nfc_cards','on_conflict=stripe_session_id',{method:'POST',body:row,prefer:'resolution=ignore-duplicates,return=minimal'});
 if(m.quote_id) await db('nfc_quotes',eq('id',m.quote_id)+'&'+eq('owner_id',m.owner_id),{method:'PATCH',body:{status:'paid'},prefer:'return=minimal'});
 const cards=await db('nfc_cards',eq('stripe_session_id',session.id)+'&select=id,tier,published');return cards[0]||null;
}
