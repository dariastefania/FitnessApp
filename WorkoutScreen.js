import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';

export default function WorkoutScreen({ route }) {
  const { title, gif, plan } = route.params;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Image source={typeof gif === 'string' ? { uri: gif } : gif} style={styles.gif} />

      {plan.map((step, index) => (
        <View key={index} style={styles.stepContainer}>
          <Text style={styles.time}>{step.minute}</Text>
          <Text style={styles.exercise}>{step.exercise}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'rgb(238,80,166)',
    marginBottom: 20,
  },
  gif: {
    width: '100%',
    height: 300,
    resizeMode: 'contain',
    marginBottom: 20,
  },
  stepContainer: {
    marginBottom: 15,
    alignSelf: 'flex-start',
  },
  time: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'rgb(238,80,166)',
  },
  exercise: {
    fontSize: 16,
    color: '#333',
    marginLeft: 10,
  },
});
