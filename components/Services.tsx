import React from "react";
import { WrenchScrewdriverIcon, BoltIcon, BuildingOfficeIcon, LightBulbIcon, ShieldCheckIcon, ClockIcon } from "@heroicons/react/24/outline";
import { Poppins } from 'next/font/google';

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

const services = [
  {
    icon: <BoltIcon className="w-12 h-12 text-yellow-500" />,
    title: "Residential Wiring",
    desc: "Safe and reliable electrical wiring solutions for your home.",
  },
  {
    icon: <BuildingOfficeIcon className="w-12 h-12 text-yellow-500" />,
    title: "Commercial Projects",
    desc: "Full-scale electrical contracting for businesses and offices.",
  },
  {
    icon: <WrenchScrewdriverIcon className="w-12 h-12 text-yellow-500" />,
    title: "Installations & Upgrades",
    desc: "Professional installation of panels, outlets, and modern upgrades.",
  },
  {
    icon: <LightBulbIcon className="w-12 h-12 text-yellow-500" />,
    title: "Lighting Solutions",
    desc: "Energy-efficient lighting design and installation for any space.",
  },
  {
    icon: <ShieldCheckIcon className="w-12 h-12 text-yellow-500" />,
    title: "Safety Inspections",
    desc: "Thorough inspections to keep your property code-compliant.",
  },
  {
    icon: <ClockIcon className="w-12 h-12 text-yellow-500" />,
    title: "24/7 Emergency Repairs",
    desc: "Fast response for urgent electrical issues—day or night.",
  },
];

const Services = () => {
  return (
    <div className="py-20 bg-white text-black">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className={`text-4xl font-semibold text-center mb-12 ${poppins.className} tracking-tighter`}>
          Our <span className="text-yellow-400">Services</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <div
              key={index}
              className="p-8 bg-gray-100 rounded-xl shadow-sm hover:shadow-xl transition"
            >
              <div className="mb-4">{service.icon}</div>
              <h3 className={`text-2xl tracking-tighter mb-2 ${poppins.className}`}>{service.title}</h3>
              <p className={`text-gray-400 ${poppins.className} tracking-tighter`}>{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
