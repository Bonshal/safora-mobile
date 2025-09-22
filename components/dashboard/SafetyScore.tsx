
import React from 'react';
import { Text, View } from 'react-native';

const getScoreColor = (score: number) => {
    if (score >= 85) return 'bg-green-500';
    if (score >= 70) return 'bg-yellow-500';
    return 'bg-red-500';
};

interface SafetyScoreProps {
    score: number;
    size?: 'small' | 'default' | 'large';
}

export function SafetyScore({ score, size = 'default' }: SafetyScoreProps) {
    const containerSize = size === 'small' ? 'w-10 h-10' : size === 'large' ? 'w-20 h-20' : 'w-16 h-16';
    const textSize = size === 'small' ? 'text-sm' : size === 'large' ? 'text-2xl' : 'text-lg';
    const textColor = 'text-white';

    return (
        <View 
            className={`rounded-full items-center justify-center ${containerSize} ${getScoreColor(score)}`}
        >
            <Text className={`${textSize} ${textColor} font-bold`}>{score}</Text>
        </View>
    );
}
