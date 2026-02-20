import React from 'react'
import { Image, View } from 'react-native'
import { TitleComponents } from '../components/TitleComponents'
import { BodyComponents } from '../components/BodyComponents'


export const Screen2 = () => {
  return (
    <View>
      <TitleComponents title='Imagen 1'/>

      <BodyComponents>
        <Image
          source={{ uri: 'https://ethic.es/wp-content/uploads/2025/03/matematicas.png' }}
          style={{ width: 100, height: 100, alignSelf: 'center', marginVertical: 20 }}
        />
      </BodyComponents>
    </View>
  )
}