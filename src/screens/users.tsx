import React, { useEffect, useState, useCallback } from 'react';
import {
  Text,
  StyleSheet,
  View,
  FlatList,
  Pressable,
  TouchableOpacity,
} from 'react-native';
import { RouteType } from '../routes/RouteType';
import UserCard from '../components/users/userCard';
import { useNavigation } from '@react-navigation/native';
import { POSTS } from '../utils/routes';

type Props = RouteType<'users'>;

const Users: React.FC<Props> = ({ route }) => {
  const [users, setUsers] = useState([]);
  const [count, setCount] = useState(0);

  const navigation = useNavigation();
  const getUsers = () => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
      .then(users => setUsers(users));
  };
  useEffect(() => {
    getUsers();
  }, []);
  //   const handlePressUser = id => {
  //     navigation.navigate(POSTS, { userId: id });
  //   };

  const handlePressUser = useCallback(
    id => {
      navigation.navigate(POSTS, { userId: id });
    },
    [navigation],
  );

  return (
    <View style={styles.container}>
      <Text style={{ fontSize: 40, textAlign: 'center', marginVertical: 20 }}>
        {count}
      </Text>
      <TouchableOpacity onPress={() => setCount(count + 1)}>
        <Text>Arttır</Text>
      </TouchableOpacity>
      <FlatList
        data={users}
        renderItem={({ item }) => (
          <UserCard user={item} onPress={handlePressUser} />
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default Users;
