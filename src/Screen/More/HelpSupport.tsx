import { Image, StyleSheet, Text, TouchableOpacity, View, Linking, ScrollView } from 'react-native'
import React, { useContext, useEffect, useState } from 'react'
import CustomHeader from '../../Components/ScreenHeader'
import AuthContext, { AuthContextType } from '../../Context/AuthContext';
import { postAPI } from '../../Context/CallApi';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faUser, faLocationDot, faPhone, faEnvelope, faHeadset } from '@fortawesome/free-solid-svg-icons';

const ACCENT = '#2563EB';

// Fallback / static support details shown if the API doesn't return data
const STATIC_SUPPORT = {
  name: 'Aanchal',
  address: 'Lucknow',
  phoneNo: '7705818959',
  email: 'aanchal@gmail.com',
};

const HelpSupport = () => {
  useEffect(() => {
    InitialValue();
  }, []);
  const authContext = useContext(AuthContext);
  const [name, setName] = useState('');
  const [phoneNo, setPhoneNo] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');

  async function InitialValue() {
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE
    };
    try {
      const response = await postAPI('GetCompanyDetail', data);
      if (response.Status == 200) {
        setPhoneNo(response.Data[0].PHONENO);
        setEmail(response.Data[0].EMAIL);
        setName(response.Data[0].NAME);
        setAddress(response.Data[0].ADDRESS)
      }
    }
    catch (error) {
      console.error('Error fetching data:', error);
    }
  }

  // Use dynamic value if present, otherwise fall back to the static demo data
  const displayName = name || STATIC_SUPPORT.name;
  const displayAddress = address || STATIC_SUPPORT.address;
  const displayPhone = phoneNo || STATIC_SUPPORT.phoneNo;
  const displayEmail = email || STATIC_SUPPORT.email;

  const contactRows = [
    { icon: faUser, label: 'Name', value: displayName },
    { icon: faLocationDot, label: 'Address', value: displayAddress },
    { icon: faPhone, label: 'Phone', value: displayPhone, onPress: () => Linking.openURL(`tel:${displayPhone}`) },
    { icon: faEnvelope, label: 'Email', value: displayEmail, onPress: () => Linking.openURL(`mailto:${displayEmail}`) },
  ];

  return (
    <View style={styles.root}>
      <CustomHeader title='Help & Support' />
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>

        <View style={styles.heroIconWrap}>
          <FontAwesomeIcon icon={faHeadset} size={44} color={ACCENT} />
        </View>

        <Text style={styles.heading}>Get Support</Text>
        <Text style={styles.subText}>
          For any support request regarding your technical needs, feel free to reach us using the details below.
        </Text>

        <View style={styles.card}>
          {contactRows.map((row, index) => (
            <TouchableOpacity
              key={row.label}
              onPress={row.onPress}
              disabled={!row.onPress}
              activeOpacity={row.onPress ? 0.7 : 1}
              style={[styles.contactRow, index === contactRows.length - 1 && styles.contactRowLast]}>
              <View style={styles.contactIconWrap}>
                <FontAwesomeIcon icon={row.icon} size={14} color={ACCENT} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.contactLabel}>{row.label}</Text>
                <Text style={styles.contactValue}>{row.value}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.actionRow}>
          <TouchableOpacity
            style={[styles.actionButton, styles.callButton]}
            onPress={() => Linking.openURL(`tel:${displayPhone}`)}
            activeOpacity={0.85}>
            <FontAwesomeIcon icon={faPhone} size={14} color="#fff" />
            <Text style={styles.actionButtonText}>Call Now</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionButton, styles.mailButton]}
            onPress={() => Linking.openURL(`mailto:${displayEmail}`)}
            activeOpacity={0.85}>
            <FontAwesomeIcon icon={faEnvelope} size={14} color="#fff" />
            <Text style={styles.actionButtonText}>Email Us</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </View>
  )
}

export default HelpSupport

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },
  container: {
    flexGrow: 1,
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 40,
  },
  heroIconWrap: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#EAF1FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  heading: {
    color: '#1E293B',
    fontSize: 20,
    fontWeight: '800',
    textAlign: 'center',
  },
  subText: {
    fontSize: 14,
    textAlign: 'center',
    color: '#64748B',
    marginTop: 8,
    marginBottom: 26,
    lineHeight: 21,
  },
  card: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#EEF1F6',
    shadowColor: '#1E293B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
    marginBottom: 22,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  contactRowLast: {
    borderBottomWidth: 0,
  },
  contactIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#EAF1FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  contactLabel: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '600',
  },
  contactValue: {
    fontSize: 15,
    color: '#1E293B',
    fontWeight: '700',
    marginTop: 2,
  },
  actionRow: {
    flexDirection: 'row',
    width: '100%',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    paddingVertical: 13,
    gap: 8,
  },
  callButton: {
    backgroundColor: '#16A34A',
  },
  mailButton: {
    backgroundColor: ACCENT,
  },
  actionButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
})