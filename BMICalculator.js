import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View, TouchableOpacity, Keyboard, ImageBackground } from 'react-native';

export default function BMICalculator() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState('');

  const calculateBMI = () => {
    const weightInKg = parseFloat(weight);
    const heightInM = parseFloat(height) / 100; 
    if (isNaN(weightInKg) || isNaN(heightInM) || heightInM === 0) {
      return;
    }

    const bmiValue = weightInKg / (heightInM * heightInM);
    setBmi(bmiValue.toFixed(2));

    if (bmiValue < 18.5) {
      setCategory('Underweight');
    } else if (bmiValue >= 18.5 && bmiValue < 24.9) {
      setCategory('Normal weight');
    } else if (bmiValue >= 25 && bmiValue < 29.9) {
      setCategory('Overweight');
    } else {
      setCategory('Obesity');
    }

    Keyboard.dismiss();
  };

  return (
    <ImageBackground source={require('../assets/images/photo10.jpg')} style={styles.ImageBackground} imageStyle={{ opacity: 0.3 }}>
    <View style={styles.container}>
        
      <Text style={styles.title}>BMI Calculator</Text>

      <Text style={styles.label}>Weight (kg):</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter weight"
        keyboardType="numeric"
        value={weight}
        onChangeText={setWeight}
      />

      <Text style={styles.label}>Height (cm):</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter height"
        keyboardType="numeric"
        value={height}
        onChangeText={setHeight}
      />

      <TouchableOpacity style={styles.button} onPress={calculateBMI}>
        <Text style={styles.buttonText}>Calculate BMI</Text>
      </TouchableOpacity>

      {bmi && (
        <View style={styles.resultContainer}>
          <Text style={styles.resultText}>BMI: {bmi}</Text>
          <Text style={styles.categoryText}>Category: {category}</Text>
        </View>
      )}
      
    </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 0.9,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: 'black',
  },
  label: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
    marginBottom: 5,
    alignSelf: 'flex-start',
    marginLeft: 10,
  },
  input: {
    width: '80%',
    padding: 10,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgb(238,80,166)',
    borderRadius: 5,
    fontSize: 18,
  },
  button: {
    backgroundColor: 'rgb(238,80,166)',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 5,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  resultContainer: {
    marginTop: 30,
    alignItems: 'center',
  },
  resultText: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  categoryText: {
    fontSize: 18,
    color: 'rgb(238,80,166)',
  },
  ImageBackground: {
    width: '100%', 
    height: '100%', 
    resizeMode: 'cover',
  }
});
