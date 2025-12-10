import React from "react";
import { FaInstagram, FaTwitter, FaFacebook, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <div className="w-full bg-white py-8 flex flex-col justify-center items-center relative">
      <h3 className="text-gray-700 text-lg font-semibold mb-4">Contact Us</h3>
      <div className="flex space-x-6">
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-500 text-2xl transition-colors duration-300 hover:text-pink-500"
        >
          <FaInstagram />
        </a>
        <a
          href="https://twitter.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-500 text-2xl transition-colors duration-300 hover:text-blue-400"
        >
          <FaTwitter />
        </a>
        <a
          href="https://facebook.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-500 text-2xl transition-colors duration-300 hover:text-blue-600"
        >
          <FaFacebook />
        </a>
        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-500 text-2xl transition-colors duration-300 hover:text-blue-700"
        >
          <FaLinkedin />
        </a>
      </div>
    </div>
  );
}

export default Footer;
