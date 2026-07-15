import React, { useContext, useEffect, useState } from 'react';
import { Text, TextInput, View, StyleSheet, TouchableOpacity, Platform, Image, ToastAndroid, ScrollView, Alert } from 'react-native';
import CustomHeader from '../../Components/ScreenHeader';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { AdminMonthlyOptionList } from '../AdminNavigation';
import { SafeAreaView } from 'react-native-safe-area-context';
import DateTimePicker from '@react-native-community/datetimepicker';
import { toastMsg } from '../../Components/ToastMsg';
import { MultipleSelectList, SelectList } from 'react-native-dropdown-select-list';
import AuthContext, { AuthContextType } from '../../Context/AuthContext';
import { post } from '../../API/CallApi';
import { postAPI } from '../../Context/CallApi';
import { BorderRadius, Colors, Shadow } from '../../Theme/theme';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import {
  faChartSimple,
  faClipboardList,
  faUserCheck,
  faUserSlash,
  faClock,
  faDoorOpen,
  faFingerprint,
  faUmbrellaBeach,
  faAngleRight,
} from '@fortawesome/free-solid-svg-icons';

type MonthlyReportProps = RouteProp<AdminMonthlyOptionList, 'AdminMonthlyReportOptionScreen'>
type MonthlyReportOptionScreenProps = NativeStackScreenProps<AdminMonthlyOptionList, 'AdminMonthlyReportOptionScreen'>;
interface Monthly {
  route: MonthlyReportProps;
  navigation: MonthlyReportOptionScreenProps;
}
const MonthlyReportOptionScreen: React.FC<MonthlyReportOptionScreenProps> = ({ route, navigation }) => {
  const [selectedStartDate, setSelectedStartDate] = useState<Date>();
  const [selectedEndDate, setSelectedEndDate] = useState<Date>();
  const [showStartDatePicker, setShowStartDatePicker] = useState(false);
  const [showEndDatePicker, setShowEndDatePicker] = useState(false);
  const [startDateText, setStartDateText] = useState(''); // New state variable for the start date input text
  const [endDateText, setEndDateText] = useState('');
  const [selectedEmployee, setSelectedEmployee] = useState([]);
  const [employee, setEmployee] = useState([]);
  const { userInfo } = useContext<AuthContextType>(AuthContext);
  const authContext = useContext(AuthContext);

  useEffect(() => {
    // Call the API when userData changes
    EmployeeList();
  }, []);
  async function EmployeeList() {
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      UserID: authContext.userInfo.Data[0].LOGIN_ID,
    };
    try {
      const response = await postAPI('GetMstEmployeeList', data);
      //console.log('Data : ',response);
      if (response.Status == 200) {
        let newArray = response.Data.map((item: { EMPID: any; Name: any; }) => {
          return { key: item.EMPID, value: item.Name }
        })
        setEmployee(newArray);
      }
      else if (response.Status == 300) {
        Alert.alert('Important!', response.Message);
      }
      //console.log('Array : ',newArray)
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };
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

  // Each report row now has its own icon + accent color (matches Dashboard/Masters/Daily Report style)
  const ReportNameListArr = [
    {
      Id: 1,
      ReportName: 'Summary Report',
      icon: faChartSimple,
      color: '#2F9BF3',
    },
    {
      Id: 2,
      ReportName: 'Attendance Report',
      icon: faClipboardList,
      color: '#4C6EF5',
    },
    {
      Id: 3,
      ReportName: 'Present Report',
      icon: faUserCheck,
      color: '#2FB380',
    },
    {
      Id: 4,
      ReportName: 'Absent Report',
      icon: faUserSlash,
      color: '#E5484D',
    },
    {
      Id: 5,
      ReportName: 'Late Arrival Report',
      icon: faClock,
      color: '#F2A93B',
    },
    {
      Id: 6,
      ReportName: 'Early Departure Report',
      icon: faDoorOpen,
      color: '#6D5DD3',
    },
    {
      Id: 7,
      ReportName: 'Missing Punch Report',
      icon: faFingerprint,
      color: '#0EA5A5',
    },
    {
      Id: 8,
      ReportName: 'Leave Report',
      icon: faUmbrellaBeach,
      color: '#D6558B',
    },
  ]
  interface ReportListProps {
    ReportNameListArr: {
      Id: number;
      icon: any;
      color: string;
      ReportName: string;
    }[];
    handleButtonClick: (Id: number) => void;
  }
  const ReportList: React.FC<ReportListProps> = ({ ReportNameListArr, handleButtonClick }) => {
    return (
      <View>
        {ReportNameListArr.map((item) => (
          <TouchableOpacity
            key={item.Id}
            onPress={() => handleButtonClick(item.Id)}
            activeOpacity={0.7}
          >
            <View style={styles.listContainer}>
              <View style={[styles.iconWrap, { backgroundColor: item.color + '1A' }]}>
                <FontAwesomeIcon icon={item.icon} size={19} color={item.color} />
              </View>
              <View style={styles.right}>
                <Text style={styles.text}>{item.ReportName}</Text>
              </View>
              <View style={styles.chevronWrap}>
                <FontAwesomeIcon icon={faAngleRight} size={16} color="#9AA3B2" />
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  const handleButtonClick = (Id: number) => {
    //console.log(selectedEndDate+ "    "+selectedStartDate)
    if (selectedStartDate == null) {
      toastMsg("Select Report From Date")
      return;
    }
    if (selectedEndDate == null) {
      toastMsg("Select Report To Date")
      return;
    }
    if (selectedEmployee.length < 1) {
      toastMsg("Select Employee First");
      return;
    }
    if (Id === 1) {
      navigation.navigate('AdminMonthlySummaryReport', { ReportDateFrom: selectedStartDate.toISOString().split('T')[0], ReportDateTo: selectedEndDate.toISOString().split('T')[0], employee: selectedEmployee.toString() })
    }
    else if (Id === 2) {
      navigation.navigate('AdminMonthlyAttendanceReport', { ReportDateFrom: selectedStartDate.toISOString().split('T')[0], ReportDateTo: selectedEndDate.toISOString().split('T')[0], employee: selectedEmployee.toString() })
    }
    else if (Id === 3) {
      navigation.navigate('AdminMonthlyPresentReport', { ReportDateFrom: selectedStartDate.toISOString().split('T')[0], ReportDateTo: selectedEndDate.toISOString().split('T')[0], employee: selectedEmployee.toString() })
    }
    else if (Id === 4) {
      navigation.navigate('AdminMonthlyAbsentReport', { ReportDateFrom: selectedStartDate.toISOString().split('T')[0], ReportDateTo: selectedEndDate.toISOString().split('T')[0], employee: selectedEmployee.toString() })
    }
    else if (Id === 5) {
      navigation.navigate('AdminMonthlyLateArrivalReport', { ReportDateFrom: selectedStartDate.toISOString().split('T')[0], ReportDateTo: selectedEndDate.toISOString().split('T')[0], employee: selectedEmployee.toString() })
    }
    else if (Id === 6) {
      navigation.navigate('AdminMonthlyEarlyDepatureReport', { ReportDateFrom: selectedStartDate.toISOString().split('T')[0], ReportDateTo: selectedEndDate.toISOString().split('T')[0], employee: selectedEmployee.toString() })
    }
    else if (Id === 7) {
      navigation.navigate('AdminMonthlyMissingPunchReport', { ReportDateFrom: selectedStartDate.toISOString().split('T')[0], ReportDateTo: selectedEndDate.toISOString().split('T')[0], employee: selectedEmployee.toString() })
    }
    else if (Id === 8) {
      navigation.navigate('AdminMonthlyLeaveReport', { ReportDateFrom: selectedStartDate.toISOString().split('T')[0], ReportDateTo: selectedEndDate.toISOString().split('T')[0], employee: selectedEmployee.toString() })
    }
  }
  return (
    <><CustomHeader title={'Monthly Report'}></CustomHeader>
      <ScrollView>
        <SafeAreaView edges={['bottom', 'left', 'right']} style={styles.container}>
          <Text style={styles.textLabel}>From Date</Text>
          <TouchableOpacity onPress={showStartDatePickerHandler} style={styles.input} activeOpacity={0.7}>
            <Text style={{ color: 'gray' }}>{startDateText || 'Select Date'}</Text>
          </TouchableOpacity>
          {showStartDatePicker && (
            <DateTimePicker
              testID="startDatePicker"
              value={selectedStartDate || new Date()} // Default to the current date if none selected
              mode="date"
              is24Hour={true}
              display="default"
              onChange={startDateChangeHandler} />
          )}
          <Text style={styles.textLabel}>To Date</Text>
          <TouchableOpacity onPress={showEndDatePickerHandler} style={styles.input} activeOpacity={0.7}>
            <Text style={{ color: 'gray' }}>{endDateText || 'Select Date'}</Text>
          </TouchableOpacity>
          {showEndDatePicker && (
            <DateTimePicker
              testID="endDatePicker"
              value={selectedEndDate || new Date()}
              mode="date"
              is24Hour={false}
              display="default"
              onChange={endDateChangeHandler} />
          )}
          <Text style={styles.textLabel}>Select Employee</Text>
          <MultipleSelectList
            setSelected={(val: any) => setSelectedEmployee(val)}
            data={employee}
            save="key"
            label="Employees"
            boxStyles={{ marginVertical: 8, borderColor: 'gray' }}
            inputStyles={{ color: 'gray', }}
            dropdownTextStyles={{ color: 'gray' }} />
          <ReportList ReportNameListArr={ReportNameListArr} handleButtonClick={handleButtonClick} />
        </SafeAreaView>
      </ScrollView>
    </>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: Colors.background,
  },
  input: {
    borderColor: Colors.border,
    borderWidth: 1,
    padding: 10,
    marginVertical: 8,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.surface,
    ...Shadow.card,
  },
  textLabel: {
    color: Colors.textPrimary,
    fontWeight: 'bold',
    fontSize: 15
  },
  listContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#EEF0F5',
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    backgroundColor: Colors.surface,
    paddingVertical: 12,
    paddingHorizontal: 14,
    ...Shadow.card,
  },
  iconWrap: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
    marginLeft: 6,
  },
  right: {
    flex: 1,
    justifyContent: 'center',
  },
  chevronWrap: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingLeft: 8,
  },
  text: {
    textAlign: 'left',
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
  }
});
export default MonthlyReportOptionScreen;