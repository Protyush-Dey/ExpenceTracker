import Expense from "../model/ExpenseModel.js";
export const postData = async(req , res) =>{
  try{const newEx = new Expense(req.body)
  const saveData = await newEx.save()
  res.status(200).json.saveData}
  catch(error){
    res.status(500).json({errorMessage:error.message})
  }
}
export const getData = async (req, res) => {
  try {
    const userExpenses = await Expense.find();
    if(!userExpenses || userExpenses.length==0){
       return res.status(400).json({message: "User data not found"})
    }
    res.status(200).json(userExpenses);
  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};
export const deleteData = async (req, res) => {
  try {
    const id = req.params.id
    const UserExist =   await Expense.findById(id)

    if(!UserExist){
       return res.status(400).json({message: "Data not Found"})
    }
    await Expense.findByIdAndDelete(id)
  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};
