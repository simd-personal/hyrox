import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import * as Haptics from 'expo-haptics';
import { styles } from '../styles';

export const Timer = ({ duration, onComplete, type = 'countdown' }) => {
  const [time, setTime] = useState(duration || 0);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning && !isPaused) {
      intervalRef.current = setInterval(() => {
        setTime((prevTime) => {
          if (type === 'countdown') {
            if (prevTime <= 1) {
              setIsRunning(false);
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
              if (onComplete) onComplete();
              return 0;
            }
            return prevTime - 1;
          } else {
            return prevTime + 1;
          }
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, isPaused, type, onComplete]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStart = () => {
    setIsRunning(true);
    setIsPaused(false);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  const handlePause = () => {
    setIsPaused(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handleResume = () => {
    setIsPaused(false);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handleReset = () => {
    setTime(duration || 0);
    setIsRunning(false);
    setIsPaused(false);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  return (
    <View style={styles.timerContainer}>
      <Text style={styles.timerText}>{formatTime(time)}</Text>
      <View style={{ flexDirection: 'row', marginTop: 15 }}>
        {!isRunning ? (
          <TouchableOpacity style={styles.timerButton} onPress={handleStart}>
            <Text style={styles.navButtonText}>Start</Text>
          </TouchableOpacity>
        ) : (
          <>
            {isPaused ? (
              <TouchableOpacity style={styles.timerButton} onPress={handleResume}>
                <Text style={styles.navButtonText}>Resume</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity style={styles.timerButton} onPress={handlePause}>
                <Text style={styles.navButtonText}>Pause</Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity
              style={[styles.timerButton, { marginLeft: 10, backgroundColor: '#666' }]}
              onPress={handleReset}
            >
              <Text style={styles.navButtonText}>Reset</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </View>
  );
};

