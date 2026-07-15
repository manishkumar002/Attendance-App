import {
  Alert,
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import React, { useContext, useEffect, useState } from 'react'
import CustomHeader from '../../Components/ScreenHeader';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { AdminMonthlyOptionList } from '../AdminNavigation';
import AuthContext, { AuthContextType } from '../../Context/AuthContext';
import { post } from '../../API/CallApi';
import { postAPI } from '../../Context/CallApi';

type MonthlyAttendanceReportProps = RouteProp<AdminMonthlyOptionList, 'AdminMonthlyAttendanceReport'>
type MonthlyAttendanceReportNavigationProps = NativeStackScreenProps<AdminMonthlyOptionList, 'AdminMonthlyAttendanceReport'>;
interface MonthlyAttendanceReport {
  route: MonthlyAttendanceReportProps;
  navigation: MonthlyAttendanceReportNavigationProps;
}

// ----- Helper: pick a color based on attendance status -----
const getStatusColor = (status: string = '') => {
  const s = status.toLowerCase();
  if (s.includes('present')) return { bg: '#E8F8F0', text: '#0F9D58', dot: '#22C55E' };
  if (s.includes('late')) return { bg: '#FFF4E0', text: '#C77700', dot: '#F59E0B' };
  if (s.includes('absent')) return { bg: '#FDECEC', text: '#D93025', dot: '#EF4444' };
  return { bg: '#EEF1F6', text: '#4B5563', dot: '#9CA3AF' };
};

const MonthlyAttendanceReport = ({ route, navigation }: MonthlyAttendanceReport) => {
  const authContext = useContext(AuthContext);
  const reportDateFrom = route.params.ReportDateFrom;
  const reportDateTo = route.params.ReportDateTo;
  const employees = route.params.employee;
  const { userInfo } = useContext<AuthContextType>(AuthContext);

  const [apiResponse, setApiResponse] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState<any | null>(null);

  useEffect(() => {
    // Call the API when userData changes
    getReport()
  }, []);

  async function getReport() {
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      UserId: authContext.userInfo.Data[0].LOGIN_ID,
      fromDate: reportDateFrom,
      TODate: reportDateTo,
      reportName: "AttendanceReport",
      emplist: employees
    };
    try {
      setLoading(true);
      console.log('Response : ', data);
      const response = await postAPI('SelectMonthlyReportAdminAPP', data);
      if (response.Status == 200) {
        setApiResponse(response.Data);
      } else if (response.Status == 300) {
        Alert.alert("Important!", response.Message)
      } else {
        Alert.alert("Important!", 'Contact To Adminstration')
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  }

  // Rows shown inside the full-detail modal
  const detailRows = selectedItem ? [
    { label: 'Pay Code', value: selectedItem.PayCode },
    { label: 'Card No.', value: selectedItem.CardNo },
    { label: 'Department', value: selectedItem.Department_Name },
    { label: 'Company', value: selectedItem.Company_Name },
    { label: 'Date', value: selectedItem.DateOffice },
    { label: 'Shift', value: selectedItem.ShiftName },
    { label: 'In Time', value: selectedItem.In_Time },
    { label: 'Out Time', value: selectedItem.Out_Time },
    { label: 'Hours Worked', value: selectedItem.HoursWorked },
    { label: 'Late Arrival', value: selectedItem.LateArrival },
    { label: 'Early Departure', value: selectedItem.EarlyDeparture },
  ] : [];

  const renderCard = ({ item }: { item: any }) => {
    const statusStyle = getStatusColor(item.Astatus);
    return (
      <TouchableOpacity
        activeOpacity={0.85}
        style={[styles.card, { borderLeftColor: statusStyle.dot }]}
        onPress={() => setSelectedItem(item)}
      >
        <View style={styles.cardTopRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.nameText} numberOfLines={1}>{item.Name}</Text>
            <Text style={styles.subText}>Pay Code: {item.PayCode}</Text>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: statusStyle.bg }]}>
            <View style={[styles.statusDot, { backgroundColor: statusStyle.dot }]} />
            <Text style={[styles.statusText, { color: statusStyle.text }]}>{item.Astatus}</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.cardBottomRow}>
          <View style={styles.miniInfo}>
            <Text style={styles.miniLabel}>DATE</Text>
            <Text style={styles.miniValue}>{item.DateOffice}</Text>
          </View>
          <View style={styles.miniInfo}>
            <Text style={styles.miniLabel}>IN</Text>
            <Text style={styles.miniValue}>{item.In_Time || '--'}</Text>
          </View>
          <View style={styles.miniInfo}>
            <Text style={styles.miniLabel}>OUT</Text>
            <Text style={styles.miniValue}>{item.Out_Time || '--'}</Text>
          </View>
          <View style={styles.miniInfo}>
            <Text style={styles.miniLabel}>HRS</Text>
            <Text style={styles.miniValue}>{item.HoursWorked || '--'}</Text>
          </View>
        </View>

        <View style={styles.tapRow}>
          <Text style={styles.tapHint}>View full details</Text>
          <Text style={styles.tapArrow}>›</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <>
      <CustomHeader title={'Attendance Report'} />

      {apiResponse.length === 0 && !loading ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>No attendance records found</Text>
        </View>
      ) : (
        <FlatList
          data={apiResponse}
          keyExtractor={(_, index) => index.toString()}
          renderItem={renderCard}
          contentContainerStyle={{ paddingVertical: 14, paddingBottom: 24 }}
        />
      )}

      {/* Full details modal */}
      <Modal
        visible={!!selectedItem}
        transparent
        animationType="slide"
        onRequestClose={() => setSelectedItem(null)}
      >
        <Pressable style={styles.modalOverlay} onPress={() => setSelectedItem(null)}>
          <Pressable style={styles.modalCard} onPress={(e) => e.stopPropagation()}>
            {selectedItem && (
              <>
                <View style={styles.sheetHandle} />
                <View style={styles.modalHeader}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.modalName}>{selectedItem.Name}</Text>
                    <View
                      style={[
                        styles.statusBadge,
                        { backgroundColor: getStatusColor(selectedItem.Astatus).bg, marginTop: 8, alignSelf: 'flex-start' },
                      ]}
                    >
                      <View style={[styles.statusDot, { backgroundColor: getStatusColor(selectedItem.Astatus).dot }]} />
                      <Text style={[styles.statusText, { color: getStatusColor(selectedItem.Astatus).text }]}>
                        {selectedItem.Astatus}
                      </Text>
                    </View>
                  </View>
                  <TouchableOpacity onPress={() => setSelectedItem(null)} style={styles.closeBtn}>
                    <Text style={styles.closeBtnText}>✕</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.modalDivider} />

                {detailRows.map((row, idx) => (
                  <View key={idx} style={styles.detailRow}>
                    <Text style={styles.detailLabel}>{row.label}</Text>
                    <Text style={styles.detailValue}>{row.value || '--'}</Text>
                  </View>
                ))}

                <TouchableOpacity style={styles.doneBtn} onPress={() => setSelectedItem(null)}>
                  <Text style={styles.doneBtnText}>Close</Text>
                </TouchableOpacity>
              </>
            )}
          </Pressable>
        </Pressable>
      </Modal>
    </>
  )
}

