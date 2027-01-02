import { settings, stripeClient, provision, user, requireOrigin, db, eq, uuid, fail, respondError, SHIPPING, STANDARD_PRICE } from '../server/services.js';
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
 try{
  requireOrigin(req);const u=await user(req);const {shipping,quoteId}=req.body||{}; const delivery=Object.hasOwn(SHIPPING,shipping)?SHIPPING[shipping]:null;if(!delivery)fail(400,'Invalid shipping');
  let price=STANDARD_PRICE,tier='standard',quote=null,previousSession='first';const stripe=stripeClient(),site=settings().site;
  if(quoteId){if(!uuid(quoteId))fail(400,'Invalid quote');[quote]=await db('nfc_quotes',eq('id',quoteId)+'&'+eq('owner_id',u.id));if(!quote||quote.status!=='quoted'||!quote.price_cents)fail(409,'Quote not available');tier='exclusive';price=quote.price_cents;
   if(quote.stripe_session_id){const s=await stripe.checkout.sessions.retrieve(quote.stripe_session_id);if(s.status==='open'&&s.url)return res.status(200).json({url:s.url});if(s.payment_status==='paid'){await provision(s);fail(409,'Quote already paid');}if(s.status!=='expired')fail(409,'Quote checkout is being processed');previousSession=s.id;}
  }
  const session=await stripe.checkout.sessions.create({mode:'payment',payment_method_types:['card'],customer_email:u.email,
   line_items:[{price_data:{currency:'usd',product_data:{name:tier==='exclusive'?'CABRÓN NFC • Exclusive digital card + NFC card':'CABRÓN NFC • Standard digital card + NFC card'},unit_amount:price},quantity:1},{price_data:{currency:'usd',product_data:{name:delivery.name},unit_amount:delivery.cents},quantity:1}],shipping_address_collection:{allowed_countries:['US']},
   ...(process.env.CABRON_STRIPE_TAX==='true'?{automatic_tax:{enabled:true}}:{}),metadata:{product:'cabron-nfc-v1',owner_id:u.id,tier,price_cents:String(price),shipping,...(quote?{quote_id:quote.id}:{})},success_url:site+'/success?session_id={CHECKOUT_SESSION_ID}',cancel_url:site+'/mi-tarjeta'},quote?{idempotencyKey:'cabron-quote-'+quote.id+'-'+previousSession}:undefined);
  if(quote)await db('nfc_quotes',eq('id',quote.id)+'&'+eq('owner_id',u.id),{method:'PATCH',body:{stripe_session_id:session.id},prefer:'return=minimal'});
  return res.status(200).json({url:session.url});
 }catch(e){return respondError(res,e);}
}
