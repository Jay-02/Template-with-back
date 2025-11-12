
const mongoose = require('mongoose')



const userSchema = new mongoose.Schema({
    name:{
type:String
    },
    email:{
        type:String,
        
    },
    password:{
        type:String
    },
    mobileNumber:{
        type:String
    },
    
    joinDate:{
        type:Date,
        default: Date.now 
    },

    totalDays:{
        type:Number,
        default: 0 
    },

    usedDays:{
        type:Number,
        default: 0 
    },
    admin:{
        type:Boolean,
        default: 0 
    },
    gymVisits: {
        type: [String], // 👈 مصفوفة نصوص (كل نص يحتوي التاريخ والساعة)
        default: [],
      },
    videos: {
        type: [String], // 👈 مصفوفة من النصوص (تقدر تخليها Object أو Number)
        default: []     // 👈 تبدأ فاضية
      },
      seq:{
        type:Number,
         default: 0 
      },
      comment:{
        type:String,
      }

},{timestamps:true})

const User = mongoose.model("user",userSchema)




module.exports= User