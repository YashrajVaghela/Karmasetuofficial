import React, { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";

const Reports = () => {
  // Dummy Data (Replace with API data when available)
  const monthlyCompletedServices = [
    { month: "Jan", completed: 120 },
    { month: "Feb", completed: 150 },
    { month: "Mar", completed: 100 },
    { month: "Apr", completed: 180 },
    { month: "May", completed: 200 },
  ];

  const serviceTypeDistribution = [
    { type: "Electrical", value: 30 },
    { type: "Plumbing", value: 25 },
    { type: "Carpentry", value: 20 },
    { type: "Masonry", value: 15 },
    { type: "Painting", value: 10 },
  ];

  const serviceReports = [
    { id: "SRV001", user: "John Doe", type: "Electrical", status: "Completed", time: "2h 15m", rating: 4.5 },
    { id: "SRV002", user: "Jane Smith", type: "Plumbing", status: "Completed", time: "1h 40m", rating: 4.8 },
    { id: "SRV003", user: "David Johnson", type: "Carpentry", status: "Completed", time: "3h 05m", rating: 4.2 },
    { id: "SRV004", user: "Emily Brown", type: "Painting", status: "Completed", time: "2h 30m", rating: 4.7 },
    { id: "SRV005", user: "Michael Lee", type: "Masonry", status: "Completed", time: "4h 10m", rating: 4.1 },
  ];

  // Dummy Top Service Providers Data
  const serviceProviders = {
    Electrical: [
      { name: "Ravi Kumar", rating: 4.9, completed: 120, earnings: "₹1,50,000" },
      { name: "Amit Sharma", rating: 4.8, completed: 110, earnings: "₹1,40,000" },
    ],
    Plumbing: [
      { name: "Rajesh Verma", rating: 4.7, completed: 100, earnings: "₹1,30,000" },
      { name: "Suresh Singh", rating: 4.6, completed: 95, earnings: "₹1,20,000" },
    ],
    Carpentry: [
      { name: "Vinod Yadav", rating: 4.8, completed: 105, earnings: "₹1,35,000" },
      { name: "Arun Mehta", rating: 4.7, completed: 98, earnings: "₹1,28,000" },
    ],
    Masonry: [
      { name: "Prakash Jha", rating: 4.6, completed: 90, earnings: "₹1,15,000" },
      { name: "Deepak Choudhary", rating: 4.5, completed: 85, earnings: "₹1,10,000" },
    ],
    Painting: [
      { name: "Sunil Rao", rating: 4.7, completed: 92, earnings: "₹1,20,000" },
      { name: "Manish Kapoor", rating: 4.6, completed: 88, earnings: "₹1,18,000" },
    ],
  };

  // State for Selected Community
  const [selectedCommunity, setSelectedCommunity] = useState("Electrical");

  // Pie Chart Colors
  const COLORS = ["#4CAF50", "#FF9800", "#3F51B5", "#E91E63", "#FF5722"];

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Service Completion Reports</h2>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-blue-500 text-white p-6 rounded shadow-md">
          <h3 className="text-lg font-bold">Total Completed Requests</h3>
          <p className="text-2xl">{serviceReports.length}</p>
        </div>
        <div className="bg-green-500 text-white p-6 rounded shadow-md">
          <h3 className="text-lg font-bold">Avg. Completion Time</h3>
          <p className="text-2xl">2h 40m</p>
        </div>
        <div className="bg-yellow-500 text-white p-6 rounded shadow-md">
          <h3 className="text-lg font-bold">Avg. User Rating</h3>
          <p className="text-2xl">4.5 ⭐</p>
        </div>
      </div>

      {/* Graphs Section */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Bar Chart */}
        <div className="bg-white p-6 rounded shadow-md">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Monthly Completed Services</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyCompletedServices}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="completed" fill="#4CAF50" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="bg-white p-6 rounded shadow-md">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Service Type Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={serviceTypeDistribution}
                dataKey="value"
                nameKey="type"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
              >
                {serviceTypeDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Service Providers */}
      <div className="mt-8 bg-white p-6 rounded shadow-md">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Top 10 Service Providers</h3>

        {/* Community Selection */}
        <select
          className="mb-4 p-2 border rounded"
          value={selectedCommunity}
          onChange={(e) => setSelectedCommunity(e.target.value)}
        >
          {Object.keys(serviceProviders).map((community) => (
            <option key={community} value={community}>
              {community}
            </option>
          ))}
        </select>

        {/* Service Providers Table */}
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Rating</th>
              <th className="p-3 text-left">Completed Services</th>
              <th className="p-3 text-left">Earnings</th>
            </tr>
          </thead>
          <tbody>
            {serviceProviders[selectedCommunity].map((provider, index) => (
              <tr key={index} className="border-b">
                <td className="p-3">{provider.name}</td>
                <td className="p-3">{provider.rating} ⭐</td>
                <td className="p-3">{provider.completed}</td>
                <td className="p-3">{provider.earnings}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Reports;
