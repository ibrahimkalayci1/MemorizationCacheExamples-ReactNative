import React, {memo} from 'react'
import { Pressable, Text, StyleSheet } from 'react-native'
import { UserCardProps } from '../../model/ui/userCardProps'


const UserCard: React.FC<UserCardProps> = ({ user,onPress }) => {
    console.log("Render UserCard", user.name)

   

    return (
        <Pressable 
        onPress={()  => onPress(user.id) }
        style={styles.container}>
            <Text style={{ fontSize: 18,fontWeight:"800" }}> {user.name} </Text>
            <Text style={{ fontSize: 16, color:"gray" }}> {user.email} </Text>
            <Text style={{ fontSize: 16, color:"gray" }}> {user.phone} </Text>
            <Text style={{ fontSize: 16, color:"gray" }}> {user.website} </Text>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor:"white",
        margin:5,
        padding:5,
        paddingVertical:10
    },
})

export default memo(UserCard)
