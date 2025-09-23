import React from 'react';
import { Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

interface CircularScoreMeterProps {
  score: number; // Score out of 10
  size?: number; // Diameter of the circle
  strokeWidth?: number;
  className?: string;
}

export function CircularScoreMeter({ 
  score, 
  size = 120, 
  strokeWidth = 8,
  className = ""
}: CircularScoreMeterProps) {
  const radius = (size - strokeWidth * 2) / 2; // More conservative radius calculation
  const circumference = 2 * Math.PI * radius;
  const percentage = Math.min(Math.max(score / 10, 0), 1); // Ensure between 0 and 1
  const strokeDashoffset = circumference * (1 - percentage);
  
  // Color based on score
  const getScoreColor = (score: number) => {
    if (score >= 8) return '#10b981'; // Green for excellent
    if (score >= 6) return '#f59e0b'; // Yellow for good
    if (score >= 4) return '#f97316'; // Orange for fair
    return '#ef4444'; // Red for poor
  };

  const scoreColor = getScoreColor(score);

  return (
    <View className={`items-center justify-center ${className}`} style={{ width: size + 8, height: size + 8 }}>
      <Svg width={size + 8} height={size + 8} style={{ position: 'absolute' }}>
        {/* Outer border circle */}
        <Circle
          cx={(size + 8) / 2}
          cy={(size + 8) / 2}
          r={radius + strokeWidth / 2 + 3}
          stroke="rgba(255, 255, 255, 0.4)"
          strokeWidth={1.5}
          fill="transparent"
        />
        {/* Background circle */}
        <Circle
          cx={(size + 8) / 2}
          cy={(size + 8) / 2}
          r={radius}
          stroke="rgba(255, 255, 255, 0.3)"
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        {/* Progress circle */}
        <Circle
          cx={(size + 8) / 2}
          cy={(size + 8) / 2}
          r={radius}
          stroke={scoreColor}
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          transform={`rotate(-90 ${(size + 8) / 2} ${(size + 8) / 2})`}
        />
      </Svg>
      
      {/* Score text in center */}
      <View className="absolute items-center justify-center">
        <Text className="text-2xl font-bold" style={{ color: scoreColor }}>{score.toFixed(1)}</Text>
        <Text className="text-white/80 text-sm font-medium">/ 10</Text>
      </View>
    </View>
  );
}