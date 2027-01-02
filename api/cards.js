import { cleanProfile, vCard } from '../server/profile.js';
import { sup,db,eq,uuid,fail,user,admin,setSession,requireOrigin,respondError,stripeClient,provision } from '../server/services.js';
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff');
 try{
  if(req.method==='GET'){
   const {id,format}=req.query||{};if(!uuid(id))fail(404,'Card not found');const [card]=await db('nfc_cards',eq('id',id)+'&published=eq.true&select=id,tier,profile');if(!card)fail(404,'Card not found');const profile=cleanProfile(card.profile,card.tier);
   if(format==='vcf'){res.setHeader('Content-Type','text/vcard; charset=utf-8');res.setHeader('Content-Disposition','attachment; filename="contact.vcf"');return res.status(200).send(vCard(profile));}
   return res.status(200).json({...card,profile});
  }
  if(req.method!=='POST')fail(405,'Method not allowed');requireOrigin(req);const b=req.body||{};
  if(b.action==='otp'){
   const email=typeof b.email==='string'?b.email.trim().toLowerCase():'';if(email.length>180||!/^\S+@\S+\.\S+$/.test(email))fail(400,'Invalid email');await sup('/auth/v1/otp',{auth:true,method:'POST',body:{email,create_user:true}});return res.status(200).json({ok:true});
  }
  if(b.action==='verify'){
   if(typeof b.email!=='string'||!/^[0-9]{6,8}$/.test(b.code))fail(400,'Invalid code');const d=await sup('/auth/v1/verify',{auth:true,method:'POST',body:{email:b.email.trim().toLowerCase(),token:b.code,type:'email'}});if(!d?.access_token)fail(401,'Invalid code');setSession(res,d.access_token,d.expires_in);return res.status(200).json({ok:true});
  }
  if(b.action==='logout'){setSession(res);return res.status(200).json({ok:true});}
  const u=await user(req),owner=eq('owner_id',u.id);const isAdmin=admin(u);
  if(b.action==='list'){
   const [cards,quotes]=await Promise.all([db('nfc_cards',owner+'&order=created_at.desc'),db('nfc_quotes',owner+'&order=created_at.desc')]);return res.status(200).json({email:u.email,admin:isAdmin,cards,quotes});
  }
  if(b.action==='confirm'){
   if(typeof b.sessionId!=='string'||!/^cs_(test|live)_[a-zA-Z0-9]+$/.test(b.sessionId))fail(400,'Invalid checkout session');const session=await stripeClient().checkout.sessions.retrieve(b.sessionId);if(session.metadata?.owner_id!==u.id)fail(403,'Not your order');const card=await provision(session);return res.status(200).json({card});
  }
  if(b.action==='save'){
   if(!uuid(b.id))fail(400,'Invalid card');const [card]=await db('nfc_cards',eq('id',b.id)+'&'+owner+'&select=id,tier');if(!card)fail(404,'Card not found');let profile;try{profile=cleanProfile(b.profile,card.tier);}catch{fail(400,'Invalid profile details');}if(b.published===true&&!profile.name)fail(400,'Name required to publish');
   const [updated]=await db('nfc_cards',eq('id',card.id)+'&'+owner,{method:'PATCH',body:{profile,published:b.published===true},prefer:'return=representation'});return res.status(200).json({card:updated});
  }
  if(b.action==='quote'){
   const details=typeof b.details==='string'?b.details.trim().slice(0,2000):'';if(details.length<10)fail(400,'Describe your design');const pending=await db('nfc_quotes',owner+'&status=neq.paid&select=id&limit=1');if(pending.length)fail(409,'You already have an open quote');const [quote]=await db('nfc_quotes','',{method:'POST',body:{owner_id:u.id,email:u.email,details},prefer:'return=representation'});return res.status(200).json({quote});
  }
  if(!isAdmin)fail(403,'Access denied');
  if(b.action==='admin-list'){
   const [cards,quotes]=await Promise.all([db('nfc_cards','select=id,tier,email,stripe_session_id,fulfillment,published,amount_cents,created_at&order=created_at.desc'),db('nfc_quotes','order=created_at.desc')]);return res.status(200).json({cards,quotes});
  }
  if(b.action==='quote-price'){
   if(!uuid(b.id)||!Number.isInteger(b.cents)||b.cents<100||b.cents>1000000)fail(400,'Invalid price');const updated=await db('nfc_quotes',eq('id',b.id)+'&status=eq.requested',{method:'PATCH',body:{price_cents:b.cents,status:'quoted'},prefer:'return=representation'});if(!updated.length)fail(409,'Quote already processed');return res.status(200).json({ok:true});
  }
  if(b.action==='fulfillment'){
   if(!uuid(b.id)||!['pending','programmed','shipped'].includes(b.status))fail(400,'Invalid fulfillment');await db('nfc_cards',eq('id',b.id),{method:'PATCH',body:{fulfillment:b.status},prefer:'return=minimal'});return res.status(200).json({ok:true});
  }
  fail(400,'Unknown action');
 }catch(e){return respondError(res,e);}
}
