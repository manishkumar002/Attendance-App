import React, { useState, useEffect, useContext } from 'react';
import { View, Text, TouchableOpacity, FlatList, Modal, TextInput, StyleSheet, ScrollView, Alert, Pressable, Keyboard, useColorScheme } from 'react-native';
import { MastersSatckParamList } from '../AdminNavigation';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { post } from '../../API/CallApi';
import AuthContext, { AuthContextType } from '../../Context/AuthContext';
import CustomHeader from '../../Components/ScreenHeader';
import Spinner from 'react-native-loading-spinner-overlay';
import { RouteProp, useNavigation } from '@react-navigation/native';
import { MultipleSelectList, SelectList } from 'react-native-dropdown-select-list';
import DateTimePicker from '@react-native-community/datetimepicker';
import { postAPI } from '../../Context/CallApi';
type HolidayProps = RouteProp<MastersSatckParamList, 'HolidayMasterAddEdit'>
type Holiday = NativeStackScreenProps<MastersSatckParamList, 'HolidayMasterAddEdit'>;
interface IHoliday {
  route: HolidayProps;
  navigation: Holiday;
}
const HolidayMasterAddEdit: React.FC<IHoliday> = ({ route, navigation }) => {
  const isDarkMode = useColorScheme() === 'dark';
  const HolidayId = route.params.Id;
  const [HolidayName, setHolidayName] = useState<any | null>();
  const [HolidayDescription, setHolidayDescription] = useState<any | null>();
  const [selectedStartDate, setSelectedStartDate] = useState<Date>();
  const [selectedEndDate, setSelectedEndDate] = useState<Date>();
  const [showStartDatePicker, setShowStartDatePicker] = useState(false);
  const [showEndDatePicker, setShowEndDatePicker] = useState(false);
  const [startDateText, setStartDateText] = useState(''); // New state variable for the start date input text
  const [endDateText, setEndDateText] = useState('');
  const [selectedCompany, setSelectedCompany] = useState([]);
  const [company, setCompany] = useState([]);
  const [selectedBranch, setSelectedBranch] = useState([]);
  const [branch, setBranch] = useState([]);
  const authContext = useContext(AuthContext);
  const navigat = useNavigation();
  const handleGoBack = () => {
    navigat.goBack();
  };
  useEffect(() => {
    BranchList();
    CompanyList();
  }, []);
  const showStartDatePickerHandler = () => {
    setShowStartDatePicker(true);
  };

  const showEndDatePickerHandler = () => {
    setShowEndDatePicker(true);
  };

  const startDateChangeHandler = (event: any, selectedDate: any) => {
    setShowStartDatePicker(false);
    setSelectedStartDate(selectedDate || selectedStartDate);

    if (selectedDate) {
      setStartDateText(selectedDate.toDateString()); // Set the selected date in the input text
    }
  };
  const endDateChangeHandler = (event: any, selectedDate: any) => {
    setShowEndDatePicker(false);
    setSelectedEndDate(selectedDate || selectedEndDate);

    if (selectedDate) {
      setEndDateText(selectedDate.toDateString()); // Set the selected date in the input text
    }
  };
  const handleInsertUpdate = async () => {
    if (selectedCompany == null || selectedCompany.length == 0) {
      Alert.alert('Alert!', 'Please Select Company');
      return;
    }
    if (selectedBranch == null || selectedBranch.length == 0) {
      Alert.alert('Alert!', 'Please Select Branch');
      return;
    }
    if (HolidayName == null || HolidayName == '') {
      Alert.alert('Alert!', 'Holiday Name Required');
      return;
    }
    if (selectedStartDate == null || selectedStartDate == new Date()) {
      Alert.alert('Alert!', 'Holiday From Date Required');
      return;
    }
    if (selectedEndDate == null || selectedEndDate == new Date()) {
      Alert.alert('Alert!', 'Holiday To Date Required');
      return;
    }
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      Id: 0,
      Holiday_Name: HolidayName,
      Holiday_Description: HolidayDescription,
      Holiday_Date_From: selectedStartDate.toISOString().split('T')[0],
      Holiday_Date_To: selectedEndDate.toISOString().split('T')[0],
      Adjustment_Date: new Date().toISOString().split('T')[0],
      Company_Ids: selectedCompany.toString(),
      Branch_Ids: selectedBranch.toString(),
    };
    try {
      console.log('Binded Data : ', data);
      const response = await postAPI('InsertUpdateMstHoliday', data);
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
  async function CompanyList() {
    const data = {
      // Company_Code:authContext.userInfo.data[0].Company_Code,
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      Id: 0,
      CMD_TYPE: "SELECT_COMPANY_LIST"
    };
    try {
      const response = await postAPI('SELECT_All_MasterData', data);
      //console.log('Data : ',response);
      if (response.Status == 200) {
        let newArray = response.Data.map((item: { COMP_ID: any; COMPANY_NAME: any; }) => {
          return { key: item.COMP_ID, value: item.COMPANY_NAME }
        })
        setCompany(newArray);
      }
      else if (response.Status == 300) {
        Alert.alert('Important!', response.Message);
      }
      //console.log('Array : ',newArray)
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };
  async function BranchList() {
    const data = {
      // Company_Code:authContext.userInfo.data[0].Company_Code,
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      Id: 0,
      CMD_TYPE: "SELECT_BRANCH_LIST"
    };
    try {
      const response = await postAPI('SELECT_All_MasterData', data);
      //console.log('Data : ',response);
      if (response.Status == 200) {
        let newArray = response.Data.map((item: { BRANCH_ID: any; BRANCH_NAME: any; }) => {
          return { key: item.BRANCH_ID, value: item.BRANCH_NAME }
        })
        setBranch(newArray);
      }
      else if (response.Status == 300) {
        Alert.alert('Important!', response.Message);
      }
      //console.log('Array : ',newArray)
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };
  return (
    <><CustomHeader title='Add/Edit Holiday' />
      <ScrollView>
        <View style={styles.container}>
          <Text style={styles.textLabel}>Select Company</Text>
          <MultipleSelectList
            setSelected={(val: any) => setSelectedCompany(val)}
            data={company}
            save="key"
            label="Employees"
            inputStyles={{ color: 'gray' }}
            dropdownTextStyles={{ color: 'gray' }}
          />
          <Text style={styles.textLabel}>Select Branch</Text>
          <MultipleSelectList
            setSelected={(val: any) => setSelectedBranch(val)}
            data={branch}
            save="key"
            label="Employees"
            inputStyles={{ color: 'gray' }}
            dropdownTextStyles={{ color: 'gray' }}
          />
          <Text style={styles.textLabel}>Holiday Name</Text>
          <TextInput
            placeholder='Enter Holiday Name'
            value={HolidayName}
            editable
            onChangeText={text => setHolidayName(text)}
            style={[styles.input, { color: isDarkMode ? 'gray' : 'gray' }]}
            placeholderTextColor={isDarkMode ? 'gray' : 'gray'}
          />
          <Text style={styles.textLabel}>Holiday Description</Text>
          <TextInput
            placeholder='Enter Holiday Description'
            value={HolidayDescription}
            editable
            onChangeText={text => setHolidayDescription(text)}
            style={[styles.input, { color: isDarkMode ? 'gray' : 'gray' }]}
            placeholderTextColor={isDarkMode ? 'gray' : 'gray'}
          />
          <Text style={styles.textLabel}>Holiday From</Text>
          <TouchableOpacity onPress={showStartDatePickerHandler} style={styles.input}>
            <Text style={{ color: 'gray' }}>{startDateText || 'Select Date'}</Text>
          </TouchableOpacity>
          {showStartDatePicker && (
            <DateTimePicker
              testID="startDatePicker"
              value={selectedStartDate || new Date()} // Default to the current date if none selected
              mode="date"
              is24Hour={true}
              display="default"
              onChange={startDateChangeHandler}
            />
          )}
          <Text style={styles.textLabel}>Holiday To</Text>
          <TouchableOpacity onPress={showEndDatePickerHandler} style={styles.input}>
            <Text style={{ color: 'gray' }}>{endDateText || 'Select Date'}</Text>
          </TouchableOpacity>
          {showEndDatePicker && (
            <DateTimePicker
              testID="endDatePicker"
              value={selectedEndDate || new Date()}
              mode="date"
              is24Hour={false}
              display="default"
              onChange={endDateChangeHandler}
            />
          )}
          <TouchableOpacity onPress={() => handleInsertUpdate()} style={[styles.button, { backgroundColor: "#1E40AF" }]}>
            <Text style={styles.textStyle}>Save</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </>
  )
}

export default HolidayMasterAddEdit

const styles = StyleSheet.create({
  container: {
    flex: 1,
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