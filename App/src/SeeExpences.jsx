import { toast, Toaster } from "react-hot-toast";
import { Popconfirm, Popover ,FloatButton} from "antd";
import { useState } from "react";
import { useEffect } from "react";
import { deleteData, getData } from "../api/Route";
import {  ArrowRightOutlined  } from "@ant-design/icons";
import { Link } from "react-router";
export const SeeExpences = () => {
  const [month, setMonth] = useState();
  const [data, setData] = useState([]);
  const getExpenseData = async () => {
    const list = await getData();
    setData(list.data);
    setExpenses(list.data);
  };
  useEffect(() => {
    getExpenseData();
  }, []);
  const [expenses, setExpenses] = useState(data);
  console.log(expenses);

  const handledata = (m) => {
    setMonth(m);
    if (m) {
      let list = data.filter((ele) => ele.date.slice(0, 7) == m);
      setExpenses(list);
    } else {
      console.log(data, "hi");
      setExpenses(data);
    }
  };

  const handleDelete = async (ele) => {
    // console.log(ele._id);
     try {
      const res = await deleteData(ele._id);
      if (res.status === 200) {
        const newUpdatesPosts = expenses.filter((currpost) => {
          return currpost._id !== id;
        });
        setData(newUpdatesPosts);
        toast.success("Successfully Deleted");
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="flex flex-col gap-[20px] items-center p-[20px]">
      <div>
        <Toaster position="top-center" reverseOrder={false} />
      </div>
      <h1 className="text-[35px] font-medium">Show Expences</h1>
      <div>
        <input
          type="month"
          id="start"
          name="start"
          value={month}
          className="outline-none "
          onChange={(e) => handledata(e.target.value)}
        />
      </div>
      <div className=" w-[80%] flex justify-between items-center">
        <div className="text-green-600 text-[30px]  flex justify-center gap-[10px] items-center">
          <h1>Total Get Money :</h1>
          <h1>{expenses?.reduce((acc, cur) => acc + (cur.get? cur.amount:0), 0)}</h1>
        </div>
        <div className=" text-[30px]  flex justify-center gap-[10px] items-center">
          <h1>Now I Have :</h1>
          <h1>{expenses?.reduce((acc, cur) => acc + (cur.get? cur.amount:-cur.amount), 0)}</h1>
        </div>
          <div className="text-red-600 text-[30px]  flex justify-center gap-[10px] items-center">
          <h1>Tolat Spend Money :</h1>
          <h1>{expenses?.reduce((acc, cur) => acc + (!cur.get? cur.amount:0), 0)}</h1>
        </div>
      </div>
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
                  <tr className="hover:bg-gray-50" key={ele._id}>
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
                        onConfirm={() => handleDelete(ele)}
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
            No Data for this month
          </h1>
        ) : null}
      </div>
      <div >
        <FloatButton.Group shape="circle" style={{ insetInlineEnd: 24 }}>
          <Popover
            content={"Go to See all"}
            className="flex  cursor-pointer "
          >
            <Link to="/">
            <FloatButton
                icon={<ArrowRightOutlined />}
              />
            </Link>  
          </Popover>
          <FloatButton.BackTop visibilityHeight={0} />
        </FloatButton.Group>
      </div>
    </div>
  );
};
