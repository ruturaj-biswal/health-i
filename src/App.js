import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Symptom from "./pages/Symptom";
import Voice from "./pages/Voice";
import Scanner from "./pages/Scanner";
import Dashboard from "./pages/Dashboard";
import About from "./pages/About";
import Video from "./pages/Video";
import HospitalFinder from "./pages/HospitalFinder";
import DigitalRecords from "./pages/DigitalRecords";
import MentalHealth from "./pages/MentalHealth";
import Ambulance from "./pages/Ambulance";
import Chatbot from "./pages/Chatbot";
import Consultation from "./pages/Consultation";

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
        <Route path="/symptom" element={<PageWrapper><Symptom /></PageWrapper>} />
        <Route path="/voice" element={<PageWrapper><Voice /></PageWrapper>} />
        <Route path="/scanner" element={<PageWrapper><Scanner /></PageWrapper>} />
        <Route path="/dashboard" element={<PageWrapper><Dashboard /></PageWrapper>} />
        <Route path="/about" element={<PageWrapper><About /></PageWrapper>} />
        <Route path="/video" element={<PageWrapper><Video /></PageWrapper>} />
        <Route path="/hospitalfinder" element={<PageWrapper><HospitalFinder /></PageWrapper>} />
        <Route path="/records" element={<PageWrapper><DigitalRecords /></PageWrapper>} />
        <Route path="/mental" element={<PageWrapper><MentalHealth /></PageWrapper>} />
        <Route path="/ambulance" element={<PageWrapper><Ambulance /></PageWrapper>} />
        <Route path="/chatbot" element={<PageWrapper><Chatbot /></PageWrapper>} />
        <Route path="/consultation" element={<PageWrapper><Consultation /></PageWrapper>} />
      </Routes>
    </AnimatePresence>
  );
}

function PageWrapper({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.3 }}
      style={{ minHeight: "80vh", paddingTop: "90px" }}
    >
      {children}
    </motion.div>
  );
}

function App() {
  return (
    <Router>
      <Navbar />
      <AnimatedRoutes />
      <Footer />
    </Router>
  );
}

export default App;
