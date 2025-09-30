import React, { memo } from 'react'
import {  Text, StyleSheet, TouchableOpacity } from 'react-native'
import { ButtonProps } from '../../model/ui/buttonProps'
import { Colors } from '../../theme/colors'


const TotalButton: React.FC<ButtonProps> = ({ title,color,onPress }) => {
  //  console.log("Component",title)
    return (
        <TouchableOpacity onPress={onPress}   style={[styles.container,{backgroundColor:color}]}>
            <Text style={styles.title}> {title} </Text>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    container: {
        
        alignItems: 'center',
        justifyContent: 'center',
        padding:5,
        paddingVertical:15,
        margin:10,
        borderRadius:10
    },
    title: {
        fontSize:18,
        color:Colors.WHITE
    }
})

export default memo(TotalButton)
