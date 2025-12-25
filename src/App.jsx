
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Filterpage from "./Components/FilterPage/Filterpage";
import Home from "./Pages/Home/Home";
import Login from "./Pages/Login/Login";
import Signup from "./Pages/SignUp/Signup";
import Navigation from "./Components/Navigation/Navigation";
import Footer from "./Components/Footer/Footer";
import ProductPage from "./Pages/ProductPage/ProductPage";
import ProductDetails from "./Pages/ProductDetails/ProductDetails";
import Fabric from "./Pages/Fabric/Fabric";
import PPWoven from "./Pages/PPWoven/PPWoven";
import JumboBag from "./Pages/JumboBags/JumboBag";
import CarryBag from "./Pages/CarryBag/CarryBag";
import Tarpaulin from "./Pages/Tarpaulin/Tarpaulin";
import Liner from "./Pages/Liner/Liner";
import ConfirmPage from "./Pages/Confirmation/ConfirmPage";
import Dashboard from "./Pages/Dashboard/Dashboard";
import Profile from "./Pages/Profile/Profile";
import BoxBag from "./Pages/BoxBag/BoxBag";
function App() {

  return (
    <BrowserRouter>
     <Navigation/>
      <Routes>
          <Route path="/">
              <Route index element={<Home/>} />
              <Route path="filterpage" element={<Filterpage/>}/>
              <Route path="login" element={<Login/>}/>
              <Route path="signup" element={<Signup/>}/>
              <Route path="product" element={<ProductPage/>}/>
              <Route path="productdetails" element={<ProductDetails/>}/>
              <Route path="fabric" element={<Fabric/>}/>
              <Route path="ppwoven" element={<PPWoven/>}/>
              <Route path="jumbobag" element={<JumboBag/>}/>
              <Route path="carrybag" element={<CarryBag/>}/>
              <Route path="tarpaulin" element={<Tarpaulin/>}/>
              <Route path="liner" element={<Liner/>}/>
              <Route path="boxbag" element={<BoxBag/>}/>
              <Route path="confirm" element={<ConfirmPage/>}/>
              <Route path="dashboard" element={<Dashboard/>}/>
              <Route path="Profile" element={<Profile/>}/>
          </Route>
      </Routes>
      <Footer/>   
    </BrowserRouter>
  )
}

export default App
