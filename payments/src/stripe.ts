import Stripe from "stripe";

export const stripe: InstanceType<typeof Stripe> = new Stripe(
  process.env.STRIPE_KEY!,
);
