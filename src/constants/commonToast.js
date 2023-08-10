
import Toast from 'react-native-root-toast';


export function showToast(error) {
   
  Toast.show(error, {
    duration: Toast.durations.LONG,
  });
}


