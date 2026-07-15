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
type DepartmentProps = RouteProp<MastersSatckParamList, 'DepartmentMasterAddEdit'>
type Department = NativeStackScreenProps<MastersSatckParamList, 'DepartmentMasterAddEdit'>;
interface IDepartment {
  route: DepartmentProps;
  navigation: Department;
}
const DepartmentMasterAddEdit: React.FC<IDepartment> = ({ route, navigation }) => {
  const isDarkMode = useColorScheme() === 'dark';
  const DepartmentId = route.params.Id;
  const [DepartmentName, setDepartmentName] = useState<any | null>();
  const authContext = useContext(AuthContext);
  const navigat = useNavigation();

  const handleGoBack = () => {
    navigat.goBack();
  };
  useEffect(() => {
    if (DepartmentId == "Add") {

    }
    else {
      getDepartmentDetail();
    }
  }, []);
  async function getDepartmentDetail() {
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      Id: DepartmentId,
      CMD_TYPE: "SELECT_DEPARTMENT"
    };
    try {
      //console.log('Response : ',data);
      const response = await postAPI('SELECT_All_MasterData', data);
      if (response.Status == 200) {
        setDepartmentName(response.Data[0].DEPARTMENT_NAME);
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
    if (DepartmentName == null || DepartmentName == '') {
      Alert.alert('Alert!', 'Department Name Required');
      return;
    }
    let data = {};
    if (DepartmentId == "Add") {
      data = {
        Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
        ID: 0,
        Department_Name: DepartmentName
      };
    }
    else {
      data = {
        Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
        ID: DepartmentId,
        Department_Name: DepartmentName
      };
    }
    try {
      console.log('Binded Data : ', data);
      const response = await postAPI('InsertUpdateMstDepartment', data);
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
    <><CustomHeader title='Add/Edit Department' />
      <View style={styles.container}>
        <Text style={styles.textLabel}>Department Name</Text>
        <TextInput
          placeholder='Enter Department Name'
          value={DepartmentName}
          editable
          onChangeText={text => setDepartmentName(text)}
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

export default DepartmentMasterAddEdit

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