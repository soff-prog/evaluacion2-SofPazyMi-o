import React from 'react'
import { TextInput, Text, KeyboardTypeOptions } from 'react-native';
import { styleGlobal } from '../theme/appTheme';

interface Props{
    placeHolder: string;
    keyboardType: KeyboardTypeOptions;
    handleChangeValue: (name: string, value: string) => void;
    name: string;
    isPassword?: boolean;
    //signo de pregunta ? : propiedad opcional, establecer un valor por default
}

export const InputComponent = ({placeHolder, keyboardType, handleChangeValue, name, isPassword = false} : Props) => {
    return (
        <TextInput
            placeholder={placeHolder}
            keyboardType={keyboardType}
            onChangeText={(value)=>handleChangeValue(name, value)}
            secureTextEntry={isPassword}
            style={styleGlobal.input}/>
    )
}
