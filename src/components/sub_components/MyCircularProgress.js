import React, { useEffect, useState } from 'react'
import { View } from 'react-native'
import { AnimatedCircularProgress } from 'react-native-circular-progress'

const MyCircularProgress = (props) => {

    const {
        target,
        targetReached,
        size = 100,
        width = 10,
        backgroundColor,
        progressColor,
        cardType = 'circular'
    } = props

    const [progress, setProgress] = useState(0)

    useEffect(() => {
        if (target > 0) {
            setProgress((targetReached / target) * 100)
        }
    }, [targetReached, target])

    return (
        <View key={cardType}>
            <AnimatedCircularProgress
                size={size} // Adjust the size as per your requirements
                width={width} // Adjust the width of the progress bar
                fill={progress ? progress : 0} // Percentage of progress (0-100)
                tintColor={progressColor} // Color of the progress bar
                backgroundColor={backgroundColor} // Color of the background
                rotation={0}
                fillLineCap='round'
                delay={1000}
                key={cardType}
            />
        </View>
    );
};

export default MyCircularProgress