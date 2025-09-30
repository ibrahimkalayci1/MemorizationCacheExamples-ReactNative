import React, {memo} from 'react'
import {  Text, StyleSheet, View } from 'react-native'
import { PostCardProps } from '../../model/ui/postCardProps'


const PostCard: React.FC<PostCardProps> = ({ post}) => {
    console.log("Render Postcard", post.id)
    return (
        <View style={styles.container}>
           <View style={{flex:1}}>
           <Text style={{ fontSize: 18,fontWeight:"700",marginBottom:10 }}> {post.title} </Text>
           <Text style={{ fontSize: 16,color:"gray" }}> {post.body} </Text>
           </View>
           <View  >
            <View style={{backgroundColor:"black", padding:5, borderRadius:100}} >
                <Text style={{color:"white",textAlign:"center", fontWeight:"600"}} >{post.id} </Text>
            </View>
           </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        
        backgroundColor:"white",
        margin:5,
        padding:5,
        paddingVertical:10,
        flexDirection:"row"
        
    },
})

export default memo(PostCard)
