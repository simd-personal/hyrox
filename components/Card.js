import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import { styles as appStyles, colors } from '../styles';

export const Card = ({ title, icon, onPress, style }) => {
  return (
    <TouchableOpacity
      style={[appStyles.card, localStyles.modernCard, style]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={localStyles.cardContent}>
        {icon && (
          <View style={localStyles.iconContainer}>
            <Text style={localStyles.icon}>{icon}</Text>
          </View>
        )}
        <Text style={localStyles.cardText}>{title}</Text>
        <View style={localStyles.arrowContainer}>
          <Text style={localStyles.arrow}>→</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const localStyles = StyleSheet.create({
  modernCard: {
    backgroundColor: 'rgba(26, 26, 26, 0.95)',
    borderWidth: 2,
    borderColor: colors.accent,
    borderRadius: 16,
    padding: 20,
    marginVertical: 8,
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 215, 0, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  icon: {
    fontSize: 24,
  },
  cardText: {
    flex: 1,
    color: colors.text,
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  arrowContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  arrow: {
    color: colors.background,
    fontSize: 18,
    fontWeight: 'bold',
  },
});

