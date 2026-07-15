import { Image, StyleSheet, Text, TouchableOpacity, View, Dimensions } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ReportStackParamList } from '../Components/Navigation';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import CustomHeader from '../Components/ScreenHeader';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faChevronRight } from '@fortawesome/free-solid-svg-icons';
import { BorderRadius, Colors, Shadow } from '../Theme/theme';

type MonthlyReport = NativeStackScreenProps<ReportStackParamList, 'ReportOptions'>;

const { width, height } = Dimensions.get('window');

const reportCards = [
  {
    key: 'DailyReport',
    label: 'Daily Report',
    subLabel: 'Day-wise attendance summary',
    icon: require('../Android_icon/daily_punch.png'),
    tint: '#1259C3',
    bg: 'rgba(18,89,195,0.10)',
  },
  {
    key: 'MonthlyReport',
    label: 'Monthly Report',
    subLabel: 'Full month attendance overview',
    icon: require('../Android_icon/Monthaly_punch.png'),
    tint: '#7C3AED',
    bg: 'rgba(124,58,237,0.10)',
  },
  {
    key: 'GPSReport',
    label: 'GPS Report',
    subLabel: 'Location-based punch history',
    icon: require('../Android_icon/GPS_approval.png'),
    tint: '#16A34A',
    bg: 'rgba(22,163,74,0.10)',
  },
  {
    key: 'SalaryReport',
    label: 'Salary Report',
    subLabel: 'Payroll and salary breakdown',
    icon: require('../Android_icon/sallery_roports.png'),
    tint: '#EA580C',
    bg: 'rgba(234,88,12,0.10)',
  },
] as const;

const ReportOptionsScreen: React.FC<MonthlyReport> = ({ navigation }) => {
  return (
    <View style={styles.root}>
      <CustomHeader title="Reports" />

      <View style={styles.container}>
        <View style={styles.introBlock}>
          <Text style={styles.screenTitle}>Report Center</Text>
          <Text style={styles.screenSubtitle}>
            Access attendance, GPS, and payroll reports for your organization.
          </Text>
        </View>

        <View style={styles.list}>
          {reportCards.map(card => (
            <TouchableOpacity
              key={card.key}
              style={styles.card}
              activeOpacity={0.85}
              onPress={() => navigation.navigate(card.key)}>
              <View style={[styles.iconWrap, { backgroundColor: card.bg }]}>
                <Image
                  source={card.icon}
                  style={[styles.img, { tintColor: card.tint }]}
                />
              </View>
              <View style={styles.cardTextWrap}>
                <Text style={styles.txt}>{card.label}</Text>
                <Text style={styles.subTxt}>{card.subLabel}</Text>
              </View>
              <View style={styles.chevronWrap}>
                <FontAwesomeIcon icon={faChevronRight} size={14} color="#9AA3B2" />
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </View>
  );
};

export default ReportOptionsScreen;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },
  container: {
    flex: 1,
    backgroundColor: 'transparent',
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  introBlock: {
    marginBottom: 20,
    marginLeft: 4,
    marginRight: 4,
  },
  screenTitle: {
    fontFamily: 'Poppins-Bold',
    fontWeight: '800',
    fontSize: 20,
    color: '#FF8A00',
    marginBottom: 6,
  },
  screenSubtitle: {
    fontFamily: 'Poppins-Regular',
    fontSize: 12.5,
    lineHeight: 18,
    color: '#5B6478',
  },
  list: {
    flexDirection: 'column',
  },
  card: {
    width: '100%',
    minHeight: 84,
    borderRadius: BorderRadius?.lg ?? 18,
    marginBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    backgroundColor: '#fff',
    shadowColor: '#0B1F4B',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 5,
    borderWidth: 1,
    borderColor: 'rgba(18,89,195,0.06)',
  },
  iconWrap: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  img: {
    height: 26,
    width: 26,
  },
  cardTextWrap: {
    flex: 1,
  },
  txt: {
    color: '#0B1F4B',
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    fontWeight: '700',
    marginBottom: 3,
  },
  subTxt: {
    color: '#5B6478',
    fontFamily: 'Poppins-Regular',
    fontSize: 12.5,
  },
  chevronWrap: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#F4F6F9',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
});