import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  TextInput,
  StyleSheet,
  ScrollView,
  Alert,
  Pressable,
  Keyboard,
  LayoutAnimation,
  Platform,
  UIManager,
} from 'react-native';
import { ApprovalOptionList } from '../AdminNavigation';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import AuthContext, { AuthContextType } from '../../Context/AuthContext';
import CustomHeader from '../../Components/ScreenHeader';
import Spinner from 'react-native-loading-spinner-overlay';
import { postAPI } from '../../Context/CallApi';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import {
  faUser,
  faBuilding,
  faCity,
  faCalendarCheck,
  faUmbrellaBeach,
  faCodeBranch,
  faCommentDots,
  faCheck,
  faXmark,
  faInbox,
  faChevronDown,
} from '@fortawesome/free-solid-svg-icons';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

type Approval = NativeStackScreenProps<ApprovalOptionList, 'LeaveApproval'>;

// ---- Design tokens ------------------------------------------------
// Warmer, quieter neutrals than a flat blue admin-panel look, with a
// single ink-plum accent so the screen reads as one deliberate voice
// rather than a bag of default blues.
const colors = {
  bg: '#F1F2F8',
  surface: '#FFFFFF',
  border: '#E5E6F2',
  ink: '#1E1B4B',
  inkMuted: '#6B6885',
  inkFaint: '#9C99B8',
  plum: '#4338CA',
  plumSoft: '#EEF0FE',
  amber: '#C2410C',
  amberSoft: '#FFEDD5',
  emerald: '#15803D',
  emeraldSoft: '#DCFCE7',
  rose: '#BE123C',
  roseSoft: '#FCE7EC',
};

