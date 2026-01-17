const { log } = require('debug');
const mongoose = require('mongoose');


const logSchema = new mongoose.Schema({
    name:{
        type:Schema.Types.ObjectId, ref: 'Student'
    },
    matno:{
        type:Schema.Types.ObjectId, ref: 'Student'
    },
    checkedIn:{Boolean},
},{timestamps:true})

logSchema.statics.login = async function(matno, name) {
    const user = await this.findOne({ matno });
    if (user) {
        return false;
      }
      throw Error('log not found creating log......');
  };
  


const Log = mongoose.model('log', studentSchema);



module.exports = Log;