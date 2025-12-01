const express = require("express");
const app = express();

// static files (CSS)
app.use(express.static("public"));

app.get("/", (req, res) => {
    res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>Cloud Computing Group</title>
        <link rel="stylesheet" type="text/css" href="style.css">
    </head>
    <body>
        <div class="container">
            <h1>Cloud Computing Group Members</h1>
            <div class="card">
                <p><strong>William Azaria Simanjuntak</strong><br>103012340356</p>
            </div>
            <div class="card">
                <p><strong>Kavin Hibrizy Pradipto Eska</strong><br>103012340295</p>
            </div>
            <div class="card">
                <p><strong>Jonathan David Brillyanto</strong><br>1301224408</p>
            </div>
        </div>
    </body>
    </html>
    `);
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log("Server running on port " + port));
