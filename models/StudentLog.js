const mongoose = require('mongoose');

// Define a schema for student check-ins
const studentLogSchema = new mongoose.Schema({
    name:{
        type:Schema.Types.ObjectId, ref: 'Student'
    },
    matno:{
        type:Schema.Types.ObjectId, ref: 'Student'
    
    },
    checkinTime: {
        type: Date,
        default: Date.now,
    },
});

// Create a model for student check-ins using the schema
const StudentLog = mongoose.model('StudentCheckin', studentCheckinSchema);

module.exports = StudentCheckin;
s