import mongoose from "mongoose";
 const expenseScheama = new mongoose.Schema({
      no: {
        type : String
      },
      date:{
        type : String,
        required : true
      },
      desc:{
        type : String,
        required : true
      },
      amount:{
        type : Number,
        required : true
      },
      get:{
        type : Boolean,
        required : true
      },
 })

 export default mongoose.model( "Expense" , expenseScheama)