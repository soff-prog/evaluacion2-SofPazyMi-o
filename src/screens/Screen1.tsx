import React from 'react'
import { Text, View } from 'react-native'
import { StackScreenProps } from '@react-navigation/stack'
import { CommonActions, useNavigation } from '@react-navigation/native'
import { TitleComponents } from '../components/TitleComponents'
import { BodyComponents } from '../components/BodyComponents'
import { ButtonComponents } from '../components/ButtonComponenst'

export const Screen1 = () => {
    const navigation =useNavigation();
  return (
    <View>
        <TitleComponents title='BIENVENIDO'/>

        <BodyComponents>
            
            <ButtonComponents textButton='Imagen 1'onPress={() => navigation.dispatch(CommonActions.navigate({name:'Screen2'}))}/>

            <ButtonComponents textButton='Imagen 2'onPress={() => navigation.dispatch(CommonActions.navigate({name:'Screen3'}))}/>

            <ButtonComponents textButton='>='onPress={() => navigation.dispatch(CommonActions.navigate({name:'Screen4'}))}/>

            <ButtonComponents textButton='<='onPress={() => navigation.dispatch(CommonActions.navigate({name:'Screen5'}))}/>
        </BodyComponents>
    </View>
  )
}
