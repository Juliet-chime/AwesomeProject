import React from 'react'
import { StyleSheet, Text } from 'react-native'
import { style } from './style'

type headerTextProps = {
    title?: string;
    onPress?: () => void
}
const HeaderText = ({ title, onPress }: headerTextProps) => {
    return (
        <Text style={style.text} onPress={onPress}>{title}</Text>
    )
}

export default HeaderText

