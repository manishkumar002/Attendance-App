import React, { useState, useEffect, useContext } from 'react';
import { View, Text, TouchableOpacity, FlatList, Modal, TextInput, StyleSheet, ScrollView, Alert, Pressable, Keyboard, useColorScheme } from 'react-native';
import { MastersSatckParamList } from '../AdminNavigation';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { post } from '../../API/CallApi';
import AuthContext, { AuthContextType } from '../../Context/AuthContext';
import CustomHeader from '../../Components/ScreenHeader';
import Spinner from 'react-native-loading-spinner-overlay';
import { RouteProp, useNavigation } from '@react-navigation/native';
import { SelectList } from 'react-native-dropdown-select-list';
import { postAPI } from '../../Context/CallApi';
type CategoryProps = RouteProp<MastersSatckParamList, 'CategoryMasterAddEdit'>
type Category = NativeStackScreenProps<MastersSatckParamList, 'CategoryMasterAddEdit'>;
interface ICategory {
  route: CategoryProps;
  navigation: Category;
}
const CategoryMasterAddEdit: React.FC<ICategory> = ({ route, navigation }) => {
  const isDarkMode = useColorScheme() === 'dark';
  const CategoryId = route.params.Id;
  const [CategoryName, setCategoryName] = useState<any | null>();
  const authContext = useContext(AuthContext);
  const navigat = useNavigation();

  const handleGoBack = () => {
    navigat.goBack();
  };
  useEffect(() => {
    if (CategoryId == "Add") {

    }
    else {
      getCategoryDetail();
    }
  }, []);
  async function getCategoryDetail() {
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      Id: CategoryId,
      CMD_TYPE: "SELECT_CATEGORY"
    };
    try {
      //console.log('Response : ',data);
      const response = await postAPI('SELECT_All_MasterData', data);
      if (response.Status == 200) {
        setCategoryName(response.Data[0].CATEGORY_NAME);
      }
      else if (response.Status == 300) {
        Alert.alert("Important!", response.Message)
      }
      else {
        Alert.alert("Important!", 'Contact To Adminstration')
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  }
  const handleInsertUpdate = async () => {
    if (CategoryName == null || CategoryName == '') {
      Alert.alert('Alert!', 'Category Name Required');
      return;
    }
    let data = {};
    if (CategoryId == "Add") {
      data = {
        Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
        Id: 0,
        Category_Name: CategoryName
      };
    }
    else {
      data = {
        Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
        Id: CategoryId,
        Category_Name: CategoryName
      };
    }
    try {
      console.log('Binded Data : ', data);
      const response = await postAPI('InsertUpdateMstCategory', data);
      if (response.Status == 200) {
        Alert.alert('Success!', response.Message);
        handleGoBack();
      }
      else if (response.Status == 300) {
        Alert.alert("Important!", response.Message)
      }
      else {
        Alert.alert("Important!", 'Contact To Adminstration')
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  }
  return (
    <><CustomHeader title='Add/Edit Category' />
      <View style={styles.container}>
        <Text style={styles.textLabel}>Category Name</Text>
        <TextInput
          placeholder='Enter Category Name'
          value={CategoryName}
          editable
          onChangeText={text => setCategoryName(text)}
          style={[styles.input, { color: isDarkMode ? 'gray' : 'gray' }]}
          placeholderTextColor={isDarkMode ? 'gray' : 'gray'}
        />

        <TouchableOpacity onPress={() => handleInsertUpdate()} style={[styles.button, { backgroundColor: "#1E40AF" }]}>
          <Text style={styles.textStyle}>Save</Text>
        </TouchableOpacity>
      </View>
    </>
  )
}

export default CategoryMasterAddEdit

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  input: {
    borderColor: 'gray',
    borderWidth: 1,
    padding: 10,
    marginVertical: 8,
    borderRadius: 8
  },
  textLabel: {
    color: 'black',
    fontWeight: 'bold',
    fontSize: 15
  },
  button: {
    borderRadius: 10,
    padding: 12,
    elevation: 2,
    marginVertical: 5
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 18,
  },
});