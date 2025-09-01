import React from "react";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

const CustomFooter = () => {
  return (
    <div className="w-full flex items-center justify-between px-10 bg-white text-white text-center py-10">
      <div className="flex flex-col md:items-start">
        <div className="z-20 py-5 flex md:flex-row flex-col items-center md:items-start gap-3">
          <svg
            id="logo-15"
            width="49"
            height="48"
            viewBox="0 0 49 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {" "}
            <path
              d="M24.5 12.75C24.5 18.9632 19.4632 24 13.25 24H2V12.75C2 6.53679 7.03679 1.5 13.25 1.5C19.4632 1.5 24.5 6.53679 24.5 12.75Z"
              fill="#FFDE21"
            ></path>{" "}
            <path
              d="M24.5 35.25C24.5 29.0368 29.5368 24 35.75 24H47V35.25C47 41.4632 41.9632 46.5 35.75 46.5C29.5368 46.5 24.5 41.4632 24.5 35.25Z"
              fill="#FFDE21"
            ></path>{" "}
            <path
              d="M2 35.25C2 41.4632 7.03679 46.5 13.25 46.5H24.5V35.25C24.5 29.0368 19.4632 24 13.25 24C7.03679 24 2 29.0368 2 35.25Z"
              fill="#FFDE21"
            ></path>{" "}
            <path
              d="M47 12.75C47 6.53679 41.9632 1.5 35.75 1.5H24.5V12.75C24.5 18.9632 29.5368 24 35.75 24C41.9632 24 47 18.9632 47 12.75Z"
              fill="#FFDE21"
            ></path>{" "}
          </svg>
          <div className="flex flex-col items-center md:items-start">
            <h1
              className={`${poppins.className} tracking-tighter text-lg text-black text-center font-semibold`}
            >
              Scanlon Electrical Contractors
            </h1>
            <div className="flex flex-col md:items-start items-center gap-1 mt-2">
              <div className="flex items-center gap-1 text-center">
                <p
                  className={`${poppins.className} tracking-tight font-medium text-sm text-black`}
                >
                  Landline :
                </p>
                <a
                  className={`${poppins.className} tracking-tighter text-sm text-black`}
                  href="tel:0868443039"
                >
                  061 229226
                </a>
              </div>
              <div className="flex items-center gap-1 text-center">
                <p
                  className={`${poppins.className} tracking-tight font-medium text-sm text-black`}
                >
                  Colin :
                </p>
                <a
                  className={`${poppins.className} tracking-tighter text-sm text-black`}
                  href="tel:0878443039"
                >
                  0878443039
                </a>
              </div>
              <div className="flex items-center gap-1 text-center">
                <p
                  className={`${poppins.className} tracking-tight font-medium text-sm text-black`}
                >
                  Dave :
                </p>
                <a
                  className={`${poppins.className} tracking-tighter text-sm text-black`}
                  href="tel:0872972839"
                >
                  086 8443039
                </a>
              </div>
              <div className="flex items-center gap-1 text-center">
                <p
                  className={`${poppins.className} tracking-tight font-medium text-sm text-black`}
                >
                  Email :
                </p>
                <a
                  className={`${poppins.className} tracking-tighter text-sm text-black`}
                  href="mailto:scanelec@gmail.com"
                >
                  scanelec@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
        <p className={`text-black/90 ${poppins.className} tracking-tighter`}>
          &copy; {new Date().getFullYear()} Scanlon Electrical Contractors. All
          rights reserved.
        </p>
      </div>
    </div>
  );
};

export default CustomFooter;
