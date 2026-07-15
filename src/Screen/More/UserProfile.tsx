import { Alert, Image, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useContext, useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import CustomHeader from '../../Components/ScreenHeader'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome'
import { faCamera, faUser, faPhone, faEnvelope, faCheck } from '@fortawesome/free-solid-svg-icons'
import { UploadProfile, post } from '../../API/CallApi'
import AuthContext, { AuthContextType } from '../../Context/AuthContext';
import { toastMsg } from '../../Components/ToastMsg'
import { ImagePickerResponse, MediaType, launchCamera, launchImageLibrary } from 'react-native-image-picker'
import { PERMISSIONS, RESULTS, request } from 'react-native-permissions'
import Spinner from 'react-native-loading-spinner-overlay'
import { useFocusEffect } from '@react-navigation/native'
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { MoreStackParamList } from '../../Components/Navigation'
import { basicUrl, postAPI } from '../../Context/CallApi'
//type MoreStackScreen=NativeStackScreenProps<MoreStackParamList,'UserProfile'>

const ACCENT = '#2563EB';

const AdminUserProfile = () => {
  const authContext = useContext(AuthContext);
  const [name, setName] = useState('');
  const [imgSource, setImageSource12] = useState<string>();
  const [base64, setbase64] = useState<string | undefined>('');
  const [mobileNo, setMobileNo] = useState('');
  const [email, setEmail] = useState('');
  const [profileAPI, setProfileAPI] = useState();
  //const[isStatus,setIsStatus]=useState(false);
  useFocusEffect(
    React.useCallback(() => {
      InitialValue();
    }, [])
  );
  async function InitialValue() {
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      UserID: authContext.userInfo.Data[0].LOGIN_ID
    };
    try {
      const response = await postAPI('GetUserProfile', data);
      if (response.Status == 200) {
        setMobileNo((response.Data[0].PHONE_NO));
        setEmail(response.Data[0].EMAIL);
        setName(response.Data[0].NAME);
        setImageSource12(basicUrl + "/dist/" + authContext.userInfo.Data[0].COMPANY_CODE + "/" + response.Data[0].PROFILE_IMAGE)
        setProfileAPI(response.Data);
      }
    }
    catch (error) {
      console.error('Error fetching data:', error);
    }
  }
  async function PostProfileData() {
    if (mobileNo == null || mobileNo == '') {
      toastMsg('Fill Mobile No');
      return;
    }
    if (email == null || email == '') {
      toastMsg('Fill Email');
      return;
    }
    const data = {
      Company_Code: authContext.userInfo.Data[0].COMPANY_CODE,
      UserId: authContext.userInfo.Data[0].LOGIN_ID,
      Email_Id: email,
      Phone_No: mobileNo,
      Photo: base64
    };
    try {
      const response = await postAPI('UpdateUserProfile', data);
      console.log(response);
      if (response.Status == 200) {
        setMobileNo(response.Data[0].Phone_No);
        setEmail(response.Data[0].EMAIL);
        setName(response.Data[0].NAME);
        setImageSource12(basicUrl + "/dist/" + authContext.userInfo.Data[0].COMPANY_CODE + "/" + response.Data[0].PROFILE_IMAGE)
        Alert.alert('Success', 'Profile Updated Successfully')
      }
      else {
        setbase64('');
      }
    } catch (error) {
      console.log('Error fetching data:', error);
      toastMsg('Oops! Try after some time....')
      setbase64('');
    }
  }

  const openCam = async (mediaType: MediaType) => {
    const options = {
      mediaType,
      includeBase64: true,
      maxWidth: 450,
      maxHeight: 750,
    };
    const result = await launchCamera(options, (response: ImagePickerResponse) => {
      if (response.didCancel) {
        console.log("You have Canceled");
      }
      if (response.errorCode) {
        requestCameraPermission();
        console.log("You have Error ", response.errorCode);
      }
      if (response.assets) {
        setbase64(response.assets[0].base64)
      }
    });
  }

  const openGallery = async (mediaType: MediaType) => {
    const options = {
      mediaType,
      includeBase64: true,
      maxWidth: 450,
      maxHeight: 750,
    };
    const result = await launchImageLibrary(options, (response: ImagePickerResponse) => {
      if (response.didCancel) {
        console.log("You have Canceled");
      }
      if (response.errorCode) {
        requestCameraPermission();
        console.log("You have Error ", response.errorCode);
      }
      if (response.assets) {
        setbase64(response.assets[0].base64)
      }
    });
  }

  const openPhotoOptions = () => {
    Alert.alert(
      'Update Photo',
      'Choose an option',
      [
        { text: 'Take Photo', onPress: () => openCam('mixed') },
        { text: 'Choose from Gallery', onPress: () => openGallery('mixed') },
        { text: 'Cancel', style: 'cancel' },
      ],
      { cancelable: true }
    );
  };

  const requestCameraPermission = async () => {
    const result =
      Platform.OS === "android"
        ? await request(PERMISSIONS.ANDROID.CAMERA)
        : await request(PERMISSIONS.IOS.CAMERA);

    if (result === RESULTS.GRANTED) {
      // Camera permission granted
    } else {
      // Handle the case where permission was denied
    }
  };

  function generateRandomQueryParam() {
    return `?v=${Math.random()}`;
  }

  useEffect(() => {
  }, [profileAPI, imgSource, name, email, mobileNo]);

  return (
    <View style={styles.root}>
      <CustomHeader title='User Profile' />
      {/* edges=['left','right','bottom'] because CustomHeader already handles the top safe-area inset itself */}
      <SafeAreaView style={styles.safe} edges={['left', 'right', 'bottom']}>
        {profileAPI ? (
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

            <View style={styles.avatarSection}>
              <View style={styles.avatarWrap}>
                {base64 ? (
                  <Image source={{ uri: `data:image/jpeg;base64,${base64}` }} style={styles.avatar} />
                ) : imgSource ? (
                  <Image source={{ uri: `${imgSource}${generateRandomQueryParam()}` }} style={styles.avatar} />
                ) : (
                  <View style={styles.avatarPlaceholder}>
                    <FontAwesomeIcon icon={faUser} size={46} color="#CBD5E1" />
                  </View>
                )}

                <TouchableOpacity onPress={openPhotoOptions} style={styles.cameraBtn} activeOpacity={0.85}>
                  <FontAwesomeIcon icon={faCamera} size={13} color="#fff" />
                </TouchableOpacity>
              </View>

              <Text style={styles.nameHeading}>{name}</Text>
              <View style={styles.roleBadge}>
                <Text style={styles.roleBadgeText}>User</Text>
              </View>
            </View>

            <View style={styles.formCard}>
              <Text style={styles.sectionLabel}>Personal Details</Text>

              <Text style={styles.fieldLabel}>Full Name</Text>
              <View style={styles.fieldWrap}>
                <View style={styles.fieldIconWrap}>
                  <FontAwesomeIcon icon={faUser} size={13} color="#94A3B8" />
                </View>
                <TextInput
                  style={[styles.input, styles.inputDisabled]}
                  editable={false}
                  value={name}
                />
              </View>

              <Text style={styles.fieldLabel}>Phone Number</Text>
              <View style={styles.fieldWrap}>
                <View style={[styles.fieldIconWrap, styles.fieldIconWrapActive]}>
                  <FontAwesomeIcon icon={faPhone} size={13} color={ACCENT} />
                </View>
                <TextInput
                  placeholder='Enter phone number'
                  placeholderTextColor={'#9CA3AF'}
                  style={styles.input}
                  keyboardType="numeric"
                  value={mobileNo}
                  onChangeText={text => setMobileNo(text)}
                />
              </View>

              <Text style={styles.fieldLabel}>Email Address</Text>
              <View style={styles.fieldWrap}>
                <View style={[styles.fieldIconWrap, styles.fieldIconWrapActive]}>
                  <FontAwesomeIcon icon={faEnvelope} size={13} color={ACCENT} />
                </View>
                <TextInput
                  placeholder='Enter email address'
                  placeholderTextColor={'#9CA3AF'}
                  style={styles.input}
                  value={email}
                  onChangeText={text => setEmail(text)}
                />
              </View>

              <TouchableOpacity
                style={styles.updateButton}
                onPress={PostProfileData}
                activeOpacity={0.85}>
                <FontAwesomeIcon icon={faCheck} size={15} color="#fff" />
                <Text style={styles.buttonText}>Save Changes</Text>
              </TouchableOpacity>
            </View>

          </ScrollView>
        ) : (
          <Spinner visible={true} />
        )}
      </SafeAreaView>
    </View>
  )
}

