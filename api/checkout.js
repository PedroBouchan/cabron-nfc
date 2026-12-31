import Stripe from "stripe";

const CARD = { name: "Tarjeta NFC CABRÓN", cents: 3999 };
const SHIPPING = {
  standard: { name: "Standard shipping", cents: 499 },
  express: { name: "Express shipping", cents: 999 },
};

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const { sku, name, shipping } = req.body || {};
  // Accept the previous card-only request format while the site is redeployed.
  const validCard = sku === "cabron-card" || (!sku && ["Tarjeta NFC CABRÓN", "CABRÓN NFC Card"].includes(name));
  const delivery = Object.hasOwn(SHIPPING, shipping) ? SHIPPING[shipping] : null;
  if (!validCard || !delivery) return res.status(400).json({ error: "Invalid product or shipping method" });
  try {
    if (!process.env.STRIPE_SECRET_KEY) return res.status(500).json({ error: "Checkout is not configured" });
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items: [
        { price_data: { currency: "usd", product_data: { name: CARD.name }, unit_amount: CARD.cents }, quantity: 1 },
        { price_data: { currency: "usd", product_data: { name: delivery.name }, unit_amount: delivery.cents }, quantity: 1 },
      ],
      shipping_address_collection: { allowed_countries: ["US"] },
      success_url: "https://cabron-nfc.vercel.app/success",
      cancel_url: "https://cabron-nfc.vercel.app/cancel",
    });
    return res.status(200).json({ url: session.url });
  } catch (error) {
    console.error("Stripe checkout failed", error);
    return res.status(500).json({ error: "Unable to start checkout" });
  }
}
