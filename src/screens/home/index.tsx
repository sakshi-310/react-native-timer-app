import { FlatList, Image, Text, TouchableOpacity, View } from 'react-native';
import AppHeader from '../../components/appHeader';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { styles } from './styles';
import { useNavigation } from '@react-navigation/native';
import { AppIcons } from '../../constants/appIcons';
import moment from 'moment';
import {
  deleteTimer,
  completeTimer,
  pauseTimer,
  resumeTimer,
  updateTimer,
} from '../../store/slices/timerSlice';

const HomeScreen = () => {
  const navigation = useNavigation<any>();
  const timers = useSelector((state: any) => state.timers);
  const dispatch = useDispatch<any>();

  useEffect(() => {
    const interval = setInterval(() => {
      timers.forEach((timer:any) => {
        if (timer.isRunning && timer.status !== 'completed') {
          if (timer.remainingTime <= 1) {
            dispatch(completeTimer({ id: timer.id }));
          } else {
            dispatch(updateTimer({ id: timer.id, remainingTime: timer.remainingTime - 1 }));
          }
        }
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timers]);

  const TimerItem = ({ item }: { item: any }) => {
    const handlePlayPause = () => {
      if (item.status === 'completed') return;
      item.isRunning
        ? dispatch(pauseTimer({ id: item.id }))
        : dispatch(resumeTimer({ id: item.id }));
    };

    const handleDelete = () => {
      dispatch(deleteTimer({ id: item.id }));
    };

    const formatTime =
      item.status === 'completed'
        ? '00:00:00'
        : moment.utc(item.remainingTime * 1000).format('HH:mm:ss');

    return (
      <View
        style={
          item.status === 'completed'
            ? styles.listView1
            : item.isRunning
            ? styles.listView2
            : styles.listView
        }
      >
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.duration}>{formatTime}</Text>

        {item.status === 'completed' ? (
          <TouchableOpacity style={styles.button} onPress={handleDelete}>
            <Image source={AppIcons.deleteIcon} style={styles.icon} />
            <Text style={styles.buttonTitle}>Delete</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.buttonView}>
            <TouchableOpacity
              style={item.isRunning ? styles.button1 : styles.button}
              onPress={handlePlayPause}
            >
              <Image
                source={item.isRunning ? AppIcons.pauseIcon : AppIcons.playIcon}
                style={styles.icon}
              />
              <Text style={styles.buttonTitle}>{item.isRunning ? 'Pause' : 'Play'}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={handleDelete}>
              <Image source={AppIcons.deleteIcon} style={styles.icon} />
              <Text style={styles.buttonTitle}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <AppHeader title="Timer List" />
      <View style={styles.midView}>
        <FlatList
          showsVerticalScrollIndicator={false}
          data={timers}
          keyExtractor={item => item.id}
          renderItem={({ item }) => <TimerItem item={item} />}
          contentContainerStyle={
            timers.length === 0
              ? { flex: 1, justifyContent: 'center', alignItems: 'center' }
              : {}
          }
          ListEmptyComponent={
            <Text style={{ fontSize: 22, fontWeight: '500', }}>
              Create Your first Timer !
            </Text>
          }
        />
      </View>

      <TouchableOpacity
        style={styles.plusIcon}
        onPress={() => navigation.navigate('addTimer')}
      >
        <Text style={styles.plus}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

export default HomeScreen;
