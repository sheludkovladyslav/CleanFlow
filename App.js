import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import CleaningDetailsScreen from './screens/CleaningDetailsScreen';
import JobsScreen from './screens/JobsScreen';
import ImprovedCalendarScreen from './screens/ImprovedCalendarScreen';
import ClientDetailsScreen from './screens/ClientDetailsScreen';
import NewCleaningScreen from './screens/NewCleaningScreen';
import CalendarScreen from './screens/CalendarScreen';
import MoneyDashboardScreen from './screens/MoneyDashboardScreen';
import ClientsScreen from './screens/ClientsScreen';
import DesignSystemScreen from './screens/DesignSystemScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="CleaningDetails" component={CleaningDetailsScreen} />
        <Stack.Screen name="Jobs" component={JobsScreen} />
        <Stack.Screen name="ImprovedCalendar" component={ImprovedCalendarScreen} />
        <Stack.Screen name="ClientDetails" component={ClientDetailsScreen} />
        <Stack.Screen name="NewCleaning" component={NewCleaningScreen} />
        <Stack.Screen name="Calendar" component={CalendarScreen} />
        <Stack.Screen name="MoneyDashboard" component={MoneyDashboardScreen} />
        <Stack.Screen name="Clients" component={ClientsScreen} />
        <Stack.Screen name="DesignSystem" component={DesignSystemScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}