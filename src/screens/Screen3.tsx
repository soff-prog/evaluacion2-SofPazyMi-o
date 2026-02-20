import React from 'react'
import { Image, View } from 'react-native'
import { TitleComponents } from '../components/TitleComponents'
import { BodyComponents } from '../components/BodyComponents'


export const Screen3 = () => {
  return (
    <View>
      <TitleComponents title='Imagen 2'/>

      <BodyComponents>
        <Image
          source={{ uri: 'https://cdn-blog.superprof.com/blog_co/wp-content/uploads/2020/10/las-matematicas.jpeg' }}
          style={{ width: 100, height: 100, alignSelf: 'center', marginVertical: 20 }}
        />
      </BodyComponents>
    </View>
  )
}