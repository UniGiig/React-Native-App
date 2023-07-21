import { withLayoutContext } from 'expo-router';
import {
    createMaterialTopTabNavigator,
    MaterialTopTabNavigationOptions,
} from "@react-navigation/material-top-tabs";
  
const { Navigator } = createMaterialTopTabNavigator();
  
export const MaterialTopTabs = withLayoutContext(Navigator);
