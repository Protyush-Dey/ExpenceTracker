import { useState } from "react";


import AddExpences from "./AddExpences";
import { SeeExpences } from "./SeeExpences";
import { Route , Routes } from "react-router";

function App() {
  return (
    <>
    {/* <AddExpences/>
    <SeeExpences/> */}
    <Routes>
      <Route path="/" element={<AddExpences/>} />
    <Route path="/AllExpenses" element={<SeeExpences/>} />
    </Routes>
    
    </>
  );
}

export default App;
