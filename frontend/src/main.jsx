import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import Layout from './Layout.jsx'
import LandingPage from './pages/landingpage.jsx'
import Signup from './Signup.jsx'
import Login from './Login.jsx'
import Home from './pages/home.jsx'
import VideoStreampage from './pages/VideoStreampage.jsx'
import store from './store/store.js'
import {Provider} from "react-redux";

createRoot(document.getElementById('root')).render(
 
    <Provider store={store}>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
        </Route>
        <Route path="/home" element={<Home />} />
        <Route path="/watch/:VideoId" element={<VideoStreampage />} />
      </Routes>
    </BrowserRouter>
    </Provider>
 
)
