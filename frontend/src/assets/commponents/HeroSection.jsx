import React, { useEffect, useState } from 'react';  
import * as FaIcons from "react-icons/fa";  

// Community array with professions and icons  
const lowWageProfessions = [  
    { title: "Construction Laborer", icon: "FaHardHat" },  
    { title: "Farm Worker", icon: "FaTractor" },  
    { title: "Domestic Helper", icon: "FaBroom" },  
    { title: "Security Guard", icon: "FaUserShield" },  
    { title: "Sanitation Worker", icon: "FaTrash" },  
    { title: "Rickshaw Puller", icon: "FaBicycle" },  
    { title: "Delivery Person", icon: "FaMotorcycle" },  
    { title: "Street Vendor", icon: "FaStore" },  
    { title: "Tailor", icon: "FaCut" },  
    { title: "Weaver", icon: "FaFeather" },  
    { title: "Factory Worker", icon: "FaIndustry" },  
    { title: "Electrician", icon: "FaBolt" },  
    { title: "Plumber", icon: "FaWrench" },  
    { title: "Carpenter", icon: "FaHammer" },  
    { title: "Auto Driver", icon: "FaTaxi" },  
    { title: "Maid", icon: "FaHandsWash" },  
    { title: "Mechanic", icon: "FaTools" },  
    { title: "Gardener", icon: "FaTree" },  
    { title: "Fisherman", icon: "FaFish" },  
    { title: "Barber", icon: "FaCut" },  
    { title: "Painter", icon: "FaPaintRoller" },  
    { title: "Cobblers", icon: "FaShoePrints" },  
    { title: "Milkman", icon: "FaTint" },  
];  

// Hero content array  
const heroContent = [  
    {  
        title: "FIND SKILLED",  
        subtitle: "SERVICE PROVIDERS",  
        description: "Near you in minutes by searching",  
        imageUrl: "https://images.unsplash.com/photo-1481555716071-8830d3e254ba?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEwNXx8fGVufDB8fHx8fA%3D%3D",  
    },  
    {  
        title: "HASSLE-FREE",  
        subtitle: "SERVICE REQUESTS",  
        description: "Real-time notifications & bookings",  
        imageUrl: "https://images.unsplash.com/photo-1489514354504-1653aa90e34e?q=80&w=1471&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",  
    },  
    {  
        title: "TRANSPARENT",  
        subtitle: "PRICING & TIMING",  
        description: "Pay based on work duration",  
        imageUrl: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fHNlcnZpY2UlMjB3b3JrZXIlMjBpbmRpYW58ZW58MHx8MHx8fDI%3D",  
    },  
    {  
        title: "NATIONWIDE",  
        subtitle: "SERVICE NETWORK",  
        description: "Connecting professionals across India",  
        imageUrl: "https://media.istockphoto.com/id/1322664436/photo/young-indian-businessman-with-his-freight-forward-lorry-or-truck.jpg?s=612x612&w=0&k=20&c=-HHrB2U0vFHL8Y-CsgjZ6mvGfZssc-oV9m4AUdL2JvM=",  
    },  
];  

const HeroSection = () => {  
    const [currentIndex, setCurrentIndex] = useState(0);  
    const [fade, setFade] = useState(false);  

    useEffect(() => {  
        const interval = setInterval(() => {  
            setFade(true);  
            setTimeout(() => {  
                setCurrentIndex((prevIndex) => (prevIndex + 1) % heroContent.length);  
                setFade(false);  
            }, 500);  
        }, 3000);  

        return () => clearInterval(interval);  
    }, []);  

    return (  
        <div className="relative bg-transparent overflow-hidden">  
            {/* Hero Section Container - Adjusted for Navbar */}  
            <div className="relative h-[calc(100vh-80px)] md:h-[calc(100vh-96px)] w-full">  
                {/* Background Image with Overlay and Blur */}  
                <div  
                    className={`absolute inset-0 z-10 bg-cover bg-center transition-opacity duration-500 ${fade ? 'opacity-0' : 'opacity-100'} backdrop-blur-sm bg-black/60`}  
                    style={{  
                        backgroundImage: `url(${heroContent[currentIndex].imageUrl})`,  
                        backgroundSize: 'cover',  
                        backgroundPosition: 'center',  
                        backgroundRepeat: 'no-repeat',  
                        height: '100%', // Fill the adjusted container  
                    }}  
                ></div>  
                {/* Text Section - Centered on Mobile, Left on Desktop */}  
                <div className="relative z-20 flex flex-col items-center justify-center p-6 lg:p-16 h-full md:items-start">  
                    <div className={`flex flex-col justify-center max-w-2xl text-center md:text-left transition-opacity duration-500 ${fade ? 'opacity-0' : 'opacity-100'}`}>  
                        <h1 className="text-3xl lg:text-6xl font-bold text-black mb-4 leading-tight">  
                            {heroContent[currentIndex].title}  
                            <br />  
                            {heroContent[currentIndex].subtitle}  
                        </h1>  
                        <p className="text-base lg:text-xl text-black mb-6">  
                            {heroContent[currentIndex].description}  
                        </p>  
                        <div>  
                            <button className="bg-[#fcce4b] text-[#04081a] px-6 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition duration-300">  
                                Register Now  
                            </button>  
                        </div>  
                    </div>  
                </div>  
            </div>  

            {/* Carousel Section */}  
            <div className="bg-gray-100 relative z-20 overflow-hidden mt-0">  
                <div className="flex space-x-4 overflow-x-auto py-12 px-6 snap-x snap-mandatory">  
                    {lowWageProfessions.map((item, index) => {  
                        const IconComponent = FaIcons[item.icon];  
                        return (  
                            <div  
                                key={index}  
                                className="bg-white shadow-lg rounded-lg flex-shrink-0 w-56 p-6 flex flex-col items-center snap-center hover:shadow-xl transition-shadow duration-300"  
                            >  
                                {IconComponent && <IconComponent size={48} className="text-[#fcce4b] mb-4" />}  
                                <p className="text-center font-semibold text-gray-800">{item.title}</p>  
                            </div>  
                        );  
                    })}  
                </div>  
            </div>  
        </div>  
    );  
};  

export default HeroSection;