// import { Background } from "expo-router/build/react-navigation/index.js";
// import { Color } from "expo-router";
// import { useRouter } from "expo-router";
import {
    View,
    Text,
    StyleSheet,
    Pressable,
  } from "react-native";
  
  import { ImageBackground } from "react-native";
  import CreatePage from "../Screen/CreatePage";
  import LoginPage from "./LoginPage";
  import { useRouter } from "expo-router";
  import { router } from "expo-router";
  
  
  
  
  function StartPage({navigation}) {
  
    const router = useRouter();
    return (
      <ImageBackground
        style={styles.backgroundImage}
        source={require("../images/Home.png")}
      >
        <View style={styles.startPage}>
          <View style={styles.header}>
            <Text style={styles.b}>b</Text>
            <Text style={styles.BookIt}> bookit.</Text>
          </View>
  
          <View style={styles.hero}>
            <Text style={styles.heroUp} > Book your next {'\n'} cut in three {'\n'} taps. </Text> 
            <Text style={styles.heroDown}>
              For customers booking a barber or salon, and for the shops taking
              the booking
            </Text>
          </View>
  
          <Pressable style={styles.create} onPress={() => navigation.navigate("CreatePage")}>
            <Text style={styles.createButton}> Create account </Text>
          </Pressable>
  
          <Pressable style={styles.login} onPress={() => navigation.navigate("LoginPage")}>
            <Text style={styles.loginButton}> Login </Text>
          </Pressable>
  
          <View style={styles.bottom}>
            <Text style={styles.bottomText}>
              By continuing you agree to the Terms and Privacy Policy
            </Text>
          </View>
        </View>
      </ImageBackground>
    );
  }
  
  
  
  // CSS----------------------------------------
  
  const styles = StyleSheet.create({
    backgroundImage: {
      ...StyleSheet.absoluteFillObject,
      width: "100%",
      height: "100%",
      
      
    },
  
  
    // THe Upper part
    startPage: {
    
      alignContent: "flex-start",
      alignItems: "flex-start",
      marginTop: 50,
      marginHorizontal: 10,
      paddingTop: 10,
     
  
      
    },
    header: { gap: 4, display: "flex",flexDirection: "row", alignItems: "start"},
    b: {color: "brown", fontWeight: "bold", fontSize: 24, textShadowColor: "white" , backgroundColor: "white",  padding: 2, paddingHorizontal: 10 , borderRadius:8},
    BookIt: { color: 'white', fontSize: 24, fontWeight: 'bold',},
     
  // Hero Section 
    hero: { marginTop: 300, marginHorizontal: 10},
    heroUp: { color: "white", fontSize: 40, fontWeight: "800", fontStyle: "Bold-Modern"},
    heroDown: {  color: "white", fontSize: 12, marginHorizontal: 12},
  
    //Create
    create: { marginTop: 40},
    createButton: { fontSize: 20, fontWeight: "bold", color: "brown", backgroundColor: "white", 
      padding: 2, paddingVertical: 15, 
      paddingHorizontal: 100, paddingVertical:10, alignItems: 'center',
      justifyContent: 'center',
      alignSelf: 'center',  height: 50,  
      width: "100%", borderRadius: 50, margin: 10,
    },
  
    // Login
    login: {},
    loginButton: { width: "100%", fontSize: 20, fontWeight: "bold",color: "white", backgroundColor: "transparent", 
      borderColor: "white", borderWidth: 1, marginTop: 6,
      padding: 2, paddingVertical: 10, 
      paddingHorizontal:144,  alignItems: 'center',
      justifyContent: 'center',
      alignSelf: 'center', height: 50, 
       borderRadius: 50, margin: 10,
    },
  
    // Bottom 
    bottom: { marginTop: 20, textAlign:"auto" },
    bottomText: { fontSize: 14, color: "white", },
  });
  
  export default StartPage;