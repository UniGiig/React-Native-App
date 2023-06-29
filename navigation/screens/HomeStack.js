import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CategoriesScreen from './CategoriesScreen';
import HomeScreen from './HomeScreen';
import Hireme from './hireme.js';
import HiremeScreen from './hireme.js';

const Stack = createNativeStackNavigator()

export default function HomeStack() {
    return (
        <Stack.Navigator initialRouteName='Home'>
            <Stack.Screen name='Home' component={HomeScreen} />
            <Stack.Screen name='Categories' component={CategoriesScreen} />
            <Stack.Screen name='Hireme' component={HiremeScreen}/>
        </Stack.Navigator>
    )
}