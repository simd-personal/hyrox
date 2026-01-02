import React, { useState, useEffect, useRef } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import * as Haptics from 'expo-haptics';
import { styles } from '../styles';
import { Timer } from '../components/Timer';
import { VideoPlayer } from '../components/VideoPlayer';

export const WorkoutDetailScreen = ({ route, navigation }) => {
  const { workout, workoutName } = route.params;
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [startTime, setStartTime] = useState(null);
  const [totalTime, setTotalTime] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const timerIntervalRef = useRef(null);

  const exercises = workout.exercises || [];
  const currentExercise = exercises[currentExerciseIndex];

  useEffect(() => {
    if (startTime && !isCompleted) {
      timerIntervalRef.current = setInterval(() => {
        setTotalTime(Math.floor((Date.now() - startTime) / 1000));
      }, 1000);
    }

    return () => {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
      }
    };
  }, [startTime, isCompleted]);

  useEffect(() => {
    if (!startTime && exercises.length > 0) {
      setStartTime(Date.now());
    }
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleNext = () => {
    if (currentExerciseIndex < exercises.length - 1) {
      setCurrentExerciseIndex(currentExerciseIndex + 1);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } else {
      handleComplete();
    }
  };

  const handlePrevious = () => {
    if (currentExerciseIndex > 0) {
      setCurrentExerciseIndex(currentExerciseIndex - 1);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const handleComplete = () => {
    setIsCompleted(true);
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
    }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const handleRestart = () => {
    setCurrentExerciseIndex(0);
    setIsCompleted(false);
    setStartTime(Date.now());
    setTotalTime(0);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  if (isCompleted) {
    return (
      <View style={styles.completionContainer}>
        <Text style={styles.completionText}>🎉 Workout Complete!</Text>
        <Text style={styles.completionTime}>Total Time: {formatTime(totalTime)}</Text>
        <TouchableOpacity style={styles.button} onPress={handleRestart}>
          <Text style={styles.buttonText}>Restart Workout</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: '#666', marginTop: 10 }]}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.buttonText}>Back to Menu</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (!currentExercise) {
    return (
      <View style={[styles.container, styles.centered]}>
        <Text style={styles.text}>No exercises found</Text>
      </View>
    );
  }

  const renderExerciseDetails = () => {
    const details = [];

    if (currentExercise.type === 'run') {
      if (currentExercise.distance) {
        details.push(`${currentExercise.distance / 1000}km`);
      }
      if (currentExercise.estimatedTime) {
        details.push(`Est. time: ${formatTime(currentExercise.estimatedTime)}`);
      }
    } else if (currentExercise.type === 'station' || currentExercise.type === 'exercise') {
      if (currentExercise.reps) {
        details.push(`${currentExercise.reps} reps`);
      }
      if (currentExercise.distance) {
        details.push(`${currentExercise.distance}${currentExercise.unit || 'm'}`);
      }
      if (currentExercise.weight) {
        const weightText = typeof currentExercise.weight === 'object'
          ? `Women: ${currentExercise.weight.women}kg, Men: ${currentExercise.weight.men}kg`
          : `${currentExercise.weight}kg`;
        details.push(weightText);
      }
      if (currentExercise.height) {
        const heightText = typeof currentExercise.height === 'object'
          ? `Women: ${currentExercise.height.women}ft, Men: ${currentExercise.height.men}ft`
          : `${currentExercise.height}ft`;
        details.push(heightText);
      }
      if (currentExercise.sets) {
        details.push(`${currentExercise.sets} sets`);
      }
      if (currentExercise.intervals) {
        details.push(`${currentExercise.intervals} intervals`);
        if (currentExercise.duration) {
          details.push(`${currentExercise.duration}s work, ${currentExercise.rest}s rest`);
        }
      }
    }

    return details.map((detail, index) => (
      <Text key={index} style={styles.exerciseDetails}>
        {detail}
      </Text>
    ));
  };

  const progress = ((currentExerciseIndex + 1) / exercises.length) * 100;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          {workoutName} - {workout.name}
        </Text>
        <Text style={[styles.text, { marginTop: 5, fontSize: 14 }]}>
          Exercise {currentExerciseIndex + 1} of {exercises.length}
        </Text>
      </View>

      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${progress}%` }]} />
      </View>

      <ScrollView 
        contentContainerStyle={{ paddingBottom: 50 }}
        showsVerticalScrollIndicator={true}
      >
        <View style={styles.exerciseInfo}>
          <Text style={styles.exerciseName}>{currentExercise.name}</Text>
          <Text style={styles.exerciseDescription}>{currentExercise.description}</Text>

          {renderExerciseDetails()}

          {(currentExercise.youtubeVideoId || currentExercise.youtubeUrl) && (
            <VideoPlayer
              videoId={currentExercise.youtubeVideoId}
              youtubeUrl={currentExercise.youtubeUrl}
              title="Demo Video"
            />
          )}

          {(currentExercise.type === 'run' || currentExercise.estimatedTime) && (
            <View style={{ marginTop: 20 }}>
              <Text style={styles.sectionTitle}>Timer</Text>
              <Timer
                duration={currentExercise.estimatedTime || 300}
                type="countdown"
                onComplete={() => {
                  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                }}
              />
            </View>
          )}

          {currentExercise.type === 'run' && !currentExercise.estimatedTime && (
            <View style={{ marginTop: 20 }}>
              <Text style={styles.sectionTitle}>Stopwatch</Text>
              <Timer type="stopwatch" />
            </View>
          )}
        </View>
      </ScrollView>

      <View style={styles.navigationButtons}>
        <TouchableOpacity
          style={[styles.navButton, currentExerciseIndex === 0 && styles.navButtonDisabled]}
          onPress={handlePrevious}
          disabled={currentExerciseIndex === 0}
        >
          <Text style={styles.navButtonText}>Previous</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navButton} onPress={handleNext}>
          <Text style={styles.navButtonText}>
            {currentExerciseIndex === exercises.length - 1 ? 'Complete' : 'Next'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

