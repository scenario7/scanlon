import React from 'react'
import { Poppins } from 'next/font/google';

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

const sectors = [
    {
        "name": "Domestic",
        "description": "Providing top-notch electrical solutions for homes, ensuring safety, efficiency, and modern convenience.",
        "imageUrl": "https://images.unsplash.com/photo-1590327813360-fdbca9ec1cc6?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        "name": "Commercial",
        "description": "Providing top-notch electrical solutions for homes, ensuring safety, efficiency, and modern convenience.",
        "imageUrl": "https://images.unsplash.com/photo-1640238489584-621fcee3f155?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        "name": "Industrial",
        "description": "Providing top-notch electrical solutions for homes, ensuring safety, efficiency, and modern convenience.",
        "imageUrl": "https://images.unsplash.com/photo-1744113511604-235e7010981f?q=80&w=663&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    }
]

const Sectors = () => {
  return (
    <div className='w-full flex items-center'>
        {sectors.map((sector, index) => (
            <div key={index}
            style={{ backgroundImage: `url(${sector.imageUrl})` , backgroundPosition: 'center', backgroundSize: 'cover'}}
            className='relative w-full flex flex-col items-center justify-center h-96'
            >
                <div className='absolute inset-0 bg-black/60 z-0'></div>
                <div className='relative z-10 max-w-3xl text-center px-5'>
                    <h2 className={`text-3xl tracking-tighter font-medium text-white mb-4 ${poppins.className}`}>{sector.name}</h2>
                    <p className={`text-white/90 ${poppins.className} tracking-tighter`}>{sector.description}</p>
                </div>
            </div>
        ))}
    </div>
  )
}

export default Sectors