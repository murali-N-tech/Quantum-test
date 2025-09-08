// frontend/src/components/GrowthChart.jsx

import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

const GrowthSimulationChart = ({ quantumReturn, classicalReturn, investmentAmount }) => {
  const data = [
    {
      name: 'Initial Investment',
      Quantum: investmentAmount,
      Classical: investmentAmount,
    },
    {
      name: 'After 1 Year',
      Quantum: investmentAmount * (1 + quantumReturn),
      Classical: investmentAmount * (1 + classicalReturn),
    },
  ];

  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart
        data={data}
        margin={{
          top: 20,
          right: 30,
          left: 20,
          bottom: 5,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="Classical" fill="#82ca9d" />
        <Bar dataKey="Quantum" fill="#8884d8" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default GrowthSimulationChart;