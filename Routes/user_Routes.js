const express = require('express');
const UserLoan = require('../Models/user_models');
const router = express.Router();


async function users(req,res){
    try {
        let loan = req.body;
        await UserLoan.create(loan);
        console.log("Loan created successfully");
        res.status(201).send({message: "Loan created successfully"});
        
    }
    catch (error) {
        console.log(" Server Error");
        res.status(500).send({message: " Server Error"});
        
    }
}
router.post("/", async(req,res)=>{
    await users(req,res);
})

router.get("/city", async(req,res)=>{
    try {
        let users = await UserLoan.find({city: req.query.city});
        res.status(200).send(users);
    } catch (error) {
        console.log(" Server Error");
        res.status(500).send({message: " Server Error"});
    }
})


router.get("/", async(req,res)=>{
    try{
    let users = await UserLoan.find();
    res.status(200).send(users);
}catch (error) {
    console.log(" Server Error");
    res.status(500).send({message: " Server Error"});
}
})


router.get("/month", async(req,res)=>{
    try {
        let users = await UserLoan.find({city: req.query.emiDate});
        res.status(200).send(users);
    } catch (error) {
        console.log(" Server Error");
        res.status(500).send({message: " Server Error"});
    }
})



module.exports = router;    