import { ScrollView, StyleSheet, Text, View, TouchableOpacity, Image, Modal, Alert, Pressable, Dimensions } from 'react-native'
import React, { useContext, useState } from 'react'
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { AdminMoreStackParamList } from '../AdminNavigation'
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomHeader from '../../Components/ScreenHeader';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import AuthContext from '../../Context/AuthContext';
import { faAngleRight, faAtom } from '@fortawesome/free-solid-svg-icons';
import { BorderRadius, Colors, Shadow } from '../../Theme/theme';

type MoreStackScreen = NativeStackScreenProps<AdminMoreStackParamList, 'AdminMoreScreen'>

const { width, height } = Dimensions.get('window');

type MenuItemProps = {
  label: string;
  onPress: () => void;
  image?: any;
  icon?: any;
  color?: string;
};

const MoreScreen: React.FC<MoreStackScreen> = ({ navigation }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const authContext = useContext(AuthContext);

  const handleLogout = () => {
    authContext.logout();
    setModalVisible(false);
  }

  const MenuItem: React.FC<MenuItemProps> = ({ label, onPress, image, icon, color }) => {
    const itemColor = color ?? (Colors.primary ?? '#1259C3');
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.85}>
        <View style={styles.row}>
          <View style={[styles.iconWrap, { backgroundColor: itemColor + '1A' }]}>
            {image ? (
              <Image source={image} style={[styles.iconImg, { tintColor: itemColor }]} />
            ) : (
              <FontAwesomeIcon icon={icon} size={18} color={itemColor} />
            )}
          </View>
          <View style={styles.flexStart}>
            <Text style={styles.rowText}>{label}</Text>
          </View>
          <View style={styles.flexEnd}>
            <FontAwesomeIcon icon={faAngleRight} size={16} color="#9AA3B2" />
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.root}>
      <CustomHeader title='More' />

      <SafeAreaView style={styles.safe} edges={['left', 'right', 'bottom']}>
        <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
          <View style={styles.container}>

            <View style={styles.introBlock}>
              <Text style={styles.screenTitle}>Settings & More</Text>
              <Text style={styles.screenSubtitle}>
                Manage your account, preferences, and app settings.
              </Text>
            </View>

            <MenuItem
              label="Masters"
              image={require('../../Android_icon/masters_icon.png')}
              color="#2F9BF3"
              onPress={() => navigation.navigate('Masters')}
            />
            <MenuItem
              label="User Profile"
              image={require('../../Android_icon/enter_user_name.png')}
              color="#4C6EF5"
              onPress={() => navigation.navigate('UserProfile')}
            />
            <MenuItem
              label="Change Password"
              image={require('../../Android_icon/enter_password.png')}
              color="#6D5DD3"
              onPress={() => navigation.navigate('ChangePassword')}
            />
            <MenuItem
              label="User Management"
              icon={faAtom}
              color="#B341D6"
              onPress={() => navigation.navigate('DeviceManagement')}
            />
            <MenuItem
              label="Notification"
              image={require('../../Android_icon/rate_us.png')}
              color="#F2A93B"
              onPress={() => navigation.navigate('Notification')}
            />
            <MenuItem
              label="Help/Support"
              image={require('../../Android_icon/help_support.png')}
              color="#0EA5A5"
              onPress={() => navigation.navigate('HelpSupport')}
            />
            <MenuItem
              label="Privacy Policy"
              image={require('../../Android_icon/privacy_Policy.png')}
              color="#2FB380"
              onPress={() => navigation.navigate('PrivacyPolicy')}
            />
            <MenuItem
              label="Logout"
              image={require('../../Android_icon/Logout.png')}
              color="#E5484D"
              onPress={() => setModalVisible(true)}
            />

            <Modal
              animationType="slide"
              transparent={true}
              visible={modalVisible}
              onRequestClose={() => {
                setModalVisible(false);
              }}>
              <View style={styles.centeredView}>
                <View style={styles.modalView}>
                  <Text style={styles.modalTitle}>Log out</Text>
                  <Text style={styles.modalText}>Are you sure you want to logout?</Text>
                  <Pressable
                    style={[styles.button, styles.buttonLogout]}
                    onPress={() => handleLogout()}>
                    <Text style={styles.textStyle}>Yes Logout</Text>
                  </Pressable>
                  <Pressable
                    style={[styles.button, styles.buttonClose]}
                    onPress={() => setModalVisible(false)}>
                    <Text style={styles.textStyleClose}>Cancel</Text>
                  </Pressable>
                </View>
              </View>
            </Modal>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  )
}

export default MoreScreen

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },
  safe: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  scroll: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 24,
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
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: BorderRadius?.lg ?? 18,
    marginBottom: 12,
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
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  iconImg: {
    height: 20,
    width: 20,
  },
  flexStart: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    flex: 1,
  },
  flexEnd: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  rowText: {
    textAlign: 'left',
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    color: '#0B1F4B',
    fontWeight: '600',
  },
  centeredView: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(11,31,75,0.35)',
  },
  modalView: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 28,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
  button: {
    borderRadius: BorderRadius?.full ?? 999,
    padding: 15,
    marginTop: 8,
  },
  buttonLogout: {
    backgroundColor: Colors.error ?? '#DC2626',
  },
  buttonClose: {
    backgroundColor: 'rgba(0,0,0,0.06)',
  },
  textStyle: {
    color: '#ffffff',
    fontFamily: 'Poppins-Bold',
    fontWeight: '700',
    textAlign: 'center',
    fontSize: 16,
  },
  textStyleClose: {
    color: Colors.textPrimary ?? '#1A1F2B',
    fontFamily: 'Poppins-Bold',
    fontWeight: '700',
    textAlign: 'center',
    fontSize: 16,
  },
  modalTitle: {
    fontSize: 18,
    fontFamily: 'Poppins-Bold',
    fontWeight: '800',
    color: '#0B1F4B',
    textAlign: 'center',
    marginBottom: 8,
  },
  modalText: {
    marginBottom: 18,
    textAlign: 'center',
    fontFamily: 'Poppins-Regular',
    color: '#5B6478',
    fontSize: 14,
  },
})