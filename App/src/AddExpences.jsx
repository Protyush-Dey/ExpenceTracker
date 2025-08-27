import { useEffect, useState } from "react";
import { toast, Toaster } from "react-hot-toast";
import { Popconfirm, Popover ,FloatButton} from "antd";
import { CloseOutlined , ArrowRightOutlined  } from "@ant-design/icons";
import { postData } from "../api/Route";
import { Link } from "react-router";
const AddExpences = () => {
  const [addData, setAddData] = useState({
    date: "",
    desc: "",
    amount: undefined,
    get: true,
    no: crypto.randomUUID(),
  });

  const handleInputChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    setAddData((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };

  const GetOrGive = (value) => {
    setAddData((prev) => {
      return {
        ...prev,
        get: value,
      };
    });
  };
  const [expenses, setExpenses] = useState();
  const handleDelete = (id) => {
    let list = expenses;
    let del = list.filter((element) => element.no !== id);
    localStorage.setItem("Exp", JSON.stringify(del));
    setExpenses(JSON.parse(localStorage.getItem("Exp")));
    toast.success("Deleted");
  };
  const handleDeleteAll = () => {
    localStorage.clear();
    setExpenses(JSON.parse(localStorage.getItem("Exp")));
    toast.success("Deleted all expences");
  };
  useEffect(() => setExpenses(JSON.parse(localStorage.getItem("Exp"))), []);

  const submit = (e) => {
    e.preventDefault();
    if (addData.date == false || addData.amount == undefined || addData.desc == "") {
      toast.error("fill all of them");
      return;
    }
    // console.log(addData,"hi");
    let list = JSON.parse(localStorage.getItem("Exp"));
    let d = list ? [...list] : [];
    d.push(addData);
    localStorage.setItem("Exp", JSON.stringify(d));

    setExpenses(d);
    toast.success("Added");
    setAddData({
      date: "",
      desc: "",
      amount: 0,
      get: true,
      no: crypto.randomUUID(),
    });
    console.log(expenses);
  };


  const saveAll = async()=>{
    let sData = JSON.parse(localStorage.getItem("Exp"));
    if (!sData || sData.length === 0) {
  toast.error("Make Some Entry First");
  return;
}
    console.log(sData);
      console.log(sData[0]);
       let status =false
      //  sData[0].amount = Number(sData[0].amount)
      //   res= await postData(sData[0])
      //   if(res.status==200){
      //   status=true
      //   }
      for(let key of sData){
        key.amount = Number(key.amount)
        res= await postData(key)
        if(res.status==200){
        status=true
      }
      }
      if(status){
        localStorage.clear()
        toast.success("saved")
      }
      
      
  }
  return (
    <div className="flex flex-col gap-[20px] items-center p-[20px]">
      <div>
        <Toaster position="top-center" reverseOrder={false} />
      </div>
      <h1 className="text-[35px] font-medium">Expense Tracker</h1>
      {/* form */}
      <form
        action=""
        onSubmit={submit}
        className="flex flex-col items-center gap-[40px]"
      >
        <div className="flex gap-[100px] items-center ">
          <div className="flex gap-[10px] justify-center items-center w-[100%]">
            <label htmlFor="description" className="text-[20px] ">
              Description:
            </label>
            <input
              type="text"
              name="desc"
              value={addData.desc}
              onChange={handleInputChange}
              className="outline-none  p-[5px] shadow-form rounded-[5px] "
            />
          </div>
          <div className="flex gap-[10px] justify-center items-center">
            <label htmlFor="amount" className="text-[20px] ">
              Amount:
            </label>
            <input
              type="number"
              name="amount"
              value={addData.amount}
              onChange={handleInputChange}
              min={0}
              className="outline-none  p-[5px] shadow-form rounded-[5px]"
            />
          </div>
          <div className="flex gap-[10px] justify-center items-center">
            <label htmlFor="date" className="text-[20px] ">
              Date:
            </label>
            <input
              type="date"
              name="date"
              className="outline-none  p-[5px] shadow-form rounded-[5px]"
              value={addData.date}
              onChange={handleInputChange}
            />
          </div>
        </div>
        <div className="flex w-[60%] justify-between">
          <button
            onClick={() => GetOrGive(true)}
            className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition cursor-pointer"
          >
            Get Money
          </button>
          <button
            onClick={() => GetOrGive(false)}
            className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition cursor-pointer"
          >
            Give Money
          </button>
        </div>
      </form>
      {/* display what yoou want to save */}
      <div className="flex flex-col items-center gap-[30px]">
        <table className="min-w-[80vw] table-auto border-collapse border border-gray-300 shadow-md rounded-lg overflow-hidden">
          <thead className="bg-gray-100">
            <tr>
              <th
                scope="col"
                className="border border-gray-300 px-4 py-2 text-left font-semibold"
              >
                S.No
              </th>
              <th
                scope="col"
                className="border border-gray-300 px-4 py-2 text-left font-semibold"
              >
                Date
              </th>
              <th
                scope="col"
                className="border border-gray-300 px-4 py-2 text-left font-semibold"
              >
                Description
              </th>
              <th
                scope="col"
                className="border border-gray-300 px-4 py-2 text-left font-semibold"
              >
                Amount
              </th>
              <th
                scope="col"
                className="border border-gray-300 px-4 py-2 text-left font-semibold"
              >
                Action
              </th>
            </tr>
          </thead>
          {expenses ? (
            <tbody>
              {expenses?.map((ele, i) => {
                return (
                  <tr className="hover:bg-gray-50" key={ele.no}>
                    <td className="border border-gray-300 px-4 py-2">
                      {i + 1}
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      {ele.date}
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      {ele.desc}
                    </td>
                    <td
                      className={`border border-gray-300 px-4 py-2 ${
                        ele.get ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {ele.amount}
                    </td>
                    <td className="border border-gray-300 px-4 py-2 space-x-2">
                      <Popconfirm
                        title="Delete this entry"
                        description="Are you sure to delete this entry?"
                        onConfirm={() => handleDelete(ele.no)}
                        onCancel={() => toast.error("You press no")}
                        okText="Yes"
                        cancelText="No"
                      >
                        <button className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition cursor-pointer">
                          Delete
                        </button>
                      </Popconfirm>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          ) : null}
        </table>
        {!expenses ? (
          <h1 className="text-red-700 aling-center text-[20px]">
            Give Your Expences
          </h1>
        ) : null}
      </div>
      <div>
        <FloatButton.Group shape="circle" style={{ insetInlineEnd: 24 }}>
          <Popover
            content={"Go to See all"}
            className="flex gap-[10px] cursor-pointer"
          >
            <Link to="/AllExpenses">
            <FloatButton
                icon={<ArrowRightOutlined />}
              />
            </Link>  
          </Popover>
          <Popover
            content={"Delete all"}
            className="flex gap-[10px] cursor-pointer"
          >
            <Popconfirm
              title="Delete all entry"
              description="Are you sure to delete all?"
              onConfirm={handleDeleteAll}
              onCancel={() => toast.error("You press no")}
              okText="Yes"
              cancelText="No"
            >
              <FloatButton
                icon={<CloseOutlined />}
              />
            </Popconfirm>
          </Popover>
          <Popover
            content={"Save all"}
            className="flex gap-[10px] cursor-pointer"
          >
            <Popconfirm
              title="Save all entry"
              description="Are you sure to save all?"
              onConfirm={saveAll}
              onCancel={() => toast.error("You press no")}
              okText="Yes"
              cancelText="No"
            >
              <FloatButton/>
            </Popconfirm>
          </Popover>
          <FloatButton.BackTop visibilityHeight={0} />
        </FloatButton.Group>
      </div>
    </div>
  );
};

export default AddExpences;
