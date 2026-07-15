import React, { useContext, useEffect, useState } from 'react';
import { Text, TextInput, View, StyleSheet, TouchableOpacity, Platform, Image, ToastAndroid, ScrollView, Alert } from 'react-native';
import CustomHeader from '../../Components/ScreenHeader';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { AdminDailyOptionReportList } from '../AdminNavigation';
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
  faClipboardList,
  faUserCheck,
  faUserSlash,
  faClock,
  faDoorOpen,
  faFingerprint,
  faUmbrellaBeach,
  faAngleRight,
} from '@fortawesome/free-solid-svg-icons';

type DailyReportProps = RouteProp<AdminDailyOptionReportList, 'AdminDailyReportOptionScreen'>
type DailyReportOptionScreenProps = NativeStackScreenProps<AdminDailyOptionReportList, 'AdminDailyReportOptionScreen'>;
interface Daily {
  route: DailyReportProps;
  navigation: DailyReportOptionScreenProps;
}
const DailyReportOptionScreen: React.FC<DailyReportOptionScreenProps> = ({ route, navigation }) => {
  const [showStartDatePicker, setShowStartDatePicker] = useState(false);
  const [selectedStartDate, setSelectedStartDate] = useState<Date | undefined>(undefined); // Use undefined as initial value
  const [startDateText, setStartDateText] = useState('');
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
        let newArray = response.Data.map((item: { CardNo: any; Name: any; }) => {
          return { key: item.CardNo, value: item.Name }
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
  const startDateChangeHandler = (event: any, selectedDate: Date | undefined) => {
    setShowStartDatePicker(Platform.OS === 'ios'); // On iOS, keep the picker open until user confirms the date
    setSelectedStartDate(selectedDate || selectedStartDate);
    if (selectedDate) {
      setStartDateText(selectedDate.toDateString()); // Set the selected date in the input text
    }
  };

  // Each report row now has its own icon + accent color (matches Dashboard/Masters style)
  const ReportNameListArr = [
    {
      Id: 1,
      ReportName: 'Attendance Report',
      icon: faClipboardList,
      color: '#4C6EF5',
    },
    {
      Id: 2,
      ReportName: 'Present Report',
      icon: faUserCheck,
      color: '#2FB380',
    },
    {
      Id: 3,
      ReportName: 'Absent Report',
      icon: faUserSlash,
      color: '#E5484D',
    },
    {
      Id: 4,
      ReportName: 'Late Arrival Report',
      icon: faClock,
      color: '#F2A93B',
    },
    {
      Id: 5,
      ReportName: 'Early Departure Report',
      icon: faDoorOpen,
      color: '#6D5DD3',
    },
    {
      Id: 6,
      ReportName: 'Missing Punch Report',
      icon: faFingerprint,
      color: '#0EA5A5',
    },
    {
      Id: 7,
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
    if (selectedEmployee.length < 1) {
      toastMsg("Select Employee First");
      return;
    }
    if (Id === 1) {
      navigation.navigate('AdminDailyAttendanceReport', { todayDate: selectedStartDate.toISOString().split('T')[0], employee: selectedEmployee.toString() })
    }
    else if (Id === 2) {
      navigation.navigate('AdminDailyPresentReport', { todayDate: selectedStartDate.toISOString().split('T')[0], employee: selectedEmployee.toString() })
    }
    else if (Id === 3) {
      navigation.navigate('AdminDailyAbsentReport', { todayDate: selectedStartDate.toISOString().split('T')[0], employee: selectedEmployee.toString() })
    }
    else if (Id === 4) {
      navigation.navigate('AdminDailyLateArrivalReport', { todayDate: selectedStartDate.toISOString().split('T')[0], employee: selectedEmployee.toString() })
    }
    else if (Id === 5) {
      navigation.navigate('AdminDailyEarlyDepartureReport', { todayDate: selectedStartDate.toISOString().split('T')[0], employee: selectedEmployee.toString() })
    }
    else if (Id === 6) {
      navigation.navigate('AdminDailyMisPunchReport', { todayDate: selectedStartDate.toISOString().split('T')[0], employee: selectedEmployee.toString() })
    }
    else if (Id === 7) {
      navigation.navigate('AdminDailyLeaveReport', { todayDate: selectedStartDate.toISOString().split('T')[0], employee: selectedEmployee.toString() })
    }
  }
  return (
    <><CustomHeader title={'Daily Report'}></CustomHeader>
      <ScrollView>
        <SafeAreaView edges={['bottom', 'left', 'right']} style={styles.container}>
          <Text style={styles.textLabel}>Report Date</Text>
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
          <Text style={styles.textLabel}>Select Employee</Text>
          <MultipleSelectList
            setSelected={(val: any) => setSelectedEmployee(val)}
            data={employee}
            save="key"
            label="Employees"
            boxStyles={{ marginVertical: 8, borderColor: 'gray' }}
            inputStyles={{ color: 'gray' }}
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
    backgroundColor: '#F5F7FB',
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
    backgroundColor: '#fff',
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
export default DailyReportOptionScreen;