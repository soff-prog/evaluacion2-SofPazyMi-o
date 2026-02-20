import { createStackNavigator } from '@react-navigation/stack';
import { Screen1 } from '../screens/Screen1';


const Stack = createStackNavigator();

export const StackNavigator=()=> {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Screen1" component={Screen1} />

    </Stack.Navigator>
  );
}