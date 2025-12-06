"use client";


import Image from "next/image";
import { CheckCircle } from "lucide-react";
import Link from "next/link";
import Footer from "../components/Dashboard/Footer";

export default function AboutPage() {
  const features = [
    "Secure payment system with escrow protection",
    "Verified seller profiles with trust badges",
    "24/7 customer support via chat, email, and phone",
    "Easy 7-day return policy for buyers",
    "Price comparison tools for best deals",
    "Secure meetup options with seller ratings",
    "Advanced fraud detection system",
    "Mobile app for buying/selling on the go"
  ];

  const stats = [
    { value: "2M+", label: "Active Users" },
    { value: "500K+", label: "Daily Listings" },
    { value: "150+", label: "Categories" },
    { value: "95%", label: "Satisfaction Rate" },
    { value: "24/7", label: "Support Available" }
  ];

  const teamMembers = [
    {
      name: "Muhammad Bilal",
      role: "IT Student",
      description: "Frontend development and user experience",
      image: "/webpicture/bilal.jpg"
    },
    {
      name: "Muhammad Mehmood",
      role: "IT Student",
      description: "Backend systems and database management",
      image: "/webpicture/mehmood.jpg"
    },
    {
      name: "Muhammad Maarije",
      role: "IT Student",
      description: "Mobile application development",
      image: "/webpicture/maarije.jpg"
    },
    {
      name: "Muhammad Waqas",
      role: "IT Student", 
      description: "Customer support and community management",
      image: "/webpicture/waqas.jpg"
    }
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-4">About Trust Sell</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Pakistans most trusted marketplace for buying and selling goods
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
        <div>
          <h2 className="text-3xl font-bold mb-6">Our Story</h2>
          <p className="text-gray-600 mb-6">
            Founded in 2025 by four IT students, Trust Sell began as a project to create Pakistans safest online marketplace. 
            We recognized the need for a platform where trust and transparency were the top priorities.
          </p>
          <p className="text-gray-600 mb-6">
            What started as a student project has now grown to serve thousands of users across Pakistan, helping them buy and sell 
            everything from electronics to vehicles with complete peace of mind.
          </p>
        </div>
        <div className="relative h-96 rounded-xl overflow-hidden">
          <Image
            src="/webpicture/office.jpeg"
            alt="Our office space"
            fill
            className="object-cover"
          />
        </div>
      </div>

      <div className="bg-blue-50 rounded-2xl p-12 mb-20">
        <h2 className="text-3xl font-bold mb-8 text-center">Why Choose Trust Sell?</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <p className="text-4xl font-bold text-blue-600 mb-2">{stat.value}</p>
              <p className="text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-20">
        <h2 className="text-3xl font-bold mb-8 text-center">Our Features</h2>
        <div className=" gap-12 items-center">
          <div className="flex justify-center">
            <ul className="space-y-4 text-center">
              {features.map((feature, index) => (
                <li key={index} className="flex items-center justify-center">
                  <CheckCircle className="text-green-500 w-6 h-6 mr-3 flex-shrink-0" />
                  <span className="text-gray-700 text-lg">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mb-20">
        <h2 className="text-3xl font-bold mb-8 text-center">Our Team</h2>
        <p className="text-gray-600 text-center max-w-3xl mx-auto mb-8">
          Were four IT students passionate about creating a better marketplace experience
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-sm text-center">
              <div className="relative h-64 w-full mb-4 rounded-lg overflow-hidden">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-xl font-bold mb-1">{member.name}</h3>
              <p className="text-blue-600 mb-3">{member.role}</p>
              <p className="text-gray-600">{member.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gray-50 rounded-2xl p-12">
        <h2 className="text-3xl font-bold mb-8 text-center">Start Exploring Today</h2>
        <p className="text-gray-600 text-center max-w-3xl mx-auto mb-8">
          Discover amazing deals from sellers across Pakistan
        </p>
        <div className="flex justify-center">
          <Link 
            href="/ads" 
            className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Browse Listings
          </Link>
        </div>
      </div>
      <Footer/>
    </div>
  );
}