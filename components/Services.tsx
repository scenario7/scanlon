import React from "react";
import {
  WrenchScrewdriverIcon,
  BoltIcon,
  BuildingOfficeIcon,
  LightBulbIcon,
  ShieldCheckIcon,
  ClockIcon,
} from "@heroicons/react/24/outline";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

const services = [
  {
    icon: (
      <BoltIcon className="w-12 h-12 text-yellow-500 group-hover:text-white" />
    ),
    title: "Fire Alarm Systems",
    desc: "Safe and reliable electrical wiring solutions for your home.",
    longDesc:
      "Our team supplies and installs certified fire alarm systems tailored to your building’s requirements. Serving Limerick, Ennis, and Clare, we ensure full compliance with Irish fire safety standards to protect lives and property. As a Safe Electric Registered Contractor with memberships in AECI, CWPS, and RECI, we deliver tested, certified, and reliable systems backed by professional workmanship.",
  },
  {
    icon: (
      <BuildingOfficeIcon className="w-12 h-12 text-yellow-500 group-hover:text-white" />
    ),
    title: "Commercial Projects",
    desc: "Full-scale electrical contracting for businesses and offices.",
    longDesc:
      "We specialize in handling commercial electrical projects of all sizes. Whether you're setting up a new office or upgrading an existing facility, our team ensures seamless integration of electrical systems to support your business operations.",
  },
  {
    icon: (
      <WrenchScrewdriverIcon className="w-12 h-12 text-yellow-500 group-hover:text-white" />
    ),
    title: "Installations & Upgrades",
    desc: "Professional installation of panels, outlets, and modern upgrades.",
    longDesc:
      "From installing new electrical panels to upgrading outdated systems, we provide professional services to enhance the functionality and safety of your property. Our team ensures that all installations meet the latest industry standards.",
  },
  {
    icon: (
      <LightBulbIcon className="w-12 h-12 text-yellow-500 group-hover:text-white" />
    ),
    title: "Emergency Lighting",
    desc: "Energy-efficient lighting design and installation for any space.",
    longDesc:
      "We design, install, and maintain emergency lighting systems to ensure safety and compliance in commercial, industrial, and residential settings. Covering Limerick, Ennis, and Clare, we make sure your premises meet Irish safety regulations for escape routes and emergency procedures. With certifications from Safe Electric, RECI, AECI, and CWPS, our team guarantees professional work that provides peace of mind during critical situations.",
  },
  {
    icon: (
      <ShieldCheckIcon className="w-12 h-12 text-yellow-500 group-hover:text-white" />
    ),
    title: "Periodic Testing",
    desc: "Thorough inspections to keep your property code-compliant.",
    longDesc:
      "We provide periodic testing services for homes across Limerick, Ennis, and Clare to ensure your electrical system is safe, efficient, and compliant with Irish regulations. Our inspections cover essential checks such as wiring condition, safety devices, and performance assessments that can support requirements like BER ratings, insurance compliance, and property sales. As a Safe Electric Registered Contractor and members of RECI, AECI, and CWPS, we guarantee reliable testing carried out by fully certified electricians.",
  },
  {
    icon: (
      <ClockIcon className="w-12 h-12 text-yellow-500 group-hover:text-white" />
    ),
    title: "EV Charger Installation",
    desc: "Fast response for urgent electrical issues—day or night.",
    longDesc:
      "We provide professional EV charger installations for homes, businesses, and industrial clients across Limerick, Ennis, and Clare. All installations are carried out to the highest safety standards, ensuring your charger is reliable, efficient, and fully compliant with Irish regulations. As a Safe Electric Registered Electrical Contractor (RECI) and proud members of AECI and CWPS, you can trust that every project meets strict industry standards. Our certifications guarantee that your installation is carried out by qualified, insured electricians who prioritise safety, compliance, and long-term performance.",
  },
];

const Services = () => {
  return (
    <div className="py-20 bg-white text-black">
      <div className="max-w-6xl mx-auto px-6">
        <h2
          className={`text-4xl font-semibold text-center mb-12 ${poppins.className} tracking-tighter`}
        >
          Our <span className="text-yellow-400">Services</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 ">
          {services.map((service, index) => (
            <div
              key={index}
              className="p-8 bg-gray-100 group hover:bg-black rounded-xl  hover:shadow-xl ring-2 ring-gray-200 hover:ring-0 transition-all"
            >
              <div className="flex items-center justify-between pb-5">
                <div className="mb-4 ">{service.icon}</div>
                <a href="/contact">
                    <button className={`md:hidden group-hover:block bg-yellow-400 px-3 py-2 ${poppins.className} tracking-tighter hover:outline-white md:outline-1 font-medium hover:bg-black hover:text-white transition`}>
                        Get Quote &rarr;
                    </button>
                </a>
              </div>
              <h3
                className={`text-2xl tracking-tighter group-hover:hidden mb-2 ${poppins.className}`}
              >
                {service.title}
              </h3>
              <p
                className={`text-gray-500 ${poppins.className} group-hover:hidden tracking-tighter`}
              >
                {service.desc}
              </p>
              <p
                className={`text-black ${poppins.className} group-hover:block md:pt-0 pt-2 md:text-white md:hidden block tracking-tighter`}
              >
                {service.longDesc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
