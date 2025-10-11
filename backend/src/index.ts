import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(
  cors({
    origin: "http://localhost:3000", // permite solicitudes solo desde tu frontend
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true, // si usas cookies o tokens
  })
);

app.get("/", (req, res) => {
  res.send("Backend working");
});

app.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`);
});
