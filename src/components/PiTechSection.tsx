import { useEffect } from 'react';
import AOS from 'aos'
import'aos/dist/aos.css';
import piTechImage from "../assets/Tech.png";
import { FaProjectDiagram, FaMobileAlt, FaGlobe } from "react-icons/fa";

export default function PiSection() {
    useEffect(() => {
        AOS.init({duration: 3000, once: false});
    }, []);
  return (
    <section className="px-6 py-16 md:py-24 max-w-7xl mx-auto">
      <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12">
        
        {/* Text */}
        <div className="md:w-1/2 text-center md:text-left">
          <h2 className="text-3xl md:text-5xl font-bold text-purple-900 mb-4">
            Pi makes crypto mining easy.
          </h2>
          <p className="text-lg text-gray-700 mb-6 font-medium">
            Breakthrough tech allows you to mine Pi on your phone without draining your battery.
          </p>
          <a
            href="https://corefirstnet.com/et/white-paper/index.html"
            className="hover:scale-110 inline-block bg-purple-900 hover:bg-purple-700 text-white text-lg font-medium px-6 py-3 rounded transition shadow-2xl"
          >
            Learn the tech behind Pi →
          </a>
        </div>

        {/* Image */}
        <div className="md:w-1/2 flex justify-center">
          <img src={piTechImage} alt="Pi Tech" className="max-w-full h-auto" />
        </div></div>

      {/* Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 text-center">
        <div data-aos="fade-up" className="p-6 rounded-lg shadow-2xl ">
          <FaProjectDiagram className="text-purple-900 text-9xl mx-auto mb-4" />
          <h4 className="text-2xl font-semibold mb-2 text-gray-700">Decentralized</h4>
          <p className="text-gray-700 font-medium">
            Secure, immutable, non- <br />counterfeitable and interoperable <br /> digital money.
          </p>
        </div>
        <div data-aos="fade-up" className="p-6 shadow-2xl rounded-lg">
          <FaMobileAlt className="text-purple-900 text-9xl mx-auto mb-4" />
          <h4 className="text-2xl font-semibold mb-2 text-gray-700">Mobile First</h4>
          <p className="text-gray-700 font-medium">
            Mine Pi directly on your <br /> phone easily and securely.
          </p>
        </div>
        <div data-aos="fade-up" className="p-6 shadow-2xl rounded-lg">
          <FaGlobe className="text-purple-900 text-9xl mx-auto mb-4" />
          <h4 className="text-2xl font-semibold mb-2 text-gray-700">User & Planet-Friendly</h4>
          <p className="text-gray-700  font-medium">
            Energy-efficient digital <br /> currency accessible to everyone.
          </p>
        </div>
      </div>
    </section>
  );
}
