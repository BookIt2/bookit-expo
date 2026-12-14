import { useState } from 'react'
import EnterCode from '../components/EnterCode'
import ShopSetup from '../components/ShopSetup'
import {StyleSheet,View, Text} from 'react-native'



const services = [
  { id: 'classic-cut', name: 'Classic cut', minutes: 30, price: 38 },
  { id: 'skin-fade', name: 'Skin fade', minutes: 45, price: 45 },
  { id: 'beard-trim', name: 'Beard trim', minutes: 20, price: 22 },
  { id: 'cut-and-beard', name: 'Cut & beard', minutes: 45, price: 58 },
  { id: 'kids-cut', name: 'Kids cut', minutes: 30, price: 28 },
]

export default function App() {
  const [screen, setScreen] = useState('shop')

  return (

    <View>
      <Text>Welcome to the App</Text>
    </View>
  )
}