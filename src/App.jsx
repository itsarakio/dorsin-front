import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import "./App.css";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Shop from "./pages/Shop";
import ProductPage from "./pages/ProductPage";
import Cart from "./pages/Cart";
import { createContext, useEffect, useState } from "react";
import ProductList from "./pages/ProductList";
import Contact from "./pages/Contact";
import Register from "./pages/Register";
import Login from "./pages/Login";
import { useSelector } from "react-redux";
import Profile from "./pages/Profile";
import { ToastContainer } from "material-react-toastify";
import { toastConfig } from "./alerter";
import "material-react-toastify/dist/ReactToastify.css";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import ResetPasswordNotice from "./pages/ResetPasswordNotice";
import NothingFound from "./pages/NothingFound";
import Success from "./pages/Success";
import ErrorPage from "./pages/ErrorPage";
import Footer from "./components/Footer";
import Rules from "./pages/Rules";
import { userRequest } from "./requestMethods";
import Customers from "./pages/Customers";
import Formul from "./pages/Formul";
export const searchContext = createContext();

function App() {
  const [searchs, setSearchs] = useState("");

  return (
    <searchContext.Provider value={{ searchs, setSearchs }}>
      <BrowserRouter>
        <MainContent />
      </BrowserRouter>
    </searchContext.Provider>
  );
}
function MainContent() {
  const location = useLocation();
  const isAuthPage =
    location.pathname === "/login" ||
    location.pathname === "/register" ||
    location.pathname === "/forgot-password";
  const user = useSelector((state) => state.user.currentUser);
  const [customer, setCustomer] = useState(null);

  
  useEffect(() => {

    const fetchUser = async () => {
      try {
        const res = await userRequest.get("/users/me/" + user._id);
        setCustomer(res.data.customer);
      } catch (err) {
        setCustomer(false); // fallback
      }
    };
    fetchUser();
  }, [user]);
  console.log(user , customer)
  return (
    <>
      {!isAuthPage && <Navbar />}

      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/products" element={<ProductList />} />
        <Route path="/products/:category" element={<Shop />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/success" element={<Success />} />
        <Route path="/error" element={<ErrorPage />} />
        <Route path="/cart" element={<Cart />} />
        <Route
          path="/login"
          element={user ? <Navigate to="/" replace /> : <Login />}
        />
        <Route
          path="/register"
          element={user ? <Navigate to="/" replace /> : <Register />}
        />
        <Route path="/rules" element={<Rules />} />
        <Route
          path="/forgot-password"
          element={user ? <Navigate to="/" replace /> : <ForgotPassword />}
        />
        <Route path="/customers/formulation/:id" element={<Formul/>}/>
        <Route
          path="/customers"
          element={<Customers/>}
        />
        <Route
          path="/profile"
          element={!user ? <Navigate to="/login" replace /> : <Profile />}
        />
        <Route path="*" element={<NothingFound status="404" />} />
      </Routes>

      {!isAuthPage && <Footer />}
      <ToastContainer {...toastConfig} />
    </>
  );
}

export default App;
