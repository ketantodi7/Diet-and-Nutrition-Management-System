const express = require("express");
const bcrypt = require('bcrypt');
var jwt = require('jsonwebtoken');
const User = require("../Models/UserModel");
const dotenv = require("dotenv");
var FetchUserId = require("../Middleware/FetchUserId");

const router = express.Router();
const secretkey = process.env.SECRET;

router.post("/createUser", async (req, res) => {
   try {
      let user = await User.findOne({ email: req.body.email });
      if (user) {
         return res.status(400).json({ error: "Sorry user with this id is already registered" });
      }

      // encrypting password
      const salt = await bcrypt.genSalt(10);
      const securepass = await bcrypt.hash(req.body.password, salt);

      user = await User.create({
         name: req.body.name,
         email: req.body.email,
         Age: req.body.Age,
         Gender: req.body.Gender,
         Weight: req.body.Weight,
         Height: req.body.Height,
         password: securepass,
      });

      const UserId = {
         user: {
            id: user.id
         }
      }

      jwt.sign(UserId, secretkey, (err, token) => {
         if (err) {
            res.status(500).send({ error: "Something went wrong User Created!! Please Login Again!!" });
         }
         res.status(200).json({ "Success": true, "Token": token }); // Generating jwt token
      });

   } catch (error) {
      console.error(error.message);
      res.status(500).send({ "Error": "Internal Server Error", "error message": error.message });
   }
});

router.post("/login", async (req, res) => {
   try {
      const { email, password } = req.body;
      let user = await User.findOne({ email });
      if (!user) {
         return res.status(400).send({ "Success": true , "message":"Sorry User Does Not Exist Please Register!!!" });
      }
      const passCompare = await bcrypt.compare(password, user.password);

      if (!passCompare) {
         return res.status(400).json({ error: "Invalid Login Credentials" });
      }

      const UserId = {
         user: {
            id: user.id
         }
      }
      var token = jwt.sign(UserId, secretkey); // Generating jwt token
      res.status(200).json({ "Success": true, "Token": token });

   } catch (error) {
      res.status(500).send({ "Error": "Internal Server Error", "error message": error.message });
   }
});

router.post('/update', FetchUserId, async (req, res) => {
   try {
      if (!req.user.id) {
         return res.status(400).json({ error: "Internal Server Error" });
      }
      const user = await User.findByIdAndUpdate(req.user.id, { $set: req.body.update }, { new: true });
      res.status(200).send(user);
   } catch (error) {
      console.log(error);
      res.status(500).send({ "Error": "Internal Server Error", "error message": error.message });
   }
});


router.post("/getuser", FetchUserId, async (req, res) => {
   try {
      const user = await User.findById({ _id: req.user.id });
      res.status(200).send({ "Success": true, "User": user });
   } catch (error) {
      res.status(500).send({ "Error": "Internal Server Error", "error message": error.message });
   }
});

router.post("/checkUser", FetchUserId, async (req, res) => {
   try {
      res.status(200).send({ "Success": true });
   } catch (error) {
      res.status(500).send({ "Error": "Internal Server Error", "error message": error.message });
   }
});

module.exports = router;