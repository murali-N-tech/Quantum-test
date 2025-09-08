// frontend/src/components/RadarChart.jsx

import React from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Legend,
  Tooltip
} from 'recharts';

const ComparisonRadarChart = ({ data }) => {
  if (!data) return null;

  const chartData = [
    {
      subject: 'Sharpe Ratio',
      Quantum: data.quantum.performance.sharpe_ratio,
      Classical: data.classical.performance.sharpe_ratio,
      fullMark: Math.max(data.quantum.performance.sharpe_ratio, data.classical.performance.sharpe_ratio) * 1.1,
    },
    {
      subject: 'Return',
      Quantum: data.quantum.performance.expected_annual_return * 100,
      Classical: data.classical.performance.expected_annual_return * 100,
      fullMark: Math.max(data.quantum.performance.expected_annual_return, data.classical.performance.expected_annual_return) * 110,
    },
    {
      subject: 'Volatility',
      Quantum: data.quantum.performance.annual_volatility * 100,
      Classical: data.classical.performance.annual_volatility * 100,
      fullMark: Math.max(data.quantum.performance.annual_volatility, data.classical.performance.annual_volatility) * 110,
    },
  ];

  return (
    <ResponsiveContainer width="100%" height={400}>
      <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
        <PolarGrid />
        <PolarAngleAxis dataKey="subject" />
        <PolarRadiusAxis angle={30} domain={[0, 'dataMax']} />
        <Radar name="Quantum" dataKey="Quantum" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
        <Radar name="Classical" dataKey="Classical" stroke="#82ca9d" fill="#82ca9d" fillOpacity={0.6} />
        <Legend />
        <Tooltip />
      </RadarChart>
    </ResponsiveContainer>
  );
};

export default ComparisonRadarChart;