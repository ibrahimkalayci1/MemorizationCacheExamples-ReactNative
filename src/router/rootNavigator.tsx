import * as React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MemorizationExample from '../screens/memorizationExample';
import { MEMORIZATION, POSTS, USERS } from '../utils/routes';
import Users from '../screens/users';
import Posts from '../screens/posts';

const Stack = createNativeStackNavigator();

const RootStack: React.FC = () => {
    return (
        <Stack.Navigator initialRouteName={USERS}>
            <Stack.Screen name={MEMORIZATION} component={MemorizationExample} />
            <Stack.Screen name={USERS} component={Users} />
            <Stack.Screen name={POSTS} component={Posts} />
        </Stack.Navigator>
    );
};

export default RootStack;