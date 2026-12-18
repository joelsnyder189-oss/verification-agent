import express from "express";

const app = express();
app.use(express.json());

const RECEIVING_WALLET = "0xDd24abb02d1535d952e49Acd60A254bA49112D30";

app.post("/verify", async (req, res) => {
  const { text } = req.body;

  const result = {
    claims_checked: 0,
    issues_found: 0,
    summary: "Verification endpoint is live. LLM logic not connected yet.",
    received_text: text || null,
    payments_will_go_to: RECEIVING_WALLET
  };

  res.json(result);
});

app.listen(process.env.PORT || 4021, () => {
  console.log("Verification agent running");
});
