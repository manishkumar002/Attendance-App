import { Image, StyleSheet, Text, TouchableOpacity, View, ScrollView, StatusBar } from 'react-native'
import React, { useContext, useState } from 'react'
import AuthContext from '../Context/AuthContext';
import { RootStackParamList } from '../Components/Navigation';
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import {
  faUser,
  faSun,
  faMoon,
  faCloudSun,
  faRightToBracket,
  faRightFromBracket,
  faCalendarCheck,
  faUserSlash,
  faUmbrellaBeach,
  faBriefcase,
} from '@fortawesome/free-solid-svg-icons';
import { useFocusEffect } from '@react-navigation/native';
import { basicUrl, postAPI } from '../Context/CallApi';
import { Colors, BorderRadius, Shadow } from '../Theme/theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type homeScreenprop = NativeStackScreenProps<RootStackParamList, 'Login'>;

const PageScreen: React.FC<homeScreenprop> = ({ navigation }) => {
  const authContext = useContext(AuthContext);
  const insets = useSafeAreaInsets();
  const [apiResponse, setApiResponse] = useState({
    Status: "",
    Message: "",
    Data: [{
      Intime: "",
      Outtime: "",
      Astatus: "",
      PresentValue: "",
      AbsentValue: "",
      WorkingDays: 0,
      HLD: "",
      checkinnenabled: false
    }]
  });
  const [profile, setProfile] = useState<any>();

  useFocusEffect(
    React.useCallback(() => {
      CallAPI();
    }, [])
  );

  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth() + 1; // Months are zero-based, so we add 1
  const day = today.getDate();
  const formattedDate = `${year}-${month < 10 ? '0' : ''}${month}-${day < 10 ? '0' : ''}${day}`;
  const monthArray = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  const currentHour = today.getHours();
  const greeting =
    currentHour < 12 ? 'Good Morning' : currentHour < 17 ? 'Good Afternoon' : currentHour < 21 ? 'Good Evening' : 'Good Night';
  const greetingIcon = currentHour < 7 || currentHour >= 19 ? faMoon : currentHour < 17 ? faSun : faCloudSun;

  async function CallAPI() {
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      PayCode: authContext.userInfo.Data[0].LOGIN_ID,
      ReportDate: formattedDate
    };
    const data2 = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      UserID: authContext.userInfo.Data[0].LOGIN_ID
    }
    try {
      const response = await postAPI('GetUserHomeDetail', data);
      console.log("Response ", authContext.userInfo);
      setApiResponse(response); // Set the API response in the state
      const profileResponse = await postAPI('GetUserProfile', data2)
      setProfile(basicUrl + "dist/" + authContext.userInfo.Data[0].COMPANY_CODE + "/" + profileResponse.Data[0].PROFILE_IMAGE)
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  function generateRandomQueryParam() {
    return `?v=${Math.random()}`;
  }

  if (authContext.userInfo.Status == 200) {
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
            <View style={styles.avatarWrap}>
              {profile ? (
                <Image
                  source={{ uri: `${profile}${generateRandomQueryParam()}` }}
                  style={styles.avatar}
                />
              ) : (
                <FontAwesomeIcon icon={faUser} size={20} color={Colors.primary} />
              )}
            </View>
          </View>

          <Text style={styles.welcomeText}>
            <Text style={styles.welcoms}>Hello</Text>, {authContext.userInfo.Data[0].NAME}
          </Text>
          <View style={styles.dateRow}>
            <Text style={styles.dateText}>{formattedDate}</Text>
          </View>
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>

          {/* Punch summary card */}
          <View style={styles.summaryCard}>
            <View style={styles.summaryHeaderRow}>
              <Text style={styles.summaryTitle}>Today's Summary</Text>
              <Text style={styles.summaryDate}>Track your attendance</Text>
            </View>

            <View style={styles.grid}>
              <View style={styles.statCard}>
                <View style={styles.statIconWrap}>
                  <FontAwesomeIcon icon={faRightToBracket} size={17} color="#16A34A" />
                </View>
                <Text style={styles.statLabel}>Punch In ({apiResponse.Data[0].Intime || '--'})</Text>
              </View>
              <View style={styles.statCard}>
                <View style={[styles.statIconWrap, styles.statIconRed]}>
                  <FontAwesomeIcon icon={faRightFromBracket} size={17} color="#DC2626" />
                </View>
                <Text style={styles.statLabel}>Punch Out ({apiResponse.Data[0].Outtime || '--'})</Text>
              </View>
              <View style={styles.statCard}>
                <View style={[styles.statIconWrap, styles.statIconOrange]}>
                  <FontAwesomeIcon icon={faCalendarCheck} size={17} color="#EA580C" />
                </View>
                <Text style={styles.statLabel}>Status ({apiResponse.Data[0].Astatus || '--'})</Text>
              </View>
            </View>
          </View>

          {/* Mark attendance card */}
          <View style={styles.attCard}>
            <View style={styles.attHeader}>
              <Text style={styles.attTitle}>Mark Attendance</Text>
              <Text style={styles.attSub}>Using your GPS location</Text>
            </View>

            <View style={styles.buttonRow}>
              <TouchableOpacity
                onPress={() => navigation.navigate('GpsScreen')}
                disabled={!apiResponse.Data[0].checkinnenabled}
                style={[
                  styles.actionButton,
                  apiResponse.Data[0].checkinnenabled ? styles.checkInActive : styles.checkInInactive,
                ]}>
                <Image source={require('../Icons/MarkAttendance.png')} style={styles.actionIcon} />
                <Text style={styles.actionText}>Check In</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => navigation.navigate('GpsScreen')}
                disabled={apiResponse.Data[0].checkinnenabled}
                style={[
                  styles.actionButton,
                  !apiResponse.Data[0].checkinnenabled ? styles.checkOutActive : styles.checkOutInactive,
                ]}>
                <Image source={require('../Icons/MarkAttendance.png')} style={styles.actionIcon} />
                <Text style={styles.actionText}>Check Out</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Monthly summary card */}
          <View style={styles.summaryCard}>
            <View style={styles.summaryHeaderRow}>
              <Text style={styles.summaryTitle}>{monthArray[month - 1]} {year}</Text>
              <Text style={styles.summaryDate}>Monthly overview</Text>
            </View>

            <View style={styles.grid}>
              <View style={styles.statCard}>
                <View style={[styles.statIconWrap, styles.statIconGreen]}>
                  <FontAwesomeIcon icon={faCalendarCheck} size={17} color="#16A34A" />
                </View>
                <Text style={styles.statLabel}>Present ({apiResponse.Data[0].PresentValue})</Text>
              </View>
              <View style={styles.statCard}>
                <View style={[styles.statIconWrap, styles.statIconRed]}>
                  <FontAwesomeIcon icon={faUserSlash} size={17} color="#DC2626" />
                </View>
                <Text style={styles.statLabel}>Absent ({apiResponse.Data[0].AbsentValue})</Text>
              </View>
              <View style={styles.statCard}>
                <View style={[styles.statIconWrap, styles.statIconOrange]}>
                  <FontAwesomeIcon icon={faUmbrellaBeach} size={17} color="#EA580C" />
                </View>
                <Text style={styles.statLabel}>Leave-WO-Holiday ({apiResponse.Data[0].HLD})</Text>
              </View>
              <View style={styles.statCard}>
                <View style={styles.statIconWrap}>
                  <FontAwesomeIcon icon={faBriefcase} size={17} color={Colors.accent} />
                </View>
                <Text style={styles.statLabel}>Working Days ({apiResponse.Data[0].WorkingDays})</Text>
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

