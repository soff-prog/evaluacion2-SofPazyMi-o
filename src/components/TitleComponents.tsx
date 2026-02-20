import React from 'react'
import { Text } from 'react-native'
import { styleGlobal } from '../theme/appTheme';


interface Props{
    title: string;
}

export const TitleComponents = ({title}:Props) => {
  return <Text style={styleGlobal.title}>{title}</Text>
}