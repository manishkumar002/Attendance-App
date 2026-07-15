import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useContext, useEffect, useState } from 'react'
import CustomHeader from '../../Components/ScreenHeader';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { AdminMonthlyOptionList } from '../AdminNavigation';
import AuthContext, { AuthContextType } from '../../Context/AuthContext';
import { post } from '../../API/CallApi';
import Spinner from 'react-native-loading-spinner-overlay';
import { postAPI } from '../../Context/CallApi';

type MonthlyAttendanceReportProps = RouteProp<AdminMonthlyOptionList, 'AdminMonthlySummaryReport'>
type MonthlyAttendanceReportNavigationProps = NativeStackScreenProps<AdminMonthlyOptionList, 'AdminMonthlySummaryReport'>;
interface MonthlyAttendanceReport {
  route: MonthlyAttendanceReportProps;
  navigation: MonthlyAttendanceReportNavigationProps;
}

const MonthlySummaryReport = ({ route, navigation }: MonthlyAttendanceReport) => {
  useEffect(() => {
    // Call the API when userData changes
    getReport()
  }, []);
  const authContext = useContext(AuthContext);
  const reportDateFrom = route.params.ReportDateFrom;
  const reportDateTo = route.params.ReportDateTo;
  const employees = route.params.employee;
  const { userInfo } = useContext<AuthContextType>(AuthContext);
  const [apiResponse, setApiResponse] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  async function getReport() {
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      UserId: authContext.userInfo.Data[0].LOGIN_ID,
      fromDate: reportDateFrom,
      TODate: reportDateTo,
      reportName: "MonthlyReportSummry",
      emplist: employees
    };
    try {
      console.log('Response : ', data);
      const response = await postAPI('SelectMonthlyReportAdminAPP', data);
      if (response.Status == 200) {
        setIsLoading(false)
        setApiResponse(response.Data);
      }
      else if (response.Status == 300) {
        setIsLoading(false);
        Alert.alert("Important!", response.Message)
      }
      else {
        Alert.alert("Important!", 'Contact To Adminstration')
      }
    } catch (error) {
      setIsLoading(false)
      console.error('Error fetching data:', error);
    }
  }

  // Get initials for the avatar circle
  const getInitials = (name: string) => {
    if (!name) return '?';
    const parts = name.trim().split(' ');
    return parts.length > 1
      ? (parts[0][0] + parts[1][0]).toUpperCase()
      : parts[0].slice(0, 2).toUpperCase();
  };

  const generateCards = (data: any[]) => {
    return data.map((item, index) => (
      <View key={index} style={styles.cardContainer}>
        {/* Header row: avatar + name + department */}
        <View style={styles.cardHeader}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{getInitials(item.Name)}</Text>
          </View>
          <View style={styles.headerTextGroup}>
            <Text style={styles.nameText} numberOfLines={1}>{item.Name}</Text>
            <Text style={styles.subText} numberOfLines={1}>{item.Department_Name}</Text>
          </View>
        </View>

        <Text style={styles.companyText} numberOfLines={1}>{item.Company_Name}</Text>

        <View style={styles.divider} />

        {/* Stats row */}
        <View style={styles.statsRow}>
          <View style={[styles.statPill, styles.presentPill]}>
            <Text style={styles.statValue}>{item.PresentValue}</Text>
            <Text style={styles.statLabel}>Present</Text>
          </View>
          <View style={[styles.statPill, styles.absentPill]}>
            <Text style={styles.statValue}>{item.AbsentValue}</Text>
            <Text style={styles.statLabel}>Absent</Text>
          </View>
          <View style={[styles.statPill, styles.hoursPill]}>
            <Text style={styles.statValue}>{item.HoursWorked}</Text>
            <Text style={styles.statLabel}>Hours</Text>
          </View>
        </View>
      </View>
    ));
  };

  return (
    <View style={styles.screen}>
      <CustomHeader title={'Summary Report'}></CustomHeader>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Spinner visible={isLoading} />
        {!isLoading && apiResponse.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No records found for this period</Text>
          </View>
        )}
        {generateCards(apiResponse)}
      </ScrollView>
    </View>
  )
}

export default MonthlySummaryReport

const ACCENT = '#2563EB';       // indigo accent
const PRESENT_COLOR = '#16A34A'; // green
const ABSENT_COLOR = '#DC2626';  // red
const HOURS_COLOR = '#2563EB';   // blue

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  scrollContent: {
    paddingVertical: 12,
  },
  cardContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginHorizontal: 14,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#EEF0F3',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: ACCENT,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
  },
  headerTextGroup: {
    flex: 1,
  },
  nameText: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111827',
  },
  subText: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
  companyText: {
    fontSize: 13,
    color: '#9CA3AF',
    marginBottom: 12,
    marginLeft: 2,
  },
  divider: {
    height: 1,
    backgroundColor: '#F0F1F3',
    marginBottom: 12,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statPill: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
    borderRadius: 10,
    marginHorizontal: 4,
  },
  presentPill: {
    backgroundColor: '#ECFDF3',
  },
  absentPill: {
    backgroundColor: '#FEF2F2',
  },
  hoursPill: {
    backgroundColor: '#EFF6FF',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#6B7280',
    textTransform: 'uppercase',
    letterSpacing: 0.3,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
  },
  emptyText: {
    fontSize: 14,
    color: '#9CA3AF',
  },
})