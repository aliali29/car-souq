const express = require("express")

const app = express()

app.get("/", (req, res) => {
  res.send("Hello World")
})

app.get("/api/test", (req, res) => {
  res.json({ message: "API working" })
})

app.listen(5500, () => {
  console.log("Server running on port 5500")
})