export default PageScreen

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 40,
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
    fontWeight: '600',
    fontSize: 13,
  },
  avatarWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.6)',
    overflow: 'hidden',
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  welcomeText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 8,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateText: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 13,
    fontWeight: '600',
  },
  summaryCard: {
    marginHorizontal: 20,
    marginTop: 20,
    padding: 18,
  },
  summaryHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FF8A00',
  },
  summaryDate: {
    fontSize: 11,
    fontStyle: 'italic',
    color: '#8A94A6',
  },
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
  statLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#334155',
    textAlign: 'center',
  },
  attCard: {
    backgroundColor: Colors.primary,
    marginHorizontal: 20,
    marginTop: 16,
    paddingVertical: 20,
    paddingHorizontal: 16,
    borderRadius: 20,
    ...Shadow.card,
  },
  attHeader: {
    alignItems: 'center',
    marginBottom: 16,
  },
  attTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.textOnPrimary,
  },
  attSub: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 4,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 8,
  },
  actionButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: BorderRadius.full,
    minWidth: 120,
  },
  actionIcon: {
    height: 36,
    width: 36,
    marginBottom: 6,
  },
  actionText: {
    color: Colors.textOnPrimary,
    fontWeight: '700',
    fontSize: 13,
  },
  checkInActive: {
    backgroundColor: '#FF8A00',
    ...Shadow.button,
  },
  checkInInactive: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    opacity: 0.6,
  },
  checkOutActive: {
    backgroundColor: Colors.error,
    ...Shadow.button,
  },
  checkOutInactive: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    opacity: 0.6,
  },
})