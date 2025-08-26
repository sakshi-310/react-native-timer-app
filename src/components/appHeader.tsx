import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { AppIcons } from '../constants/appIcons';
import { useNavigation } from '@react-navigation/native';

const AppHeader = ({ title, backIcon }: any) => {
  const navigation = useNavigation<any>()
  return (
    <View style={styles.container}>
      {backIcon && (
        <TouchableOpacity onPress={()=> navigation.goBack()}>
          <Image source={AppIcons.backIcon} style={styles.icon} />
        </TouchableOpacity>
      )}
      <Text style={styles.title}>{title}</Text>
    </View>
  );
};

export default AppHeader;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    marginHorizontal: 10,
  },
  icon: {
    height: 30,
    width: 30,
  },
});
