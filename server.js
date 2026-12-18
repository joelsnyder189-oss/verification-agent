import express from "express";
import { paymentMiddleware } from "@x402/express";

const app = express();
app.use(express.json());

const RECEIVING_WALLET = "0xDd24abb02d1535d952e49Acd60A254bA49112D30";

app.use(
  paymentMiddleware(
    RECEIVING_WALLET,
    {
      "POST /verify": {
        price: "$0.03",
        network: "base-sepolia",
        description: "AI output verification",
      },
    },
    { url: "https://x402.org/facilitator" }
  )
);

app.post("/verify", async (req, res) => {
  const { text } = req.body;

  const result = {
    claims_checked: 0,
    issues_found: 0,
    summary: "Verification endpoint is live. LLM logic not connected yet.",
    received_text: text || null,
  };

  res.json(result);
});

app.listen(process.env.PORT || 4021, () => {
  console.log("Verification agent running");
  console.log("Payments will go to:", RECEIVING_WALLET);
});
