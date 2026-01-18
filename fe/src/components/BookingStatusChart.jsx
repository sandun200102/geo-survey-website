import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { AlertCircle, CheckCircle, XCircle } from 'lucide-react';
import useBookingStore from '../store/bookingStore';

// Define the data shape based on the stats object
const getChartData = (stats) => [
  { name: 'Pending', count: stats.pending, fill: '#fcd34d' },
  { name: 'Confirmed', count: stats.confirmed, fill: '#60a5fa' },
  { name: 'Completed', count: stats.completed, fill: '#4ade80' },
  { name: 'Cancelled', count: stats.cancelled, fill: '#f87171' },
];

// Custom Tooltip updated for Black Text
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      // Changed background to a light/white shade to make black text pop
      <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-200">
        <p className="font-bold text-lg text-black">{label}</p>
        <p className="text-black">{`Count: ${payload[0].value}`}</p>
      </div>
    );
  }
  return null;
};

const BookingStatsBarChart = () => {
  const { getBookingStats } = useBookingStore();
  const stats = getBookingStats();
  const data = getChartData(stats);

  const maxCount = Math.max(...data.map(item => item.count));
  const yDomain = [0, maxCount > 0 ? maxCount + Math.ceil(maxCount * 0.2) : 5];

  return (
    <div className="bg-green-100 backdrop-blur-sm rounded-xl p-6 border border-black/10 shadow-lg h-78 w-100">
      {/* Changed text-black here */}
      <h3 className="text-xs font-semibold text-black mb-4">Booking Status Overview 📊</h3>
      
      <ResponsiveContainer width="100%" height="85%">
        <BarChart
          data={data}
          margin={{ top: 5, right: 10, left: -20, bottom: 5 }}
          barCategoryGap="20%"
        >
          {/* Changed grid color for better visibility against green-100 */}
          <CartesianGrid strokeDasharray="3 3" stroke="#00000022" />
          
          <XAxis 
            dataKey="name" 
            stroke="#000000" // Changed to Black
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tick={{ fill: '#000000' }} // Explicitly setting tick color to Black
          />
          <YAxis 
            domain={yDomain} 
            stroke="#000000" // Changed to Black
            fontSize={12}
            tickLine={false}
            axisLine={false}
            allowDecimals={false}
            tick={{ fill: '#000000' }} // Explicitly setting tick color to Black
          />
          <Tooltip 
            content={<CustomTooltip />} 
            cursor={{ fill: 'rgba(0, 0, 0, 0.05)' }} 
          />
          <Bar dataKey="count" radius={[4, 4, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.fill} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BookingStatsBarChart;