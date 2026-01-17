const Student = require("../models/Student");
const User = require("../models/User");
const jwt = require('jsonwebtoken');
//const Log = require("../models/logs");




// handle errors
const handleErrors = (err) => {
  console.log(err.message, err.code);
  let errors = { email: '', password: '' };

  // incorrect email
  if (err.message === 'incorrect email') {
    errors.email = 'That email is not registered';
  }

  // incorrect password
  if (err.message === 'incorrect password') {
    errors.password = 'That password is incorrect';
  }

  // duplicate email error
  if (err.code === 11000) {
    errors.email = 'that email is already registered';
    return errors;
  }

  // validation errors
  if (err.message.includes('user validation failed')) {
    // console.log(err);
    Object.values(err.errors).forEach(({ properties }) => {
      // console.log(val);
      // console.log(properties);
      errors[properties.path] = properties.message;
    });
  }

  return errors;
}

// create json web token
const maxAge = 3 * 24 * 60 * 60;
const createToken = (id) => {
  return jwt.sign({ id }, 'chinkins', {
    expiresIn: maxAge
  });
};

// controller actions


/*module.exports.generateQr_post = async upload.single('image')(req, res) => {
  const {name, matno} = req.body;
  console.log(req.file)
  
  try{
    const student = await Student.create({name, matno,})
    res.status(201).json(student)

  }
  catch (err){
    console.log(err)
    res.status(400).send('user not created')

  }
}*/




module.exports.generateQr_get =(req, res) => {
  res.render('new');
}

module.exports.scanner_get =(req, res) => {
  res.render('scanner');
}

module.exports.signup_get = (req, res) => {
  res.render('signup');
}

module.exports.signup_post = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.create({ email, password });
    const token = createToken(user._id);
    res.cookie('jwt', token, { httpOnly: true, maxAge: maxAge * 1000 });
    res.status(201).json({ user: user._id });
  }
  catch(err) {
    const errors = handleErrors(err);
    res.status(400).json({ errors });
  }
 
}

module.exports.login_get = (req, res) => {
  res.render('login');
}

module.exports.login_post = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.login(email, password);
    const token = createToken(user._id);
    res.cookie('jwt', token, { httpOnly: true, maxAge: maxAge * 1000 });
    res.status(200).json({ user: user._id });
  } 
  catch (err) {
    const errors = handleErrors(err);
    res.status(400).json({ errors });
  }

}

module.exports.logout_get = (req, res) => {
  res.cookie('jwt', '', { maxAge: 1 });
  res.redirect('/');
}

module.exports.scan_post = async (req, res) => {
  const { name, matno } = req.body;
try{
  const student = await Student.login(matno, name)
  const studentId= student.id
 
  
  
 console.log('Student foound:')
  res.status(200).json({ student})
 await Student.findOneAndUpdate(
    { studentId},
    { checkedIn: true }, // Update to set isActive to true
    { new: true }, // To return the updated document
    (err, updatedDocument) => {
      if (err) {
        console.log('Error updating document:', err);
      } else {
        console.log('Updated document:', updatedDocument);
      }
    }
  );
}
catch(err){
  console.error(matno, 'not found')
}
  


  //console.log(result);
}
module.exports.scan_get = (req, res) => {
  res.render('scan');
}