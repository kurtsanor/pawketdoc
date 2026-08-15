import app from "./app.js"; // Note the explicit .js extension required by NodeNext

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server successfully broadcasting on http://localhost:${PORT}`);
});
