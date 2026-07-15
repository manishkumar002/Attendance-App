import React, { useState } from 'react';
import { Text, View, StyleSheet, TouchableOpacity, Platform, ScrollView } from 'react-native';
import CustomHeader from '../../Components/ScreenHeader';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SalaryOptionList } from '../../Components/Navigation';
import { SafeAreaView } from 'react-native-safe-area-context';
import DateTimePicker from '@react-native-community/datetimepicker';
import { toastMsg } from '../../Components/ToastMsg';
import { BorderRadius, Colors, Shadow } from '../../Theme/theme';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faMoneyBillWave, faFileInvoiceDollar, faAngleRight, faCalendarDay } from '@fortawesome/free-solid-svg-icons';

type SalaryReportOptionScreenProps = NativeStackScreenProps<SalaryOptionList, 'SalaryReportOptionScreen'>;

const SalaryReportOptionScreen: React.FC<SalaryReportOptionScreenProps> = ({ navigation }) => {
  const [showStartDatePicker, setShowStartDatePicker] = useState(false);
  const [selectedStartDate, setSelectedStartDate] = useState<Date | undefined>(undefined);
  const [startDateText, setStartDateText] = useState('');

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

  // Each report now has its own icon + accent color instead of reusing the same image for both
  const ReportNameListArr = [
    { Id: 1, ReportName: 'Salary Report', icon: faMoneyBillWave, color: '#2FB380' },
    { Id: 2, ReportName: 'Pay Slip Report', icon: faFileInvoiceDollar, color: '#4C6EF5' },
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
                <Text style={styles.subText}>Open salary details</Text>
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
    const params = { todayDate: selectedStartDate.toISOString().split('T')[0] };
    if (Id === 1) {
      navigation.navigate('SalaryReportScreen', params);
    } else if (Id === 2) {
      navigation.navigate('PaySlipReportScreen', params);
    }
  };

  return (
    <>
      <CustomHeader title="Salary Report" />
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.contentContainer}>
          <Text style={styles.sectionLabel}>SELECT MONTH</Text>
          <TouchableOpacity onPress={showStartDatePickerHandler} style={styles.dateInput} activeOpacity={0.7}>
            <View style={styles.dateIconWrap}>
              <FontAwesomeIcon icon={faCalendarDay} size={15} color={Colors.primary} />
            </View>
            <Text style={[styles.dateInputText, !startDateText && styles.dateInputPlaceholder]}>
              {startDateText || 'Tap to choose a date'}
            </Text>
          </TouchableOpacity>
          {showStartDatePicker && (
            <DateTimePicker
              testID="startDatePicker"
              value={selectedStartDate || new Date()}
              mode="date"
              is24Hour={true}
              display="default"
              onChange={startDateChangeHandler}
            />
          )}

          <Text style={[styles.sectionLabel, styles.reportsLabel]}>REPORTS</Text>
          <ReportList ReportNameListArr={ReportNameListArr} handleButtonClick={handleButtonClick} />
        </ScrollView>
      </SafeAreaView>
    </>
  );
};

export default SalaryReportOptionScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  contentContainer: {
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
  dateInput: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: Colors.border,
    borderWidth: 1,
    backgroundColor: Colors.surface,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: BorderRadius.md,
    ...Shadow.card,
  },
  dateIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: Colors.primary + '1A',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  dateInputText: {
    color: Colors.textPrimary,
    fontWeight: '600',
    fontSize: 15,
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