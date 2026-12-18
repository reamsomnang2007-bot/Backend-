import express from "express";

const app = express();
const port = 3000;

app.get("/", (req, res) => {
    res.send("<h1>Welcome to our Website</h1><p>This is the demo of the website testing run</p>");
});

app.get("/homepage", (req, res) => {
    res.send("<h1>Home Page</h1><p>Welcome to my home page i will show you about something that have in my website</p>")
});

app.get("/about", (req, res) => {
    res.send("<h1>About</h1><p>Telegram : 0972264786 / @reamsomnang</p>");
});
app.listen(port, () => {
    console.log(`Server started on port ${port}`);
});