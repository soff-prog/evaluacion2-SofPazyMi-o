import React from 'react'
import { Text, TouchableOpacity } from 'react-native'
import { styleGlobal } from '../theme/appTheme';


interface Props{
    textButton: string;
    onPress: () => void;
}

export const ButtonComponents = ({textButton, onPress}: Props) => {
  return (
    <TouchableOpacity style={styleGlobal.button} onPress={onPress}>
        <Text style={styleGlobal.buttonText}>{textButton}</Text>
    </TouchableOpacity>
  )
}
