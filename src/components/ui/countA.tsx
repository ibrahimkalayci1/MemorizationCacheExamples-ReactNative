import React, { memo } from 'react'
import { SafeAreaView, Text, StyleSheet, View } from 'react-native'
import { TextProps } from '../../model/ui/textProps'


const CountA: React.FC<TextProps> = ({ value ,title}) => {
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

export default memo(CountA)
