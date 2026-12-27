// import { View} from "react-native";
import StartPage from "./Screen/StartPage";
import CreatePage from "./Screen/CreatePage";
import LoginPage from "./Screen/LoginPage";
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

const Stack = createNativeStackNavigator();

function Home() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="StartPage">
        <Stack.Screen name="StartPage" component={StartPage} />
        <Stack.Screen name="CreatePage" component={CreatePage} />
        <Stack.Screen name="LoginPage" component={LoginPage} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default Home;
