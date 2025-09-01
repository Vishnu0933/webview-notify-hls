import React, { useState, useRef } from "react";
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { AVPlaybackStatus, ResizeMode, Video } from "expo-av";
import Slider from "@react-native-community/slider";

const VideoScreen = () => {
  const videoRef = useRef<Video>(null);
  const [status, setStatus] = useState<AVPlaybackStatus>(
    {} as AVPlaybackStatus
  );
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [showControls, setShowControls] = useState<boolean>(true);

  const togglePlayPause = () => {
    if (status.isPlaying) {
      videoRef.current.pauseAsync();
    } else {
      videoRef.current.playAsync();
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const toggleFullscreen = async () => {
    if (status.isPlaying) {
      await videoRef.current.presentFullscreenPlayer();
    }
  };

  const handlePlaybackStatusUpdate = (playbackStatus: AVPlaybackStatus) => {
    setStatus(playbackStatus);
  };

  const formatTime = (ms: number) => {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.videoContainer}
        onPress={() => setShowControls(!showControls)}
        activeOpacity={1}
      >
        <Video
          ref={videoRef}
          style={styles.video}
          source={{
            uri: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8",
          }}
          useNativeControls={false}
          resizeMode={ResizeMode.CONTAIN}
          isMuted={isMuted}
          onPlaybackStatusUpdate={handlePlaybackStatusUpdate}
          shouldPlay={false}
        />

        {showControls && (
          <View style={styles.controls}>
            <TouchableOpacity
              onPress={togglePlayPause}
              style={styles.controlButton}
            >
              <Ionicons
                name={status.isPlaying ? "pause" : "play"}
                size={30}
                color="white"
              />
            </TouchableOpacity>

            <Text style={styles.timeText}>
              {formatTime(status.positionMillis || 0)} /{" "}
              {formatTime(status.durationMillis || 0)}
            </Text>

            <Slider
              style={styles.slider}
              value={status.positionMillis || 0}
              minimumValue={0}
              maximumValue={status.durationMillis || 0}
              onSlidingComplete={async (value) => {
                await videoRef.current.setPositionAsync(value);
              }}
              minimumTrackTintColor="#FFFFFF"
              maximumTrackTintColor="#000000"
              thumbTintColor="#FFFFFF"
            />

            <TouchableOpacity onPress={toggleMute} style={styles.controlButton}>
              <Ionicons
                name={isMuted ? "volume-mute" : "volume-high"}
                size={30}
                color="white"
              />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={toggleFullscreen}
              style={styles.controlButton}
            >
              <Ionicons name="expand" size={30} color="white" />
            </TouchableOpacity>
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  videoContainer: {
    flex: 1,
    justifyContent: "center",
  },
  video: {
    width: Dimensions.get("window").width,
    height: Dimensions.get("window").height * 0.7,
  },
  controls: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 50,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    paddingHorizontal: 10,
  },
  controlButton: {
    padding: 5,
  },
  timeText: {
    color: "white",
    fontSize: 12,
  },
  slider: {
    flex: 1,
    marginHorizontal: 10,
  },
});

export default VideoScreen;
