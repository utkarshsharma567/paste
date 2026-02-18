import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Paste from "./components/Paste";
import ViewPaste from "./components/ViewPaste";
import Layout from "./components/Layout";
import  { Toaster } from 'react-hot-toast';

const App = () => {
  return (
    <div>
    <Routes>
      {/* Parent route */}
      <Route path="/" element={<Layout />}>
        
        {/* Child routes */}
        <Route index element={<Home />} />
        <Route path="pastes" element={<Paste />} />
        <Route path="pastes/:id" element={<ViewPaste />} />

      </Route>
    </Routes>
    <Toaster
  position="top-center"
  reverseOrder={false}
  gutter={8}
  containerClassName=""
  containerStyle={{}}
  toasterId="default"
  toastOptions={{
    // Define default options
    className: '',
    duration: 5000,
    removeDelay: 1000,
    style: {
      background: 'black',
      color: '#fff',
    },

    // Default options for specific types
    success: {
      duration: 3000,
      iconTheme: {
        primary: 'green',
        secondary: 'black',
      },
    },
  }}
/>
    </div>
  );
};

export default App;
