const express = require("express");
const path = require("path");

const app = express();

// CSS + static files serve करायला
app.use(express.static(__dirname));

// Home page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});