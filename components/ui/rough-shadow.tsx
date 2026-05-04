import React from 'react';
import { View, ViewStyle, StyleSheet } from 'react-native';

interface RoughShadowProps {
  children: React.ReactNode;
  shadowColor?: string;
  shadowOffset?: number;
  containerStyle?: ViewStyle;
  contentStyle?: ViewStyle;
  borderColor?: string;
  borderWidth?: number;
}

/**
 * A Neo-Brutalist "Rough Shadow" component that creates a hard, non-fading shadow.
 */
export const RoughShadow: React.FC<RoughShadowProps> = ({
  children,
  shadowColor = '#000000',
  shadowOffset = 4,
  containerStyle,
  contentStyle,
  borderColor = '#000000',
  borderWidth = 2,
}) => {
  return (
    <View style={[styles.container, containerStyle]}>
      {/* The Shadow Layer */}
      <View
        style={[
          styles.shadow,
          {
            backgroundColor: shadowColor,
            top: shadowOffset,
            left: shadowOffset,
          },
        ]}
      />
      {/* The Content Layer */}
      <View
        style={[
          styles.content,
          {
            borderColor: borderColor,
            borderWidth: borderWidth,
            backgroundColor: '#ffffff', // Default background, can be overridden
          },
          contentStyle,
        ]}
      >
        {children}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  shadow: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  content: {
    position: 'relative',
  },
});
