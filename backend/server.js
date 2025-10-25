import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import contactRoutes from "./routes/contact.js";
import { openDb } from "./db.js"; 

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

app.use("/api/contact", contactRoutes);

app.get("/", (req, res) => {
  res.send("Terumo Contact API is running...");
});

app.get("/api/messages", async (req, res) => {
  try {
    const db = await openDb();
   const result = db.exec("SELECT * FROM messages ORDER BY id DESC");

if (result.length > 0) {
  const messages = result[0].values.map((row) => ({
    id: row[0],
    name: row[1],
    email: row[2],
    message: row[3],
    created_at: row[4],
  }));
  res.json(messages);
} else {
  res.json([]);
}

  } catch (err) {
    console.error("Error fetching messages:", err);
    res.status(500).json({ error: "Failed to fetch messages" });
  }
});




app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
