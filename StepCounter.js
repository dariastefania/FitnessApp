import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ImageBackground } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

export default function StepCounter() {
  const [stepCount, setStepCount] = useState(0);
  const maxSteps = 6500;

  const distanceKm = (stepCount / 1300).toFixed(2);
  const calories = (distanceKm * 60).toFixed(1);

  const addSteps = (increment) => {
    const newStepCount = stepCount + increment;
    setStepCount(newStepCount > maxSteps ? maxSteps : newStepCount);
  };

  const radius = 160;
  const strokeWidth = 20;
  const center = radius + strokeWidth;
  const circumference = 2 * Math.PI * radius;
  const progress = stepCount / maxSteps;
  const strokeDashoffset = circumference - (circumference * progress);

  return (
    <View style={styles.container}>
      <View style={{ flex: 2, alignItems: "center", justifyContent: "center" }}>
        <ImageBackground
          source={require("../assets/images/photo9.jpg")}
          style={styles.ImageBackground}
          imageStyle={{ borderRadius: 180, opacity: 0.5 }}
        >
          <Svg width={center * 2} height={center * 2}>
            <Circle
              cx={center}
              cy={center}
              r={radius}
              stroke="#ee50a666"
              strokeWidth={strokeWidth}
              fill="none"
            />
    
            <Circle
              cx={center}
              cy={center}
              r={radius}
              stroke="#ee50a6"
              strokeWidth={strokeWidth}
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              fill="none"
              transform={[{rotate: '-90deg' }]}
              originX={center}
              originY={center}
            />
          </Svg>
          <View style={styles.centerText}>
            <Text style={styles.stepText}>{stepCount}</Text>
            <Text style={styles.stepLabel}>Steps</Text>
          </View>
        </ImageBackground>
      </View>

      <View style={{ marginTop: 20, alignItems: "center" }}>
        <TouchableOpacity style={styles.button} onPress={() => addSteps(100)}>
          <Text style={styles.buttonText}>+ 100 steps</Text>
        </TouchableOpacity>
      </View>

      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text style={styles.textDesign}>Target: 6500 steps (~5km)</Text>
        <Text style={styles.textDesign}>Distance: {distanceKm} km</Text>
        <Text style={styles.textDesign}>Calories: {calories} kcal</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  textDesign: {
    height: 50,
    width: "85%",
    overflow: "hidden",
    fontSize: 25,
    color: "black",
    fontWeight: "bold",
    fontFamily: "Papyrus",
  },
  button: {
    backgroundColor: "rgb(238,80,166)",
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 10,
    width: "85%",
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 20,
  },
  ImageBackground: {
    width: 360,
    height: 360,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  centerText: {
    position: "absolute",
    alignItems: "center",
  },
  stepText: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#ee50a6",
  },
  stepLabel: {
    fontSize: 18,
    color: "#ee50a6",
  },
});