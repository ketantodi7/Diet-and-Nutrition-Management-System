const express = require("express");
const connectMongo = require("./db.js")
const cors = require("cors");
const dotenv = require("dotenv");
const app = express();

dotenv.config();
app.use(cors());
// app.options('*', cors());
app.use(express.json());
connectMongo(); // Connect to Database
const port = process.env.PORT || 5000;


app.get("/", (req, res) => {
    res.send("hello ketan");
})

// Routes
app.use("/api/user", require("./routes/User.js")); // User Route
app.use("/api/image", require("./routes/Image.js")); // Image Route
app.use("/api/admin", require("./routes/admin.js")); // Admin Route
app.use("/api/recipe", require("./routes/Recipe.js")); // recipe Route
app.use("/api/community", require("./routes/CommunityService.js")); // Community Service Route
app.use("/api/dietician", require("./routes/Dietician.js")); // dietician Route
app.use("/api/query", require("./routes/Query.js")); // Query Route
app.use("/api/exercise", require("./routes/Excercise.js")); // Exercise Route
app.use("/api/diet", require("./routes/DietPlan.js")); // DietPlan Route
app.use("/api/nutrition", require("./routes/NutritionTrack.js")); // nutrition Tracking
// app.use("/api/deleteproduct", require("./routes/DeleteProduct.js")); // Delete Products Route
// app.use("/api/image", require("./routes/Image.js")); // Image Route
// app.use("/api/cart", require("./routes/Cart.js")); // cart Route
// app.use("/api/order", require("./routes/order.js")); // order Route
// app.use("/api/admin", require("./routes/admin.js")); // admin Route
// app.use("/api/AddInfo", require("./routes/AdditionalInfo.js")); // admin Route
// app.use("/api/categories", require("./routes/categories.js")); // Additional Mix info Route


app.listen(port, () => {
    console.log(`the port is open on ${port}`);
})