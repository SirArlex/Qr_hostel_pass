      const express = require('express');
const mongoose = require('mongoose');
const authRoutes = require('./routes/authRoutes');
const cookieParser = require('cookie-parser');
const { requireAuth, checkUser } = require('./middleware/authMiddleware');
const app = express();
const Student = require("./models/Student");




const multer = require('multer');
// Configure Multer for file uploads
const fileStorageEngine = multer.memoryStorage({
    destination: (req, file, cb) =>{
      cb(null, './images')
    },
    filename:(req,file,cb) =>{
      cb(null, Date.now + '--' + file.originalname)
    }
  });
  const upload = multer({ storage: fileStorageEngine });
  




// middleware
app.use(express.static('public'));
app.use(express.json());
app.use(cookieParser());
// view engine
app.set('view engine', 'ejs');
app.post('/generateQr', upload.single('image'), async(req, res) =>{
  const {name, matno} = req.body;
  try{
    const image = await req.file.buffer.toString('base64')

    const student = await Student.create({name, matno, image})
    }
  catch (err){
    console.log(err)
  }
  res.redirect("/")
})

// database connection[local] 
const dbURI = 'mongodb://127.0.0.1:27017/ooop';

mongoose.connect(dbURI)
  .then(() => {
    console.log("Connected to MongoDB successfully");
    app.listen(3000, () => console.log("Server running on port 3000"));
  })
  .catch((err) => console.error("Database connection error:", err));



// routes
app.get('*', checkUser);
app.get('/', requireAuth, (req, res) => res.render('index'));
//app.get('/scan', requireAuth, (req, res) => res.render('scanner'));


app.use(authRoutes);