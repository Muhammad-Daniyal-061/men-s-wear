import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {CartProvider} from "./context/cardContext/CartContext.jsx"
import {GoogleOAuthProvider} from "@react-oauth/google"


createRoot(document.getElementById('root')).render(
  <GoogleOAuthProvider clientId='33186512810-vcf8o64sc3tfcb2clnhjjfcifdl0pcbn.apps.googleusercontent.com'>
    <CartProvider>
    <App />
    </CartProvider>
    </GoogleOAuthProvider>
 
)
