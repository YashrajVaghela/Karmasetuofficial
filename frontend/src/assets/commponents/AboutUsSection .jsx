import React, { useEffect, useState } from 'react';  

// TypingEffect Component  
const TypingEffect = ({ text, speed, onComplete }) => {  
    const [displayText, setDisplayText] = useState('');  

    useEffect(() => {  
        let index = 0;  
        const interval = setInterval(() => {  
            if (index < text.length) {  
                setDisplayText((prev) => prev + text.charAt(index));  
                index++;  
            } else {  
                clearInterval(interval);  
                if (onComplete) {  
                    onComplete(); // Call onComplete when finished  
                }  
            }  
        }, speed);  

        return () => clearInterval(interval); // Cleanup on unmount  
    }, [text, speed, onComplete]);  

    return <span>{displayText}</span>;  
};  

// AboutUsSection Component  
const AboutUsSection = () => {  
    const [showSecondLine, setShowSecondLine] = useState(false);  

    const firstLine = "At our core, we are dedicated to connecting you with highly skilled service providers in your area. Our mission is to make services accessible and affordable for everyone. We strive to revolutionize the way you find and interact with service providers, offering a seamless experience tailored to your needs.";  

    return (  
        <div className="py-10 bg-gradient-to-r from-[#070a13] to-[#0a0600]">  
            <h2 className="text-center text-5xl font-bold text-gray-400 mb-6">About Us</h2>  
            
            <p className="max-w-2xl mx-auto text-center text-lg text-gray-500 mb-4 px-4">  
                <TypingEffect   
                    text={firstLine}   
                    speed={50}   
                    onComplete={() => setShowSecondLine(true)} // Trigger to show second line  
                />  
            </p>  
            
            
            
            <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-4">  
                <span className="bg-white text-[#fcce4b] px-6 py-3 rounded-full shadow-md hover:shadow-lg transition-shadow duration-300">  
                    Discover More  
                </span>  
                <span className="border-2 border-gray-400 text-gray-700 px-6 py-3 rounded-full hover:bg-gray-100 transition duration-300">  
                    Our Values  
                </span>  
            </div>  
        </div>  
    );  
};  

export default AboutUsSection;