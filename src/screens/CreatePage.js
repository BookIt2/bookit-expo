import {
    View,
    Text,
    StyleSheet,
    TextInput,
    Pressable,
    ScrollView,
  } from "react-native";
  import { useState } from "react";
  import { useAuthStore } from "../store/useAuthStore";
  import { useRouter } from "expo-router";
  import { router } from "expo-router";
  import LoginPage from "./LoginPage";
  
  function CreatePage({ navigation }) {
  
    const router = useRouter();
    const SignUP = useAuthStore((state) => state.SignUP)
  
    const [selected, setSelected] = useState("optionA");
    const [agree, setAgree] = useState(false);
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("");
    const [createdId, setCreatedId] = useState("");
  
    const onPress = async () => {
  
  
      if (!agree) {
        alert("Please accept the Terms and Privacy Policy");
        return;
      }
  
      if (!name || !phone || !email || !password) {
        alert("Please fill in all fields");
        return;
      }
  
      console.log({
        name,
        phone,
        email,
        password,
        role: selected,
      });
  
      const create = await SignUP(name, phone,email,password, role)
      if (created) setCreatedId(created.id);
      navigate("")
    };
  
    return (
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      >
        {/* //Topside */}
        <View style={styles.top}>
          <Pressable style={styles.topLeft} onPress={() => navigation.goBack()}>
            <Text style={styles.arrow}>˂</Text>
          </Pressable>
  
  
          <Pressable
            style={styles.topRight}
            onPress={() => navigation.navigate("LoginPage")}
          >
            <Text style={styles.login}>Log in</Text>
          </Pressable>
  
        </View>
  
  
         {/* Hero Section */}
  
        <View style={styles.create}>
  
          <Text style={styles.createBig}> Create your account </Text>
          <Text style={styles.createSmall}> Book barbers or salons near you</Text>
  
        </View>
  
  
        {/* Choose Section */}
  
        <View style={styles.choose}>
  
          {/* I'm booking */}
  
          <Pressable
            style={[
              styles.booking,
              selected === "optionA" && styles.bookingSelected,
            ]}
            onPress={() => setSelected("optionA")}
          >
  
  
            <View style={styles.pick}>
              <Text>✂️</Text>
  
              <View
                style={[
                  styles.checkbox,
                  selected === "optionA" && styles.checked,
                ]}
              >
                {selected === "optionA" && <View style={styles.checkmark} />}
              </View>
  
            </View>
  
            <View style={styles.bookingText}>
  
              <Text style={styles.TextUp}>I'm booking</Text>
  
              <Text style={styles.TextDown}>
                Find a barber or salon and book a slot
              </Text>
            </View>
          </Pressable>
  
          {/* Shop */}
  
          <Pressable
            style={[
              styles.booking,
              selected === "optionB" && styles.bookingSelected,
            ]}
            onPress={() => setSelected("optionB")}
          >
  
            <View style={styles.pick}>
              <Text>🛍️</Text>
  
              <View
                style={[
                  styles.checkbox,
                  selected === "optionB" && styles.checked,
                ]}
              >
                {selected === "optionB" && <View style={styles.checkmark} />}
              </View>
  
            </View>
  
            <View style={styles.bookingText}>
              <Text style={styles.TextUp}>I run a shop</Text>
  
              <Text style={styles.TextDown}>
                Take bookings, set hours and services
              </Text>
  
            </View>
          </Pressable>
        </View>
  
  
  
        {/* Form Section */}
        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder="Full name"
            value={name}
            onChangeText={setName}
          />
  
          <TextInput
            style={styles.input}
            placeholder="Phone number"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
          />
  
          <TextInput
            style={styles.input}
            placeholder="Email address"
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
        {/* Terms and Privacy */}
        <Pressable style={styles.terms} onPress={() => setAgree(!agree)}>
  
          <View style={styles.termsBox}>
            {agree && <Text style={styles.Term}>✓</Text>}
          </View>
  
          <Text style={styles.termsText}>
            I agree to the Terms and Privacy Policy
          </Text>
  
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
  
  
        {/* Create Account Button */}
  
  
        <Pressable style={styles.submit} onPress={onPress}>
          <Text style={styles.submitText}>Create account</Text>
        </Pressable>
      </ScrollView>
    );
  }
  
  
  
  // CSS----------------------------------------
  
  const styles = StyleSheet.create({
    CreatePage: {
      width: "100%",
      height: "100%",
    },
  
    // Header
  
    top: {
      display: "flex",
      flexDirection: "row",
      alignContent: "center",
      alignSelf: "center",
      gap: 290,
      margin: 10,
      marginBottom: 10,
    },
  
    arrow: {
      fontSize: 30,
      fontWeight: "700",
      backgroundColor: "lightgrey",
      borderRadius: 50,
      width: 30,
      height: 35,
      textAlign: "center",
      lineHeight: 40,
    },
  
    login: {
      fontSize: 16,
      fontFamily: "italic",
      fontWeight: "700",
      color: "brown",
    },
  
    // Hero SEction
  
    create: {
      marginTop: 10,
      marginLeft: 10,
    },
  
    createBig: {
      fontFamily: "serif",
      fontSize: 36,
      fontWeight: "700",
    },
    createSmall: {
      color: "darkGrey",
      fontSize: 16,
      marginLeft: 10,
      marginBottom: 30,
    },
  
    // Choose Type of Account
    choose: {
      flexDirection: "row",
      width: "100%",
      gap: 8,
    },
  
    pick: {
      flexDirection: "row",
      gap: 130,
    },
  
    booking: {
      flex: 1,
      minWidth: 0,
      flexDirection: "column",
      alignItems: "flex-start",
      gap: 10,
      borderWidth: 1.5,
      borderColor: "#DDDDDD",
      borderRadius: 12,
      padding: 12,
      backgroundColor: "white",
    },
  
    bookingSelected: {
      borderColor: "brown",
      backgroundColor: "#FFF9F5",
    },
  
    bookingText: {
      width: "100%",
    },
  
    TextUp: {
      fontSize: 14,
      fontWeight: "bold",
    },
  
    TextDown: {
      fontSize: 11,
      color: "#777777",
      flexWrap: "wrap",
    },
  
    checkbox: {
      width: 22,
      height: 22,
      borderWidth: 1.5,
      borderColor: "#CCCCCC",
      borderRadius: 50,
      alignItems: "center",
      justifyContent: "center",
    },
  
    checked: {
      backgroundColor: "brown",
      borderColor: "brown",
    },
  
    checkmark: {
      width: 9,
      height: 9,
      borderRadius: 50,
      backgroundColor: "white",
    },
  
    // Form Section
  
    form: {
      width: "100%",
      height: "30%",
      marginTop: 25,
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
      marginBottom: 8,
      marginHorizontal: 10,
      color: "black",
    },
  
    // Terms
    terms: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
      marginTop: 50,
      marginLeft: 10,
    },
  
    termsBox: {
      width: 22,
      height: 22,
      borderWidth: 1.5,
      borderColor: "brown",
      borderRadius: 5,
      alignItems: "center",
      justifyContent: "center",
    },
  
    Terms: {
      color: "brown",
      fontWeight: "bold",
    },
  
    termsText: {
      fontSize: 12,
      color: "#555555",
    },
  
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
    },
  
    orText: {
      fontSize: 13,
      color: "#888888",
      textAlign: "center",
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
      borderWidth: 1,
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
      borderWidth: 1,
      borderColor: "black",
      borderRadius: 30,
      alignItems: "center",
    },
  
    GoogleText: {
      fontWeight: "bold",
      fontSize: 16,
    },
  
    // Submit
    submit: {
      width: "100%",
      height: 55,
      backgroundColor: "brown",
      borderRadius: 22,
      alignItems: "center",
      justifyContent: "center",
      marginTop: 25,
      marginBottom: 55,
    },
  
    submitText: {
      color: "white",
      fontSize: 18,
      fontWeight: "bold",
    },
  });
  
  export default CreatePage;