import { PropsWithChildren, useCallback, useEffect } from 'react';
import { LayoutChangeEvent, StyleSheet, View, ViewStyle } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

type CollapsibleProps = PropsWithChildren & {
  /** Controls visibility - true shows content, false collapses to height 0 */
  show: boolean;
  /** Animation duration in milliseconds */
  duration?: number;
  /** Additional styles for the container */
  style?: ViewStyle;
};

export default function Collapsible({
  children,
  show,
  duration = 300,
  style,
}: CollapsibleProps) {
  // Store measured height and animation progress in one shared value
  const contentMeta = useSharedValue<{ measured: boolean; height: number }>({ 
    measured: false, 
    height: 0 
  });
  const progress = useSharedValue(show ? 1 : 0); // 0 = hidden, 1 = visible

  useEffect(() => {
    progress.value = withTiming(show ? 1 : 0, {
      duration,
      easing: Easing.out(Easing.cubic),
    });
  }, [show, duration, progress]);

  const onLayoutContent = useCallback(
    (e: LayoutChangeEvent) => {
      const newHeight = e.nativeEvent.layout.height;
      // Always update height in case content size changes
      if (!contentMeta.value.measured || contentMeta.value.height !== newHeight) {
        contentMeta.value = { measured: true, height: newHeight };
      }
    },
    [contentMeta]
  );

  const containerStyle = useAnimatedStyle(() => {
    const { measured, height } = contentMeta.value;
    return {
      height: measured ? height * progress.value : undefined,
      opacity: progress.value === 0 ? 0 : 1,
    };
  });

  return (
    <Animated.View style={[styles.container, containerStyle, style]}>
      {/* Measure content to get natural height */}
      <View
        style={styles.measureContainer}
        pointerEvents="none"
        onLayout={onLayoutContent}
      >
        {children}
      </View>
      {/* Visible content clipped by animated height */}
      <View>{children}</View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
  measureContainer: {
    position: 'absolute',
    opacity: 0,
    left: 0,
    right: 0,
  },
});
