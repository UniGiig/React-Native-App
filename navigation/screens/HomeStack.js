import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CategoriesScreen from './CategoriesScreen';
import HomeScreen from './HomeScreen';
import Hireme from './hireme.js';
import HiremeScreen from './hireme.js';
import StudentCategories from './studentCategories.js'
import ReviewPost from './reviewpost.js'
import PostScreen from './PostScreen.js';
import AcceptScreen from './AcceptScreen.js';
import SetupScreen from './setupprofile.js';
import ReviewStudent from './reviewstudent.js';
import PhoneNumber from './verifyPhoneNumber.js';
import ReviewHire from './reviewhire.js';
import { useSafeAreaInsets, SafeAreaProvider } from 'react-native-safe-area-context';
import StudentHomeScreen from './StudentHomeScreen.js'
import { View } from 'react-native';
import SuccesfulHireScreen from './HireSuccesful.js'
import HireNow from './HireNow.js';
import AccountInfo from './AccountInfo.js';
import XXX from './xxx.js';
import ChangePassword from './ChangePassword.js';


const Stack = createNativeStackNavigator()

export default function HomeStack() {
    const insets = useSafeAreaInsets();
    return (
        <SafeAreaProvider style={{marginTop: 10}}>
        <Stack.Navigator initialRouteName='Home'screenOptions={{headerShown: false}}>
            <Stack.Screen name='Home' component={HomeScreen} />
            <Stack.Screen name='AccountInfo'component={AccountInfo}/>
            <Stack.Screen name='Categories' component={CategoriesScreen} />
            <Stack.Screen name='Hireme' component={HiremeScreen}/>
            <Stack.Screen name='StudentCategories' component={StudentCategories}/>
            <Stack.Screen name='ReviewPost' component={ReviewPost}/>
            {/* <Stack.Screen name='XXX' component={XXX}/> */}
            <Stack.Screen name='ChangePassword' component={ChangePassword}/>


            <Stack.Screen name='PostScreen' component={PostScreen}/>
            <Stack.Screen name='AcceptScreen' component={AcceptScreen}/>
            <Stack.Screen name='SetupScreen' component={SetupScreen}/> 
            <Stack.Screen name = 'StudentHomeScreen' component={StudentHomeScreen}/>
            <Stack.Screen name = 'SuccesfulHireScreen' component={SuccesfulHireScreen}/>


            <Stack.Screen name='ReviewHire' component={ReviewHire}/> 
            <Stack.Screen name = "HireNow" component={HireNow}/>
            
            <Stack.Screen name='ReviewStudent'component={ReviewStudent}/>
            <Stack.Screen name = 'PhoneNumber' component={PhoneNumber} />
        </Stack.Navigator>
        </SafeAreaProvider>
    )
}