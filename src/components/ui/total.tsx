import React, { memo } from 'react'
import {  Text, StyleSheet, View } from 'react-native'
import { TextProps } from '../../model/ui/textProps'


const Total: React.FC<TextProps> = ({ value ,title}) => {
    console.log("Component:" ,title)
    return (
        <View style={styles.container}>
            <Text style={{ fontSize: 45 }}> {title}:{value} </Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        flex: 1,
        justifyContent: 'center',
    },
})

export default memo(Total)
