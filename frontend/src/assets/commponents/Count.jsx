// src/StatsCard.js  
import React from 'react';  

const StatsCard = () => {  
    const stats = [  
        { label: 'Users', count: 1200 },  
        { label: 'Community Members', count: 450 },  
        { label: 'Visitors', count: 3000 },  
        { label: 'Active Projects', count: 75 },  
    ];  

    return (  
        <div className="flex flex-wrap relative justify-center p-6 mt-[10px] pt-[100px] bg-gray-200">  
            {stats.map((stat, index) => (  
                <div   
                    key={index}   
                    className="bg-black shadow-md rounded-lg p-4 md:p-6 mx-2 mb-4 w-full sm:w-48 text-center flex-grow"  
                >  
                    <h2 className="text-xl sm:text-2xl font-bold text-white">{stat.count}</h2>  
                    <p className="text-sm sm:text-base text-gray-400">{stat.label}</p>  
                </div>  
            ))}  
        </div>  
    );  
};  

export default StatsCard;