export default AdminUserProfile

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },
  safe: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },
  scrollContent: {
    paddingBottom: 40,
  },
  avatarSection: {
    alignItems: 'center',
    paddingTop: 32,
    paddingBottom: 22,
  },
  avatarWrap: {
    width: 116,
    height: 116,
    marginBottom: 14,
  },
  avatar: {
    width: 116,
    height: 116,
    borderRadius: 58,
    borderWidth: 4,
    borderColor: '#fff',
    backgroundColor: '#F1F5F9',
    shadowColor: '#1E293B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  avatarPlaceholder: {
    width: 116,
    height: 116,
    borderRadius: 58,
    borderWidth: 4,
    borderColor: '#fff',
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#1E293B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  cameraBtn: {
    position: 'absolute',
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: ACCENT,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#fff',
    bottom: 0,
    right: 0,
  },
  nameHeading: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1E293B',
  },
  roleBadge: {
    marginTop: 6,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: '#EAF1FF',
  },
  roleBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: ACCENT,
  },
  formCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    borderRadius: 18,
    padding: 20,
    borderWidth: 1,
    borderColor: '#EEF1F6',
    shadowColor: '#1E293B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#334155',
    marginBottom: 16,
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#94A3B8',
    marginBottom: 6,
    marginLeft: 2,
  },
  fieldWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    marginBottom: 16,
    paddingHorizontal: 10,
  },
  fieldIconWrap: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#EEF2F7',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  fieldIconWrapActive: {
    backgroundColor: '#EAF1FF',
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 15,
    color: '#1E293B',
  },
  inputDisabled: {
    color: '#64748B',
    fontWeight: '600',
  },
  updateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: ACCENT,
    borderRadius: 14,
    paddingVertical: 14,
    marginTop: 6,
    gap: 8,
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#fff',
  },
})