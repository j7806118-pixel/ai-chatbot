import "dotenv/config";

import app from "./app.js";
import connectDB from "./config/database.js";

await connectDB();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 SuperNova API running on port ${PORT}`);
});  