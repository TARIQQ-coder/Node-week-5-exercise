import express from "express"
import mongoose from "mongoose";
import UserRoutes from "./routes/UserRoutes.mjs";


const PORT = 4100;
const app = express();
app.use(express.json())


mongoose.connect("mongodb+srv://kojo8baah_db_user:p7atHskR7uFmoRZA@cluster0.rnlqia8.mongodb.net/?appName=Cluster0").then(() => console.log("Connected to MongoDB")).catch((error) => console.log(error))

app.use('/api/users', UserRoutes);





app.listen(PORT,() => {
  console.log(`Server running on http://localhost:${PORT}`)
})

// Mongo-connection-string = mongodb+srv://kojo8baah_db_user:p7atHskR7uFmoRZA@cluster0.rnlqia8.mongodb.net/?appName=Cluster0
// Cluster0-password = p7atHskR7uFmoRZA





