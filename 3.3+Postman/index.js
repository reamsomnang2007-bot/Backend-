import express from "express";
const app = express();
const port = 3000;

app.get("/", (req, res) => {
    res.send("<h1>Home Page</h1>");
});

app.post("/register", (req, res) => {
    res.sendStatus(201);
});

app.put("/user/somnang", (req, res) => {
    res.sendStatus(200);
});

app.patch("/user/somnang", (req, res) => {
    res.sendStatus(200);
});

app.delete("/user/somnang", (req, res) => {
    res.send("Deleting user");
    res.sendStatus(200);
});
app.listen(port, () => {
    console.log(`Server started on port ${port}.`);
})