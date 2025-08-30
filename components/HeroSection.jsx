import React from "react";
import { Poppins } from "next/font/google";
import Marquee from "react-fast-marquee";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

const marqueeText = [
  "Licensed & Insured Electrical Experts",
  "24/7 Emergency Service Available",
  "Residential, Commercial & Industrial Solutions",
  "Over 20 Years of Experience",
  "Quality Workmanship, Guaranteed",
  "Energy-Efficient Installations & Upgrades",
  "Fast Response Times",
  "Customer Satisfaction is Our Priority",
];

const HeroSection = () => {
  return (
    <div
      style={{
        backgroundImage: `url('https://plus.unsplash.com/premium_photo-1685133855288-dbb7cfb45802?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      className="h-screen w-full flex flex-col items-center justify-between text-white text-center relative overflow-x-hidden"
    >
      {/* Overlay */}
      <div className="bg-gradient-to-b from-black via-black/60 to-black opacity-80 inset-0 absolute z-0"></div>

      <div className="z-20 py-10 flex items-center gap-3">
        <svg id="logo-15" width="49" height="48" viewBox="0 0 49 48" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M24.5 12.75C24.5 18.9632 19.4632 24 13.25 24H2V12.75C2 6.53679 7.03679 1.5 13.25 1.5C19.4632 1.5 24.5 6.53679 24.5 12.75Z" class="ccustom" fill="#FFDE21"></path> <path d="M24.5 35.25C24.5 29.0368 29.5368 24 35.75 24H47V35.25C47 41.4632 41.9632 46.5 35.75 46.5C29.5368 46.5 24.5 41.4632 24.5 35.25Z" class="ccustom" fill="#FFDE21"></path> <path d="M2 35.25C2 41.4632 7.03679 46.5 13.25 46.5H24.5V35.25C24.5 29.0368 19.4632 24 13.25 24C7.03679 24 2 29.0368 2 35.25Z" class="ccustom" fill="#FFDE21"></path> <path d="M47 12.75C47 6.53679 41.9632 1.5 35.75 1.5H24.5V12.75C24.5 18.9632 29.5368 24 35.75 24C41.9632 24 47 18.9632 47 12.75Z" class="ccustom" fill="#FFDE21"></path> </svg>
        <h1 className={`${poppins.className} tracking-tighter text-lg  font-semibold`}>Scanlon Electrical Contractors</h1>
      </div>
      {/* Hero Text */}
      <div className="flex flex-col items-center justify-center gap-10 relative z-10">
        <h1
          className={`${poppins.className} text-8xl/27 max-w-5xl tracking-tighter text-center w-full`}
        >
          Lighting the <span className="text-yellow-300">future</span> with
          precision and power.
        </h1>
        <p className={`${poppins.className} text-xl tracking-tight`}>
          Trusted Electrical Contractors Serving Our Community with Safety,
          Reliability, and Expertise.
        </p>
        <a href="">
          <button
            className={`bg-yellow-300 text-black px-6 py-3 text-lg tracking-tighter hover:bg-black hover:text-white transition flex items-center ${poppins.className}`}
          >
            Get a Quote
            <svg
              fill="none"
              strokeWidth="2.5"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="w-5 h-5 ml-2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25"
              ></path>
            </svg>
          </button>
        </a>
      </div>

      {/* Marquee */}
      <Marquee
        className="absolute bottom-0 w-full bg-black/40 py-3 z-20"
        speed={50}
        gradient={false}
        pauseOnHover
      >
        <div className="flex items-center gap-8">
          {marqueeText.map((text, index) => (
            <span
              key={index}
              className={`${poppins.className} text-lg tracking-tighter flex gap-3 items-center`}
            >
              {text} <span className="ml-3 mr-1 text-yellow-300">★</span>
            </span>
          ))}
        </div>
      </Marquee>
    </div>
  );
};

export default HeroSection;
