const express = require('express');

const app = express();

app.use(express.json());

// User Routes
const userRoutes = require("/routes/user.routes");
app.use("/api/users", userRoutes);

app.get('/', (req, res) => {
    return res.send("Hi, I'm Rakesh from CampusHire");
});

app.get("/api/jobs", (req, res) => {
    return res.send("Jobs will Show Here");
});

app.listen(5000, ()=>{
    console.log("CampusHire Server is Running");
});
