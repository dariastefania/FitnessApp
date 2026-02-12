import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function Stopwatch() {
  const [isRunning, setIsRunning] = useState(false); 
  const [time, setTime] = useState(0); 
  const [laps, setLaps] = useState([]); 
  const [intervalId, setIntervalId] = useState(null); 

  useEffect(() => {
    if (isRunning) {
      const id = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
      setIntervalId(id); 
    } else {
      clearInterval(intervalId); 
    }

    return () => clearInterval(intervalId);
  }, [isRunning]);

  const startStopHandler = () => {
    setIsRunning(!isRunning); 
  };

  const lapHandler = () => {
    setLaps((prevLaps) => [...prevLaps, time]); 
  };

  const resetHandler = () => {
    setIsRunning(false); 
    setTime(0); 
    setLaps([]); 
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes < 10 ? "0" : ""}${minutes}:${remainingSeconds < 10 ? "0" : ""}${remainingSeconds}`;
  };

  return (
    <View style={styles.container}>

        <Text style={{color: "rgb(238,80,166)", fontSize: 30, fontWeight: "bold", margin: 15}}>Track your progress</Text>
        
      <View style={styles.clockContainer}>
         
            
        <View style={styles.clock}>
            
          <Text style={styles.timer}>{formatTime(time)}</Text>
        </View>
        
      </View>

      <TouchableOpacity style={styles.button} onPress={startStopHandler}>
        <Text style={styles.buttonText}>{isRunning ? "Pause" : "Start"}</Text>
      </TouchableOpacity>

      {isRunning && (
        <TouchableOpacity style={styles.button} onPress={lapHandler}>
          <Text style={styles.buttonText}>Lap</Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity style={styles.button} onPress={resetHandler}>
        <Text style={styles.buttonText}>Reset</Text>
      </TouchableOpacity>

      {laps.length > 0 && (
        <View style={styles.laps}>
          <Text style={styles.lapTitle}>Laps:</Text>
          {laps.map((lap, index) => (
            <Text key={index} style={styles.lapText}>
              Lap {index + 1}: {formatTime(lap)}
            </Text>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  clockContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 40,
  },
  clock: {
    width: 250,
    height: 250,
    borderRadius: 125, 
    borderWidth: 10,
    borderColor: "rgb(238,80,166)", 
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "white",
  },
  timer: {
    fontSize: 50,
    fontWeight: "bold",
    color: "#rgb(238,80,166)",
  },
  button: {
    backgroundColor: "rgb(238,80,166)",
    paddingVertical: 10,
    paddingHorizontal: 20,
    margin: 10,
    borderRadius: 50,
  },
  buttonText: {
    fontSize: 20,
    color: "white",
    fontWeight: "bold",
  },
  laps: {
    marginTop: 30,
    alignItems: "center",
  },
  lapTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "rgb(238,80,166)",
  },
  lapText: {
    fontSize: 18,
    color: "rgb(238,80,166)",
  },
});
