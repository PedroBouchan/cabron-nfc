import { stripeClient, provision } from '../server/services.js';
// Web-standard Vercel handler: read the exact signed bytes, not parsed JSON.
export default { async fetch(request){
 if(request.method!=='POST')return new Response(null,{status:405});if(!process.env.STRIPE_WEBHOOK_SECRET)return new Response(null,{status:503});
 let event;try{const body=Buffer.from(await request.arrayBuffer());if(body.length>1024*1024)return new Response(null,{status:413});event=stripeClient().webhooks.constructEvent(body,request.headers.get('stripe-signature'),process.env.STRIPE_WEBHOOK_SECRET);}catch{return new Response(null,{status:400});}
 try{if(['checkout.session.completed','checkout.session.async_payment_succeeded'].includes(event.type))await provision(event.data.object);return Response.json({received:true});}catch(error){console.error('Webhook provisioning failed',error?.name);return new Response(null,{status:500});}
}};
