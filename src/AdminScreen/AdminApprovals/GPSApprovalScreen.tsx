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
  Image,
  LayoutAnimation,
  Platform,
  UIManager,
} from 'react-native';
import { ApprovalOptionList } from '../AdminNavigation';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import AuthContext, { AuthContextType } from '../../Context/AuthContext';
import CustomHeader from '../../Components/ScreenHeader';
import Spinner from 'react-native-loading-spinner-overlay';
import { basicUrl, postAPI } from '../../Context/CallApi';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import {
  faUser,
  faLocationDot,
  faRightToBracket,
  faRightFromBracket,
  faCheck,
  faInbox,
  faImage,
  faClock,
  faChevronDown,
} from '@fortawesome/free-solid-svg-icons';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

type Approval = NativeStackScreenProps<ApprovalOptionList, 'GPSApproval'>;

// Same token system as the Leave Approval screen (matches the app's
// blue + orange Approval Center identity) so both screens read as
// one product.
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
  const [isModalVisible, setModalVisible] = useState(false);
  const [remark, setRemark] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());
  const authContext = useContext(AuthContext);
  const { userInfo } = useContext<AuthContextType>(AuthContext);
  const [apiResponse, setApiResponse] = useState([]);

  useEffect(() => {
    getGPSReport()
  }, []);

  async function getGPSReport() {
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      UserID: authContext.userInfo.Data[0].LOGIN_ID,
    };
    try {
      const response = await postAPI('Get_Admin_GPS_Punch', data);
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

  const handleApprove = (rowId: string) => {
    provideApproval(rowId, '');
  };

  async function provideApproval(rowId: string, remark: string) {
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      IsApproved: true,
      REMARK: remark,
      ROWID: rowId,
    };
    try {
      const response = await postAPI('UpDate_Admin_GPS_Punch', data);
      if (response.Status == 200) {
        Alert.alert('Suceess', "GPS Punch Approved");
        getGPSReport();
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  }

  const confirmApproved = async () => {
    provideApproval(selectedRecord, remark);
    setRemark('');
    setModalVisible(false);
    setSelectedRecord('');
    getGPSReport();
  };

  function generateRandomQueryParam() {
    return `?v=${Math.random()}`;
  }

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
          <Text style={styles.emptyTitle}>No pending GPS punches</Text>
          <Text style={styles.emptySub}>All GPS punches have been reviewed.</Text>
        </View>
      );
    }

    return (
      <>
        <View style={styles.summaryBar}>
          <Text style={styles.summaryCount}>{data.length}</Text>
          <Text style={styles.summaryLabel}>
            {data.length === 1 ? 'punch pending review' : 'punches pending review'}
          </Text>
        </View>

        {data.map((item, index) => {
          const id = String(item['GPS ID'] ?? index);
          const isExpanded = expandedIds.has(id);
          const isPunchIn = item['PUNCH TYPE'] === 'Punch In';
          const tint = isPunchIn ? colors.emerald : colors.rose;
          const tintSoft = isPunchIn ? colors.emeraldSoft : colors.roseSoft;

          return (
            <View key={id} style={styles.cardContainer}>
              <View style={styles.statusStripe} />

              <View style={styles.cardInner}>
                <View style={styles.cardHeader}>
                  <View style={styles.avatarCircle}>
                    <FontAwesomeIcon icon={faUser} size={14} color={colors.plum} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.nameText} numberOfLines={1}>{item.EMPLOYEE}</Text>
                    <View style={styles.dateRow}>
                      <FontAwesomeIcon icon={faClock} size={10} color={colors.inkFaint} />
                      <Text style={styles.dateText}>{item['DATE OFFICE']}</Text>
                    </View>
                  </View>
                  <View style={[styles.punchBadge, { backgroundColor: tintSoft }]}>
                    <FontAwesomeIcon
                      icon={isPunchIn ? faRightToBracket : faRightFromBracket}
                      size={11}
                      color={tint}
                    />
                    <Text style={[styles.punchBadgeText, { color: tint }]}>{item['PUNCH TYPE']}</Text>
                  </View>
                </View>

                <View style={styles.imageWrap}>
                  {item.IMAGE ? (
                    <Image
                      source={{
                        uri: `${basicUrl}UserGPSPunchImages/${authContext.userInfo.Data[0].COMPANY_CODE}/${item.IMAGE}${generateRandomQueryParam()}`,
                      }}
                      style={styles.punchImage}
                    />
                  ) : (
                    <View style={styles.imagePlaceholder}>
                      <FontAwesomeIcon icon={faImage} size={18} color={colors.inkFaint} />
                      <Text style={styles.imagePlaceholderText}>No photo captured</Text>
                    </View>
                  )}
                </View>

                {isExpanded && (
                  <View style={styles.detailsPanel}>
                    <DetailRow icon={faLocationDot} label="Location" value={item['LOCATION DETAIL']} />
                  </View>
                )}

                <TouchableOpacity onPress={() => toggleExpanded(id)} style={styles.detailsToggle} activeOpacity={0.7}>
                  <Text style={styles.detailsToggleText}>{isExpanded ? 'Hide details' : 'View details'}</Text>
                  <View style={[styles.chevronWrap, isExpanded && styles.chevronWrapOpen]}>
                    <FontAwesomeIcon icon={faChevronDown} size={11} color={colors.plum} />
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => handleApprove(item['GPS ID'])}
                  style={styles.approveButton}
                  activeOpacity={0.85}>
                  <FontAwesomeIcon icon={faCheck} size={13} color="#fff" />
                  <Text style={styles.approveButtonText}>Approve punch</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        })}
      </>
    );
  };

  return (
    <View style={styles.root}>
      <CustomHeader title="GPS Approval" />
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
        visible={isModalVisible}
        onRequestClose={() => {
          setModalVisible(!isModalVisible);
        }}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalTitle}>Add a remark</Text>
            <Text style={styles.textLabel}>This note is saved alongside the approval.</Text>
            <TextInput
              style={styles.input}
              placeholder="Type your remark here..."
              placeholderTextColor={colors.inkFaint}
              multiline
              onChangeText={text => setRemark(text)}
            />
            <View style={styles.modalActionRow}>
              <Pressable
                style={[styles.modalButton, styles.modalCancelButton]}
                onPress={() => setModalVisible(!isModalVisible)}>
                <Text style={styles.modalCancelText}>Cancel</Text>
              </Pressable>
              <Pressable
                style={[styles.modalButton, styles.modalSaveButton]}
                onPress={() => confirmApproved()}>
                <Text style={styles.modalSaveText}>Save & approve</Text>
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
    fontSize: 13,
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
    marginBottom: 10,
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
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 2,
  },
  dateText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: colors.inkFaint,
  },
  punchBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderRadius: 999,
    paddingHorizontal: 9,
    paddingVertical: 5,
  },
  punchBadgeText: {
    fontSize: 10.5,
    fontWeight: '700',
  },

  imageWrap: {
    marginBottom: 10,
  },
  punchImage: {
    width: '100%',
    height: 130,
    borderRadius: 12,
    backgroundColor: colors.plumSoft,
  },
  imagePlaceholder: {
    width: '100%',
    height: 130,
    borderRadius: 12,
    backgroundColor: colors.plumSoft,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  imagePlaceholderText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: colors.inkFaint,
  },

  detailsPanel: {
    paddingTop: 3,
    paddingBottom: 8,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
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
    marginBottom: 8,
    paddingVertical: 7,
    borderRadius: 10,
    backgroundColor: colors.plumSoft,
  },
  detailsToggleText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.plum,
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

  approveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.emerald,
    borderRadius: 11,
    paddingVertical: 11,
    gap: 7,
  },
  approveButtonText: {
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
    alignItems: 'stretch',
  },
  modalHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.border,
    alignSelf: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: colors.ink,
  },
  textLabel: {
    fontSize: 13,
    color: colors.inkMuted,
    marginTop: 4,
    marginBottom: 16,
  },
  input: {
    borderColor: colors.border,
    borderWidth: 1.5,
    padding: 14,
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
    backgroundColor: colors.emerald,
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
});