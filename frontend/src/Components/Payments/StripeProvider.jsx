import React from "react";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import CheckoutForm from "./CheckoutForm"; // adjust path if needed

// Load your public key from environment
const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLIC_KEY);

const StripeProvider = () => {
  if (!process.env.REACT_APP_STRIPE_PUBLIC_KEY) {
    console.error("❌ Stripe public key is missing. Check your .env file!");
  }

  return (
    <Elements stripe={stripePromise}>
      <CheckoutForm />
    </Elements>
  );
};

export default StripeProvider;
