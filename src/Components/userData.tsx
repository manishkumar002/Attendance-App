import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
export const [userData, setUserData] = useState(null);
useEffect(() => {
    // Function to fetch user data from AsyncStorage
    const fetchUserData = async () => {
    try {
      const data = await AsyncStorage.getItem('userData');
      if (data) {
        setUserData(JSON.parse(data));
      } else {
        console.error('User data not found');
      }
    } catch (error) {
      console.error('Error retrieving user data:', error);
    }
  };

  // Fetch user data and then call the API
  fetchUserData();
}, []);