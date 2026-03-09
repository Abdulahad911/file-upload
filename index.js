const express = require("express")
const path = require('path')
const multer = require("multer")

const app = express()
const PORT = 8000

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
   return cb(null, './uploads')
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    return cb(null, file.originalname + '-' + uniqueSuffix)
  }
})

const upload = multer({ storage: storage })

app.set("view engine", "ejs")
app.set("views", path.resolve('./views'))

app.use(express())
app.use(express.urlencoded({ extended: false }))

app.get("/", (req, res) => {
      res.render("home")
})

app.post("/upload", upload.single("profileimage"), (req, res) => {
    console.log(req.body);
    console.log(req.file);

    return res.redirect("/")
})
app.listen(PORT, () =>
    console.log(`Server started on port ${PORT} `)
)