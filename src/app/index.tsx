import { useState } from 'react'
import EnterCode from '../components/EnterCode'
import ShopSetup from '../components/ShopSetup'
import {StyleSheet,View, Text, TouchableOpacity} from 'react-native'



const services = [
  { id: 'classic-cut', name: 'Classic cut', minutes: 30, price: 38 },
  { id: 'skin-fade', name: 'Skin fade', minutes: 45, price: 45 },
  { id: 'beard-trim', name: 'Beard trim', minutes: 20, price: 22 },
  { id: 'cut-and-beard', name: 'Cut & beard', minutes: 45, price: 58 },
  { id: 'kids-cut', name: 'Kids cut', minutes: 30, price: 28 },
]

export default function App() {
  const [screen, setScreen] = useState('home')

  return (

    <View style={{ flex: 1, paddingTop: 60}}>
      {screen === 'home' && ( 
        <View style={{ padding: 24}}>
          <Text>Welcome to BookIt</Text>
          <TouchableOpacity onPress={() => setScreen('code')} style={{marginTop: 20}}>
          <Text>Enter the code</Text>
          </TouchableOpacity>


          <TouchableOpacity 
          onPress={() => setScreen('setup')} style={{marginTop: 20}}>
            <Text>Setup Shop</Text>


          </TouchableOpacity>

        </View>

      )}

      {screen === 'code' && (
        <View style={{flex: 1}}>
          <TouchableOpacity onPress={() => setScreen('home')}>
            <Text>{'< Back to Home'}</Text>
          </TouchableOpacity>

          <EnterCode/>

        </View>

      )}


      { screen === 'setup' && (
        <View style={{ flex: 1}}>
          <TouchableOpacity onPress={() => setScreen('home')}>
            <Text>{'< Back to Home'}</Text>
          </TouchableOpacity>
       <ShopSetup />

      </View>
       )}




      </View>
      
  
  )
}