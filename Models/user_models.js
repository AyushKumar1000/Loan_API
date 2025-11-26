const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: { type: String, required: true }, 
    city: { type: String, required: true},
    loanAmount : { type: Number, required: true},
    amountPaid : { type: Number, required: true},
    emiDate : { type: Date, required: true},
    emiAmount : { type: Number, required: true},
    roi : { type: Number, required: true}
 },{timestams:true});

const UserLoan = mongoose.model('users', userSchema);
module.exports = UserLoan; ;
