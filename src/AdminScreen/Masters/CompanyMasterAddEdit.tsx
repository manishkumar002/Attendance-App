import React, { useState, useEffect, useContext } from 'react';
import { View, Text, TouchableOpacity, FlatList, Modal, TextInput, StyleSheet, ScrollView, Alert, Pressable, Keyboard, useColorScheme, Dimensions } from 'react-native';
import { MastersSatckParamList } from '../AdminNavigation';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { post } from '../../API/CallApi';
import AuthContext, { AuthContextType } from '../../Context/AuthContext';
import CustomHeader from '../../Components/ScreenHeader';
import Spinner from 'react-native-loading-spinner-overlay';
import { RouteProp, useNavigation } from '@react-navigation/native';
import { postAPI } from '../../Context/CallApi';
const window = Dimensions.get('window');
type companyProps = RouteProp<MastersSatckParamList, 'CompanyMasterAddEdit'>
type company = NativeStackScreenProps<MastersSatckParamList, 'CompanyMasterAddEdit'>;
interface ICompany {
  route: companyProps;
  navigation: company;
}
const CompanyMasterAddEdit: React.FC<ICompany> = ({ route, navigation }) => {
  const isDarkMode = useColorScheme() === 'dark';
  const employeeId = route.params.Id;
  const [companyName, setCompanyName] = useState<any | null>();
  const [companyShortName, setCompanyShortName] = useState<any | null>('');
  const [address, setAddress] = useState<any | null>('');
  const authContext = useContext(AuthContext);
  const navigat = useNavigation();

  const handleGoBack = () => {
    navigat.goBack();
  };
  useEffect(() => {
    // Call the API when userData changes
    if (employeeId == "Add") {

    }
    else {
      getCompanyDetail();
    }
  }, []);
  async function getCompanyDetail() {
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      Id: employeeId,
      CMD_TYPE: "SELECT_COMPANY",
    };
    try {
      //console.log('Response : ',data);
      const response = await postAPI('SELECT_All_MasterData', data);
      if (response.Status == 200) {
        setCompanyName(response.Data[0].COMPANY_NAME);
        setCompanyShortName(response.Data[0].SHORT_NAME);
        setAddress(response.Data[0].COMPANY_ADDRESS)
      }
      else if (response.Status == 300) {
        Alert.alert("Important!", response.Msg)
      }
      else {
        Alert.alert("Important!", 'Contact To Adminstration')
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  }
  const handleInsertUpdate = async () => {
    if (companyName == null || companyName == '') {
      Alert.alert('Alert!', 'Company Name Required');
      return;
    }
    if (companyShortName == null || companyShortName == '') {
      Alert.alert('Alert!', 'Short Name Required');
      return;
    }
    if (address == null || address == '') {
      Alert.alert('Alert!', 'Address Required');
      return;
    }
    let data = {};
    if (employeeId == "Add") {
      data = {
        Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
        ID: 0,
        Company_Name: companyName,
        Company_Short_Name: companyShortName,
        Address: address,
        UserId: authContext.userInfo.Data[0].LOGIN_ID
      };
    }
    else {
      data = {
        Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
        ID: employeeId,
        Company_Name: companyName,
        Company_Short_Name: companyShortName,
        Address: address,
        UserId: authContext.userInfo.Data[0].LOGIN_ID
      };
    }
    try {
      //console.log('Binded Data : ',data);
      const response = await postAPI('InsertUpdateMstCompany', data);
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
    <><CustomHeader title='Add/Edit Company' />
      <View style={styles.container}>
        <Text style={styles.textLabel}>Company Name</Text>
        <TextInput
          placeholder='Enter Company Name'
          value={companyName}
          editable
          onChangeText={text => setCompanyName(text)}
          style={[styles.input, { color: isDarkMode ? 'gray' : 'gray' }]}
          placeholderTextColor={isDarkMode ? 'gray' : 'gray'}
        />
        <Text style={styles.textLabel}>Short Name</Text>
        <TextInput
          placeholder='Enter Short Name'
          editable
          value={companyShortName}
          onChangeText={text => setCompanyShortName(text)}
          style={[styles.input, { color: isDarkMode ? 'gray' : 'gray' }]}
          placeholderTextColor={isDarkMode ? 'gray' : 'gray'}
        />
        <Text style={styles.textLabel}>Address</Text>
        <TextInput
          placeholder='Enter Address'
          editable
          multiline
          numberOfLines={4}
          maxLength={40}
          value={address}
          onChangeText={text => setAddress(text)}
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

export default CompanyMasterAddEdit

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