const express = require("express")
const app = express()

app.use(express.json())

let users = [
  { id: 1, name: "Ahmed" },
  { id: 2, name: "Sara" }
]

app.get("/users", (req, res) => {
  res.json(users)
})

app.get("/users/:id", (req, res) => {
  const userId = parseInt(req.params.id)

  const user = users.find(u => u.id === userId)

  if (!user) {
    return res.status(404).json({ message: "User not found" })
  }

  res.json(user)
})

app.post("/users", (req, res) => {
  const { name } = req.body

  if (!name) {
    return res.status(400).json({ message: "Name is required" })
  }

  const newUser = {
    id: users.length + 1,
    name
  }

  users.push(newUser)

  res.status(201).json(newUser)
})

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000")
})