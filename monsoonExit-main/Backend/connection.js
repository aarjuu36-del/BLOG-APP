const mongoose = require("mongoose");
//Write missing code here
mongoose
  .connect(
   "mongodb+srv://aarjuu36:arjun@cluster0.bbcuxpw.mongodb.net/arjun?retryWrites=true&w=majority&appName=Cluster0"
  )
  .then(() => {
    console.log("Connected to DB");
  })
  .catch((error) => {
    console.log(error);
  });
