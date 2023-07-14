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
const Stack = createNativeStackNavigator()

export default function HomeStack() {
    return (
        <Stack.Navigator initialRouteName='Home'>
            <Stack.Screen name='Home' component={HomeScreen} />
            <Stack.Screen name='Categories' component={CategoriesScreen} />
            <Stack.Screen name='Hireme' component={HiremeScreen}/>
            <Stack.Screen name='StudentCategories' component={StudentCategories}/>
            <Stack.Screen name='ReviewPost' component={ReviewPost}/>
            <Stack.Screen name='PostScreen' component={PostScreen}/>
            <Stack.Screen name='AcceptScreen' component={AcceptScreen}/>
            <Stack.Screen name='SetupScreen' component={SetupScreen}/>
            <Stack.Screen name='ReviewStudent'component={ReviewStudent}/>
            <Stack.Screen name = 'PhoneNumber' component={PhoneNumber} />
        </Stack.Navigator>
    )
}