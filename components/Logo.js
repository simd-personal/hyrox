import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { styles as appStyles, colors } from '../styles';

export const Logo = ({ size = 'large' }) => {
  const fontSize = size === 'large' ? 24 : 18;
  const barHeight = size === 'large' ? 30 : 20;
  const separatorHeight = size === 'large' ? 40 : 30;
  const logoScale = size === 'large' ? 1 : 0.75;

  return (
    <View style={[appStyles.logoContainer, { flexWrap: 'wrap', maxWidth: '95%' }]}>
      <View style={appStyles.logoIcon}>
        <View style={[appStyles.logoBar, { height: barHeight }]} />
        <View style={[appStyles.logoBar, { height: barHeight * 0.7 }]} />
        <View style={[appStyles.logoBar, { height: barHeight * 0.5 }]} />
        <View style={[appStyles.logoBar, { height: barHeight * 0.8 }]} />
      </View>
      <Text style={[appStyles.logoText, { fontSize }]}>HYROX TRAINING APP</Text>
      <View style={[appStyles.logoSeparator, { height: separatorHeight }]} />
      <View style={[localStyles.shambaLogo, { transform: [{ scale: logoScale }] }]}>
        <Text style={[localStyles.shambaText, { fontSize: fontSize * 0.45 }]}>BY</Text>
        <View style={localStyles.shambaIcon}>
          {/* Bar graph part */}
          <View style={localStyles.iconBars}>
            <View style={[localStyles.iconBar, { height: 8 }]} />
            <View style={[localStyles.iconBar, { height: 12 }]} />
            <View style={[localStyles.iconBar, { height: 6 }]} />
            <View style={[localStyles.iconBar, { height: 10 }]} />
          </View>
          {/* Graph structure part */}
          <View style={localStyles.iconGraph}>
            <View style={localStyles.graphLine1} />
            <View style={localStyles.graphLine2} />
            <View style={localStyles.graphLine3} />
            <View style={localStyles.graphTriangle} />
          </View>
        </View>
        <Text style={[localStyles.shambaText, { fontSize: fontSize * 0.45 }]}>SHAMBA</Text>
      </View>
    </View>
  );
};

const localStyles = StyleSheet.create({
  shambaLogo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'nowrap',
    paddingHorizontal: 5,
  },
  shambaText: {
    color: colors.text,
    fontWeight: '600',
    letterSpacing: 1,
  },
  shambaIcon: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginHorizontal: 8,
    height: 16,
    position: 'relative',
  },
  iconBars: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginRight: 3,
  },
  iconBar: {
    width: 2.5,
    backgroundColor: colors.text,
    marginHorizontal: 0.5,
  },
  iconGraph: {
    position: 'relative',
    width: 14,
    height: 16,
  },
  graphLine1: {
    position: 'absolute',
    left: 0,
    bottom: 0,
    width: 1.5,
    height: 10,
    backgroundColor: colors.text,
  },
  graphLine2: {
    position: 'absolute',
    left: 4,
    bottom: 0,
    width: 1.5,
    height: 12,
    backgroundColor: colors.text,
  },
  graphLine3: {
    position: 'absolute',
    left: 8,
    bottom: 0,
    width: 1.5,
    height: 14,
    backgroundColor: colors.text,
  },
  graphTriangle: {
    position: 'absolute',
    right: -2,
    top: 0,
    width: 0,
    height: 0,
    borderLeftWidth: 5,
    borderLeftColor: colors.text,
    borderBottomWidth: 4,
    borderBottomColor: 'transparent',
    borderTopWidth: 4,
    borderTopColor: 'transparent',
  },
});

