import { Drawer } from "expo-router/drawer";
// import { StatusBar } from "expo-status-bar";
// import { Text } from "react-native";

function RootLayOut() {
  return (
    <Drawer
      screenOptions={{
        headerShown: false,
        drawerType: "front",
        drawerPosition: "left",
        drawerStyle: {
          backgroundColor: "#fff",
          width: 280,
        },

        headerStyle: { backgroundColor: "black" },
        headerTintColor: "white",
        headerTitleStyle: { fontSize: 20, fontWeight: "700" },
        tabBarActiveTintColor: "black",
      }}
    >
      <Drawer.Screen
        name="index"
        options={{
          title: "Home",
          drawerLabel: "Home",
        }}
      />

      <Drawer.Screen
        name="profile"
        options={{
          title: "Profile",
          drawerLabel: "My Profile",
        }}
      />

      <Drawer.Screen
        name="Appointments"
        options={{
          title: "Appointments",
          drawerLabel: "My Appointments",
        }}
      />

      <Drawer.Screen
        name="settings"
        options={{
          title: "Settings",
          drawerLabel: "Settings",
        }}
      />

      <Drawer.Screen
        name="contact"
        options={{
          title: "Contact",
          drawerLabel: "Contact",
        }}
      />
    </Drawer>
  );
}

export default RootLayOut;
