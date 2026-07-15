import { Image, StyleSheet, Text, View, Dimensions, ScrollView, StatusBar, TouchableOpacity } from 'react-native'
import React, { useContext, useEffect, useLayoutEffect, useState } from 'react'
import AuthContext from '../Context/AuthContext';
import { useFocusEffect } from '@react-navigation/native';
import { post } from '../API/CallApi';
import { RootStackParamList } from '../Components/Navigation';
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faUser, faBell, faRightFromBracket, faMoon, faSun, faCloudSun, faBuilding, faCodeBranch, faSitemap, faClock, faUserSlash, faPlus, faGauge, faChartSimple, faCircleQuestion } from '@fortawesome/free-solid-svg-icons';
import { postAPI, basicUrl } from '../Context/CallApi';
import messaging from '@react-native-firebase/messaging';
import PushNotification from 'react-native-push-notification';
import BackgroundTimer from 'react-native-background-timer'
import { PERMISSIONS, request } from 'react-native-permissions';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BorderRadius, Colors, Shadow } from '../Theme/theme';
type dashboardScreenprop = NativeStackScreenProps<RootStackParamList, 'Login'>;
const { width, height } = Dimensions.get('window');
const AdminDashboard: React.FC<dashboardScreenprop> = ({ navigation }) => {
  const authContext = useContext(AuthContext);
  const insets = useSafeAreaInsets();

  useLayoutEffect(() => {
    navigation.setOptions({ headerShown: false });
  }, [navigation]);

  const [apiResponse, setApiResponse] = useState({
    Status: 0,
    Message: "",
    Data: [
      {
        EmployeeCount: 0,
        BranchCount: 0,
        CategoryCount: 0,
        DepartmentCount: 0,
        ShiftCount: 0,
        EmployeeOnLeave: 0,
        MachineCount: 0,
        CompanyCount: 0,
        PresentEmployee: 0,
        PERCENTAGE_PRESENT: 0.00,
        AbsentEmployee: 0,
        PERCENTAGE_ABSENT: 0.00
      }
    ]
  });
  const [profile, setProfile] = useState<any>();
  useFocusEffect(
    React.useCallback(() => {
      CallAPI();
      InitialValue();
    }, [])
  );
  useEffect(() => {
    requestUserPermission();
    getToken();
    PushNotification.createChannel(
      {
        channelId: "default-channel-id",
        channelName: "Default Channel",
        channelDescription: "A default channel",
        playSound: true,
        soundName: "default",
        importance: 4,
        vibrate: true,
      },
      (created) => console.log(`createChannel returned '${created}'`)
    );
    const unsubscribe = messaging().onMessage(async remoteMessage => {
      if (remoteMessage && remoteMessage.notification) {
        const { body, title } = remoteMessage.notification;
        PushNotification.localNotification({
          channelId: "default-channel-id",
          message: remoteMessage.notification.body || 'No message body',
          title: remoteMessage.notification.title || 'No title',
        });
      }
    });
    return unsubscribe;
  }, []);
  const intervalId = BackgroundTimer.setInterval(() => {
    fetchNewNotification();
  }, 20000);
  async function requestUserPermission() {
    const notificationPermission = await request(PERMISSIONS.ANDROID.POST_NOTIFICATIONS);
    const authStatus = await messaging().requestPermission();
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    if (enabled) {
      console.log('Authorization status:', authStatus);
    }
  }
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth() + 1;
  const day = today.getDate();
  const formattedDate = `${year}-${month < 10 ? '0' : ''}${month}-${day < 10 ? '0' : ''}${day}`;
  const currentHour = today.getHours();
  const greeting =
    currentHour < 12 ? 'Good Morning' : currentHour < 17 ? 'Good Afternoon' : currentHour < 21 ? 'Good Evening' : 'Good Night';
  const greetingIcon = currentHour < 7 || currentHour >= 19 ? faMoon : currentHour < 17 ? faSun : faCloudSun;
  async function CallAPI() {
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      UserId: authContext.userInfo.Data[0].LOGIN_ID
    };
    try {
      console.log(data);
      const response = await postAPI('GetAdminHomeDetail', data);
      setApiResponse(response);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };
  function generateRandomQueryParam() {
    return `?v=${Math.random()}`;
  }
  async function InitialValue() {
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      UserID: authContext.userInfo.Data[0].LOGIN_ID
    };
    try {
      const response = await postAPI('GetAdminProfile', data);
      if (response.Status == 200) {
        setProfile(basicUrl + "/Admin/" + authContext.userInfo.Data[0].COMPANY_CODE + "/" + response.Data[0].PHOTO)
      }
    }
    catch (error) {
      console.error('Error fetching data:', error);
    }
  }
  const getToken = async () => {
    const token = await messaging().getToken();
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      UserID: authContext.userInfo.Data[0].LOGIN_ID,
      tokens: token
    };
    try {
      const response = await postAPI('UpdateFCMTokens', data);
      if (response.Status == 200) {
        console.log('FCM:', token);
      }
    }
    catch (error) {
      console.error('Error fetching data:', error);
    }
  };
  async function fetchNewNotification() {
    const token = await messaging().getToken();
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      UserID: authContext.userInfo.Data[0].LOGIN_ID,
      tokens: ''
    };
    try {
      const response = await postAPI('PushNotificationAsync', data);
      if (response.Status == 200) {
        //console.log('FCM:', token);
      }
    }
    catch (error) {
      console.error('Error fetching data:', error);
    }
  }
  if (authContext.userInfo.Status == 200) {
    const presentPct = Math.round(apiResponse.Data[0].PERCENTAGE_PRESENT ?? 0);
    return (
      <View style={styles.root}>
        <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

        {/* Curved blue header */}
        <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
          <View pointerEvents="none" style={styles.bubbleWrap}>
            <View style={[styles.bubble, styles.bubbleOne]} />
            <View style={[styles.bubble, styles.bubbleTwo]} />
            <View style={[styles.bubble, styles.bubbleThree]} />
            <View style={[styles.bubble, styles.bubbleFour]} />
          </View>

          <View style={styles.headerTopRow}>
            <View style={styles.greetingPill}>
              <FontAwesomeIcon icon={greetingIcon} size={13} color="#FFFFFF" />
              <Text style={styles.greetingPillText}>{greeting}</Text>
            </View>
            <View style={styles.headerIconsRow}>
              <TouchableOpacity style={styles.headerIconBtn}>
                <FontAwesomeIcon icon={faBell} size={16} color="#FFFFFF" />
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.headerIconBtn, styles.logoutBtn]}
                onPress={() => navigation.navigate('Login')}>
                <FontAwesomeIcon icon={faRightFromBracket} size={16} color="#FF6B57" />
              </TouchableOpacity>
            </View>
          </View>

          <Text style={styles.welcomeText}>
            <Text style={styles.welcoms}>Welcome</Text>, {authContext.userInfo.Data[0].NAME}
          </Text>
          <View style={styles.locationRow}>
            <FontAwesomeIcon icon={faBuilding} size={12} color="rgba(255,255,255,0.85)" />
            <Text style={styles.locationText}>
              Company Code: {authContext.userInfo.Data[0].COMPANY_CODE}
            </Text>
          </View>
        </View>

        {/* Quick summary card */}
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          <View style={styles.summaryCard}>
            <View style={styles.summaryHeaderRow}>
              <Text style={styles.summaryTitle}>Quick Summary</Text>
              <Text style={styles.summaryDate}>Last Active: {formattedDate}</Text>
            </View>

            <View style={styles.grid}>
              <View style={styles.statCard}>
                <View style={styles.statIconWrap}>
                  <FontAwesomeIcon icon={faUser} size={17} color={Colors.accent} />
                </View>
                <Text style={styles.statLabel}>Employees ({apiResponse.Data[0].EmployeeCount})</Text>
              </View>
              <View style={styles.statCard}>
                <View style={[styles.statIconWrap, styles.statIconGreen]}>
                  <FontAwesomeIcon icon={faUser} size={17} color="#16A34A" />
                </View>
                <Text style={styles.statLabel}>Present ({apiResponse.Data[0].PresentEmployee})</Text>
              </View>
              <View style={styles.statCard}>
                <View style={[styles.statIconWrap, styles.statIconRed]}>
                  <FontAwesomeIcon icon={faUserSlash} size={17} color="#DC2626" />
                </View>
                <Text style={styles.statLabel}>Absent ({apiResponse.Data[0].AbsentEmployee})</Text>
              </View>

              <View style={styles.statCard}>
                <View style={styles.statIconWrap}>
                  <Image
                    source={require('../Android_icon/online_offline_machine.png')}
                    style={styles.statImgIcon}
                  />
                </View>
                <Text style={styles.statLabel}>Machines ({apiResponse.Data[0].MachineCount})</Text>
              </View>
              <View style={styles.statCard}>
                <View style={styles.statIconWrap}>
                  <Image
                    source={require('../Android_icon/total_compnies.png')}
                    style={styles.statImgIcon}
                  />
                </View>
                <Text style={styles.statLabel}>Companies ({apiResponse.Data[0].CompanyCount})</Text>
              </View>
              <View style={styles.statCard}>
                <View style={styles.statIconWrap}>
                  <Image
                    source={require('../Android_icon/total_branch.png')}
                    style={styles.statImgIcon}
                  />
                </View>
                <Text style={styles.statLabel}>Branches ({apiResponse.Data[0].BranchCount})</Text>
              </View>

              <View style={styles.statCard}>
                <View style={styles.statIconWrap}>
                  <Image
                    source={require('../Android_icon/total_department.png')}
                    style={styles.statImgIcon}
                  />
                </View>
                <Text style={styles.statLabel}>Departments ({apiResponse.Data[0].DepartmentCount})</Text>
              </View>
              <View style={styles.statCard}>
                <View style={styles.statIconWrap}>
                  <Image
                    source={require('../Android_icon/total_shift.png')}
                    style={styles.statImgIcon}
                  />
                </View>
                <Text style={styles.statLabel}>Shifts ({apiResponse.Data[0].ShiftCount})</Text>
              </View>
              <View style={styles.statCard}>
                <View style={[styles.statIconWrap, styles.statIconOrange]}>
                  <FontAwesomeIcon icon={faClock} size={17} color="#EA580C" />
                </View>
                <Text style={styles.statLabel}>On Leave ({apiResponse.Data[0].EmployeeOnLeave})</Text>
              </View>
            </View>
          </View>
        </ScrollView>
      </View>
    )
  }
  else {
    navigation.navigate('Login');
  }

}

