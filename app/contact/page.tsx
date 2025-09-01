import React from "react";
import { Poppins } from "next/font/google";
import { MapPinIcon, PhoneIcon, EnvelopeIcon } from "@heroicons/react/24/outline";

const poppins = Poppins({
    subsets: ["latin"],
    weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

const Page = () => {
    return (
        <div className="w-full min-h-screen flex flex-col bg-black text-white px-6 md:px-20 py-20">
            {/* Heading */}
            <h1
                className={`${poppins.className} text-4xl md:text-7xl tracking-tighter text-center md:text-left w-full mb-16`}
            >
                <span className="text-yellow-400">Contact</span> Us
            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                {/* Contact Form */}
                <form className="p-10 shadow-lg flex flex-col gap-6 rounded-lg">
                    <div>
                        <label
                            className={`${poppins.className} block mb-2 text-lg font-medium`}
                        >
                            Name
                        </label>
                        <input
                            type="text"
                            placeholder="Your Name"
                            className={`w-full p-4 bg-black border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-yellow-400 rounded-lg ${poppins.className}`}
                        />
                    </div>
                    <div>
                        <label
                            className={`${poppins.className} block mb-2 text-lg font-medium`}
                        >
                            Email
                        </label>
                        <input
                            type="email"
                            placeholder="you@example.com"
                            className={`w-full p-4 bg-black border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-yellow-400 rounded-lg ${poppins.className}`}
                        />
                    </div>
                    <div>
                        <label
                            className={`${poppins.className} block mb-2 text-lg font-medium`}
                        >
                            Message
                        </label>
                        <textarea
                            placeholder="Write your message..."
                            className={`w-full p-4 bg-black border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-yellow-400 rounded-lg ${poppins.className}`}
                        ></textarea>
                    </div>
                    <button
                        type="submit"
                        className={`bg-yellow-400 text-black px-6 py-4 text-lg tracking-tighter font-medium hover:bg-stone-900 hover:text-white transition rounded-lg ${poppins.className}`}
                    >
                        Send Message
                    </button>
                </form>

                {/* Contact Info */}
                <div className="flex flex-col justify-center gap-8">
                    <div className="flex items-center gap-4">
                        <MapPinIcon className="w-8 h-8 text-yellow-400" />
                        <p className={`${poppins.className} text-lg`}>
                            Glencoe, Ballycummin Road, Raheen, Limerick
                        </p>
                    </div>
                    <div className="flex items-start gap-4">
                        <PhoneIcon className="w-8 h-8 text-yellow-400" />
                        <div className="flex flex-col gap-2">
                            <div className="flex items-center gap-2">
                                <p
                                    className={`${poppins.className} font-medium text-lg text-white`}
                                >
                                    Landline:
                                </p>
                                <a
                                    className={`${poppins.className} text-lg text-yellow-400`}
                                    href="tel:0868443039"
                                >
                                    061 229226
                                </a>
                            </div>
                            <div className="flex items-center gap-2">
                                <p
                                    className={`${poppins.className} font-medium text-lg text-white`}
                                >
                                    Colin:
                                </p>
                                <a
                                    className={`${poppins.className} text-lg text-yellow-400`}
                                    href="tel:0878443039"
                                >
                                    0878443039
                                </a>
                            </div>
                            <div className="flex items-center gap-2">
                                <p
                                    className={`${poppins.className} font-medium text-lg text-white`}
                                >
                                    Dave:
                                </p>
                                <a
                                    className={`${poppins.className} text-lg text-yellow-400`}
                                    href="tel:0872972839"
                                >
                                    086 8443039
                                </a>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <EnvelopeIcon className="w-8 h-8 text-yellow-400" />
                        <a
                            className={`${poppins.className} text-lg text-yellow-400`}
                            href="mailto:scanelec@gmail.com"
                        >
                            scanelec@gmail.com
                        </a>
                    </div>
                    <div className="mt-10">
                        <iframe
                            title="Google Maps"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2382.654774774774!2d-8.6591236841623!3d52.620833279835!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x485b5b0c1c1c1c1%3A0x1234567890abcdef!2sRaheen%2C%20Limerick!5e0!3m2!1sen!2sie!4v1673536940980!5m2!1sen!2sie"
                            className="w-full h-64 border-0 rounded-lg"
                            loading="lazy"
                        ></iframe>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Page;
