
import React from 'react';
import { View, Text } from 'react-native';
import { styled } from 'nativewind';

const StyledView = styled(View);
const StyledText = styled(Text);

const getScoreColor = (score) => {
    if (score >= 85) return 'bg-green-500';
    if (score >= 70) return 'bg-yellow-500';
    return 'bg-red-500';
};

export function SafetyScore({ score, size = 'default' }) {
    const containerSize = size === 'small' ? 'w-10 h-10' : size === 'large' ? 'w-20 h-20' : 'w-16 h-16';
    const textSize = size === 'small' ? 'text-sm' : size === 'large' ? 'text-2xl' : 'text-lg';
    const textColor = 'text-white';

    return (
        <StyledView 
            className={`rounded-full items-center justify-center ${containerSize} ${getScoreColor(score)}`}
        >
            <StyledText className={`${textSize} ${textColor} font-bold`}>{score}</StyledText>
        </StyledView>
    );
}
