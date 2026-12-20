import { useState } from 'react'
import { Text, View, StyleSheet, TouchableOpacity, TextInput} from 'react-native'



export default function ShopSetup() {
    const [chairs, setChairs] = useState (3)
    const [ businessType, setBusinessType] = useState ('Barbershop')
    

    return (
        <View style={styles.shopSetup}>

            <Text>Step 1 of 3</Text>
            <Text style={styles.title}>Set up your shop</Text>
            <Text>This is what customers see when they book.</Text>


          <View style={styles.preview}>

            <Text style={styles.previewText}>BARBERSHOP</Text>
            <Text style={[styles.previewText, styles.shopName]}>Marlowe Barber Co.</Text>
            <Text style={styles.previewText}>📍 214 Hollis St . 3 chairs</Text>
          </View>


          <View style={styles.field}>
            <Text>Shop name</Text>
            <Text>Marlowe Barber Co.</Text>
          </View>

          <View style={styles.field}>
            <Text> Address</Text>
            <Text>214 Hollis St</Text>
          </View>

          <Text style={styles.businessLabel}>TYPE OF BUSINESS</Text>


          <View style={styles.businessOptions}>

         <TouchableOpacity 
         onPress={() => setBusinessType('Barbershop')} style={[styles.businessButton, businessType === 'Barbershop' && styles.businessButtonSelected,]}>

            <Text style={businessType === 'Barbershop' && styles.businessButtonSelectedText}>Barbershop</Text>
         </TouchableOpacity>



         <TouchableOpacity 
         onPress={() => setBusinessType('Hair Salon')} style={[styles.businessButton, businessType === 'Hair Salon' && styles.businessButtonSelected,]}>

            <Text style={businessType === 'Hair Salon' && styles.businessButtonSelectedText}> Hair Salon</Text>
         </TouchableOpacity>


         <TouchableOpacity 
         onPress={() => setBusinessType('Nail Studio')} style={[styles.businessButton, businessType  === 'Nail Studio' && styles.businessButtonSelected,]}>

            <Text style={businessType === 'Nail Studio' && styles.businessButtonSelectedText}>Nail studio</Text>
         </TouchableOpacity>

         </View>



         <TouchableOpacity 
         onPress={() => setBusinessType('Beauty & spa')} style={[styles.businessButton, businessType === 'Beauty & spa' && styles.businessButtonSelected,]}>
            <Text style={businessType === 'Beauty & spa' && styles.businessButtonSelectedText}>Beauty & spa</Text>
         </TouchableOpacity>



         <View style={styles.chairSection}>
         <View>

            <Text>Chairs</Text>
            <Text>people who take booking</Text>
         </View>


         <View style={styles.chairControls}>
         <TouchableOpacity
         onPress={() => setChairs(current => Math.max( 1, current - 1 )) } >
            <Text>-</Text>
         </TouchableOpacity>


         <Text>{chairs}</Text>


         <TouchableOpacity 
         onPress={() =>  setChairs(current => current +1)}>

            <Text>+</Text>
         </TouchableOpacity>

         </View>

         </View>


          <View style={styles.nextButton}>
         <TouchableOpacity>
            <Text style={styles.nextButtonText}>Next: opening hours → </Text>
         </TouchableOpacity>
           </View>






        </View>

        

    )
}




const styles = StyleSheet.create ({

    shopSetup: {
        flex: 1,
        padding : 20,
        backgroundColor: '#F3EFE7',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 8,
    },

    preview: {
        padding: 20,
        backgroundColor: '#59121a',
        borderRadius: 20,
        marginTop: 20,
       
    },

    previewText: {
         color: '#FFFCF5',
        
    },
    shopName: {
        fontSize: 24,
        fontWeight: 'bold',
        marginVertical: 8,
    },

    field: {
        backgroundColor: '#FFFCF5',
        padding: 12,
        borderRadius: 12,
        marginTop: 12,
    },
    input: {
        backgroundColor: '#FFFCF5',
        padding: 12,
        borderRadius: 12,
        marginTop: 8,
    },


    businessLabel: {
        marginTop: 24,
        marginBottom: 12,
        fontSize: 13,
    },
    businessButton: {
        backgroundColor: '#FFFCF5',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 24,
        alignSelf: 'flex-start',
        marginBottom: 12,
    },
    businessOptions: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },

    businessButtonSelected: {
        backgroundColor: '#59121a',
    },

    businessButtonSelectedText: {
        color: '#ffffff',
    },

    chairSection: {
        backgroundColor: '#FFFCF5',
        padding: 12,
        borderRadius: 12,
        marginTop: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',

    },
    chairControls: {
        flexDirection: 'row',
        alignItems: 'center',
        fontWeight: 'bold',
        gap: 16,
    },
    nextButton: {
        marginTop: 20,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#59121a',
        paddingVertical: 20,
        borderRadius: 20,
        

    },
    nextButtonText: {
        color: '#ffffff',
        fontSize: 16,
    }

    

})