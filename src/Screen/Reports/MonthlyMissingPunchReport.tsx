import { Alert, ScrollView, StyleSheet, Text, View, useColorScheme } from 'react-native'
import React, { useContext, useEffect, useState } from 'react'
import CustomHeader from '../../Components/ScreenHeader';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { MonthlyOptionList } from '../../Components/Navigation';
import AuthContext, { AuthContextType } from '../../Context/AuthContext';
import { post } from '../../API/CallApi';
import { postAPI } from '../../Context/CallApi';

type MonthlyReportProps = RouteProp<MonthlyOptionList, 'MonthlyMissingPunchReport'>
type MonthlyReportNavigationProps = NativeStackScreenProps<MonthlyOptionList, 'MonthlyMissingPunchReport'>;

interface MonthlyMissingPunchReport {
  route: MonthlyReportProps;
  navigation: MonthlyReportNavigationProps;
}

// Returns a color pair (background + text/accent) based on attendance status
const getStatusColors = (status: string = '') => {
  const s = status.toLowerCase();
  if (s.includes('present')) return { bg: '#E6F7EE', text: '#1E9E5A', accent: '#1E9E5A' };
  if (s.includes('absent')) return { bg: '#FDEAEA', text: '#E14545', accent: '#E14545' };
  if (s.includes('late')) return { bg: '#F3EAFB', text: '#8E44AD', accent: '#8E44AD' };
  if (s.includes('early')) return { bg: '#E8F4FB', text: '#1A7DAD', accent: '#1A7DAD' };
  if (s.includes('miss')) return { bg: '#FDF0EA', text: '#D2691E', accent: '#D2691E' };
  if (s.includes('leave')) return { bg: '#FFF4E0', text: '#E08E00', accent: '#E08E00' };
  if (s.includes('half')) return { bg: '#EAF1FF', text: '#3366CC', accent: '#3366CC' };
  return { bg: '#F0F0F0', text: '#6B6B6B', accent: '#9A9A9A' };
};

const MonthlyMissingPunchReport = ({ route, navigation }: MonthlyMissingPunchReport) => {
  useEffect(() => {
    getReport()
  }, []);

  const isDarkMode = useColorScheme() === 'dark';
  const authContext = useContext(AuthContext);
  const fromDate = route.params.ReportDateFrom;
  const toDate = route.params.ReportDateTo
  const { userInfo } = useContext<AuthContextType>(AuthContext);
  const [apiResponse, setApiResponse] = useState([]);

  async function getReport() {
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      UserId: authContext.userInfo.Data[0].LOGIN_ID,
      fromDate: fromDate,
      TODate: toDate,
      reportName: "Miss"
    };
    try {
      console.log('Response : ', data);
      const response = await postAPI('SelectMonthlyReportUser', data);
      if (response.Status == 200) {
        setApiResponse(response.Data);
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

  const colors = {
    cardBg: isDarkMode ? '#1E1E24' : '#FFFFFF',
    labelText: isDarkMode ? '#9A9AA5' : '#8A8A94',
    valueText: isDarkMode ? '#F2F2F5' : '#20202B',
    divider: isDarkMode ? '#2E2E36' : '#F0F0F3',
    screenBg: isDarkMode ? '#121216' : '#F4F5F7',
  };

  const generateCards = (data: any[]) => {
    if (!data || data.length === 0) {
      return (
        <View style={styles.emptyState}>
          <Text style={[styles.emptyText, { color: colors.labelText }]}>No attendance records found</Text>
        </View>
      );
    }

    return data.map((item, index) => {
      const status = getStatusColors(item.AStatus);
      return (
        <View
          key={index}
          style={[
            styles.cardContainer,
            { backgroundColor: colors.cardBg, borderLeftColor: status.accent },
          ]}
        >
          {/* Top row: date + day on the left, status badge on the right */}
          <View style={styles.topRow}>
            <View>
              <Text style={[styles.dateText, { color: colors.valueText }]}>{item.DateOffice}</Text>
              <Text style={[styles.dayText, { color: colors.labelText }]}>{item.MonthDay}</Text>
            </View>
            <View style={[styles.statusBadge, { backgroundColor: status.bg }]}>
              <Text style={[styles.statusText, { color: status.text }]}>{item.AStatus}</Text>
            </View>
          </View>

          <View style={[styles.divider, { backgroundColor: colors.divider }]} />

          {/* In / Out time row */}
          <View style={styles.timeRow}>
            <View style={styles.timeBlock}>
              <Text style={[styles.timeLabel, { color: colors.labelText }]}>IN</Text>
              <Text style={[styles.timeValue, { color: colors.valueText }]}>{item.In_Time || '--:--'}</Text>
            </View>
            <View style={[styles.timeSeparator, { backgroundColor: colors.divider }]} />
            <View style={styles.timeBlock}>
              <Text style={[styles.timeLabel, { color: colors.labelText }]}>OUT</Text>
              <Text style={[styles.timeValue, { color: colors.valueText }]}>{item.Out_Time || '--:--'}</Text>
            </View>
            <View style={[styles.timeSeparator, { backgroundColor: colors.divider }]} />
            <View style={styles.timeBlock}>
              <Text style={[styles.timeLabel, { color: colors.labelText }]}>HOURS</Text>
              <Text style={[styles.timeValue, { color: colors.valueText }]}>{item.HoursWorked || '0'}</Text>
            </View>
          </View>
        </View>
      );
    });
  };

  return (
    <>
      <CustomHeader title={'Miss Punch Report'} />
      <ScrollView
        style={{ backgroundColor: colors.screenBg }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {generateCards(apiResponse)}
      </ScrollView>
    </>
  )
}

export default MonthlyMissingPunchReport

const styles = StyleSheet.create({
  scrollContent: {
    paddingVertical: 12,
    paddingHorizontal: 4,
  },
  cardContainer: {
    borderRadius: 14,
    borderLeftWidth: 5,
    padding: 16,
    marginHorizontal: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  dateText: {
    fontSize: 16,
    fontWeight: '700',
  },
  dayText: {
    fontSize: 12,
    fontWeight: '500',
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    marginVertical: 12,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeBlock: {
    flex: 1,
    alignItems: 'center',
  },
  timeSeparator: {
    width: 1,
    height: 32,
  },
  timeLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  timeValue: {
    fontSize: 14,
    fontWeight: '700',
  },
  emptyState: {
    paddingTop: 60,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    fontWeight: '500',
  },
})