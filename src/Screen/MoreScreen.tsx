import { ScrollView, StyleSheet, Text, View, TouchableOpacity, Modal, Alert, Pressable, useColorScheme } from 'react-native';
import React, { useContext, useState } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MoreStackParamList } from '../Components/Navigation';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomHeader from '../Components/ScreenHeader';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { AuthContext, AuthContextType } from '../Context/AuthContext'; // ✅ fixed: named import
import {
  faAngleRight,
  faArrowRightFromBracket,
  faFileLines,
  faHeadset,
  faKey,
  faShareFromSquare,
  faStar,
  faUser,
} from '@fortawesome/free-solid-svg-icons';
import { BorderRadius, Colors, Shadow } from '../Theme/theme';

type MoreStackScreen = NativeStackScreenProps<MoreStackParamList, 'MoreScreen'>;

const MoreScreen: React.FC<MoreStackScreen> = ({ navigation }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const authContext = useContext<AuthContextType>(AuthContext); // ✅ correctly typed context read

  const handleLogout = () => {
    authContext.logout();
    setModalVisible(false);
  };

  // Each row now has its own icon + accent color, same convention as the report list screens
  const menuItems = [
    { key: 'profile', icon: faUser, color: '#4C6EF5', label: 'User Profile', onPress: () => navigation.navigate('UserProfile') },
    { key: 'password', icon: faKey, color: '#6D5DD3', label: 'Change Password', onPress: () => navigation.navigate('ChangePassword') },
    { key: 'refer', icon: faShareFromSquare, color: '#2FB380', label: 'Refer to your friend', onPress: () => navigation.navigate('ReferApp') },
    { key: 'rate', icon: faStar, color: '#F2A93B', label: 'Rate us', onPress: () => { } },
    { key: 'support', icon: faHeadset, color: '#0EA5A5', label: 'Help/Support', onPress: () => navigation.navigate('HelpSupport') },
    { key: 'privacy', icon: faFileLines, color: '#D6558B', label: 'Privacy Policy', onPress: () => navigation.navigate('PrivacyPolicy') },
    { key: 'logout', icon: faArrowRightFromBracket, color: Colors.error, label: 'Logout', onPress: () => setModalVisible(true) },
  ];

  return (
    <SafeAreaView style={styles.safe} edges={['bottom', 'left', 'right']}>
      <CustomHeader title="More" />
      <ScrollView style={styles.scroll}>
        <View style={styles.container}>
          <Text style={styles.sectionLabel}>ACCOUNT</Text>
          {menuItems.slice(0, 2).map((item) => (
            <MenuRow key={item.key} {...item} />
          ))}

          <Text style={[styles.sectionLabel, styles.spacedLabel]}>ABOUT</Text>
          {menuItems.slice(2, 6).map((item) => (
            <MenuRow key={item.key} {...item} />
          ))}

          <Text style={[styles.sectionLabel, styles.spacedLabel]}>SESSION</Text>
          <MenuRow {...menuItems[6]} />

          <Modal
            animationType="slide"
            transparent={true}
            visible={modalVisible}
            onRequestClose={() => {
              Alert.alert('Modal has been closed.');
              setModalVisible(!modalVisible);
            }}
          >
            <View style={styles.centeredView}>
              <View style={styles.modalView}>
                <Text style={styles.modalTitle}>Log out</Text>
                <Text style={styles.modalText}>Are you sure you want to logout?</Text>
                <Pressable style={[styles.button, styles.buttonLogout]} onPress={() => handleLogout()}>
                  <Text style={styles.textStyle}>Yes Logout</Text>
                </Pressable>
                <Pressable style={[styles.button, styles.buttonClose]} onPress={() => setModalVisible(!modalVisible)}>
                  <Text style={styles.textStyle}>Cancel</Text>
                </Pressable>
              </View>
            </View>
          </Modal>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Reusable row: circular tinted icon badge + label + chevron — matches the report-list row design
interface MenuRowProps {
  icon: any;
  color: string;
  label: string;
  onPress: () => void;
}
const MenuRow: React.FC<MenuRowProps> = ({ icon, color, label, onPress }) => (
  <TouchableOpacity onPress={onPress} activeOpacity={0.85}>
    <View style={styles.row}>
      <View style={[styles.iconWrap, { backgroundColor: color + '1A' }]}>
        <FontAwesomeIcon icon={icon} size={19} color={color} />
      </View>
      <Text style={styles.rowText}>{label}</Text>
      <FontAwesomeIcon icon={faAngleRight} size={16} color={Colors.textSecondary} />
    </View>
  </TouchableOpacity>
);

export default MoreScreen;

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scroll: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 24,
  },
  sectionLabel: {
    color: Colors.textSecondary,
    fontWeight: '700',
    fontSize: 12,
    letterSpacing: 0.8,
    marginBottom: 8,
  },
  spacedLabel: {
    marginTop: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: BorderRadius.lg,
    marginBottom: 10,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadow.card,
  },
  iconWrap: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  rowText: {
    flex: 1,
    textAlign: 'left',
    fontSize: 15,
    color: Colors.textPrimary,
    fontWeight: '700',
  },
  centeredView: {
    flex: 1,
    justifyContent: 'flex-end',
    marginTop: 22,
  },
  modalView: {
    backgroundColor: Colors.surface,
    borderRadius: 20,
    padding: 35,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  button: {
    borderRadius: BorderRadius.full,
    padding: 15,
    elevation: 2,
    marginVertical: 5,
  },
  buttonLogout: {
    backgroundColor: Colors.error,
  },
  buttonClose: {
    backgroundColor: Colors.primary,
  },
  textStyle: {
    color: Colors.textOnPrimary,
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 20,
  },
  modalTitle: {
    marginBottom: 8,
    textAlign: 'center',
    color: Colors.textPrimary,
    fontWeight: 'bold',
    fontSize: 17,
  },
  modalText: {
    marginBottom: 15,
    textAlign: 'center',
    color: Colors.textSecondary,
  },
});