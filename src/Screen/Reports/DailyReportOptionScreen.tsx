import React, { useState } from 'react';
import { Text, View, StyleSheet, TouchableOpacity, Platform, Image } from 'react-native';
import CustomHeader from '../../Components/ScreenHeader';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { DailyOptionReportList } from '../../Components/Navigation';
import { SafeAreaView } from 'react-native-safe-area-context';
import DateTimePicker from '@react-native-community/datetimepicker';
import { toastMsg } from '../../Components/ToastMsg';
import { BorderRadius, Colors, Shadow } from '../../Theme/theme';

type DailyReportOptionScreenProps = NativeStackScreenProps<DailyOptionReportList, 'DailyReportOptionScreen'>;

const DailyReportOptionScreen: React.FC<DailyReportOptionScreenProps> = ({ navigation }) => {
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

  const handleButtonClick = () => {
    if (selectedStartDate == null) {
      toastMsg('First Select Date');
    } else {
      navigation.navigate('DailyAttendanceReport', { todayDate: selectedStartDate.toISOString().split('T')[0] });
    }
  };

  return (
    <>
      <CustomHeader title="Daily Report" />
      <SafeAreaView style={styles.container}>
        <View style={styles.contentContainer}>
          <Text style={styles.sectionLabel}>REPORT DATE</Text>

          <TouchableOpacity onPress={showStartDatePickerHandler} style={styles.dateInput} activeOpacity={0.7}>
            <View style={styles.dateIconWrap}>
              <Text style={styles.dateIconGlyph}>📅</Text>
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

          <TouchableOpacity onPress={handleButtonClick} style={styles.reportRow} activeOpacity={0.85}>
            <View style={styles.iconWrap}>
              <Image source={require('../../Icons/DailyReport.png')} style={styles.img} />
            </View>
            <View style={styles.rowBody}>
              <Text style={styles.rowTitle}>Attendance Report</Text>
              <Text style={styles.rowSubtitle}>Open detailed daily attendance</Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  contentContainer: {
    flex: 1,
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
    marginTop: 28,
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
  dateIconGlyph: {
    fontSize: 16,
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
  reportRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.surface,
    paddingVertical: 14,
    paddingHorizontal: 14,
    ...Shadow.card,
  },
  // Circular, light-tinted icon badge — matches the "Attendance/Present/Absent Report" row style
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.primary + '1A',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  img: {
    height: 22,
    width: 22,
    tintColor: Colors.primary,
  },
  rowBody: {
    flex: 1,
  },
  rowTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  rowSubtitle: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  chevron: {
    fontSize: 26,
    color: Colors.textSecondary,
    marginLeft: 8,
  },
});

export default DailyReportOptionScreen;