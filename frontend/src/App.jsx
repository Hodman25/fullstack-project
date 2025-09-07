import Dash from "./Dashboard/Dash"
import { Route, Routes } from "react-router-dom";
import Product from "./Dashboard/Product";
import Addproduct from "./Dashboard/Addproduct";
import Updateproduct from "./Dashboard/Updateproduct";
import Home from "./pages/Home";
import Header from "./components/Header";

function App() {

  return (
    <>

    {/* <Header /> */}

    {/* <Dash />  */}
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/dashboard" element={<Dash />} />
      <Route path="/product" element={<Product />} />
      <Route path="/addproduct" element={<Addproduct />} />
      <Route path="/update/product/:id" element={<Updateproduct />} />
    </Routes>

    
   

    </>
  )
}

export default App
