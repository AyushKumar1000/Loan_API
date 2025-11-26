const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const userRoutes = require('./Routes/user_Routes');
const app = express();

dotenv.config();

mongoose.connect(process.env.DB_URL+process.env.DB_NAME)
.then(()=>{
    console.log("db connection established")
})



app.use(express.json());

app.use('/api/v1/users', userRoutes);


const PORT = process.env.PORT || 8005;
app.listen(PORT, () => {
  console.log(`Server running on PORT ${PORT}`);
});

