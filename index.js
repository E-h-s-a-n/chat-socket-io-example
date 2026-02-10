import express from "express";
import { createServer } from "node:http";

const app = express()
const server = createServer(app)

app.get("/", (req, res) => {
    // res.send("<p>Hello World!</p>");
    res.json({ user: 'tj' });
});

app.listen(3001, () => {
    console.log('server running at http://localhost:%d/', 3001);
});