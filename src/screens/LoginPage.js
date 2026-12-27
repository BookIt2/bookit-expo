import {
    View,
    Text,
    StyleSheet,
    Pressable,
    ScrollView,
    TextInput,
  } from "react-native";
  import { useRouter } from "expo-router";
  import { router } from "expo-router";
  import { useState } from "react";
  
  function LoginPage({ navigation }) {
    const router = useRouter();
  
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
  
    return (
      <View style={styles.Login}>
        <View>
          <Pressable style={styles.topLeft} onPress={() => navigation.goBack()}>
            <Text style={styles.arrow}>˂</Text>
          </Pressable>
        </View>
  
        <View style={styles.welcomeBack}>
          <Text style={styles.wcBig}> welcome back </Text>
          <Text style={styles.wcSmall}>
            {" "}
            Log in to see and manage your bookings.
          </Text>
        </View>
  
        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder="Email or mobile"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
  
          <TextInput
            style={styles.input}
            placeholder="Password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
        </View>
  
        <Pressable style={styles.forget}>
          <Text style={styles.forgetText}>Forget password?</Text>
        </Pressable>
  
        <Pressable style={styles.login} onPress={() => navigation.navigate("")}>
          <Text style={styles.loginButton}> Login </Text>
        </Pressable>
  
        <Pressable style={styles.FaceID} onPress={() => navigation.navigate("")}>
          <Text style={styles.FaceIDButton}> [O] Use Face ID </Text>
        </Pressable>
  
        <View style={styles.or}>
          <View style={styles.line} />
          <Text style={styles.orText}>or continue with</Text>
          <View style={styles.line} />
        </View>
  
        <View style={styles.appleGoogle}>
          <Pressable
            style={styles.Apple}
            onPress={() => navigation.navigate("Apple")}
          >
            <Text style={styles.AppleText}>Apple</Text>
          </Pressable>
  
          <Pressable
            style={styles.Google}
            onPress={() => navigation.navigate("Google")}
          >
            <Text style={styles.GoogleText}>Google</Text>
          </Pressable>
        </View>
  
        <View style={styles.bottom}>
          <Text style={styles.baseText}> Need to BookIt? </Text>
          <Pressable
            style={styles.inner}
            onPress={() => navigation.navigate("CreatePage")}
          >
            <Text style={styles.innerText}> Create an account</Text>
          </Pressable>
        </View>
      </View>
    );
  }
  
  const styles = StyleSheet.create({
    Login: {
      width: "100%",
      height: "50%",
    },
  
    // Back Arrow
  
    arrow: {
      fontSize: 30,
      fontWeight: "700",
      backgroundColor: "lightgrey",
      borderRadius: 50,
      width: 30,
      height: 35,
      textAlign: "center",
      lineHeight: 40,
      marginTop: 10,
      marginLeft: 10,
    },
  
    // Welcome Back
  
    welcomeBack: {
      marginTop: 10,
      marginLeft: 10,
    },
  
    wcBig: {
      fontFamily: "serif",
      fontSize: 36,
      fontWeight: "700",
    },
  
    wcSmall: {
      color: "darkGrey",
      fontSize: 16,
      marginLeft: 10,
      marginBottom: 20,
    },
  
    // Form Section
  
    form: {
      width: "100%",
      height: "30%",
      marginTop: 20,
      marginBottom: 15,
  
      gap: 10,
    },
  
    // Input
  
    input: {
      height: 52,
      borderWidth: 1,
      borderColor: "#DDDDDD",
      borderRadius: 20,
      paddingHorizontal: 15,
      fontSize: 15,
      marginBottom: 1,
      marginHorizontal: 10,
      color: "black",
      borderColor: "black",
    },
  
    // Forget Password
  
    forget: {
      alignItems: "flex-end",
      marginRight: 20,
      marginBottom: 22,
    },
  
    forgetText: {
      color: "brown",
      fontSize: 14,
      fontWeight: "900",
    },
  
    // Login
  
    loginButton: {
      width: "100%",
      fontSize: 20,
      fontWeight: "bold",
      color: "white",
      backgroundColor: "brown",
      borderColor: "white",
      borderWidth: 1,
      marginTop: 6,
      padding: 2,
      paddingTop: 14,
      paddingVertical: 30,
      paddingHorizontal: 160,
      alignItems: "center",
      justifyContent: "center",
      alignSelf: "center",
      height: 50,
      borderRadius: 50,
      margin: 10,
    },
  
    FaceID: {},
    FaceIDButton: {
      fontSize: 20,
      fontWeight: "bold",
      color: "black",
      backgroundColor: "white",
      borderColor: "black",
      borderWidth: 2,
      padding: 2,
      paddingVertical: 15,
      paddingHorizontal: 120,
      paddingVertical: 10,
      alignItems: "center",
      justifyContent: "center",
      alignSelf: "center",
      height: 50,
      width: "100%",
      borderRadius: 50,
      margin: 10,
    },
  
    //Or
  
    // or continue
  
    or: {
      flexDirection: "row",
      alignItems: "center",
      width: "100%",
      gap: 12,
      marginVertical: 20,
    },
  
    line: {
      flex: 1,
      height: 1,
      backgroundColor: "#DDDDDD",
      fontWeight: "800",
    },
  
    orText: {
      fontSize: 13,
      color: "#888888",
      textAlign: "center",
      fontSize: 16,
      fontWeight: "900",
    },
  
    // Apple or GOOGLE
  
    appleGoogle: {
      flexDirection: "row",
      gap: 12,
      width: 180,
      marginHorizontal: 20,
    },
  
    Apple: {
      width: "100%",
      padding: 15,
      borderWidth: 2,
      borderColor: "black",
      borderRadius: 30,
      alignItems: "center",
    },
  
    AppleText: {
      fontWeight: "bold",
      fontSize: 16,
    },
  
    Google: {
      width: "100%",
      padding: 15,
      borderWidth: 2,
      borderColor: "black",
      borderRadius: 30,
      alignItems: "center",
    },
  
    GoogleText: {
      fontWeight: "bold",
      fontSize: 16,
    },
  
    //Bottom
  
    bottom: {
      marginTop: 140,
      display: "flex",
      flexDirection: "row",
      alignContent: "center",
      textAlign: "center",
      alignSelf: "center",
    },
  
    baseText: {
      color: "grey",
      fontWeight: "900",
    },
    innerText: {
      color: "brown",
      fontSize: 14,
      fontWeight: "900",
    },
  });
  
  export default LoginPage;