"use client";

import { MapPin, Phone, Mail } from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";
import Footer from "../components/Dashboard/Footer";

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Were here to help and answer any questions you might have.
        </p>
      </div>

      {/* Centered Form Layout */}
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-center">Send Us a Message</h2>
        <form className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block mb-2 font-medium">First Name</label>
              <input
                type="text"
                id="name"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-4 focus:ring-blue-300 transition-all duration-300 ease-in-out"
                required
              />
            </div>
            <div>
              <label htmlFor="last-name" className="block mb-2 font-medium">Last Name</label>
              <input
                type="text"
                id="last-name"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-4 focus:ring-blue-300 transition-all duration-300 ease-in-out"
              />
            </div>
          </div>

          <div>
            <label htmlFor="email" className="block mb-2 font-medium">Email</label>
            <input
              type="email"
              id="email"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-4 focus:ring-blue-300 transition-all duration-300 ease-in-out"
              required
            />
          </div>

          <div>
            <label htmlFor="subject" className="block mb-2 font-medium">Subject</label>
            <select
              id="subject"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-4 focus:ring-blue-300 transition-all duration-300 ease-in-out"
            >
              <option value="">Select a subject</option>
              <option value="account">Account Issues</option>
              <option value="payment">Payment Problems</option>
              <option value="listing">Listing Questions</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label htmlFor="message" className="block mb-2 font-medium">Message</label>
            <textarea
              id="message"
              rows={5}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-4 focus:ring-blue-300 transition-all duration-300 ease-in-out"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transform hover:scale-105 transition duration-300 font-medium"
          >
            Send Message
          </button>
        </form>
      </div>

      {/* Contact Info Section */}
      <div className="max-w-3xl mx-auto mt-12">
        <h2 className="text-2xl font-bold mb-6 text-center">Contact Information</h2>
        <div className="space-y-6">
          <div className="flex items-start">
            <div className="bg-blue-100 p-3 rounded-full mr-4">
              <MapPin className="text-blue-600 w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg mb-1">Our Office</h3>
              <p className="text-gray-600">123 Main Commercial Area, Block 6, Gulshan-e-Iqbal, Karachi, Pakistan</p>
            </div>
          </div>

          <div className="flex items-start">
            <div className="bg-blue-100 p-3 rounded-full mr-4">
              <Phone className="text-blue-600 w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg mb-1">Phone</h3>
              <p className="text-gray-600">+92 307 2263208 (Mon-Fri, 9am-6pm)</p>
            </div>
          </div>

          <div className="flex items-start">
            <div className="bg-blue-100 p-3 rounded-full mr-4">
              <Mail className="text-blue-600 w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg mb-1">Email</h3>
              <p className="text-gray-600">trustsellsupport@gmail.com | help@trustsell.com</p>
            </div>
          </div>
        </div>

        {/* Social Media Links */}
        <div className="mt-10 text-center">
          <h3 className="font-bold text-lg mb-4">Follow Us</h3>
          <div className="flex justify-center space-x-4">
            <a href="#" className="bg-gray-100 p-3 rounded-full hover:bg-gray-200 transition">
              <FaFacebookF className="text-blue-600" />
            </a>
            <a href="#" className="bg-gray-100 p-3 rounded-full hover:bg-gray-200 transition">
              <FaTwitter className="text-blue-400" />
            </a>
            <a href="#" className="bg-gray-100 p-3 rounded-full hover:bg-gray-200 transition">
              <FaInstagram className="text-pink-500" />
            </a>
            <a href="#" className="bg-gray-100 p-3 rounded-full hover:bg-gray-200 transition">
              <FaLinkedin className="text-blue-700" />
            </a>
          </div>
        </div>
      </div>
      <Footer/>
    </div>
  );
}
