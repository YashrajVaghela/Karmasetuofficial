import React, { useEffect, useState } from 'react';  
import * as FaIcons from "react-icons/fa"; // Import all FontAwesome icons  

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

// Sample hero content array  
const heroContent = [  
    {  
        title: "FIND SKILLED",  
        subtitle: "SERVICE PROVIDERS",  
        description: "NEAR YOU IN MINUTES BY SEARCHING",  
        imageUrl: "https://images.unsplash.com/photo-1481555716071-8830d3e254ba?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEwNXx8fGVufDB8fHx8fA%3D%3D",  
    },  
    {  
        title: "HASSLE-FREE",  
        subtitle: "SERVICE REQUESTS",  
        description: "REAL-TIME NOTIFICATIONS & BOOKINGS",  
        imageUrl: "https://images.unsplash.com/photo-1489514354504-1653aa90e34e?q=80&w=1471&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",  
    },  
    {  
        title: "TRANSPARENT",  
        subtitle: "PRICING & TIMING",  
        description: "PAY BASED ON WORK DURATION",  
        imageUrl: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fHNlcnZpY2UlMjB3b3JrZXIlMjBpbmRpYW58ZW58MHx8MHx8fDI%3D",  

    },  
    {  
        title: "NATIONWIDE",  
        subtitle: "SERVICE PROVIDER NETWORK",  
        description: "CONNECTING PROFESSIONALS ACROSS INDIA",  
        imageUrl: "https://media.istockphoto.com/id/1322664436/photo/young-indian-businessman-with-his-freight-forward-lorry-or-truck.jpg?s=612x612&w=0&k=20&c=-HHrB2U0vFHL8Y-CsgjZ6mvGfZssc-oV9m4AUdL2JvM=",  
    },  
];  

const HeroSection = () => {  
    const [currentIndex, setCurrentIndex] = useState(0);  
    const [fade, setFade] = useState(false); // State for fade effect  

    useEffect(() => {  
        const interval = setInterval(() => {  
            setFade(true); // Start fade out  
            setTimeout(() => {  
                setCurrentIndex((prevIndex) => (prevIndex + 1) % heroContent.length);  
                setFade(false); // Start fade in  
            }, 300); // Match this duration with CSS transition duration  
        }, 2000); // Change slide every 3 seconds  

        return () => clearInterval(interval); // Clear interval on unmount  
    }, []);  

    return (  
        <div className="relative h-full bg-transparent overflow-hidden">  
            {/* Background Image with Low Opacity */}  
            <div  
                className={`absolute inset-0 z-10 bg-cover bg-blend-color-dodge bg-center transition-opacity duration-500 ${fade ? 'opacity-0' : 'opacity-60'}`}  
                style={{  
                    backgroundImage: `url(${heroContent[currentIndex].imageUrl})`,  
                }}  
            ></div>  
            {/* Text Section with Full Opacity */}  
            <div className={`relative z-20 flex flex-col lg:flex-row items-center lg:justify-between p-10 transition-opacity duration-500 ${fade ? 'opacity-0' : 'opacity-100'}`}>  
                <div className="flex flex-col justify-center text-center lg:text-left lg:w-1/2">  
                    <h1 className="text-3xl lg:text-6xl font-bold text-black">  
                        {heroContent[currentIndex].title}  
                        <br />  
                        {heroContent[currentIndex].subtitle}  
                        <br />  
                        {heroContent[currentIndex].description}  
                    </h1>  
                    <div className="mt-5">  
                        <span className="bg-[#04081a] text-white p-2 py-3 text-center rounded-lg">Register</span>  
                    </div>  
                </div>  
            </div>  

            {/* Carousel section */}  
            <div className="bg-gray-100 relative z-20 overflow-hidden">  
                <div className="flex space-x-4 overflow-x-auto py-10 px-4">  
                    {lowWageProfessions.map((item, index) => {  
                        const IconComponent = FaIcons[item.icon]; // Get icon component  
                        return (  
                            <div  
                                key={index}  
                                className="bg-white shadow-2xl rounded-lg flex-shrink-0 w-60 p-4 flex flex-col items-center"  
                            >  
                                {IconComponent && <IconComponent size={50} className="text-[#fcce4b]" />}  
                                <p className="mt-2 text-center font-semibold">{item.title}</p>  
                            </div>  
                        );  
                    })}  
                </div>  
            </div>  
        </div>  
    );  
};  

export default HeroSection;