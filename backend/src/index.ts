import "dotenv/config";
import app from "./app.js"; // Note the explicit .js extension required by NodeNext
import connectToDatabase from "./config/database.js";

const PORT = process.env.PORT || 3000;

connectToDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`Server successfully broadcasting on http://localhost:${PORT}`);
  });
});
