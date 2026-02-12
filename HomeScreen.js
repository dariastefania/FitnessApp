import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, Image, FlatList, TouchableOpacity, Alert } from 'react-native';
import { HistoryContext } from '../context/HistoryContext';

export default function HomeScreen({ navigation }) {
  const { addToHistory } = useContext(HistoryContext); 

  const initialWorkouts = [
  {
    id: '1',
    title: 'Full Body Workout',
    image: require('../assets/images/photo1.jpg'),
    time: '30 min',
    sessions: '5 sessions',
    gif: require('../assets/gifs/gif5.gif'),
    plan: [
      { minute: '0-5 min', exercise: 'Dynamic warm-up: Jumping jacks, arm swings' },
      { minute: '5-15 min', exercise: 'Push-ups, squats, lunges – circuit training' },
      { minute: '15-25 min', exercise: 'Plank, mountain climbers, crunches' },
      { minute: '25-30 min', exercise: 'Cool-down: Stretch and deep breathing' },
    ]
  },
  {
    id: '2',
    title: 'Cardio Blast',
    image: require('../assets/images/photo2.jpg'),
    time: '20 min',
    sessions: '3 sessions',
    gif: require('../assets/gifs/gif4.gif'),
    plan: [
      { minute: '0-3 min', exercise: 'Jump rope or march in place' },
      { minute: '3-10 min', exercise: 'High knees, butt kicks, jumping jacks' },
      { minute: '10-17 min', exercise: 'Burpees, squat jumps, skaters' },
      { minute: '17-20 min', exercise: 'Cool-down: Walk and stretch' },
    ]
  },
  {
    id: '3',
    title: 'Yoga for Flexibility',
    image: require('../assets/images/photo5.jpg'),
    time: '45 min',
    sessions: '10 sessions',
    gif: require('../assets/gifs/gif6.gif'),
    plan: [
      { minute: '0-5 min', exercise: 'Breathing and light seated stretches' },
      { minute: '5-15 min', exercise: 'Sun salutations (A & B)' },
      { minute: '15-30 min', exercise: 'Standing poses: Triangle, Warrior II, Side Angle' },
      { minute: '30-40 min', exercise: 'Seated forward fold, pigeon, happy baby' },
      { minute: '40-45 min', exercise: 'Savasana and meditation' },
    ]
  },
  {
    id: '4',
    title: 'Dance Aerobics',
    image: require('../assets/images/photo4.jpg'),
    time: '30 min',
    sessions: '5 sessions',
    gif: require('../assets/gifs/gif7.gif'),
    plan: [
      { minute: '0-5 min', exercise: 'Warm-up: Basic step and stretch' },
      { minute: '5-20 min', exercise: 'Dance combos: Grapevine, cha-cha, step touch' },
      { minute: '20-28 min', exercise: 'Freestyle dance with music' },
      { minute: '28-30 min', exercise: 'Cool-down: Light step and stretch' },
    ]
  },
  {
    id: '5',
    title: 'Hip Thrusts',
    image: require('../assets/images/photo6.jpg'),
    time: '20 min',
    sessions: '4 sessions',
    gif: require('../assets/gifs/gif3.gif'),
    plan: [
      { minute: '0-3 min', exercise: 'Warm-up: Glute bridges and stretches' },
      { minute: '3-10 min', exercise: 'Bodyweight hip thrusts – 3 sets x 12 reps' },
      { minute: '10-17 min', exercise: 'Weighted hip thrusts – 3 sets x 10 reps' },
      { minute: '17-20 min', exercise: 'Cool-down: Glute stretch and breathing' },
    ]
  },
  {
    id: '6',
    title: 'Donkey Kicks',
    image: require('../assets/images/photo7.jpg'),
    time: '15 min',
    sessions: '3 sessions',
    gif: require('../assets/gifs/gif1.gif'),
    plan: [
      { minute: '0-3 min', exercise: 'Warm-up: Hip circles and light glute stretches' },
      { minute: '3-6 min', exercise: 'Donkey kicks (right leg) – 3 sets x 10 reps' },
      { minute: '6-9 min', exercise: 'Donkey kicks (left leg) – 3 sets x 10 reps' },
      { minute: '9-12 min', exercise: 'Fire hydrants – 2 sets x 15 reps' },
      { minute: '12-15 min', exercise: 'Cool-down: Glute stretch and deep breathing' },
    ]
  },
  {
    id: '7',
    title: 'Bicep Curls',
    image: require('../assets/images/photo3.jpg'),
    time: '15 min',
    sessions: '3 sessions',
    gif: require('../assets/gifs/gif2.gif'),
    plan: [
      { minute: '0-3 min', exercise: 'Warm-up: Arm circles and light cardio' },
      { minute: '3-6 min', exercise: 'Standing bicep curls – 3 sets x 12 reps' },
      { minute: '6-10 min', exercise: 'Alternating curls – 2 sets x 15 reps' },
      { minute: '10-13 min', exercise: 'Hammer curls – 2 sets x 10 reps' },
      { minute: '13-15 min', exercise: 'Cool-down: Arm and shoulder stretches' },
    ]
  },
];


  const [workouts, setWorkouts] = useState(initialWorkouts);
  const [deletedWorkouts, setDeletedWorkouts] = useState([]);

  const handleDelete = (id) => {
    Alert.alert('Confirm Deletion', 'Are you sure you want to delete this workout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          const toDelete = workouts.find((w) => w.id === id);
          setDeletedWorkouts([...deletedWorkouts, toDelete]);
          setWorkouts(workouts.filter((w) => w.id !== id));
        },
      },
    ]);
  };

  const handleAddWorkout = () => {
    if (deletedWorkouts.length === 0) return;

    const [workoutToRestore, ...rest] = deletedWorkouts;
    setWorkouts([...workouts, workoutToRestore]);
    setDeletedWorkouts(rest);
  };

  const handleWorkoutPress = (workout) => {
  addToHistory(workout);
  navigation.navigate('Workout Detail', {
    title: workout.title,
    gif: workout.gif,
    plan: workout.plan,
  });
};

  const renderWorkoutItem = ({ item }) => (
    <TouchableOpacity onPress={() => handleWorkoutPress(item)} style={styles.workoutItem}>
      <Image source={item.image} style={styles.workoutImage} />
      <View style={styles.workoutInfo}>
        <Text style={styles.workoutTitle}>{item.title}</Text>
        <Text style={styles.workoutDetails}>{item.time} | {item.sessions}</Text>
      </View>
      <TouchableOpacity onPress={() => handleDelete(item.id)} style={styles.deleteButton}>
        <Text style={styles.deleteText}>Delete</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Fitness App</Text>

      <View style={styles.row}>
        <View>
          <Text style={styles.text}>READY TO</Text>
          <Text style={[styles.text, { color: 'rgb(238,80,166)' }]}>WORKOUT</Text>
        </View>
        <Image source={require('../assets/images/logo.jpg')} style={styles.logo} />
      </View>

      <FlatList
        data={workouts}
        renderItem={renderWorkoutItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.workoutsList}
      />

      <TouchableOpacity onPress={handleAddWorkout} style={styles.addButton}>
        <Text style={styles.addButtonText}>Add Workout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    padding: 20,
    justifyContent: 'center',
    margin: 2,
  },
  title: {
    fontSize: 40,
    color: 'rgb(238,80,166)',
    fontFamily: 'Montserrat',
    letterSpacing: 2,
    margin: 20,
    alignItems: 'center',
  },
  text: {
    fontSize: 30,
    color: 'rgb(0, 0, 0)',
    fontFamily: 'Montserrat',
    fontWeight: 'bold',
    letterSpacing: 2,
    textAlign: 'left',
  },
  logo: {
    width: 100,
    height: 80,
    borderRadius: 10,
    marginLeft: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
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
  deleteButton: {
    backgroundColor: 'rgb(238,80,166)',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 5,
    margin: 15,
  },
  deleteText: {
    color: 'white',
    fontWeight: 'bold',
  },
  addButton: {
    backgroundColor: 'rgb(238,80,166)',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    marginTop: 20,
  },
  addButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  }
});
