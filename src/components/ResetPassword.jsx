import { useState} from 'react';
import { Text, View, StyleSheet, TouchableOpacity, TextInput, Alert } from 'react-native';


export default function ResetPassword() {
    const [ email, setEmail] = useState('');

    const handleSendResetLink =() => {
        if (email.trim () === '') {
            Alert.alert('Required field', 'Please enter your email or mobile number.');
            return;
        }


    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    const isMobile = /^[0-9]{10}$/.test(email.trim());

    if(!isEmail && !isMobile){
        Alert.alert('Invalid input', 'Please enter a valid email or mobile number.');
        return;


    }

    };




    return (


        <View style={styles.container}>
            <View >
            <Text style={styles.title}>Reset Password</Text>
            <Text style={styles.description}>Enter the email or mobile number on your account. We'll send you a link to set a new password.</Text>
            </View>
            <View>
                <Text>Email or mobile </Text>
                <TextInput 
                    value={email}
                    onChangeText={setEmail}
                    placeholder="email or mobile"
                    style={styles.input}
                />
            </View>

            <View style={styles.buttonContainer}>

            <TouchableOpacity style={styles.button} onPress={handleSendResetLink}>
            <Text style={styles.buttonText}>Send reset link</Text>
            </TouchableOpacity>
            </View>

            <View style={styles.loginContainer}>
                <Text>Remember it? <Text style={styles.loginText}>Log in</Text></Text>
            </View>



        </View>
    
    );
}



const styles = StyleSheet.create({

    container: {
       
        paddingHorizontal: 20,
    },

    description: {
        fontSize: 12,
        color: '#888888',
        lineHeight: 24,
        marginBottom: 20,

    },

    loginContainer: {
        marginTop: 20,
        alignItems: 'center',
      
     
    },

    title: {
        fontSize: 24,
        fontWeight: 'bold',
       
        borderRadius: 10,
        padding: 5,

    },
    
    hover: {
        borderColor: '#59121a',
        borderWidth: 1,
    },

    input: {
        borderRadius: 25,
        borderWidth: 1,
        padding: 20,
        backgroundColor: '#ffffff',
        borderColor: '#59121a',
        marginTop: 10,
  

    },

    buttonContainer: {
        backgroundColor: '#59121a',
        borderRadius: 25,
        padding: 15,
        marginBottom: 25,
        alignItems: 'center',
        marginTop: 20,
    
    },

    buttonText: {
        color: '#ffffff',
        fontSize: 20,
        fontWeight: 'bold',
    },

    loginText: {
        fontWeight: 'bold',
        color: '#59121a',
    },

    button: {
        backgroundColor: '#59121a',
        borderRadius: 25,
        padding: 15,
        alignItems: 'center',
    }


})