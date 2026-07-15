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
type GradeProps = RouteProp<MastersSatckParamList, 'GradeMasterAddEdit'>
type Grade = NativeStackScreenProps<MastersSatckParamList, 'GradeMasterAddEdit'>;
interface IGrade {
  route: GradeProps;
  navigation: Grade;
}
const GradeMasterAddEdit: React.FC<IGrade> = ({ route, navigation }) => {
  const isDarkMode = useColorScheme() === 'dark';
  const GradeId = route.params.Id;
  const [GradeName, setGradeName] = useState<any | null>();
  const authContext = useContext(AuthContext);
  const navigat = useNavigation();

  const handleGoBack = () => {
    navigat.goBack();
  };
  useEffect(() => {
    if (GradeId == "Add") {

    }
    else {
      getGradeDetail();
    }
  }, []);
  async function getGradeDetail() {
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      Id: GradeId,
      CMD_TYPE: "SELECT_GRADE"
    };
    try {
      //console.log('Response : ',data);
      const response = await postAPI('SELECT_All_MasterData', data);
      if (response.Status == 200) {
        setGradeName(response.Data[0].GRADE_NAME);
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
    if (GradeName == null || GradeName == '') {
      Alert.alert('Alert!', 'Grade Name Required');
      return;
    }
    let data = {};
    if (GradeId == "Add") {
      data = {
        Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
        Id: 0,
        Grade_Name: GradeName
      };
    }
    else {
      data = {
        Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
        Id: GradeId,
        Grade_Name: GradeName
      };
    }
    try {
      console.log('Binded Data : ', data);
      const response = await postAPI('InsertUpdateMstGrade', data);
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
    <><CustomHeader title='Add/Edit Grade' />
      <View style={styles.container}>
        <Text style={styles.textLabel}>Grade Name</Text>
        <TextInput
          placeholder='Enter Grade Name'
          value={GradeName}
          editable
          onChangeText={text => setGradeName(text)}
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

export default GradeMasterAddEdit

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