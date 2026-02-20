import React, { ReactNode } from 'react'
import { View } from 'react-native'
import { styleGlobal } from '../theme/appTheme';


interface Props{
  children: ReactNode;
}

export const BodyComponents = ({children}:Props) => {
  return <View style={styleGlobal.containerBody}>{children}</View>
}