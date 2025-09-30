interface Address {
  city: string;
  street: string;
  suite: string;
  zipcode: string;
}

interface User {
  id: number;
  address: Address;
  email: string;
  name: string;
  phone: string;
  username: string;
  website: string;
}

interface Users {
  users: User[];
}

export type {Users,User}
