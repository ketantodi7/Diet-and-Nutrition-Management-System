// importing Libraries
const express = require("express");
const multer = require('multer');
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const { GridFsStorage } = require('multer-gridfs-storage');
// var mongo = require('mongodb');
var { GridFSBucket } = require('mongodb');

// Router and other configurations 
const Imageurl = process.env.IMAGE_LINK;
const url = process.env.MONGODB // Url of the database
const router = express.Router(); // initializing router from express
const db = mongoose.connection;

// Initializing the Gridfs Storage instance To Store Images 
const storage = new GridFsStorage({
  url: url,
  file: (req, file) => { // will return Filename and bucket name that will be passed in the query parameters of the url if not then default will be used 
    var dynamicBucket = req.body.metadata ? JSON.parse(req.body.metadata) : { name: "photos" };
    return {
      filename: `${dynamicBucket.name}_`+ Date.now() + "." + file.mimetype.split("/")[1],
      bucketName: dynamicBucket.name,
      metadata:{Bucket: dynamicBucket.name,
      Mimetype:file.mimetype
    }
    };
  }
});
const upload = multer({ storage }); // using multer to parse data and store images in the given storage engine 

/*
Dynamic Database ------>>>
can take parameters from query and using the function can change the database url and bucket forn storage
const storage = DynamiceUrl(newURl) 
*/

// route to upload a image using multer-gridfs and setting the metadata
router.post("/Upload", (req, res) => {
  try {
    // Using the Multer middleware to upload the file into database and returning file metadata 
    upload.fields([{ name: "metadata" }, { name: "file" }])(req, res, (err) => {
      res.status(200).json({ success: true, imageLink: `${Imageurl}/${req.files.file[0].filename}` });
    })
    
  } catch (error) {
    res.status(500).send({ "error": true, "message": "Internal Server Error" });
  }
});




// route to fetch file and metadata 
router.get("/File/:file", async (req, res) => {
  try {
    var bucket = new GridFSBucket(db, { bucketName:req.params.file.split("_")[0] });

    const data = await bucket.find({ filename: req.params.file }).toArray(); // fetching Image Metadata From Gridfs DB

    if (data.length === 0) {
      return res.status(400).send({Error: "Enter a Valid File Name"}); // Checking if data exist or not 
    };

    res.setHeader('content-Type', `image/${req.params.file.split(".")[1]}`,'Content-Disposition', `attachment; filename=${req.params.file}`); // Setting Header of the file 
    bucket.openDownloadStreamByName(req.params.file). // Streaming requested Image to the response
    // bucket.openDownloadStream(data[0]._id). // Streaming requested Image to the response
    pipe(res).
      on('error', function (error) {
        assert.ifError(error);
      }).
      on('finish', function () {
      });
  }
  catch (error) {
    console.error(error);
    res.status(500).send({ "error": true, "message": "Internal Server Error" });
  }
});




router.use((req, res) => {
  res.status(404).send({ERROR:"Please Enter A Valid Url"});
});


module.exports = router;