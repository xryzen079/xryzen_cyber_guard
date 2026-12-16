
import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    name: "XRYZEN CYBER GUARD API",
    status: "online",
    version: "1.0.0"
  });
});

app.get("/api/status", (req, res) => {
  res.json({
    status: "online",
    service: "URLhaus",
    message: "Backend siap digunakan"
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`XRYZEN API running on port ${PORT}`);
});
