import { useState } from 'react'
import EnterCode from '../components/EnterCode'
import ShopSetup from '../components/ShopSetup'
import {StyleSheet,View, Text, TouchableOpacity} from 'react-native'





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