export default MonthlyAttendanceReport

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 18,
    marginHorizontal: 14,
    marginBottom: 14,
    borderLeftWidth: 4,
    shadowColor: '#1F2937',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  nameText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    letterSpacing: 0.2,
  },
  subText: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 3,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  statusText: {
    fontSize: 11.5,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F2F4',
    marginVertical: 14,
  },
  cardBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  miniInfo: {
    alignItems: 'flex-start',
  },
  miniLabel: {
    fontSize: 10,
    color: '#B0B4BB',
    marginBottom: 3,
    letterSpacing: 0.5,
    fontWeight: '600',
  },
  miniValue: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#374151',
  },
  tapRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: 14,
  },
  tapHint: {
    fontSize: 12,
    color: '#3B82F6',
    fontWeight: '600',
  },
  tapArrow: {
    fontSize: 15,
    color: '#3B82F6',
    fontWeight: '700',
    marginLeft: 2,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 80,
  },
  emptyText: {
    color: '#9CA3AF',
    fontSize: 14,
  },
  // ---- Modal styles ----
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(17,24,39,0.5)',
    justifyContent: 'flex-end',
  },
  modalCard: {
    width: '100%',
    backgroundColor: 'white',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 22,
    paddingBottom: 28,
    maxHeight: '85%',
  },
  sheetHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#E5E7EB',
    alignSelf: 'center',
    marginBottom: 16,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  modalName: {
    fontSize: 19,
    fontWeight: '700',
    color: '#111827',
  },
  closeBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeBtnText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '600',
  },
  modalDivider: {
    height: 1,
    backgroundColor: '#F1F2F4',
    marginVertical: 16,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 9,
    borderBottomWidth: 1,
    borderBottomColor: '#F9FAFB',
  },
  detailLabel: {
    fontSize: 13,
    color: '#9CA3AF',
    fontWeight: '500',
  },
  detailValue: {
    fontSize: 13,
    color: '#111827',
    fontWeight: '700',
    maxWidth: '60%',
    textAlign: 'right',
  },
  doneBtn: {
    marginTop: 18,
    backgroundColor: '#111827',
    paddingVertical: 13,
    borderRadius: 14,
    alignItems: 'center',
  },
  doneBtnText: {
    color: 'white',
    fontWeight: '700',
    fontSize: 14.5,
  },
})