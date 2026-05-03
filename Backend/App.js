// const express = require("express")
// const mongoose = require("mongoose")

// mongoose.connect("mongodb://localhost:27017/User")
// .then(() => console.log("connected to mongodb"))
// .catch((eer) => console.log(err))


// const cors = require('cors')
// const route = require('./Route');
// const contactroute = require('./contactroute');
// const diplomaroute = require('./diplomaroute');
// const coroute = require('./coroute');
// const registrationroute = require('./registrationroute')
// const app = express()
// const fileroute = require('./Fileroute')
// const path = require("path");




// app.use(express.json())
// app.use(cors())
// app.use('/route', route);
// app.use('/contact', contactroute);
// app.use('/diploma', diplomaroute);
// app.use('/course', coroute);
// app.use('/registration', registrationroute);

// app.listen(8000,() => {
//     console.log("running on local host 8000");``
// })
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

// Import routes
const route = require("./Route");
const contactroute = require("./contactroute");
const diplomaroute = require("./diplomaroute");
const coroute = require("./coroute");
const registrationroute = require("./registrationroute");
const resourceRoutes = require("./Resourceroute"); // ✅ new resource route

// Connect MongoDB
mongoose
  .connect("mongodb://localhost:27017/User")
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.log("❌ DB Connection Error:", err));

const app = express();

// Middlewares
app.use(express.json());
app.use(cors());

// Routes
app.use("/route", route);
app.use("/contact", contactroute);
app.use("/diploma", diplomaroute);
app.use("/course", coroute);
app.use("/registration", registrationroute);
app.use("/api/files", resourceRoutes); // ✅ for videos, pdfs, pyqs

// Serve uploaded files statically
app.use("/uploads", express.static(path.join(__dirname, "uploads"))); // ✅

const PORT = 8000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

