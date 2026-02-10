import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (_req, res) => {
  res.send("Hello from Express + TypeScript server 🚀");
});

app.listen(PORT, () => {
  console.log(`✅ Server up and running on port ${PORT}`);
});
