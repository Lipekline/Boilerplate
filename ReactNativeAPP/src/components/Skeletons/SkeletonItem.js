import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../../theme/ThemeContext';

const SkeletonItem = ({ width, height, borderRadius = 4, marginTop, marginBottom, marginLeft, marginRight }) => {
    const shimmerAnim = useRef(new Animated.Value(0)).current;

    const { themeMode } = useTheme();

    useEffect(() => {
        Animated.loop(
            Animated.timing(shimmerAnim, {
                toValue: 1,
                duration: 1200,
                useNativeDriver: true,
            })
        ).start();
    }, []);

    const translateX = shimmerAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [-150, 150],
    });

    const isDark = themeMode === 'dark';

    const backgroundColor = isDark ? '#0b1220' : '#E1E9EE';

    return (
        <View
            style={[
                styles.container,
                { width, height, borderRadius, marginTop, marginBottom, marginLeft, marginRight, backgroundColor },
            ]}
        >
            <Animated.View
                style={[
                    styles.shimmer,
                    {
                        transform: [{ translateX }],
                    },
                ]}
            >
                <LinearGradient
                    colors={
                        isDark
                            ? ['#0b1220', '#141c2a', '#0b1220']
                            : ['#E1E9EE', '#F2F8FC', '#E1E9EE']
                    }
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={StyleSheet.absoluteFill}
                />
            </Animated.View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        overflow: 'hidden',
    },
    shimmer: {
        ...StyleSheet.absoluteFillObject,
        width: '100%',
    },
});

export default SkeletonItem;