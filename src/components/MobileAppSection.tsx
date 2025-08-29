import { useEffect } from 'react';
import aos from 'aos';
import'aos/dist/aos.css';
import phoneImg from "../assets/appImage.jpg";
import googlePlay from "../assets/googleplay.png";
import appStore from "../assets/appstore.png";

export default function MobileAppSection() {
    useEffect(() => {
        aos.init({duration: 3000, once: false});
    }, []);
  return (
    <section className="bg-gradient-to-r from-[#2e005c] via-[#9b2c9c] to-[#6a1b9a] text-white py-16 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row-reverse items-center gap-10">
        
        {/* Image on top (mobile), right (desktop) */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img src={phoneImg} alt="Phone" className="w-60 md:w-120 shadow-2xl" />
        </div>

        {/* Text */}
        <div className="w-full md:w-1/2 text-center md:text-left">
          <h2 data-aos="fade-right" className="text-3xl md:text-4xl font-bold text-yellow-300 mb-4">
            Download the mobile app to start mining today! Join now.
          </h2>
          <p className="mb-2 text-sm md:text-base font-medium">
            Keep your money! Mining Pi is free.
          </p><p className="mb-4 text-sm md:text-base font-medium">
            All you need is an invitation from an existing trusted member on the network. 
            If you have an invitation, you can download the mobile app below.
          </p>

          {/* Store Buttons */}
          <div className="flex justify-center md:justify-start flex-wrap">
            <a href="https://play.google.com/store/apps/details?id=com.blockchainvault">
                <img src={googlePlay} alt="Google Play" className="w-48 shadow-2xl hover:scale-110" />
            </a>
            <a href="https://itunes.apple.com/us/app/pi-network/id1445472541">
                <img src={appStore} alt="App Store" className="w-45 shadow-2xl hover:scale-110" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