const LeaveApproval: React.FC<Approval> = ({ navigation }) => {
  const [selectedRecord, setSelectedRecord] = useState('');
  const [isRejectModalVisible, setRejectModalVisible] = useState(false);
  const [rejectRemark, setRejectRemark] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());
  const authContext = useContext(AuthContext);
  const { userInfo } = useContext<AuthContextType>(AuthContext);
  const [apiResponse, setApiResponse] = useState([]);

  useEffect(() => {
    getLeaveReport();
  }, []);

  async function getLeaveReport() {
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      User_Login_Id: authContext.userInfo.Data[0].LOGIN_ID,
      Id: 0
    };
    try {
      const response = await postAPI('Get_Admin_Pending_Leave', data);
      if (response.Status == 200) {
        setIsLoading(false)
        setApiResponse(response.Data);
      }
      else if (response.Status == 300) {
        setIsLoading(false);
        Alert.alert("Important!", response.Message)
      }
      else {
        setIsLoading(false);
        Alert.alert("Important!", 'Contact To Adminstration')
      }
    } catch (error) {
      setIsLoading(false)
      console.error('Error fetching data:', error);
    }
  }

  const handleApprove = (leaveId: string) => {
    provideApproval("Approved", leaveId, rejectRemark);
    getLeaveReport();
  };

  const handleReject = (recordId: any) => {
    setSelectedRecord(recordId);
    setRejectModalVisible(true);
  };

  async function provideApproval(approvedStatus: string, LeaveId: string, remark: string) {
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      FromeDate: '2023-01-01',
      ToDate: '2023-01-01',
      Approved_Status: approvedStatus,
      Remark: remark,
      User_Login_Id: authContext.userInfo.Data[0].USERNAME,
      Id: LeaveId,
      Approved_Date: '2023-01-01',
      LeaveType: 1,
      UPDATEDBY: authContext.userInfo.Data[0].LOGIN_ID
    };
    try {
      const response = await postAPI('UpDateLeaveApproved_APP ', data);
      if (response.Status == 200 && approvedStatus == "Approved") {
        getLeaveReport()
        Alert.alert("Success", "Leave Approved Successfully");
      }
      else if (response.Status == 300) {
        Alert.alert("Important!", response.Msg);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  }

  const confirmReject = async () => {
    Keyboard.dismiss();
    if (rejectRemark == '') {
      Alert.alert('Important!', "Remark Is Required");
      return;
    }
    provideApproval("Not Approved", selectedRecord, rejectRemark);
    setRejectRemark('');
    setRejectModalVisible(false);
    setSelectedRecord('');
    getLeaveReport();
  };

  const toggleExpanded = (id: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const DetailRow = ({ icon, label, value }: { icon: any; label: string; value: any }) => (
    <View style={styles.detailRow}>
      <FontAwesomeIcon icon={icon} size={12} color={colors.inkFaint} style={{ marginTop: 2 }} />
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue} numberOfLines={3}>{value ?? '-'}</Text>
    </View>
  );

  const generateCards = (data: any[]) => {
    if (!data || data.length === 0) {
      return (
        <View style={styles.emptyState}>
          <View style={styles.emptyIconWrap}>
            <FontAwesomeIcon icon={faInbox} size={26} color={colors.inkFaint} />
          </View>
          <Text style={styles.emptyTitle}>No pending requests</Text>
          <Text style={styles.emptySub}>All leave applications have been reviewed.</Text>
        </View>
      );
    }

    return (
      <>
        <View style={styles.summaryBar}>
          <Text style={styles.summaryCount}>{data.length}</Text>
          <Text style={styles.summaryLabel}>
            {data.length === 1 ? 'Request Pending Review' : 'Requests Pending Review'}
          </Text>
        </View>

        {data.map((item, index) => {
          const id = String(item.Id ?? index);
          const isExpanded = expandedIds.has(id);

          return (
            <View key={id} style={styles.cardContainer}>
              <View style={styles.statusStripe} />

              <View style={styles.cardInner}>
                <View style={styles.cardHeader}>
                  <View style={styles.avatarCircle}>
                    <FontAwesomeIcon icon={faUser} size={14} color={colors.plum} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.nameText} numberOfLines={1}>{item.NAME}</Text>
                    <Text style={styles.payCodeText}>Pay code {item["PAY CODE"]}</Text>
                  </View>
                  <View style={styles.pendingBadge}>
                    <Text style={styles.pendingBadgeText}>Pending</Text>
                  </View>
                </View>

                <View style={styles.dateStrip}>
                  <View style={styles.dateBlock}>
                    <Text style={styles.dateStripLabel}>From</Text>
                    <Text style={styles.dateStripValue}>{item["FROM DATE"] ?? '-'}</Text>
                  </View>
                  <View style={styles.dateStripDivider} />
                  <View style={styles.dateBlock}>
                    <Text style={styles.dateStripLabel}>To</Text>
                    <Text style={styles.dateStripValue}>{item["TO DATE"] ?? '-'}</Text>
                  </View>
                  <View style={styles.leaveTypeChip}>
                    <FontAwesomeIcon icon={faUmbrellaBeach} size={11} color={colors.plum} />
                    <Text style={styles.leaveTypeChipText}>{item.LEAVE}</Text>
                  </View>
                </View>

                {isExpanded && (
                  <View style={styles.detailsPanel}>
                    <DetailRow icon={faBuilding} label="Department" value={item.DEPARTMENT} />
                    <DetailRow icon={faCity} label="Company" value={item["COMPANY NAME"]} />
                    <DetailRow icon={faCodeBranch} label="Branch" value={item.BRANCH} />
                    <DetailRow icon={faCalendarCheck} label="Applied on" value={item["APPLICATION DATE"]} />
                    <DetailRow icon={faCommentDots} label="Reason" value={item["LEAVE REASON"]} />
                  </View>
                )}

                <TouchableOpacity onPress={() => toggleExpanded(id)} style={styles.detailsToggle} activeOpacity={0.7}>
                  <Text style={styles.detailsToggleText}>{isExpanded ? 'Hide details' : 'View details'}</Text>
                  <View style={[styles.chevronWrap, isExpanded && styles.chevronWrapOpen]}>
                    <FontAwesomeIcon icon={faChevronDown} size={11} color={colors.plum} />
                  </View>
                </TouchableOpacity>

                <View style={styles.actionRow}>
                  <TouchableOpacity
                    onPress={() => handleReject(item.Id)}
                    style={[styles.actionButton, styles.rejectButton]}
                    activeOpacity={0.85}>
                    <FontAwesomeIcon icon={faXmark} size={13} color={colors.rose} />
                    <Text style={[styles.actionButtonText, { color: colors.rose }]}>Reject</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => handleApprove(item.Id)}
                    style={[styles.actionButton, styles.approveButton]}
                    activeOpacity={0.85}>
                    <FontAwesomeIcon icon={faCheck} size={13} color="#fff" />
                    <Text style={styles.actionButtonText}>Approve</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          );
        })}
      </>
    );
  };

  return (
    <View style={styles.root}>
      <CustomHeader title='Leave Approval' />
      <Spinner visible={isLoading} color={colors.plum} overlayColor="rgba(30,27,75,0.35)" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {generateCards(apiResponse)}
      </ScrollView>

      <Modal
        animationType="slide"
        transparent={true}
        visible={isRejectModalVisible}
        onRequestClose={() => {
          setRejectModalVisible(!isRejectModalVisible);
        }}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <View style={styles.modalHandle} />
            <View style={styles.modalIconWrap}>
              <FontAwesomeIcon icon={faXmark} size={20} color={colors.rose} />
            </View>
            <Text style={styles.modalTitle}>Reject leave request</Text>
            <Text style={styles.textLabel}>Please provide a reason for rejection</Text>
            <TextInput
              style={styles.input}
              placeholder='Enter remark...'
              placeholderTextColor={colors.inkFaint}
              multiline
              onChangeText={text => setRejectRemark(text)}
            />
            <View style={styles.modalActionRow}>
              <Pressable
                style={[styles.modalButton, styles.modalCancelButton]}
                onPress={() => setRejectModalVisible(!isRejectModalVisible)}>
                <Text style={styles.modalCancelText}>Cancel</Text>
              </Pressable>
              <Pressable
                style={[styles.modalButton, styles.modalSaveButton]}
                onPress={() => confirmReject()}>
                <Text style={styles.modalSaveText}>Submit</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default LeaveApproval;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 36,
  },

  summaryBar: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
    marginBottom: 14,
    paddingHorizontal: 2,
  },
  summaryCount: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.ink,
  },
  summaryLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.inkMuted,
  },

  cardContainer: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    shadowColor: '#1E1B4B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  statusStripe: {
    width: 4,
    backgroundColor: colors.amber,
  },
  cardInner: {
    flex: 1,
    padding: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 10,
  },
  avatarCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.plumSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  nameText: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.ink,
  },
  payCodeText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.inkFaint,
    marginTop: 1,
  },
  pendingBadge: {
    backgroundColor: colors.amberSoft,
    borderRadius: 999,
    paddingHorizontal: 9,
    paddingVertical: 4,
  },
  pendingBadgeText: {
    color: colors.amber,
    fontSize: 10.5,
    fontWeight: '700',
  },
  chevronWrap: {
    width: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chevronWrapOpen: {
    transform: [{ rotate: '180deg' }],
  },

  dateStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bg,
    borderRadius: 12,
    padding: 10,
    gap: 8,
  },
  dateBlock: {
    flex: 1,
  },
  dateStripLabel: {
    fontSize: 9.5,
    fontWeight: '700',
    color: colors.inkFaint,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  dateStripValue: {
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.ink,
    marginTop: 1,
  },
  dateStripDivider: {
    width: 1,
    height: 22,
    backgroundColor: colors.border,
  },
  leaveTypeChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: colors.plumSoft,
    borderRadius: 999,
    paddingHorizontal: 9,
    paddingVertical: 5,
  },
  leaveTypeChipText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.plum,
  },

  detailsPanel: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    marginBottom: 9,
  },
  detailLabel: {
    fontSize: 12,
    color: colors.inkFaint,
    fontWeight: '600',
    width: 78,
  },
  detailValue: {
    flex: 1,
    fontSize: 13,
    color: colors.ink,
    fontWeight: '500',
    lineHeight: 18,
  },

  detailsToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    marginTop: 10,
    paddingVertical: 7,
    borderRadius: 10,
    backgroundColor: colors.plumSoft,
  },
  detailsToggleText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.plum,
  },

  actionRow: {
    flexDirection: 'row',
    marginTop: 10,
    gap: 8,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 11,
    paddingVertical: 10,
    gap: 7,
  },
  approveButton: {
    backgroundColor: '#1E40AF',
  },
  rejectButton: {
    backgroundColor: colors.roseSoft,
    borderWidth: 1,
    borderColor: 'rgba(190,18,60,0.18)',
  },
  actionButtonText: {
    color: 'white',
    fontWeight: '700',
    fontSize: 13.5,
  },

  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 90,
    paddingHorizontal: 32,
  },
  emptyIconWrap: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.ink,
  },
  emptySub: {
    fontSize: 13,
    color: colors.inkMuted,
    marginTop: 4,
    textAlign: 'center',
  },

  centeredView: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(30,27,75,0.45)',
  },
  modalView: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingTop: 12,
    alignItems: 'center',
  },
  modalHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.border,
    alignSelf: 'center',
    marginBottom: 16,
  },
  modalIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.roseSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: colors.ink,
    marginBottom: 4,
  },
  textLabel: {
    color: colors.inkMuted,
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 16,
  },
  input: {
    borderColor: colors.border,
    borderWidth: 1.5,
    padding: 14,
    width: '100%',
    borderRadius: 14,
    minHeight: 90,
    textAlignVertical: 'top',
    color: colors.ink,
    fontSize: 14,
    marginBottom: 18,
    backgroundColor: colors.bg,
  },
  modalActionRow: {
    flexDirection: 'row',
    width: '100%',
    gap: 10,
  },
  modalButton: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: 'center',
  },
  modalCancelButton: {
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  modalSaveButton: {
    backgroundColor: colors.rose,
  },
  modalCancelText: {
    color: colors.inkMuted,
    fontWeight: '700',
    fontSize: 14,
  },
  modalSaveText: {
    color: 'white',
    fontWeight: '700',
    fontSize: 14,
  },
})