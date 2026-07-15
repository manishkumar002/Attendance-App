import { Alert, Platform, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View, useColorScheme } from 'react-native'
import React, { useContext, useEffect, useState } from 'react'
import { post } from '../../API/CallApi';
import AuthContext, { AuthContextType } from '../../Context/AuthContext';
import CustomHeader from '../../Components/ScreenHeader';
import DateTimePicker from '@react-native-community/datetimepicker';
import { SelectList } from 'react-native-dropdown-select-list';
import { toastMsg } from '../../Components/ToastMsg';
import { postAPI } from '../../Context/CallApi';
const ManualPunch = () =>{
  const isDarkMode = useColorScheme() === 'dark';
  const [showStartDatePicker, setShowStartDatePicker] = useState(false);
  const [selectedStartDate, setSelectedStartDate] = useState<Date | undefined>(undefined); // Use undefined as initial value
  const [startDateText, setStartDateText] = useState('');
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [selectedTime, setSelectedTime] = useState<Date|undefined>();
  const [timeText, setTimeText] = useState('');
  const [selectedEmployee, setSelectedEmployee] = useState();
  const [employee, setEmployee] = useState([]);
  const { userInfo } = useContext<AuthContextType>(AuthContext);
  const authContext = useContext(AuthContext);
  useEffect(() => {
    // Call the API when userData changes
    EmployeeList();
  }, []);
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
        let newArray = response.Data.map((item: { CardNo: any; Name: any; }) => {
          return {key: item.CardNo, value: item.Name}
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
  const showStartDatePickerHandler = () => {
    setShowStartDatePicker(true);
  };
  const startDateChangeHandler = (event: any, selectedDate: Date | undefined) => {
    setShowStartDatePicker(Platform.OS === 'ios'); // On iOS, keep the picker open until user confirms the date
    setSelectedStartDate(selectedDate || selectedStartDate);
    if (selectedDate) {
      setStartDateText(selectedDate.toDateString()); // Set the selected date in the input text
    }
  };
  const showTimePickerHandler = () => {
    setShowTimePicker(true);
  };

  const timeChangeHandler = (event: any, selectedTime: Date | undefined) => {
    setShowTimePicker(false);

    if (selectedTime) {
      setSelectedTime(selectedTime);

      // Format the selected time and update the input text
      const formattedTime = selectedTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
      setTimeText(formattedTime);
    }
  };
  async function Insert_Punch(){
    if(selectedEmployee==null)
      {
        toastMsg("Select Employee First")
        return;
      }
    if(selectedStartDate==null)
    {
      toastMsg("Select Punch Date")
      return;
    }
   
    if(selectedTime==null)
    {
      toastMsg("Select Punch Time")
      return;
    }
    const data = {
        Company_Code:authContext.userInfo.Data[0].COMPANY_CODE,
        USERID:authContext.userInfo.Data[0].LOGIN_ID,
        CARDNO:selectedEmployee,
        Date:selectedStartDate.toISOString().split('T')[0]+' '+timeText,
    };
    try {
      console.log('Data : ',data);
      const response = await postAPI('Insert_Admin_MissPunch', data);
      console.log(response);
      if(response.Status==200)
      {
        Alert.alert('Success',response.Message); 
      }
        setSelectedEmployee(undefined);
        setSelectedTime(undefined);
        setSelectedStartDate(undefined);
        setTimeText('');
        setStartDateText('');
    } catch (error) {
      Alert.alert('Alert!','Oops There Are Error');
      console.error('Error fetching data:', error);
    }
  }
  return (
    <SafeAreaView style={styles.container}>
      <CustomHeader title='Manual Punch' />
      <ScrollView style={styles.contentContainer}>
        
        <Text style={styles.textLabel}>Select Employee</Text>
        <SelectList
        setSelected={(val:any) => setSelectedEmployee(val)} 
        data={employee}
        save="key"
        search={false}
        boxStyles={{marginVertical:8,borderColor:'gray'}}
        inputStyles={{color:isDarkMode ? 'gray' :'gray'}}
        dropdownTextStyles={{color:isDarkMode ? 'gray' :'gray'}}
      />
      <Text style={styles.textLabel}>Punch Date</Text>
        <TouchableOpacity onPress={showStartDatePickerHandler} style={styles.input}>
          <Text style={{color:'gray'}}>{startDateText || 'Select Date'}</Text>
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
        <Text style={styles.textLabel}>Punch Time</Text>
      <TouchableOpacity onPress={showTimePickerHandler} style={styles.input}>
        <Text style={{color:'gray'}}>{timeText || 'Select Time'}</Text>
      </TouchableOpacity>
      {showTimePicker && (
        <DateTimePicker
          testID="timePicker"
          value={selectedTime || new Date()}
          mode="time"
          is24Hour={true} // Ensure 24-hour format in the picker
          display="default"
          onChange={timeChangeHandler}
        />
      )}
      <View style={[{justifyContent:'center'}]}>
        <TouchableOpacity onPress={()=>Insert_Punch()}  style={[styles.button, styles.buttonClose]}>
          <Text style={styles.textStyle}>Post Punch</Text>
        </TouchableOpacity>
      </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default ManualPunch

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white', // Set a background color to make sure content is visible
  },
  contentContainer: {
    flex: 1,
    padding: 20,
  },
  input: {
    borderColor: 'gray',
    borderWidth: 1,
    padding: 10,
    marginVertical: 8,
    borderRadius: 8,
    justifyContent: 'center',
    color:'gray'
  },
  textLabel: {
    color: 'black',
    fontWeight: 'bold',
    fontSize: 15,
    marginBottom: 5,
  },
  listContainer:{
    flexDirection:'row',
    marginTop:15,
    borderWidth:1,
    borderColor:'gray',
  },
  left:{
    padding:15,
    backgroundColor:'red'
  },
  right:{
    justifyContent:'center',
    alignItems:'center',
    backgroundColor:'pink',
    flex:1,
  },
  img:{
    height:40,
    width:40,
    tintColor:'white'
  },
  text:{
    textAlign:'center',
    fontSize:20,
    fontWeight:'bold'
  },
  buttonClose: {
    backgroundColor: '#1E40AF',
    justifyContent:'flex-end'
  },
  button: {
    borderRadius: 10,
    padding: 12,
    elevation: 2,
    marginVertical:10
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize:18,
  },
});