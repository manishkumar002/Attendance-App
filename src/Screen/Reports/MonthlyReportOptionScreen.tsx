import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import CustomHeader from '../../Components/ScreenHeader';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MonthlyOptionList } from '../../Components/Navigation';
import { SafeAreaView } from 'react-native-safe-area-context';
import DateTimePicker from '@react-native-community/datetimepicker';
import { toastMsg } from '../../Components/ToastMsg';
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
  faCalendarDay,
} from '@fortawesome/free-solid-svg-icons';

type MonthlyReportOptionScreenProps = NativeStackScreenProps<MonthlyOptionList, 'MonthlyReportOptionScreen'>;

const MonthlyReportOptionScreen: React.FC<MonthlyReportOptionScreenProps> = ({ navigation }) => {
  const [selectedStartDate, setSelectedStartDate] = useState<Date>();
  const [selectedEndDate, setSelectedEndDate] = useState<Date>();
  const [showStartDatePicker, setShowStartDatePicker] = useState(false);
  const [showEndDatePicker, setShowEndDatePicker] = useState(false);
  const [startDateText, setStartDateText] = useState('');
  const [endDateText, setEndDateText] = useState('');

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
      setStartDateText(selectedDate.toDateString());
    }
  };

  const endDateChangeHandler = (event: any, selectedDate: any) => {
    setShowEndDatePicker(false);
    setSelectedEndDate(selectedDate || selectedEndDate);
    if (selectedDate) {
      setEndDateText(selectedDate.toDateString());
    }
  };

  // Each report now has its own icon + accent color instead of reusing the same image for all
  const ReportNameListArr = [
    { Id: 1, ReportName: 'Attendance Report', icon: faClipboardList, color: '#4C6EF5' },
    { Id: 2, ReportName: 'Present Report', icon: faUserCheck, color: '#2FB380' },
    { Id: 3, ReportName: 'Absent Report', icon: faUserSlash, color: '#E5484D' },
    { Id: 4, ReportName: 'Late Arrival', icon: faClock, color: '#F2A93B' },
    { Id: 5, ReportName: 'Early Report', icon: faDoorOpen, color: '#6D5DD3' },
    { Id: 6, ReportName: 'Missing Punch', icon: faFingerprint, color: '#0EA5A5' },
    { Id: 7, ReportName: 'Leave Report', icon: faUmbrellaBeach, color: '#D6558B' },
  ];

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
          <TouchableOpacity key={item.Id} onPress={() => handleButtonClick(item.Id)} activeOpacity={0.85}>
            <View style={styles.listContainer}>
              <View style={[styles.iconWrap, { backgroundColor: item.color + '1A' }]}>
                <FontAwesomeIcon icon={item.icon} size={19} color={item.color} />
              </View>
              <View style={styles.right}>
                <Text style={styles.text}>{item.ReportName}</Text>
                <Text style={styles.subText}>Tap to view report</Text>
              </View>
              <View style={styles.chevronWrap}>
                <FontAwesomeIcon icon={faAngleRight} size={16} color={Colors.textSecondary} />
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  const handleButtonClick = (Id: number) => {
    if (selectedStartDate == null) {
      toastMsg('Select Report From Date');
      return;
    }
    if (selectedEndDate == null) {
      toastMsg('Select Report To Date');
      return;
    }
    const params = {
      ReportDateFrom: selectedStartDate.toISOString().split('T')[0],
      ReportDateTo: selectedEndDate.toISOString().split('T')[0],
    };
    if (Id === 1) navigation.navigate('MonthlyAttendanceReport', params);
    else if (Id === 2) navigation.navigate('MonthlyPresentReport', params);
    else if (Id === 3) navigation.navigate('MonthlyAbsentReport', params);
    else if (Id === 4) navigation.navigate('MonthlyLateArrivalReport', params);
    else if (Id === 5) navigation.navigate('MonthlyEarlyDepatureReport', params);
    else if (Id === 6) navigation.navigate('MonthlyMissingPunchReport', params);
    else if (Id === 7) navigation.navigate('MonthlyLeaveReport', params);
  };

  return (
    <>
      <CustomHeader title={'Monthly Report'} />
      <SafeAreaView style={styles.screen}>
        <ScrollView contentContainerStyle={styles.container}>
          <Text style={styles.sectionLabel}>REPORT PERIOD</Text>
          <View style={styles.dateRow}>
            <TouchableOpacity onPress={showStartDatePickerHandler} style={[styles.dateInput, styles.dateInputHalf]} activeOpacity={0.7}>
              <View style={styles.dateIconWrap}>
                <FontAwesomeIcon icon={faCalendarDay} size={14} color={Colors.primary} />
              </View>
              <View style={styles.dateTextWrap}>
                <Text style={styles.dateInputMiniLabel}>From</Text>
                <Text style={[styles.dateInputText, !startDateText && styles.dateInputPlaceholder]} numberOfLines={1}>
                  {startDateText || 'Select date'}
                </Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity onPress={showEndDatePickerHandler} style={[styles.dateInput, styles.dateInputHalf]} activeOpacity={0.7}>
              <View style={styles.dateIconWrap}>
                <FontAwesomeIcon icon={faCalendarDay} size={14} color={Colors.primary} />
              </View>
              <View style={styles.dateTextWrap}>
                <Text style={styles.dateInputMiniLabel}>To</Text>
                <Text style={[styles.dateInputText, !endDateText && styles.dateInputPlaceholder]} numberOfLines={1}>
                  {endDateText || 'Select date'}
                </Text>
              </View>
            </TouchableOpacity>
          </View>

          {showStartDatePicker && (
            <DateTimePicker
              testID="startDatePicker"
              value={selectedStartDate || new Date()}
              mode="date"
              is24Hour={false}
              display="default"
              onChange={startDateChangeHandler}
            />
          )}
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

          <Text style={[styles.sectionLabel, styles.reportsLabel]}>REPORTS</Text>
          <ReportList ReportNameListArr={ReportNameListArr} handleButtonClick={handleButtonClick} />
        </ScrollView>
      </SafeAreaView>
    </>
  );
};

export default MonthlyReportOptionScreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    padding: 20,
  },
  sectionLabel: {
    color: Colors.textSecondary,
    fontWeight: '700',
    fontSize: 12,
    letterSpacing: 0.8,
    marginBottom: 8,
  },
  reportsLabel: {
    marginTop: 24,
  },
  dateRow: {
    flexDirection: 'row',
    gap: 10,
  },
  dateInput: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: Colors.border,
    borderWidth: 1,
    backgroundColor: Colors.surface,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: BorderRadius.md,
    ...Shadow.card,
  },
  dateInputHalf: {
    flex: 1,
  },
  dateIconWrap: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.primary + '1A',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  dateTextWrap: {
    flexShrink: 1,
  },
  dateInputMiniLabel: {
    fontSize: 10,
    color: Colors.textSecondary,
    fontWeight: '600',
    marginBottom: 1,
  },
  dateInputText: {
    color: Colors.textPrimary,
    fontWeight: '600',
    fontSize: 13,
  },
  dateInputPlaceholder: {
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  listContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    borderWidth: 1,
    borderColor: Colors.border,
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
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  subText: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
});