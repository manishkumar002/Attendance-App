import React, { useContext, useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, SafeAreaView, KeyboardAvoidingView, TextInput, Alert, ToastAndroid, ScrollView, useColorScheme } from 'react-native';
import { AdminEntryOptionList } from '../AdminNavigation';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import CustomHeader from '../../Components/ScreenHeader';
import { MultipleSelectList, SelectList } from 'react-native-dropdown-select-list';
import { post } from '../../API/CallApi';
import AuthContext, { AuthContextType } from '../../Context/AuthContext';
import DateTimePicker from '@react-native-community/datetimepicker';
import { postAPI } from '../../Context/CallApi';
type AdminApplicationSCreen = NativeStackScreenProps<AdminEntryOptionList, 'AdminLeaveApplication'>;
const LeavApplication :React.FC<AdminApplicationSCreen> = ({ navigation }) => {
  const isDarkMode = useColorScheme() === 'dark';
  const [userData, setUserData] = useState(null);
  const { userInfo } = useContext<AuthContextType>(AuthContext);
  const [selectedLeave, setSelectedLeave] = useState('');
  const [selectedLeaveType, setSelectedLeaveType] = useState('');
  const [selectedStartDate, setSelectedStartDate] = useState(new Date());
  const [selectedEndDate, setSelectedEndDate] = useState(new Date());
  const [showStartDatePicker, setShowStartDatePicker] = useState(false);
  const [showEndDatePicker, setShowEndDatePicker] = useState(false);
  const [reason,setReason]=useState('');
  const [employee, setEmployee] = useState([]);
  const [leaveList, setLeaveList] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState();
  const [apiResponse,setApiResponse]=useState({
    Status:"",
    Message:"",
    Data:[{
      LEAVE_ID:0,
      Leave_Code:''
    }]
  });
  useEffect(() => {
    // Call the API when userData changes
    //selectLeave();
    EmployeeList();
  }, []);
  const [startDateText, setStartDateText] = useState(''); // New state variable for the start date input text
  const [endDateText, setEndDateText] = useState(''); // New state variable for the end date input text
  const authContext = useContext(AuthContext);
  const showStartDatePickerHandler = () => {
    setShowStartDatePicker(true);
  };

  const showEndDatePickerHandler = () => {
    setShowEndDatePicker(true);
  };

  const startDateChangeHandler = (event: any, selectedDate:any) => {
    setShowStartDatePicker(false);
    setSelectedStartDate(selectedDate || selectedStartDate);

    if (selectedDate) {
      setStartDateText(selectedDate.toDateString()); // Set the selected date in the input text
    }
  };

  const endDateChangeHandler = (event: any, selectedDate:any) => {
    setShowEndDatePicker(false);
    setSelectedEndDate(selectedDate || selectedEndDate);

    if (selectedDate) {
      setEndDateText(selectedDate.toDateString()); // Set the selected date in the input text
    }
  };

  async function selectLeave(empId:string) {
    const data = {
        Company_Code:authContext.userInfo.Data[0].COMPANY_CODE,
        UserID:empId
    };
    try {
      const response = await postAPI('GetLeaveList', data);
       if(response.Status==200)
       {
        let newArray = response.Data.map((item: { LEAVE_ID: any; Leave_Code: any; }) => {
          return {key: item.LEAVE_ID, value: item.Leave_Code}
        })
        setLeaveList(newArray);
       }
       else if(response.Status==300)
       {
        setLeaveList([])
       // Alert.alert("Important",response.Message)
       }
      // console.log('Data : '+apiResponse.data[0].Leave_Code);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const LeaveType = [
    { key: '1', value: 'Full Day' },
    { key: '2', value: 'Three Fourth' },
    { key: '3', value: 'Half Day' },
    { key: '4', value: 'Quarter' },
    // ...
  ];
  const result = apiResponse.Data.map(item => {
    return {
      key: item.LEAVE_ID.toString(),
      value: item.Leave_Code
    };
  });
  async function EmployeeList() {
    const data = {
      Company_Code:authContext.userInfo.Data[0].COMPANY_CODE,
      UserID:authContext.userInfo.Data[0].LOGIN_ID,
    };
    try {
      const response = await postAPI('GetMstEmployeeList', data);
       //console.log('Data : ',response);
       if(response.Status==200)
       {
        let newArray = response.Data.map((item: { EMPID: any; Name: any; }) => {
          return {key: item.EMPID, value: item.Name}
        })
        setEmployee(newArray);
       }
       else if(response.Status==300)
       {
        Alert.alert('Important!',response.Message);
       }
      //console.log('Array : ',newArray)
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };
  async function sendLeave(){
    if(selectedEmployee==null||selectedEmployee=="")
    {
      toastMsg("Please Select Employee")
      return;
    }
    if(selectedLeave==null||selectedLeave=="")
    {
      toastMsg("Please Select Leave")
      return;
    }
    if(selectedLeaveType==null||selectedLeaveType=="")
      {
        toastMsg("Please Select Leave Type")
        return;
      }
      if(selectedStartDate==null||selectedStartDate==undefined)
        {
          toastMsg("Please Select From Date")
          return;
        }
        if(selectedEndDate==null||selectedEndDate==undefined)
          {
            toastMsg("Please Select To Date")
            return;
          }
          if(reason==null||reason==""||reason==undefined)
            {
              toastMsg("Please Enter Reason")
              return;
            }
    const data = {
        Company_Code:authContext.userInfo.Data[0].COMPANY_CODE,
        Emp_Id:selectedEmployee,
        From_Date:selectedStartDate.toISOString().split('T')[0],
        To_Date:selectedEndDate.toISOString().split('T')[0],
        Leave_Reason:reason,
        Leave_Id:selectedLeave,
        LeaveType:selectedLeaveType
    };
    try {
      console.log(data);
      const response = await postAPI('InsertLeave', data);
      console.log(response);
       if(response.Status==200)
       {
        Alert.alert('Success',response.Message);
       navigation.navigate('AdminEntryOptionScreen');
       }
       else if(response.Status==300)
       {
        Alert.alert('Important!',response.Message)
       }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  }
  const toastMsg=(msg:string)=>
  {
    ToastAndroid.show(msg,3);
  }
  return (
    <><CustomHeader title={'Leave Application'}></CustomHeader><ScrollView>

      <SafeAreaView>


        <View style={{ padding: 20 }}>
          <Text style={styles.textLabel}>Select Employee</Text>
          <SelectList
            setSelected={(val: any) => {
              setSelectedEmployee(val);
              selectLeave(val);
            } }
            data={employee}
            save="key"
            boxStyles={{ marginVertical: 8, borderColor: 'gray' }}
            inputStyles={{ color: isDarkMode ? 'gray' : 'gray' }}
            dropdownTextStyles={{ color: isDarkMode ? 'gray' : 'gray' }} />
          <Text style={styles.textLabel}>Leave</Text>
          <SelectList
            setSelected={(val: React.SetStateAction<string>) => setSelectedLeave(val)}
            data={leaveList}
            save="key"
            search={false}
            boxStyles={{ marginVertical: 8, borderColor: 'gray' }}
            inputStyles={{ color: isDarkMode ? 'gray' : 'gray' }}
            dropdownTextStyles={{ color: isDarkMode ? 'gray' : 'gray' }} />
          <Text style={styles.textLabel}>Leave Type</Text>
          <SelectList
            setSelected={(val: React.SetStateAction<string>) => setSelectedLeaveType(val)}
            data={LeaveType}
            save="value"
            search={false}
            boxStyles={{ marginVertical: 8, borderColor: 'gray' }}
            inputStyles={{ color: isDarkMode ? 'gray' : 'gray' }}
            dropdownTextStyles={{ color: isDarkMode ? 'gray' : 'gray' }} />

          {/*<Button onPress={showStartDatePickerHandler} title="Select Start Date" />*/}
          <Text style={styles.textLabel}>From Date</Text>
          <TextInput
            placeholder="From Date"
            value={startDateText}
            onFocus={showStartDatePickerHandler} // Show date picker when input is focused
            style={styles.input}
            placeholderTextColor={'gray'} />
          {showStartDatePicker && (
            <DateTimePicker
              testID="startDatePicker"
              value={selectedStartDate}
              mode="date"
              is24Hour={false}
              display="default"
              onChange={startDateChangeHandler} />
          )}

          {/*<Button onPress={showEndDatePickerHandler} title="Select End Date" />*/}
          <Text style={styles.textLabel}>To Date</Text>
          <TextInput
            placeholder="To Date"
            value={endDateText}
            onFocus={showEndDatePickerHandler} // Show date picker when input is focused
            style={styles.input}
            placeholderTextColor={'gray'} />
          {showEndDatePicker && (
            <DateTimePicker
              testID="endDatePicker"
              value={selectedEndDate}
              mode="date"
              is24Hour={false}
              display="default"
              onChange={endDateChangeHandler} />
          )}
          <Text style={styles.textLabel}>Reason</Text>
          <TextInput
            placeholder='Leave Reason'
            editable
            multiline
            numberOfLines={4}
            maxLength={40}
            onChangeText={text => setReason(text)}
            style={styles.input}
            placeholderTextColor={'gray'} />
          <TouchableOpacity
            style={{ backgroundColor: '#1E40AF', borderRadius: 30, padding: 10 }}
            onPress={sendLeave}
          >
            <Text style={{ fontSize: 25, color: 'white', textAlign: 'center' }}>Send Leave</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </ScrollView></>
  );
};

export default LeavApplication;

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  input: {
    borderColor: 'gray',
    borderWidth: 1,
    padding: 10,
    marginVertical:8,
    borderRadius:8,
    color:'gray'
  },
  textLabel:{
    color:'black',
    fontWeight:'bold',
    fontSize:15
  }
});
