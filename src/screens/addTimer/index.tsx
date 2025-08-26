import {
  Keyboard,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import AppHeader from '../../components/appHeader';
import { styles } from './styles';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTimer } from '../../store/slices/timerSlice';
import { useNavigation } from '@react-navigation/native';

const AddTimerScreen = () => {
  const [name, setName] = useState('');
  const [duration, setDuration] = useState('');
  const [errors, setErrors] = useState({ name: '', duration: '' });
  const dispatch = useDispatch();
  const navigation = useNavigation<any>();

  const handleAdd = () => {
    let valid = true;
    const newErrors = { name: '', duration: '' };

    if (!name.trim()) {
      newErrors.name = 'Please enter a name';
      valid = false;
    }

    if (!duration.trim() || isNaN(Number(duration)) || Number(duration) <= 0) {
      newErrors.duration = 'Please enter a valid duration';
      valid = false;
    }

    setErrors(newErrors);

    if (!valid) return;

    dispatch(
      addTimer({
        id: Date.now().toString(),
        name: name.trim(),
        duration: Number(duration),
      }),
    );

    navigation.goBack();
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View style={styles.container}>
        <AppHeader title="Timer List" backIcon />
        <View style={styles.mainView}>
          <View style={styles.inputView}>
            <Text style={styles.name}>Enter Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter Name"
              value={name}
              onChangeText={text => setName(text)}
            />
            {errors.name ? (
              <Text style={styles.errorText}>{errors.name}</Text>
            ) : null}
          </View>
          <View style={styles.inputView}>
            <Text style={styles.name}>Enter Duration</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter duration"
              value={duration}
              onChangeText={text => setDuration(text)}
            />
            {errors.duration ? (
              <Text style={styles.errorText}>{errors.duration}</Text>
            ) : null}
            </View>
            <TouchableOpacity
              style={styles.button}
              onPress={() => handleAdd()}
              activeOpacity={0.7}
            >
              <Text style={styles.buttonText}>Start Timer</Text>
            </TouchableOpacity>
          
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
};

export default AddTimerScreen;
