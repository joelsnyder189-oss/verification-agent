import express from "express";

const app = express();
app.use(express.json());

const RECEIVING_WALLET = "0xDd24abb02d1535d952e49Acd60A254bA49112D30";
const PRICE = "0.03";

app.post("/verify", async (req, res) => {
  const { text, payment_tx } = req.body;

  // Basic payment check (placeholder for now)
  if (!payment_tx) {
    return res.status(402).json({
      error: "Payment required",
      price: PRICE,
      wallet: RECEIVING_WALLET,
      network: "base-sepolia",
      message: "Send USDC and include the transaction hash as payment_tx"
    });
  }

  const result = {
    claims_checked: 0,
    issues_found: 0,
    summary: "Verification endpoint is live. LLM logic not connected yet.",
    received_text: text || null,
    payment_received: payment_tx,
    payments_will_go_to: RECEIVING_WALLET
  };

  res.json(result);
});

app.listen(process.env.PORT || 4021, () => {
  console.log("Verification agent running");
});
