// 
// import HeroSection from './components/HeroSection';
// import CryptoIntro from './components/CryptoIntro';
// import PiTechSection from './components/PiTechSection';
// import MobileAppSection from './components/MobileAppSection';
// import Footer from './components/Footer';
// function App() {
//   return (
//     <div>
//       
//       <HeroSection />
//       <CryptoIntro />
//       <PiTechSection />
//       <MobileAppSection />
//       <Footer />
//     </div>
//   );
// }

// export default App;


import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import VaildPage from "./components/Vaild";
import WalletPage from "./components/Wallet";

function App() {
  return (
    <div>
      <Router>
      <Routes>
        {/* Home with HeroSection */}
        <Route path="/" element={<Home />} />

        {/* Vaild Page */}
        <Route path="/Vaild" element={<VaildPage />} />

        {/* Wallet */}
        <Route path="/wallet" element={<WalletPage />} />
      </Routes>
    </Router>
    </div>
  );
}

export default App;
