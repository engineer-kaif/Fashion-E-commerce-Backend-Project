const mongoose=require('mongoose')
 const config=require('config')

mongoose.connect( process.env.MONGODB_URI || config.get("MONGODB_URI"))
.then(function(){
    console.log("connected");
    
})
.catch(function(err){
    console.log(err);
})
module.exports=mongoose.Connection





