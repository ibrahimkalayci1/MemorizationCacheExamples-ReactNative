import React, { useState, useEffect ,useMemo} from 'react';
import { SafeAreaView, Text, StyleSheet, View, FlatList, TouchableOpacity } from 'react-native';
import PostCard from '../components/posts/postCard';

const Posts: React.FC<Props> = ({ route }) => {
  const [posts, setPosts] = useState([]);
  const [searchText,setSearchText] = useState("aut")
  const [count,setCount] = useState(0)
  const userId = route.params.userId;
  const getPost = () => {
    fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`)
      .then(response => response.json())
      .then(json => setPosts(json));
  };
  useEffect(() => {
    getPost();
  }, [userId]);

// const filteredPost = () => {
//     console.log("filteredPost çalıştı")
//     return posts.filter(p => 
//         p.title.toLowerCase().includes(searchText.toLowerCase()),
//     );

// }
const filteredPost = useMemo(()  => {
    console.log("filtered çalıştı")
return posts.filter( p =>
    p.title.toLowerCase().includes(searchText.toLowerCase()),
)
} , [posts,searchText])

  return (
    <View style={styles.container}>
        <Text style={{fontSize:40,textAlign:"center",marginVertical:20}} >{count}</Text>
        <TouchableOpacity onPress={() => setCount(count+1) } >
            <Text>Arttır</Text>
        </TouchableOpacity>
      <FlatList
        data={filteredPost}
        renderItem={({ item }) => <PostCard post={item} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default Posts;
