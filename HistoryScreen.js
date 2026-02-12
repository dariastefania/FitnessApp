import React, { useContext } from 'react';
import { View, Text, FlatList, StyleSheet, Image, TouchableOpacity, ImageBackground } from 'react-native';
import { HistoryContext } from '../context/HistoryContext';

export default function HistoryScreen({ navigation }) {
  const { history } = useContext(HistoryContext);

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.workoutItem}>
          <Image source={item.image} style={styles.workoutImage} />
          <View style={styles.workoutInfo}>
            <Text style={styles.workoutTitle}>{item.title}</Text>
            <Text style={styles.workoutDetails}>{item.time} | {item.sessions}</Text>
          </View>
          </TouchableOpacity>
  );

  return (
    <View style={styles.container}>

      <ImageBackground source={require('../assets/images/photo10.jpg')} style={styles.ImageBackground}  imageStyle={{ opacity: 0.3 }}>
      <Text style={styles.header}>Workout History</Text>
      <FlatList
        data={history}
        keyExtractor={(item, index) => `${item.id}-${index}`}
        renderItem={renderItem}
        ListEmptyComponent={<Text>No workouts viewed yet.</Text>}
      />
      </ImageBackground>
    </View>
    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center'
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  item: {
    marginBottom: 15,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  workoutItem: {
    flexDirection: 'row',
    marginBottom: 20,
    alignItems: 'center',
  },
  workoutImage: {
    width: 100,
    height: 80,
    borderRadius: 10,
    marginRight: 15,
  },
  workoutInfo: {
    flexDirection: 'column',
  },
  workoutTitle: {
    fontSize: 20,
    color: 'rgb(0, 0, 0)',
    fontWeight: 'bold',
  },
  workoutDetails: {
    fontSize: 14,
    color: 'rgb(0, 0, 0)',
  },
  workoutsList: {
    paddingTop: 20,
  },
  ImageBackground: {
    width: '100%', 
    height: '100%', 
    resizeMode: 'cover',
  }
});