export default AdminDashboard

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 140,
  },
  header: {
    backgroundColor: Colors.primary ?? '#1259C3',
    paddingHorizontal: 20,
    paddingBottom: 36,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    overflow: 'hidden',
    position: 'relative',
  },
  welcoms: {
    color: '#FF8A00'
  },
  bubbleWrap: {
    ...StyleSheet.absoluteFillObject,
  },
  bubble: {
    position: 'absolute',
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.05)'
  },
  bubbleOne: {
    width: 140,
    height: 140,
    top: -60,
    right: -40,
    backgroundColor: 'rgba(255,255,255,0.05)'
  },
  bubbleTwo: {
    width: 80,
    height: 80,
    top: 30,
    right: 60,
    backgroundColor: 'rgba(255,255,255,0.05)'
  },
  bubbleThree: {
    width: 60,
    height: 60,
    bottom: -20,
    left: -20,
    backgroundColor: 'rgba(255,255,255,0.10)',
  },
  bubbleFour: {
    width: 26,
    height: 26,
    bottom: 40,
    left: 90,
    backgroundColor: 'rgba(255,255,255,0.16)',
  },
  headerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  greetingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.18)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: BorderRadius?.full ?? 999,
    gap: 8,
  },
  greetingPillText: {
    color: '#FFFFFF',
    fontFamily: 'Poppins-SemiBold',
    fontWeight: '600',
    fontSize: 13,
  },
  headerIconsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  headerIconBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutBtn: {
    backgroundColor: 'rgba(255,107,87,0.18)',
  },
  welcomeText: {
    color: '#FFFFFF',
    fontSize: 26,
    fontFamily: 'Poppins-Bold',
    fontWeight: '800',
    marginBottom: 8,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  locationText: {
    color: 'rgba(255,255,255,0.88)',
    fontFamily: 'Poppins-Regular',
    fontSize: 13,
    fontWeight: '500',
  },
  summaryCard: {
    padding: 20,
  },
  summaryHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  summaryTitle: {
    fontSize: 20,
    fontFamily: 'Poppins-Bold',
    fontWeight: '900',
    color: '#FF8A00',
  },
  summaryDate: {
    fontSize: 11,
    fontFamily: 'Poppins-Regular',
    fontStyle: 'italic',
    color: '#121313',
  },

  // ---- Matched to DeviceManagement.tsx "actionCard" style (small, compact) ----
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#EEF1F6',
    paddingVertical: 16,
    paddingHorizontal: 10,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#1E293B',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  statIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(18,89,195,0.10)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  statIconGreen: {
    backgroundColor: 'rgba(22,163,74,0.10)',
  },
  statIconRed: {
    backgroundColor: 'rgba(220,38,38,0.10)',
  },
  statIconOrange: {
    backgroundColor: 'rgba(234,88,12,0.10)',
  },
  statImgIcon: {
    width: 18,
    height: 18,
    tintColor: Colors.primary ?? '#1259C3',
  },
  statLabel: {
    fontSize: 13,
    fontFamily: 'Poppins-SemiBold',
    fontWeight: '700',
    color: '#334155',
    textAlign: 'center',

  },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F6F9',
    borderRadius: BorderRadius?.lg ?? 14,
    paddingVertical: 14,
    paddingHorizontal: 14,
    marginTop: 4,
    gap: 10,
  },
  linkIconWrap: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  linkText: {
    fontSize: 14,
    fontFamily: 'Poppins-SemiBold',
    fontWeight: '600',
    color: Colors.primary ?? '#1259C3',
  },
})