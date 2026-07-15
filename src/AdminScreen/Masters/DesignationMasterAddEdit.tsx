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
type DesignationProps = RouteProp<MastersSatckParamList, 'DesignationMasterAddEdit'>
type Designation = NativeStackScreenProps<MastersSatckParamList, 'DesignationMasterAddEdit'>;
interface IDesignation {
  route: DesignationProps;
  navigation: Designation;
}
const DesignationMasterAddEdit: React.FC<IDesignation> = ({ route, navigation }) => {
  const isDarkMode = useColorScheme() === 'dark';
  const DesignationId = route.params.Id;
  const [DesignationName, setDesignationName] = useState<any | null>();
  const authContext = useContext(AuthContext);
  const navigat = useNavigation();
  const handleGoBack = () => {
    navigat.goBack();
  };
  useEffect(() => {
    if (DesignationId == "Add") {

    }
    else {
      getDesignationDetail();
    }
  }, []);
  async function getDesignationDetail() {
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      Id: DesignationId,
      CMD_TYPE: "SELECT_DESIGNATION"
    };
    try {
      //console.log('Response : ',data);
      const response = await postAPI('SELECT_All_MasterData', data);
      //console.log('Response : ',data);
      if (response.Status == 200) {
        setDesignationName(response.Data[0].DESIGNATION_NAME);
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
    if (DesignationName == null || DesignationName == '') {
      Alert.alert('Alert!', 'Designation Name Required');
      return;
    }
    let data = {};
    if (DesignationId == "Add") {
      data = {
        Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
        ID: 0,
        Designation_Name: DesignationName
      };
    }
    else {
      data = {
        Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
        ID: DesignationId,
        Designation_Name: DesignationName
      };
    }
    try {
      console.log('Binded Data : ', data);
      const response = await postAPI('InsertUpdateMstDesignation', data);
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
    <><CustomHeader title='Add/Edit Designation' />
      <View style={styles.container}>
        <Text style={styles.textLabel}>Designation Name</Text>
        <TextInput
          placeholder='Enter Designation Name'
          value={DesignationName}
          editable
          onChangeText={text => setDesignationName(text)}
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

export default DesignationMasterAddEdit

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