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
type SectionProps = RouteProp<MastersSatckParamList, 'SectionMasterAddEdit'>
type Section = NativeStackScreenProps<MastersSatckParamList, 'SectionMasterAddEdit'>;
interface ISection {
  route: SectionProps;
  navigation: Section;
}
const SectionMasterAddEdit: React.FC<ISection> = ({ route, navigation }) => {
  const isDarkMode = useColorScheme() === 'dark';
  const SectionId = route.params.Id;
  const [SectionName, setSectionName] = useState<any | null>();
  const authContext = useContext(AuthContext);
  const navigat = useNavigation();

  const handleGoBack = () => {
    navigat.goBack();
  };
  useEffect(() => {
    if (SectionId == "Add") {

    }
    else {
      getSectionDetail();
    }
  }, []);
  async function getSectionDetail() {
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      Id: SectionId,
      CMD_TYPE: "SELECT_SECTION"
    };
    try {
      //console.log('Response : ',data);
      const response = await postAPI('SELECT_All_MasterData', data);
      if (response.Status == 200) {
        setSectionName(response.Data[0].SECTION_NAME);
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
    if (SectionName == null || SectionName == '') {
      Alert.alert('Alert!', 'Section Name Required');
      return;
    }
    let data = {};
    if (SectionId == "Add") {
      data = {
        Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
        ID: 0,
        Section_Name: SectionName
      };
    }
    else {
      data = {
        Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
        ID: SectionId,
        Section_Name: SectionName
      };
    }
    try {
      console.log('Binded Data : ', data);
      const response = await postAPI('InsertUpdateMstSection', data);
      console.log('Binded Data : ', response);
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
    <><CustomHeader title='Add/Edit Section' />
      <View style={styles.container}>
        <Text style={styles.textLabel}>Section Name</Text>
        <TextInput
          placeholder='Enter Section Name'
          value={SectionName}
          editable
          onChangeText={text => setSectionName(text)}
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

export default SectionMasterAddEdit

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