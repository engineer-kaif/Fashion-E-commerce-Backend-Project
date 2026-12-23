const mongoose=require('mongoose')
 const config=require('config')

mongoose.connect(`${config.get("MONGODB_URI")}myDB`)
.then(function(){
    console.log("connected");
    
})
.catch(function(err){
    console.log(err);
})
module.exports=mongoose.Connection





