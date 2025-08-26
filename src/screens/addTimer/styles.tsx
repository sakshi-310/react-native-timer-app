import { StyleSheet } from 'react-native';
import { AppColor } from '../../constants/appColors';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColor.white,
  },
  input: {
    borderWidth: 1,
    backgroundColor: AppColor.grey,
    paddingHorizontal: 20,
    borderRadius: 20,
    borderColor: AppColor.border,
    // marginBottom: 20,
  },
  mainView: {
    marginHorizontal: 20,
    marginVertical:20
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  button: {
    paddingVertical: 15,
    borderRadius: 30,
    backgroundColor: AppColor.orange
  },
  buttonText: {
    fontSize:20,
    fontWeight:'600',
    textAlign: 'center',
    color: AppColor.white
  },
  errorText: {
  color: 'red',
  fontSize: 14,
  marginTop:5,
  marginHorizontal:10
},
inputView:{
  marginBottom: 25,
  marginHorizontal:10,
}
});
