import React, { useContext, useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, Alert } from 'react-native';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons'; // Import eye and eye-slash icons
import CustomHeader from '../../Components/ScreenHeader';
import AuthContext, { AuthContextType } from '../../Context/AuthContext';
import { post } from '../../API/CallApi';
import { postAPI } from '../../Context/CallApi';
const PasswordChangeForm = () => {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const authContext = useContext(AuthContext);
  const togglePasswordVisibility = (field: string) => {
    switch (field) {
      case 'oldPassword':
        setShowOldPassword(!showOldPassword);
        break;
      case 'newPassword':
        setShowNewPassword(!showNewPassword);
        break;
      case 'confirmPassword':
        setShowConfirmPassword(!showConfirmPassword);
        break;
      default:
        break;
    }
  };

  const handleSubmit = () => {
    // Validation logic here
    if (!oldPassword || !newPassword || !confirmPassword) {
      setError('All fields are required.');
    } else if (newPassword !== confirmPassword) {
      setError('New password and confirm password do not match.');
    } else {
      ChangePassword();
      // Password change API call or other actions
      setError('');
      // Clear input fields
      setOldPassword('');
      setNewPassword('');
      setConfirmPassword('');
    }
  };
  async function ChangePassword() {
    const data = {
        Company_Code:authContext.userInfo.Data[0].COMPANY_CODE,
        UserId:authContext.userInfo.Data[0].LOGIN_ID,
        OldPassword:oldPassword,
        NewPassword:newPassword,
        ConPassword:confirmPassword
    };
    try {
      console.log(data)
      const response = await postAPI('AdminChangePassword', data);
      console.log(response)
       if(response.Status==200)
       {
         Alert.alert('Success',"Password Changed Successfully");
       }
       else{
        Alert.alert('Alert',response.Message);
       }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  }
  return (
    <><CustomHeader title={'Change Password'}></CustomHeader><View style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Old Password"
          placeholderTextColor={'gray'}
          secureTextEntry={!showOldPassword}
          value={oldPassword}
          onChangeText={(text) => setOldPassword(text)}
          style={styles.input} />
        <TouchableOpacity onPress={() => togglePasswordVisibility('oldPassword')}>
          <FontAwesomeIcon icon={showOldPassword ? faEye : faEyeSlash} size={20} color="gray" />
        </TouchableOpacity>
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          placeholder="New Password"
          placeholderTextColor={'gray'}
          secureTextEntry={!showNewPassword}
          value={newPassword}
          onChangeText={(text) => setNewPassword(text)}
          style={styles.input} />
        <TouchableOpacity onPress={() => togglePasswordVisibility('newPassword')}>
          <FontAwesomeIcon icon={showNewPassword ? faEye : faEyeSlash} size={20} color="gray" />
        </TouchableOpacity>
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Confirm Password"
          placeholderTextColor={'gray'}
          secureTextEntry={!showConfirmPassword}
          value={confirmPassword}
          onChangeText={(text) => setConfirmPassword(text)}
          style={styles.input} />
        <TouchableOpacity onPress={() => togglePasswordVisibility('confirmPassword')}>
          <FontAwesomeIcon icon={showConfirmPassword ? faEye : faEyeSlash} size={20} color="gray" />
        </TouchableOpacity>
      </View>

      <Text style={styles.error}>{error}</Text>

      <TouchableOpacity onPress={handleSubmit} style={styles.button}>
        <Text style={{fontSize:20,color:'white'}}>Change Password</Text>
      </TouchableOpacity>
    </View></>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 5,
    color:'gray'
  },
  input: {
    flex: 1,
    color:'gray'
  },
  error: {
    color: 'red',
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#1E40AF',
    paddingVertical: 15,
    paddingHorizontal: 80,
    borderRadius: 30,
    alignItems: 'center',
  },
});

export default PasswordChangeForm;
