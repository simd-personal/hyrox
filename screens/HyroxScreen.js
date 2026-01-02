import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { styles } from '../styles';
import { workouts } from '../data/workouts';

export const HyroxScreen = ({ navigation }) => {
  const hyroxData = workouts.hyrox;

  const handleOptionPress = (option) => {
    navigation.navigate('WorkoutDetail', {
      workout: option,
      workoutName: hyroxData.name,
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{hyroxData.name}</Text>
      </View>
      <ScrollView>
        <View style={{ padding: 20 }}>
          <Text style={styles.text}>{hyroxData.description}</Text>
        </View>
        {hyroxData.options.map((option) => (
          <TouchableOpacity
            key={option.id}
            style={styles.listItem}
            onPress={() => handleOptionPress(option)}
            activeOpacity={0.8}
          >
            <Text style={styles.listItemText}>{option.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

