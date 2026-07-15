import { Alert, FlatList, Modal, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useContext, useEffect, useState } from 'react';
import CustomHeader from '../../Components/ScreenHeader';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { DailyOptionReportList } from '../../Components/Navigation';
import { AuthContext, AuthContextType } from '../../Context/AuthContext'; // ✅ fixed: named import
import { postAPI } from '../../Context/CallApi';
import { BorderRadius, Colors, Shadow } from '../../Theme/theme';

type DailyReportProps = RouteProp<DailyOptionReportList, 'DailyAttendanceReport'>;
type DailyReportNavigationProps = NativeStackScreenProps<DailyOptionReportList, 'DailyAttendanceReport'>;

interface DailyAttendanceReport {
  route: DailyReportProps;
  navigation: DailyReportNavigationProps;
}

// ----- Helper: pick a color based on attendance status -----
const getStatusColor = (status: string = '') => {
  const s = status.toLowerCase();
  if (s.includes('present')) return { bg: '#E8F8F0', text: '#0F9D58', dot: '#22C55E' };
  if (s.includes('late')) return { bg: '#FFF4E0', text: '#C77700', dot: '#F59E0B' };
  if (s.includes('absent')) return { bg: '#FDECEC', text: '#D93025', dot: '#EF4444' };
  return { bg: Colors.inputBackground, text: Colors.textSecondary, dot: Colors.textSecondary };
};

const DailyAttendanceReport = ({ route, navigation }: DailyAttendanceReport) => {
  const authContext = useContext<AuthContextType>(AuthContext); // ✅ single, correctly typed context read
  const recevedDate = route.params.todayDate;

  const [apiResponse, setApiResponse] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState<any | null>(null);

  useEffect(() => {
    getReport();
  }, []);

  async function getReport() {
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      UserId: authContext.userInfo.Data[0].LOGIN_ID,
      fromDate: recevedDate,
    };
    try {
      setLoading(true);
      const response = await postAPI('SelectDailyReportUser', data);
      if (response.Status == 200) {
        setApiResponse(response.Data);
      } else if (response.Status == 300) {
        Alert.alert('Important!', response.Message);
      } else {
        Alert.alert('Important!', 'Contact To Adminstration');
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  }

  // Rows shown inside the full-detail modal
  const detailRows = selectedItem
    ? [
      { label: 'Pay Code', value: selectedItem.PayCode },
      { label: 'Card No.', value: selectedItem.CardNo },
      { label: 'Department', value: selectedItem.Department_Name },
      { label: 'Company', value: selectedItem.Company_Name },
      { label: 'Date', value: selectedItem.DateOffice },
      { label: 'In Time', value: selectedItem.In1 },
      { label: 'Out Time', value: selectedItem.Out2 },
      { label: 'Hours Worked', value: selectedItem.HoursWorked },
    ]
    : [];

  const renderCard = ({ item }: { item: any }) => {
    const statusStyle = getStatusColor(item.AStatus);
    return (
      <TouchableOpacity
        activeOpacity={0.85}
        style={[styles.card, { borderLeftColor: statusStyle.dot }]}
        onPress={() => setSelectedItem(item)}
      >
        <View style={styles.cardTopRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.nameText} numberOfLines={1}>
              {item.Name}
            </Text>
            <Text style={styles.subText}>Pay Code: {item.PayCode}</Text>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: statusStyle.bg }]}>
            <View style={[styles.statusDot, { backgroundColor: statusStyle.dot }]} />
            <Text style={[styles.statusText, { color: statusStyle.text }]}>{item.AStatus}</Text>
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
            <Text style={styles.miniValue}>{item.In1 || '--'}</Text>
          </View>
          <View style={styles.miniInfo}>
            <Text style={styles.miniLabel}>OUT</Text>
            <Text style={styles.miniValue}>{item.Out2 || '--'}</Text>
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
          keyExtractor={(item, index) => (item.CardNo ? `${item.CardNo}-${item.DateOffice}` : index.toString())}
          renderItem={renderCard}
          contentContainerStyle={{ paddingVertical: 14, paddingBottom: 24 }}
        />
      )}

      {/* Full details modal */}
      <Modal visible={!!selectedItem} transparent animationType="slide" onRequestClose={() => setSelectedItem(null)}>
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
                        { backgroundColor: getStatusColor(selectedItem.AStatus).bg, marginTop: 8, alignSelf: 'flex-start' },
                      ]}
                    >
                      <View style={[styles.statusDot, { backgroundColor: getStatusColor(selectedItem.AStatus).dot }]} />
                      <Text style={[styles.statusText, { color: getStatusColor(selectedItem.AStatus).text }]}>
                        {selectedItem.AStatus}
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
  );
};

export default DailyAttendanceReport;

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 18,
    marginHorizontal: 14,
    marginBottom: 14,
    borderLeftWidth: 4,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadow.card,
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  nameText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
    letterSpacing: 0.2,
  },
  subText: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 3,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: BorderRadius.full,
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
    backgroundColor: Colors.border,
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
    color: Colors.textSecondary,
    marginBottom: 3,
    letterSpacing: 0.5,
    fontWeight: '600',
  },
  miniValue: {
    fontSize: 13.5,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  tapRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: 14,
  },
  tapHint: {
    fontSize: 12,
    color: Colors.primary,
    fontWeight: '600',
  },
  tapArrow: {
    fontSize: 15,
    color: Colors.primary,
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
    color: Colors.textSecondary,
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
    backgroundColor: Colors.surface,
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
    backgroundColor: Colors.border,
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
    color: Colors.textPrimary,
  },
  closeBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.inputBackground,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeBtnText: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  modalDivider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: 16,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 9,

  },
  detailLabel: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  detailValue: {
    fontSize: 13,
    color: Colors.textPrimary,
    fontWeight: '700',
    maxWidth: '60%',
    textAlign: 'right',
  },
  doneBtn: {
    marginTop: 18,
    backgroundColor: 'black',
    paddingVertical: 13,
    borderRadius: 14,
    alignItems: 'center',
  },
  doneBtnText: {
    color: Colors.textOnPrimary,
    fontWeight: '700',
    fontSize: 14.5,
  },
});