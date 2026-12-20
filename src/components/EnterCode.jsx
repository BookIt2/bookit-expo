import { useState, useRef } from 'react'
import {Text, View, StyleSheet, TextInput, TouchableOpacity} from 'react-native'


export default function EnterCode(){
    const [code, setCode] = useState('')
    const [hoveredBox, setHoveredBox] = useState(null)
    const inputRef = useRef(null)
    



    return (

     <View style={styles.enterCode}>
        <Text style={styles.title}>Enter the code</Text>
        <Text>We texted a 6 digit code to 📞 +1 (555) 014-2290.</Text>



        <View style={styles.codeEnter}>
            <TextInput
            outoFocus
            ref={inputRef}
            accessibilityLabel="verification-code"
            type="text"
            keyboardType="number-pad"
            maxLength={6}
            value={code}
            onChangeText={(text)=> setCode(text.replace(/[^0-9]/g, ''))}
        
            style={styles.input}
            />

          

            <View style={styles.codeBoxes} >
                {[0, 1, 2, 3, 4, 5,].map((position) => (
                    <TouchableOpacity 
                    onHoverIn={() => setHoveredBox(position)}
                    onHoverOut={() => setHoveredBox(null)}
                    key={position}
                    style={[
                        styles.codeBoxe,
                        position === code.length && styles.hover, 

                    ]}
                    activeOpacity={1}
                    onPress={() => inputRef.current?.focus()}>

                        <Text style={[styles.digit, position === code.length && styles.activeDigit,]}>
                              {code[position]}
                        </Text>
                      
                        
                    </TouchableOpacity>

                ))}

            </View>
            </View>

            <View style={styles.codeActions}>
                <TouchableOpacity  disabled> 
                    <Text style={styles.resend}>Resend code in 0:24</Text></TouchableOpacity>
                <TouchableOpacity  disabled> 
                    <Text style={styles.changeNumber}>Change number</Text></TouchableOpacity>

            </View>

      

        </View>

    );
}



const styles = StyleSheet.create({
    
    enterCode: {
        flex: 1,
        padding: 20,
        backgroundColor: '#F3EFE7',
    },

    title: {
        fontSize: 30,
        fontWeight: 'bold',
        marginBottom: 12,
    },

    codeBoxes: {
        flexDirection: 'row',
        gap: 8,
        marginTop: 24,
        
        

    },

    codeBoxe: {
        width: 44,
        height: 58,
        backgroundColor: '#FFFCF5',
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',

    },

    codeActions: {
        marginTop: 20,
        justifyContent: 'space-between',
        flexDirection: 'row',
        width: 304,


    },

    input: {
        position: 'absolute',
        wdith: 1,
        height: 1,
        opacity: 0,
    },



    hover: {
        borderWidth: 2,
        borderColor:  '#59121a',
    },


    changeNumber: {
        color: '#59121a'
    },

    digit: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#171717',
    }

 
    


})


