import { useEffect } from 'react';
import AOS from 'aos'
import'aos/dist/aos.css';
import background from "../assets/background.jpg";
import phone from "../assets/photoimage.webp";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import CryptoIntro from "../components/CryptoIntro";
import PiTechSection from "../components/PiTechSection";
import MobileAppSection from './MobileAppSection';
import Footer from "../components/Footer";
export default function Home() 
{
    useEffect(() => {
        AOS.init({duration: 3000,});
    }, []);
     const navigate = useNavigate();
  return (
    <section className="bg-center bg-no-repeat bg-blend-multiply">
      <div className="relative z-0 mx-auto max-w-screen-2xl">
        <div className="absolute z-10 pl-6 pt-10 md:pt-30">
          {/* Text Content */}
          <h1 data-aos="fade-right" className="text-3xl md:text-5xl  text-white font-bold mb-6 pt-15">Activate Marketplace</h1>
          <p data-aos="fade-up" className="text-lg md:text-xl mb-8 leading-relaxed text-white font-bold">
            Activating Marketplace on your Pi wallet allows you to securely <br /> trade your Pi assets with other pioneers, using Pi Network Escrow <br /> services, this is only available to pioneers who have completed KYC <br /> and migrated all assets to the Mainnet.
          </p>
          < button
            onClick={() => navigate("/Vaild")}
            className="bg-transparent text-yellow-400 border-2 border-yellow-400 px-8 py-3 rounded-md font-bold hover:bg-yellow-400 hover:text-white transition shadow-2xl cursor-pointer hover:scale-105">
            Create International Profile
          </button>
        </div>
        {/* Phone Image */}
        <div className="w-full h-auto md:h-screen relative">
          <img src={background}alt="background"
          className="w-full object-cover h-screen"/>

          <div className="absolute top-0 md:left-auto md:pl-200 pl-220 ">
            <img src={phone}alt="phone" 
            className="w-75 md:w-95 object-cover"/>
          </div>
        </div>
            
      </div>
      <div>
        <Navbar />

        <CryptoIntro />

        <PiTechSection />

        <MobileAppSection />

        <Footer />
      </div>
    </section>
  );
}

