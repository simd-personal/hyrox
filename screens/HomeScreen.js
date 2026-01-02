import React from 'react';
import { View, Text, ScrollView, ImageBackground, StyleSheet } from 'react-native';
import { Card } from '../components/Card';
import { styles as appStyles, colors } from '../styles';

export const HomeScreen = ({ navigation }) => {
  const trainingCategories = [
    { id: 'hyrox', name: 'Hyrox Training', screen: 'Hyrox', icon: '🏃' },
    { id: 'strength', name: 'Strength Training', screen: 'WorkoutList', icon: '💪' },
    { id: 'cardio', name: 'Cardio Training', screen: 'WorkoutList', icon: '❤️' },
    { id: 'endurance', name: 'Endurance Drills', screen: 'WorkoutList', icon: '🔥' },
  ];

  const handleCardPress = (category) => {
    if (category.screen === 'Hyrox') {
      navigation.navigate('Hyrox');
    } else {
      navigation.navigate('WorkoutList', { categoryId: category.id });
    }
  };

  // Background image URL - using a placeholder that represents the gym/sled image
  // In production, you'd use the actual image URL
  const backgroundImage = { uri: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80' };

  return (
    <View style={appStyles.container}>
      <ImageBackground
        source={backgroundImage}
        style={localStyles.backgroundImage}
        imageStyle={localStyles.backgroundImageStyle}
      >
        {/* Dark overlay with grain effect */}
        <View style={localStyles.overlay}>
          <View style={localStyles.grainOverlay} />
        </View>

        {/* Content */}
        <View style={localStyles.header}>
          <Text style={localStyles.headerTitle}>Choose Your Training</Text>
          <Text style={localStyles.headerSubtitle}>Select a program to begin</Text>
        </View>

        <ScrollView 
          contentContainerStyle={localStyles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {trainingCategories.map((category, index) => (
            <Card
              key={category.id}
              title={category.name}
              icon={category.icon}
              onPress={() => handleCardPress(category)}
              style={[localStyles.card, { marginTop: index === 0 ? 0 : 15 }]}
            />
          ))}
        </ScrollView>
      </ImageBackground>
    </View>
  );
};

const localStyles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  backgroundImageStyle: {
    opacity: 0.5, // Increased from 0.3 to make image more visible
    resizeMode: 'cover',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.65)', // Reduced from 0.82 to 0.65 - lighter overlay
  },
  grainOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.02)', // Subtle grain effect
    opacity: 0.3, // Reduced grain opacity
  },
  header: {
    paddingTop: 20,
    paddingBottom: 30,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 8,
    letterSpacing: 0.5,
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: colors.text,
    opacity: 0.7,
    fontWeight: '400',
  },
  scrollContent: {
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  card: {
    backgroundColor: 'rgba(26, 26, 26, 0.95)',
    borderWidth: 2,
    borderColor: colors.accent,
    borderRadius: 16,
    padding: 24,
    marginHorizontal: 0,
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});

