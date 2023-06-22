import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DetailsScreen from './AcceptScreen';
import ProfileScreen from './ProfileScreen';

const Stack = createNativeStackNavigator()

export default function InboxScreen() {
    return (
        <Stack.Navigator initialRouteName='Accept'>
            <Stack.Screen name='Accept' component={DetailsScreen} />
            <Stack.Screen name='Profile' component={ProfileScreen} />
        </Stack.Navigator>
    )
}