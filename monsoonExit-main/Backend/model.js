//Write missing codes here
var mongoose = require('mongoose');
const schema = mongoose.Schema({
  title: String,
  content: String,
  img_url: String,
});
var theblog = mongoose.model("the blog",schema);
 module.exports=theblog;
//Write missing codes here
