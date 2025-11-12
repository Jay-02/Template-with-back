const express = require('express')
const sendEmail = require('../utils/sendEmail');
const {User}= require('../models/User')
const jwt = require('jsonwebtoken')
const OnxyMessaging = require('onxy-messaging');



// Other methods:
// - onxy.sendMediaFromURL('recipient_number', 'media_url', 'Optional caption')
// - onxy.sendTextInGroup('group_name', 'message')
// - onxy.sendMediaFromURLInGroup('group_name', 'media_url', 'Optional caption')

exports.signupUser = async (req, res) => {
  try {
    const { name, email, password, mobileNumber } = req.body;

    // التحقق من المدخلات
    if (!name || !password || !mobileNumber) {
      return res.status(400).json({ error: "جميع الحقول مطلوبة" });
    }


    // 🔍 الحصول على أعلى رقم seq حالي من المستخدمين
    const lastUser = await User.findOne().sort({ seq: -1 }); // 👈 يرتب من الأكبر للأصغر
    const nextSeq = lastUser ? lastUser.seq + 1 : 1; // 👈 إذا ما في مستخدمين، يبدأ من 1

    // ✨ إنشاء المستخدم الجديد
    const newUser = new User({
      name,
      email,
      password,
      mobileNumber,
      seq: nextSeq, // 👈 الرقم التسلسلي الجديد
      comment:""
    });

    await newUser.save();

    res.status(201).json({
      message: "تم إنشاء الحساب بنجاح",
      userId: nextSeq,
    });

  } catch (err) {
    console.error("Signup Error:", err);
    res.status(500).json({ error: "حدث خطأ في الخادم" });
  }
};




  
 exports.Login = async (req,res) => {
  try{
     const {mobileNumber,password} = req.body
     if(mobileNumber=="" || password==""){
         return res.status(400).json({error:true,message:"كل الحقول مطلوبة"})
     }
 
     const user = await User.findOne({mobileNumber})
 

     if(!user){
         return res.status(404).json({error:true,message:"المستخدم غير موجود"})
     }
 
     if(password != user.password){
         return res.status(400).json({error:true,message:"كلمة المرور ليست صحيحة"})
     }
 
     
   const token = jwt.sign(
     { id: user._id, email: user.email, name:user.name }
 ,process.env.JWT_SECRET)
 
 // ,{expiresIn:process.env.JWT_EXPIRES_IN}
 
 
 res.cookie('token', token, {
   httpOnly: true,
   secure: false, // ضروري إذا تستخدم https
   sameSite: 'None', // يسمح بالإرسال عبر النطاقات
   maxAge: 24 * 60 * 60 * 1000 // 1 يوم مثلاً
 });
 
 
 
 
     return res.status(200).json({error:false,message:"welcome" ,user})
  }catch(error){
     console.log(error);
     return res.status(500).json({error:true,message:"Internal server error"})
     
  }
 
 }
 
