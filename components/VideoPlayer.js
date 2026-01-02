import React, { useRef, useState, useMemo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions, Linking, Image } from 'react-native';
import YoutubePlayer from 'react-native-youtube-iframe';
import { styles as appStyles, colors } from '../styles';
import { extractYouTubeId } from '../utils/youtube';

export const VideoPlayer = ({ videoId, youtubeUrl, title = 'Demo Video' }) => {
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [error, setError] = useState(null);
  const [useFallback, setUseFallback] = useState(false);
  const playerRef = useRef(null);
  const screenWidth = Dimensions.get('window').width;

  // Extract video ID from URL or use provided videoId
  const extractedId = useMemo(() => {
    if (youtubeUrl) {
      const id = extractYouTubeId(youtubeUrl);
      console.log('Extracted ID from URL:', youtubeUrl, '->', id);
      return id;
    }
    if (videoId) {
      const id = extractYouTubeId(videoId);
      console.log('Extracted ID from videoId:', videoId, '->', id);
      return id;
    }
    return null;
  }, [videoId, youtubeUrl]);

  // Get YouTube URL for fallback
  const youtubeWatchUrl = useMemo(() => {
    if (!extractedId) return null;
    return `https://www.youtube.com/watch?v=${extractedId}`;
  }, [extractedId]);

  // Open video in YouTube app or browser
  const openInYouTube = async () => {
    if (!youtubeWatchUrl) return;
    try {
      // Try to open in YouTube app first
      const youtubeAppUrl = `vnd.youtube:${extractedId}`;
      const canOpen = await Linking.canOpenURL(youtubeAppUrl);
      if (canOpen) {
        await Linking.openURL(youtubeAppUrl);
      } else {
        await Linking.openURL(youtubeWatchUrl);
      }
    } catch (error) {
      console.error('Error opening YouTube:', error);
      // Fallback to browser
      Linking.openURL(youtubeWatchUrl).catch(console.error);
    }
  };

  if (!extractedId) {
    return (
      <View style={appStyles.videoContainer}>
        <View style={localStyles.placeholder}>
          <Text style={{ color: colors.text }}>No video available</Text>
          {(youtubeUrl || videoId) && (
            <Text style={{ color: colors.text, fontSize: 12, marginTop: 5 }}>
              Could not extract video ID from: {youtubeUrl || videoId}
            </Text>
          )}
        </View>
      </View>
    );
  }

  if (error) {
    return (
      <View>
        <Text style={appStyles.sectionTitle}>{title}</Text>
        <View style={appStyles.videoContainer}>
          <View style={localStyles.placeholder}>
            <Text style={{ color: colors.text }}>Error loading video</Text>
            <Text style={{ color: colors.text, fontSize: 12, marginTop: 5 }}>
              {error}
            </Text>
            <Text style={{ color: colors.text, fontSize: 10, marginTop: 5 }}>
              Video ID: {extractedId}
            </Text>
          </View>
        </View>
      </View>
    );
  }

  const videoHeight = (screenWidth - 40) * 0.5625; // 16:9 aspect ratio
  const thumbnailUrl = `https://img.youtube.com/vi/${extractedId}/maxresdefault.jpg`;

  // Fallback UI with thumbnail and open button
  if (useFallback || error) {
    return (
      <View>
        <Text style={appStyles.sectionTitle}>{title}</Text>
        <View style={[appStyles.videoContainer, { height: videoHeight, overflow: 'hidden', borderRadius: 8 }]}>
          <View style={localStyles.fallbackContainer}>
            <Image
              source={{ uri: thumbnailUrl }}
              style={localStyles.thumbnail}
              resizeMode="cover"
            />
            <View style={localStyles.fallbackOverlay}>
              <TouchableOpacity
                style={localStyles.playButton}
                onPress={openInYouTube}
              >
                <Text style={localStyles.playButtonText}>▶</Text>
              </TouchableOpacity>
              <Text style={localStyles.fallbackText}>Tap to watch on YouTube</Text>
            </View>
          </View>
        </View>
        <View style={{ paddingHorizontal: 20, marginTop: 10 }}>
          <TouchableOpacity
            style={[localStyles.muteButton, { backgroundColor: colors.accent }]}
            onPress={openInYouTube}
          >
            <Text style={localStyles.muteButtonText}>
              📺 Watch on YouTube
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View>
      <Text style={appStyles.sectionTitle}>{title}</Text>
      <View style={[appStyles.videoContainer, { height: videoHeight, overflow: 'hidden', borderRadius: 8 }]}>
        <YoutubePlayer
          ref={playerRef}
          height={videoHeight}
          videoId={extractedId}
          play={isPlaying}
          mute={isMuted}
          loop={true}
          webViewStyle={{ opacity: 0.99 }}
          webViewProps={{
            allowsInlineMediaPlayback: true,
            mediaPlaybackRequiresUserAction: false,
          }}
          initialPlayerParams={{
            modestbranding: 1,
            rel: 0,
            controls: 1,
          }}
          onReady={() => {
            console.log('YouTube player ready for video:', extractedId);
            setIsPlaying(true);
            setError(null);
          }}
          onChangeState={(state) => {
            console.log('YouTube player state changed:', state);
            if (state === 'playing') {
              setIsPlaying(true);
              setError(null);
            } else if (state === 'paused') {
              setIsPlaying(false);
            } else if (state === 'ended') {
              setIsPlaying(false);
            } else if (state === 'unstarted') {
              // Video didn't start, use fallback
              setTimeout(() => {
                if (!isPlaying) {
                  setUseFallback(true);
                }
              }, 3000);
            }
          }}
          onError={(error) => {
            console.error('YouTube player error:', error);
            setError('Failed to load video');
            setUseFallback(true);
          }}
        />
      </View>
      <View style={{ paddingHorizontal: 20, marginTop: 5, marginBottom: 10 }}>
        <Text style={{ color: colors.text, fontSize: 10, textAlign: 'center', marginBottom: 10 }}>
          Video ID: {extractedId}
        </Text>
        <TouchableOpacity
          style={[localStyles.muteButton, { backgroundColor: colors.cardBackground, borderWidth: 1, borderColor: colors.accent }]}
          onPress={openInYouTube}
        >
          <Text style={[localStyles.muteButtonText, { color: colors.accent }]}>
            📺 Open in YouTube App
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const localStyles = StyleSheet.create({
  placeholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.cardBackground,
  },
  muteButton: {
    backgroundColor: colors.accent,
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
    marginTop: 5,
    marginBottom: 20,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  muteButtonText: {
    color: colors.background,
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  fallbackContainer: {
    flex: 1,
    position: 'relative',
    backgroundColor: colors.cardBackground,
  },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  fallbackOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  playButtonText: {
    color: colors.background,
    fontSize: 36,
    marginLeft: 5,
  },
  fallbackText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '600',
  },
});

