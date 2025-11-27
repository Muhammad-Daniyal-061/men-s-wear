import HomePage from "./pages/home/HomePage.jsx"
import PoloShirts from "./pages/Tshirts/PoloShirts.jsx";
import JeansPage from "./pages/jeans/JeansPage.jsx"
import EventWearingPage from "./pages/eventwearing/EventWearing.jsx"
import SneakersPage from "./pages/sneaker/Sneakers.jsx"
import KameezShalwar from "./pages/kameersharwar/KameezShalwar.jsx"
import WatchesPage from "./pages/watches/Watches.jsx"
import OfficialShirts from "./pages/officeShirts/OfficialShirts.jsx";
import NotFound from "./pages/notFound/NotFound.jsx";
import Products from "./pages/products/ProductsPage.jsx"
import Admin from "./pages/admin/Admin.jsx";
import SignupPage from "./pages/signUp/SignupPage.jsx";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "./pages/login/LoginPage.jsx";
import Cart from "../src/components/Cart.jsx"
import {JeanProvider} from "./context/jeanContext/jeans.jsx"
import Jean from "./Data/jeanData.js";
import CheckOut from "./pages/checkOut/CheckOut.jsx";
import ProductDetails from "./pages/productDetailsPage/ProductDetails.jsx"
import AboutUs from "./pages/aboutUs/AboutUs.jsx"
import HelpSupport from "./pages/help&suport/HelpSupport.jsx"
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();




function App() {
 
  const color = "bg-[#f4f3ee]"

 return (
    <JeanProvider>
        <QueryClientProvider client={queryClient}>
      <div className="bg-white">
        <Router>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/helpsupport" element={<HelpSupport />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:id" element={<ProductDetails />} />
            <Route path="/poloshirts" element={<PoloShirts />} />
            <Route path="/eventwearings" element={<EventWearingPage />} />
            <Route path="/sneakers" element={<SneakersPage />} />
            <Route path="/kameezshalwar" element={<KameezShalwar />} />
            <Route path="/watches" element={<WatchesPage />} />
            <Route path="/officialShirts" element={<OfficialShirts />} />
            <Route path="/jeans" element={<JeansPage />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkOut" element={<CheckOut />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Router>
      </div>
      </QueryClientProvider>
    </JeanProvider>
  );
}

export default App

