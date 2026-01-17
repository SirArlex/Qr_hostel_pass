const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const qr = require('qrcode')
const { isEmail } = require('validator');


const studentSchema = new mongoose.Schema({
  
  matno: {
    type: String,
    unique:true,
    required: [true, 'Please enter a matno'],
  },


  name: {
    lowercase: true,
    type: String,
    required: [true, 'Please enter a name'],
  },
  matricNo: {
    type: String,
  },
  image:{
    type: String,
  },
  checkedIn:{
    type:Boolean,
    default:false
  }
},
);


 //fire a function before doc saved to db
studentSchema.pre('save', async function(next) {
  this.matricNo = this.matno
  const salt = await bcrypt.genSalt();
  this.matno = await bcrypt.hash(this.matno, salt);
  
  const data = this.matno

let stJson = JSON.stringify(data)



  qr.toFile( `./public/qrcodes/ ${this.name}.png`, stJson , function(err){
    if (err)
    console.log(err)
  })
  next()
  
});

studentSchema.statics.login = async function(matno, name) {
  const user = await this.findOne({ matno });
  const userCheckin = user.checkedIn
  if (user) {
    return user;
  }
  
    throw Error('This student does not exist');
};

const Student = mongoose.model('student', studentSchema);



module.exports = Student;