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
type BranchProps = RouteProp<MastersSatckParamList, 'BranchMasterAddEdit'>
type Branch = NativeStackScreenProps<MastersSatckParamList, 'BranchMasterAddEdit'>;
interface IBranch {
  route: BranchProps;
  navigation: Branch;
}
const BranchMasterAddEdit: React.FC<IBranch> = ({ route, navigation }) => {
  const isDarkMode = useColorScheme() === 'dark';
  const branchId = route.params.Id;
  const [BranchName, setBranchName] = useState<any | null>();
  const [address, setAddress] = useState<any | null>('');
  const authContext = useContext(AuthContext);
  const navigat = useNavigation();

  const handleGoBack = () => {
    navigat.goBack();
  };
  useEffect(() => {
    if (branchId == "Add") {

    }
    else {
      getBranchDetail();
    }
  }, []);
  async function getBranchDetail() {
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      Id: branchId,
      CMD_TYPE: "SELECT_BRANCH",
    };
    try {
      //console.log('Response : ',data);
      const response = await postAPI('SELECT_All_MasterData', data);
      console.log('Response : ', response)
      if (response.Status == 200) {
        setBranchName(response.Data[0].BRANCH_NAME);
        setAddress(response.Data[0].BRANCH_ADDRESS);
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
    if (BranchName == null || BranchName == '') {
      Alert.alert('Alert!', 'Branch Name Required');
      return;
    }

    let data = {};
    if (branchId == "Add") {
      data = {
        Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
        ID: 0,
        Branch_Name: BranchName,
        Branch_Address: address,
        UserId: authContext.userInfo.Data[0].LOGIN_ID
      };
    }
    else {
      data = {
        Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
        ID: branchId,
        Branch_Name: BranchName,
        Branch_Address: address,
        UserId: authContext.userInfo.Data[0].LOGIN_ID
      };
    }
    try {
      console.log('Binded Data : ', data);
      const response = await postAPI('InsertUpdateMstBranch', data);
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
    <><CustomHeader title='Add/Edit Branch' />
      <View style={styles.container}>
        <Text style={styles.textLabel}>Branch Name</Text>
        <TextInput
          placeholder='Enter Branch Name'
          value={BranchName}
          editable
          onChangeText={text => setBranchName(text)}
          style={[styles.input, { color: isDarkMode ? 'gray' : 'gray' }]}
          placeholderTextColor={isDarkMode ? 'gray' : 'gray'}
        />
        <Text style={styles.textLabel}>Branch Address</Text>
        <TextInput
          placeholder='Enter Branch Address'
          value={address}
          editable
          onChangeText={text => setAddress(text)}
          style={[styles.input, { color: isDarkMode ? 'gray' : 'gray' }]}
          placeholderTextColor={isDarkMode ? 'gray' : 'gray'}
        />
        {/* <Text style={styles.textLabel}>Select Company</Text>
      <SelectList
        setSelected={(val: React.SetStateAction<string>) => setSelectedCompany(val)}
        data={company}
        save="key"
        search={false}
        boxStyles={{marginVertical:8,borderColor:'gray'}}
        inputStyles={{color:'gray'}}
        dropdownTextStyles={{color:'gray'}}
      /> */}
        {/* <Text style={styles.textLabel}>Contact No</Text>
      <TextInput
          placeholder='Enter Contact Number'
          editable
          value={BranchContactNo}
          keyboardType='numeric'
          onChangeText={text => setContactNo(text)}
          style={[styles.input,{color:isDarkMode ? 'gray' :'gray'}]}
          placeholderTextColor={isDarkMode ? 'gray' :'gray'}
        />
      <Text style={styles.textLabel}>Email</Text>
      <TextInput
          placeholder='Enter Email Address'
          editable
          value={branchEmail}
          onChangeText={text => setbranchEmail(text)}
          style={[styles.input,{color:isDarkMode ? 'gray' :'gray'}]}
          placeholderTextColor={isDarkMode ? 'gray' :'gray'}
        /> */}
        {/* <Text style={styles.textLabel}>Address</Text>
    <TextInput
        placeholder='Enter Address'
        editable
        multiline
        numberOfLines={4}
        maxLength={40}
        value={address}
        onChangeText={text => setAddress(text)}
        style={[styles.input,{color:isDarkMode ? 'gray' :'gray'}]}
        placeholderTextColor={isDarkMode ? 'gray' :'gray'}
      /> */}
        <TouchableOpacity onPress={() => handleInsertUpdate()} style={[styles.button, { backgroundColor: "#1E40AF" }]}>
          <Text style={styles.textStyle}>Save</Text>
        </TouchableOpacity>
      </View>
    </>
  )
}

export default BranchMasterAddEdit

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