import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { styles } from '../styles';
import { workouts } from '../data/workouts';

export const WorkoutListScreen = ({ route, navigation }) => {
  const { categoryId } = route.params;
  const category = workouts[categoryId];

  if (!category) {
    return (
      <View style={[styles.container, styles.centered]}>
        <Text style={styles.text}>Category not found</Text>
      </View>
    );
  }

  const handleOptionPress = (option) => {
    navigation.navigate('WorkoutDetail', {
      workout: option,
      workoutName: category.name,
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{category.name}</Text>
      </View>
      <ScrollView>
        <View style={{ padding: 20 }}>
          <Text style={styles.text}>{category.description}</Text>
        </View>
        {category.options.map((option) => (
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

