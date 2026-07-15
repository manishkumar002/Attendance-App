import React, { useContext, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Button,
  TextInput,
  KeyboardAvoidingView,
  TouchableOpacity,
  Alert,
  ToastAndroid,
  useColorScheme,
  ScrollView, // ✅ using RN's built-in ScrollView instead of gesture-handler's
} from 'react-native';
import { SelectList } from 'react-native-dropdown-select-list';
import DateTimePicker from '@react-native-community/datetimepicker';
import { GestureHandlerRootView } from 'react-native-gesture-handler'; // ✅ added
import { AuthContext, AuthContextType } from '../Context/AuthContext';
import { post } from '../API/CallApi';
import { TabParamList } from '../Components/Navigation';
import CustomHeader from '../Components/ScreenHeader';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { postAPI } from '../Context/CallApi';
import { BorderRadius, Colors, Shadow } from '../Theme/theme';

type LeaveProp = NativeStackScreenProps<TabParamList, 'Leave'>;

const LeaveScreen: React.FC<LeaveProp> = ({ navigation }) => {
  const [userData, setUserData] = useState(null);
  const isDarkMode = useColorScheme() === 'dark';
  const { userInfo } = useContext<AuthContextType>(AuthContext);
  const [selectedLeave, setSelectedLeave] = useState('');
  const [selectedLeaveType, setSelectedLeaveType] = useState('');
  const [selectedStartDate, setSelectedStartDate] = useState(new Date());
  const [selectedEndDate, setSelectedEndDate] = useState(new Date());
  const [showStartDatePicker, setShowStartDatePicker] = useState(false);
  const [showEndDatePicker, setShowEndDatePicker] = useState(false);
  const [reason, setReason] = useState('');
  const [leaveList, setLeaveList] = useState([]);

  useEffect(() => {
    // Call the API when userData changes
    setLeaveList([]);
    setReason('');
    setStartDateText('');
    setEndDateText('');
    selectLeave();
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

  async function selectLeave() {
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      UserID: authContext.userInfo.Data[0].LOGIN_ID,
    };
    try {
      const response = await postAPI('GetLeaveList', data);
      if (response.Status == 200) {
        let newArray = response.Data.map((item: { LEAVE_ID: any; Leave_Code: any }) => {
          return { key: item.LEAVE_ID, value: item.Leave_Code };
        });
        setLeaveList(newArray);
      } else if (response.Status == 300) {
        setLeaveList([]);
        // Alert.alert("Important",response.Message)
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  }

  const LeaveType = [
    { key: '1', value: 'Full Day' },
    { key: '2', value: 'Three Fourth' },
    { key: '3', value: 'Half Day' },
    { key: '4', value: 'Quarter' },
    // ...
  ];

  async function sendLeave() {
    if (selectedLeave == null || selectedLeave == '' || selectedLeave == undefined) {
      toastMsg('Please Select Leave');
      return;
    }
    if (selectedLeaveType == null || selectedLeaveType == '' || selectedLeaveType == undefined) {
      toastMsg('Please Select Leave Type');
      return;
    }
    if (selectedStartDate == null || selectedStartDate == undefined) {
      toastMsg('Please Select From Date');
      return;
    }
    if (selectedEndDate == null || selectedEndDate == undefined) {
      toastMsg('Please Select To Date');
      return;
    }
    if (reason == null || reason == '' || reason == undefined) {
      toastMsg('Please Enter Reason');
      return;
    }
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      Emp_Id: authContext.userInfo.Data[0].LOGIN_ID,
      From_Date: selectedStartDate.toISOString().split('T')[0],
      To_Date: selectedEndDate.toISOString().split('T')[0],
      Leave_Reason: reason,
      Leave_Id: selectedLeave,
      LeaveType: selectedLeaveType,
    };
    try {
      console.log(data);
      const response = await postAPI('InsertLeave', data);
      console.log(response);
      if (response.Status == 200) {
        Alert.alert('Success', response.Message);
        navigation.navigate('Home');
        setLeaveList([]);
        setReason('');
        setStartDateText('');
        setEndDateText('');
        selectLeave();
      } else if (response.Status == 300) {
        Alert.alert('Important!', response.Message);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  }

  const toastMsg = (msg: string) => {
    ToastAndroid.show(msg, 3);
  };

  return (
    // ✅ GestureHandlerRootView added so gesture-handler-dependent components
    // (e.g. inside SelectList / dropdowns) render without the NativeViewGestureHandler error.
    // Ideally move this wrapper up to your App.tsx root so it only needs to exist once.
    <GestureHandlerRootView style={{ flex: 1 }}>
      <KeyboardAvoidingView style={styles.screen} behavior="padding">
        <CustomHeader title={'Leave'} />
        <ScrollView contentContainerStyle={styles.container}>
          <View style={styles.formCard}>
            <Text style={styles.textLabel}>Leave</Text>
            <SelectList
              setSelected={(val: React.SetStateAction<string>) => setSelectedLeave(val)}
              data={leaveList}
              save="key"
              search={false}
              boxStyles={styles.selectBox}
              inputStyles={{ color: isDarkMode ? Colors.textPrimary : Colors.textPrimary }}
              dropdownTextStyles={{ color: isDarkMode ? Colors.textPrimary : Colors.textPrimary }}
            />
            <Text style={styles.textLabel}>Leave Type</Text>
            <SelectList
              setSelected={(val: React.SetStateAction<string>) => setSelectedLeaveType(val)}
              data={LeaveType}
              save="value"
              search={false}
              boxStyles={styles.selectBox}
              inputStyles={{ color: isDarkMode ? Colors.textPrimary : Colors.textPrimary }}
              dropdownTextStyles={{ color: isDarkMode ? Colors.textPrimary : Colors.textPrimary }}
            />

            <Text style={styles.textLabel}>From Date</Text>
            <TouchableOpacity
              style={[styles.input]}
              onPress={() => {
                showStartDatePickerHandler();
              }}
            >
              <Text style={styles.dateText}>{startDateText || 'Select date'}</Text>
            </TouchableOpacity>
            {showStartDatePicker && (
              <DateTimePicker
                testID="startDatePicker"
                value={selectedStartDate}
                mode="date"
                is24Hour={false}
                display="default"
                onChange={startDateChangeHandler}
              />
            )}

            <Text style={styles.textLabel}>To Date</Text>
            <TouchableOpacity
              style={[styles.input]}
              onPress={() => {
                showEndDatePickerHandler();
              }}
            >
              <Text style={styles.dateText}>{endDateText || 'Select date'}</Text>
            </TouchableOpacity>
            {showEndDatePicker && (
              <DateTimePicker
                testID="endDatePicker"
                value={selectedEndDate}
                mode="date"
                is24Hour={false}
                display="default"
                onChange={endDateChangeHandler}
              />
            )}
            <Text style={styles.textLabel}>Reason</Text>
            <TextInput
              placeholder="Leave Reason"
              editable
              multiline
              numberOfLines={4}
              maxLength={40}
              onChangeText={(text) => setReason(text)}
              style={[styles.input, { color: isDarkMode ? 'gray' : 'gray' }]}
              placeholderTextColor={isDarkMode ? 'gray' : 'gray'}
              value={reason}
            />
            <TouchableOpacity style={styles.sendButton} onPress={sendLeave}>
              <Text style={styles.sendButtonText}>Send Leave</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </GestureHandlerRootView>
  );
};

export default LeaveScreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    padding: 20,
  },
  formCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadow.card,
  },
  selectBox: {
    marginVertical: 8,
    borderColor: Colors.border,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.inputBackground,
  },
  input: {
    borderColor: Colors.border,
    borderWidth: 1,
    padding: 10,
    marginVertical: 8,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.inputBackground,
  },
  textLabel: {
    color: Colors.textPrimary,
    fontWeight: 'bold',
    fontSize: 15,
    marginTop: 6,
  },
  dateText: {
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  sendButton: {
    marginTop: 14,
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.full,
    paddingVertical: 12,
    ...Shadow.button,
  },
  sendButtonText: {
    fontSize: 20,
    color: Colors.textOnPrimary,
    textAlign: 'center',
    fontWeight: '700',
  },
});