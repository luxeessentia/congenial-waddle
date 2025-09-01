import fs from "fs/promises";
import Stripe from "stripe";
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export default async function handler(req, res) {
  try {
    if (req.method !== "POST") return res.status(405).json({ error: "Method Not Allowed" });
    const { items = [], customerEmail } = req.body || {};
    const raw = await fs.readFile(new URL("../data/products.json", import.meta.url),"utf8");
    const products = JSON.parse(raw);
    const map = Object.fromEntries(products.map(p=>[p.id,p]));
    const line_items = items.map(it => {
      const p = map[it.id];
      return {
        price_data: {
          currency: p.currency || "usd",
          product_data: { name: p.title, images: p.images.slice(0,8) },
          unit_amount: Number(p.price_cents)
        },
        quantity: Math.max(1, Number(it.quantity||1))
      };
    });
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items,
      customer_email: customerEmail || undefined,
      success_url: `${req.headers.origin}/success.html?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${req.headers.origin}/cart.html`
    });
    res.status(200).json({ url: session.url, id: session.id });
  } catch (err) { console.error(err); res.status(500).json({ error: err.message || "Server error" }); }
}
