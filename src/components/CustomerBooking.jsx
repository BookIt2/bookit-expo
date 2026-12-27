import { useState } from "react";
import { Text, View, TouchableOpacity, StyleSheet, ScrollView} from "react-native";


export default function CustomerBooking(){
    const [booking, setBooking] = useState('')


    const servicesDetails ={
        'Classic cut $38': {
            name: 'Claasic cut', 
            price: '$38',
            duration: '30 min'
        },

        'Skin fade $45': {
            name: 'Skin fade',
            price: '$45',
            duration: '45 min'
        },

        'Bread trim $22': {
            name: 'Bread trim',
            price: '$22',
            duration: '22 min'
        },

        'Cut & beard $58': {
            name: 'Cut & beard',
            price: '$58',
            duration: '60 min'
        },

        'Kids cut $28': {
            name: 'Kids cut',
            price: '$28',
            duration: '30 min'
        },
    };

    const selectedService = servicesDetails[booking];

    return (

       
        <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={true}>

        <View style={styles.shopCard}>
        <Text style={styles.shopText}>BARBERSHOP</Text>
        <Text style={[styles.shopText, styles.shopName]}>Marlowe Barber Co.</Text>
        <Text style={styles.shopText}>⭐️ 4.9  1,284 reviews</Text>
        <Text style={styles.shopText}>📍 Hollis St</Text>
        <Text style={styles.shopText}> ● Open now until 7 pm</Text>
        </View>


        <View  style={styles.serviceHeader}>
            <Text style={styles.title}>Services</Text>
            <Text style={styles.availableText}>5 available</Text>
        </View>

        <View style={styles.serviceButton}>

            <TouchableOpacity style={[styles.serviceItem, booking === 'Classic cut $38' && styles.selectedService]} onPress={() => setBooking('Classic cut $38')} >
                <View style={[styles.circle , booking === 'Classic cut $38' && styles.selectedCircle]}/>
                <View style={{ flex: 1}}>
                   
                <Text style={styles.serviceName}>Classic cut </Text>
                <Text style={styles.serviceDescription}>Scissor or clipper cut, wash and style</Text>
                </View>
                <View style={styles.priceContainer}>
                    <Text style={styles.price}>$38</Text>
                    <Text style={styles.duration}>30 min</Text>
                </View>
            </TouchableOpacity>


            <TouchableOpacity style={[styles.serviceItem, booking === 'Skin fade $45' && styles.selectedService]} onPress={() => setBooking('Skin fade $45')}>
                <View style={[styles.circle , booking === 'Skin fade $45' && styles.selectedCircle]}/>
                <View style={{ flex: 1 }}>
                <Text style={styles.serviceName}>Skin fade</Text>
                <Text style={styles.serviceDescription}>Tapered to the skin,sharp line-up</Text>
                </View>
                <View style={styles.priceContainer}>
                    <Text style={styles.price}>$45</Text>
                    <Text style={styles.duration}>45 min</Text>
                </View>
            </TouchableOpacity>


            <TouchableOpacity style={[styles.serviceItem, booking === 'Bread trim $22' && styles.selectedService]} onPress={() => setBooking('Bread trim $22')}>
                <View style={[styles.circle, booking === 'Bread trim $22' && styles.selectedCircle]}/>
                <View style={{ flex: 1}}>
                <Text  style={styles.serviceName}>Bread trim</Text>
                <Text style={styles.serviceDescription}>Shape, line-up and hot towel</Text>
                </View>
                <View style={styles.priceContainer}>
                    <Text style={styles.price}>$22</Text>
                    <Text style={styles.duration}>22 min</Text>
                </View>
                
            </TouchableOpacity>


            <TouchableOpacity style={[styles.serviceItem, booking === 'Cut & beard $58' && styles.selectedService]} onPress={() => setBooking('Cut & beard $58')}>
                <View style={[styles.circle, booking === 'Cut & beard $58' && styles.selectedCircle]}/>
                <View style={{ flex: 1}}>
                <Text style={styles.serviceName}>Cut & beard</Text>
                <Text style={styles.serviceDescription}>Any haircut pluse a full beard tidy 60 min</Text>
                </View>

                <View style={styles.priceContainer}>
                    <Text style={styles.price}>$58</Text>
                    <Text style={styles.duration}>60 min</Text>
                </View>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.serviceItem, booking === 'Kids cut $28' && styles.selectedService]} onPress={() => setBooking('Kids cut $28')}>
                <View style={[styles.circle, booking === 'Kids cut $28' && styles.selectedCircle]}/>
                <View style={{ flex: 1}}>
                <Text style={styles.serviceName}>Kids cut</Text>
                <Text style={styles.serviceDescription}>For under 12s</Text>
                </View>

                <View style={styles.priceContainer}>
                    <Text style={styles.price}>$28</Text>
                    <Text style={styles.duration}>30 min</Text>
                </View>

            </TouchableOpacity>


            <View style={styles.bookingSummary}>

                <View style={styles.summaryDetails}>
                <Text style={styles.serviceName}>{booking}</Text>
                <Text style={styles.serviceDescription}>{selectedService?.duration} · {selectedService?.price}</Text>
            </View>

          
                <TouchableOpacity style={styles.serviceTime}>
                   
                    <Text style={styles.timeButtonText}>Choose a time → </Text>

                
                </TouchableOpacity>
          
            </View>






</View>

</ScrollView>


    );
}


const styles = StyleSheet.create({

    scrollView: {
        flex: 1,
    },

    container: {
        paddingBottom: 120,
    },

    shopCard: {
        backgroundColor:'#59121a',
        padding: 20,
        borderRadius: 25,
        marginHorizontal: 16,
        marginTop: 15,
    },
    shopText: {
        color: '#ffffff',
        fontSize: 16,
        marginBottom: 10,
    },
    shopName:{
       fontSize: 25,
       fontWeight: 'bold',
       lineHeight: 36,
    },
    serviceButton: {
        flexDirection: 'column',
        marginHorizontal: 16,
        gap: 10,
        borderRadius: 25,

    },

    title: {
       fontSize: 20,
       fontWeight: 'bold',
       marginBottom: 15,
       marginTop: 15,

    },

    serviceHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginHorizontal: 16,
        marginTop: 15,

    },

    serviceItem: {
        backgroundColor: '#ffffff',
        borderRadius: 25,
        padding: 15,
        borderWidth: 1,
        borderColor: '#e5e5e5',
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
        
    },

    serviceName: {
        fontSize: 15,
        fontWeight: 'bold',

    },


    circle: {
        width: 22,
        height: 22,
        borderRadius: 11,
        borderWidth: 2,
        borderColor: '#cccccc',
        marginRight: 8,
    },

    selectedCircle: {
        borderColor: '#59121a',
        borderWidth: 7,
    },
    serviceText: {
        flex: 1,
        marginLeft: 10,
    },


    bookingSummary: {
       flexDirection: 'row',
       justifyContent: 'space-between',
       alignItems: 'center',
    
    },

    serviceTime: {
        backgroundColor: '#59121a',
        padding: 15,
        borderRadius: 25,
    },
    timeButtonText: {
        fontSize: 15,
        color: '#ffffff',
        fontWeight: 'bold',
       
        borderRadius: 25,
       
    },

   price: {
    fontSize: 18,
    fontWeight: 'bold',

   },

    duration: {
        fontSize: 16,
        color: '#cccccc',
    },

    serviceDescription: {
        color: '#cccccc',
    },

    selectedService: {
        borderColor: '#59121a',
        borderWidth: 1.5,
    }
    

})