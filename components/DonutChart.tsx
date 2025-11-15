import { useEffect, useId } from 'react';
import { StyleSheet, TextInput, TextInputProps, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedProps,
  useSharedValue,
  withTiming
} from 'react-native-reanimated';
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedTextInput = Animated.createAnimatedComponent(TextInput);

type DonutChartProps = {
  /** Value between 0 and 100 */
  value: number;
  /** Size of the chart in pixels */
  size?: number;
  /** Width of the donut stroke */
  strokeWidth?: number;
  /** Color of the filled portion */
  color?: string;
  /** Color of the background/unfilled portion */
  backgroundColor?: string;
  /** Animation duration in milliseconds */
  duration?: number;
  /** Show percentage text in center */
  showValue?: boolean;
  /** Color of the center text */
  textColor?: string;
  /** Font size of the center text */
  textSize?: number;
};

// Helper function to adjust color brightness
function adjustColorBrightness(hex: string, percent: number): string {
  // Remove # if present
  const cleanHex = hex.replace('#', '');
  
  // Parse RGB values
  const r = parseInt(cleanHex.substring(0, 2), 16);
  const g = parseInt(cleanHex.substring(2, 4), 16);
  const b = parseInt(cleanHex.substring(4, 6), 16);
  
  // Adjust brightness
  const adjust = (value: number) => {
    const adjusted = Math.round(value + (value * percent) / 100);
    return Math.max(0, Math.min(255, adjusted));
  };
  
  const newR = adjust(r);
  const newG = adjust(g);
  const newB = adjust(b);
  
  // Convert back to hex
  return `#${newR.toString(16).padStart(2, '0')}${newG.toString(16).padStart(2, '0')}${newB.toString(16).padStart(2, '0')}`;
}

export default function DonutChart({
  value,
  size = 120,
  strokeWidth,
  color = '#4CAF50',
  backgroundColor = '#E0E0E0',
  duration = 1000,
  showValue = true,
  textColor = '#333333',
  textSize,
}: DonutChartProps) {
  textSize = textSize ?? size / 5;
  strokeWidth = strokeWidth ?? size / 8 + 5;
  const gradientId = useId();
  const animatedValue = useSharedValue(0);

  // Calculate circle properties
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const center = size / 2;
  
  // Generate gradient colors from the base color
  const darkColor = adjustColorBrightness(color, -30); // 30% darker
  const brightColor = adjustColorBrightness(color, 30); // 30% brighter

  useEffect(() => {
    // Clamp value between 0 and 100
    const clampedValue = Math.max(0, Math.min(100, value));
    animatedValue.value = withTiming(clampedValue, {
      duration,
      easing: Easing.out(Easing.cubic),
    });
  }, [value, duration, animatedValue]);

  const animatedProps = useAnimatedProps(() => {
    // Calculate stroke dash offset based on animated value
    // 0% = full circumference offset (nothing visible)
    // 100% = 0 offset (full circle visible)
    const percentage = animatedValue.value / 100;
    const strokeDashoffset = circumference * (1 - percentage);

    return {
      strokeDashoffset,
    } as Partial<React.ComponentProps<typeof Circle>>;
  });

  // Animated text for the center value using TextInput trick for smooth animation
  const animatedTextProps = useAnimatedProps(() => {
    return {
      text: `${Math.round(animatedValue.value)}%`,
      defaultValue: `${Math.round(animatedValue.value)}%`,
    } as Partial<TextInputProps>;
  });

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Svg width={size} height={size} style={styles.svg}>
        <Defs>
          {/* Linear gradient rotated to create angular/conical effect along circumference */}
          <LinearGradient 
            id={gradientId}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
            gradientUnits="objectBoundingBox"
          >
            <Stop offset="0%" stopColor={darkColor} stopOpacity="1" />
            <Stop offset="50%" stopColor={color} stopOpacity="1" />
            <Stop offset="100%" stopColor={brightColor} stopOpacity="1" />
          </LinearGradient>
        </Defs>
        {/* Background circle */}
        <Circle
          cx={center}
          cy={center}
          r={radius}
          stroke={backgroundColor}
          strokeWidth={strokeWidth}
          fill="none"
        />
        {/* Animated foreground circle */}
        <AnimatedCircle
          animatedProps={animatedProps}
          cx={center}
          cy={center}
          r={radius}
          stroke={`url(#${gradientId})`}
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={`${circumference} ${circumference}`}
          strokeLinecap="butt"
          // Start from top and go clockwise using transform
          transform={`rotate(-90 ${center} ${center})`}
        />
      </Svg>
      {showValue && (
        <View style={styles.textContainer}>
          <AnimatedTextInput
            animatedProps={animatedTextProps}
            style={[styles.text, { color: textColor, fontSize: textSize }]}
            editable={false}
            value={`${Math.round(value)}%`}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  svg: {
    position: 'absolute',
  },
  textContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontWeight: 'bold',
  },
});
