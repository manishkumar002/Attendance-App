import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, Dimensions } from 'react-native';
import { AdminEntryOptionList } from '../AdminNavigation';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import CustomHeader from '../../Components/ScreenHeader';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faChevronRight } from '@fortawesome/free-solid-svg-icons';
import { BorderRadius, Colors, Shadow } from '../../Theme/theme';

type Entry = NativeStackScreenProps<AdminEntryOptionList, 'AdminEntryOptionScreen'>;

const { width, height } = Dimensions.get('window');

const AdminEntryOption: React.FC<Entry> = ({ navigation }) => {
  return (
    <View style={styles.root}>
      <CustomHeader title='Entry' />

      <View style={styles.container}>
        <View style={styles.introBlock}>
          <Text style={styles.screenTitle}>Entry Center</Text>
          <Text style={styles.screenSubtitle}>
            Create leave applications and log manual punches on behalf of your team.
          </Text>
        </View>

        <TouchableOpacity
          style={styles.optionCard}
          onPress={() => navigation.navigate('AdminLeaveApplication')}
          activeOpacity={0.85}>
          <View style={[styles.iconWrap, styles.iconWrapBlue]}>
            <Image
              source={require('../../Android_icon/leave_application.png')}
              style={[styles.optionImage, { tintColor: Colors.primary ?? '#1259C3' }]}
            />
          </View>
          <View style={styles.cardTextWrap}>
            <Text style={styles.cardTitle}>Leave Application</Text>
            <Text style={styles.cardSubTitle}>Create and manage leave requests</Text>
          </View>
          <View style={styles.chevronWrap}>
            <FontAwesomeIcon icon={faChevronRight} size={14} color="#9AA3B2" />
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.optionCard}
          onPress={() => navigation.navigate('AdminManualPunch')}
          activeOpacity={0.85}>
          <View style={[styles.iconWrap, styles.iconWrapGreen]}>
            <Image
              source={require('../../Android_icon/manual_punch.png')}
              style={[styles.optionImage, { tintColor: '#16A34A' }]}
            />
          </View>
          <View style={styles.cardTextWrap}>
            <Text style={styles.cardTitle}>Manual Punch</Text>
            <Text style={styles.cardSubTitle}>Add punch entries manually</Text>
          </View>
          <View style={styles.chevronWrap}>
            <FontAwesomeIcon icon={faChevronRight} size={14} color="#9AA3B2" />
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default AdminEntryOption;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },
  container: {
    flex: 1,
    padding: 16,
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
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: BorderRadius?.lg ?? 18,
    padding: 16,
    marginBottom: 14,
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
    marginRight: 14,
  },
  iconWrapBlue: {
    backgroundColor: 'rgba(18,89,195,0.10)',
  },
  iconWrapGreen: {
    backgroundColor: 'rgba(22,163,74,0.10)',
  },
  optionImage: {
    width: 26,
    height: 26,
  },
  cardTextWrap: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    fontWeight: '700',
    color: '#0B1F4B',
    marginBottom: 3,
  },
  cardSubTitle: {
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