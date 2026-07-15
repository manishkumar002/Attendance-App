import React, { useContext, useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
  ActivityIndicator,
  StatusBar,
  ScrollView,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthContext } from '../Context/AuthContext';
import { RootStackParamList } from '../Components/Navigation';
import { postAPI } from '../Context/CallApi';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import {
  faBuilding,
  faLock,
  faAt,
  faEye,
  faEyeSlash,
} from '@fortawesome/free-solid-svg-icons';
import { APP_NAME, APP_TAGLINE, Colors, BorderRadius } from '../Theme/theme';

const { width } = Dimensions.get('window');

type LoginProps = NativeStackScreenProps<RootStackParamList, 'Login'>;

const FancyCard = ({ navigation }: LoginProps) => {
  const [companyCode, setCompanyCode] = useState('');
  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const authContext = useContext(AuthContext);
  const insets = useSafeAreaInsets();

  // entrance animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideBrand = useRef(new Animated.Value(-20)).current;
  const scaleBrand = useRef(new Animated.Value(0.85)).current;
  const slideCard = useRef(new Animated.Value(50)).current;
  const input1 = useRef(new Animated.Value(0)).current;
  const input2 = useRef(new Animated.Value(0)).current;
  const input3 = useRef(new Animated.Value(0)).current;
  const buttonScale = useRef(new Animated.Value(1)).current;

  // floating bubble animations (header background)
  const orb1 = useRef(new Animated.Value(0)).current;
  const orb2 = useRef(new Animated.Value(0)).current;
  const orb3 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(scaleBrand, {
        toValue: 1,
        friction: 6,
        tension: 50,
        useNativeDriver: true,
      }),
      Animated.timing(slideBrand, {
        toValue: 0,
        duration: 700,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(slideCard, {
        toValue: 0,
        duration: 800,
        delay: 150,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.stagger(120, [
        Animated.timing(input1, { toValue: 1, duration: 450, useNativeDriver: true }),
        Animated.timing(input2, { toValue: 1, duration: 450, useNativeDriver: true }),
        Animated.timing(input3, { toValue: 1, duration: 450, useNativeDriver: true }),
      ]),
    ]).start();

    const floatBubble = (anim: Animated.Value, duration: number) =>
      Animated.loop(
        Animated.sequence([
          Animated.timing(anim, {
            toValue: 1,
            duration,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
          Animated.timing(anim, {
            toValue: 0,
            duration,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
        ]),
      );

    floatBubble(orb1, 4200).start();
    floatBubble(orb2, 5000).start();
    floatBubble(orb3, 3600).start();
  }, []);

  const handleLogin = async () => {
    try {
      setIsLoading(true);
      const data = {
        Company_Code: companyCode,
        Login_ID: loginId,
        Login_Password: password,
      };
      await authContext.login('GetLoginDetail', data);
      const response = await postAPI('GetLoginDetail', data);
      if (response.Status === 200 && response.Data[0].USER_LOGIN_TYPE === 'USER') {
        navigation.navigate('Dashboard');
      } else if (response.Status === 200 && response.Data[0].USER_LOGIN_TYPE === 'ADMIN') {
        navigation.navigate('Admin');
      } else {
        Alert.alert('Alert', 'Company Code, User Name or Password is Wrong');
      }
    } catch (error) {
      console.error('Error during login:', error);
      Alert.alert('Sorry!', 'Something went wrong try again......');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = () => {
    if (!companyCode || !loginId || !password) {
      Alert.alert('Alert', 'All fields are required.');
      return;
    }
    Animated.sequence([
      Animated.timing(buttonScale, { toValue: 0.95, duration: 100, useNativeDriver: true }),
      Animated.timing(buttonScale, { toValue: 1, duration: 100, useNativeDriver: true }),
    ]).start();
    handleLogin();
  };

  const orb1Y = orb1.interpolate({ inputRange: [0, 1], outputRange: [0, -18] });
  const orb1X = orb1.interpolate({ inputRange: [0, 1], outputRange: [0, 10] });
  const orb2Y = orb2.interpolate({ inputRange: [0, 1], outputRange: [0, 16] });
  const orb2X = orb2.interpolate({ inputRange: [0, 1], outputRange: [0, -12] });
  const orb3Y = orb3.interpolate({ inputRange: [0, 1], outputRange: [0, -12] });

  const makeInputStyle = (anim: Animated.Value) => ({
    opacity: anim,
    transform: [
      {
        translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [24, 0] }),
      },
    ],
  });

  const renderInput = (
    anim: Animated.Value,
    icon: typeof faAt,
    placeholder: string,
    value: string,
    onChange: (t: string) => void,
    fieldKey: string,
    secure = false,
    showToggle = false,
  ) => (
    <Animated.View style={makeInputStyle(anim)}>
      <View
        style={[
          styles.inputContainer,
          focusedField === fieldKey && styles.inputFocused,
        ]}>
        <FontAwesomeIcon icon={icon} size={16} color="#8A93A6" style={styles.inputIcon} />
        <TextInput
          onChangeText={onChange}
          placeholder={placeholder}
          placeholderTextColor="#9AA3B2"
          style={styles.input}
          value={value}
          secureTextEntry={secure && !showPassword}
          autoCapitalize="none"
          onFocus={() => setFocusedField(fieldKey)}
          onBlur={() => setFocusedField(null)}
        />
        {showToggle && (
          <TouchableOpacity
            onPress={() => setShowPassword(prev => !prev)}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <FontAwesomeIcon
              icon={showPassword ? faEye : faEyeSlash}
              size={16}
              color="#8A93A6"
            />
          </TouchableOpacity>
        )}
      </View>
    </Animated.View>
  );

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          bounces={false}>
          {/* Curved blue header with floating bubbles */}
          <View style={[styles.header, { paddingTop: insets.top + 30 }]}>
            <Animated.View
              style={[styles.bubble, styles.bubble1, { transform: [{ translateY: orb1Y }, { translateX: orb1X }] }]}
            />
            <Animated.View
              style={[styles.bubble, styles.bubble2, { transform: [{ translateY: orb2Y }, { translateX: orb2X }] }]}
            />
            <Animated.View
              style={[styles.bubble, styles.bubble3, { transform: [{ translateY: orb3Y }] }]}
            />
            <Animated.View style={styles.smallDot1} />
            <Animated.View style={styles.smallDot2} />

            <Animated.View
              style={{
                alignItems: 'center',
                opacity: fadeAnim,
                transform: [{ translateY: slideBrand }, { scale: scaleBrand }],
              }}>
              {/* <View style={styles.logoRing}>
                <Image
                  source={require('../img/LoginIcon.jpg')}
                  style={styles.logoImg}
                  resizeMode="contain"
                />
              </View> */}
              <Text style={styles.brandText}>
                Soft<Text style={styles.brandAccent}>Tech</Text>
              </Text>
              <Text style={styles.tagline}>{APP_TAGLINE}</Text>
            </Animated.View>
          </View>

          {/* White card */}
          <Animated.View
            style={[styles.card, { opacity: fadeAnim, transform: [{ translateY: slideCard }] }]}>
            <Text style={styles.loginTitle}>Login</Text>

            {renderInput(input1, faAt, 'Username / Email', loginId, setLoginId, 'user')}
            {renderInput(
              input2,
              faBuilding,
              'Company Code',
              companyCode,
              setCompanyCode,
              'company',
            )}
            {renderInput(
              input3,
              faLock,
              'Password',
              password,
              setPassword,
              'pass',
              true,
              true,
            )}

            <TouchableOpacity style={styles.forgotWrap}>
              <Text style={styles.forgotText}>Forgot Password?</Text>
            </TouchableOpacity>

            <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
              <TouchableOpacity
                style={[styles.loginButton, isLoading && styles.loginButtonLoading]}
                onPress={handleSubmit}
                activeOpacity={0.9}
                disabled={isLoading}>
                {isLoading ? (
                  <ActivityIndicator color="#FFFFFF" size="small" />
                ) : (
                  <Text style={styles.buttonText}>Sign In</Text>
                )}
              </TouchableOpacity>
            </Animated.View>
          </Animated.View>

          {/* Footer */}
          <View style={[styles.footer, { paddingBottom: insets.bottom + 20 }]}>
            <Text style={styles.poweredByLabel}>Powered By</Text>
            <Text style={styles.poweredByName}>{APP_NAME}</Text>
            <Text style={styles.copyright}>
              © {new Date().getFullYear()} SoftTech. All rights reserved.
            </Text>
            <Text style={styles.version}>App Version 1.0.7</Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F3F5F9',
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  header: {
    backgroundColor: Colors.primary ?? '#1259C3',
    alignItems: 'center',
    paddingBottom: 60,
    borderBottomLeftRadius: 48,
    borderBottomRightRadius: 48,
    overflow: 'hidden',
  },
  bubble: {
    position: 'absolute',
    borderRadius: 999,
  },
  bubble1: {
    width: width * 0.55,
    height: width * 0.55,
    backgroundColor: 'rgba(255,255,255,0.08)',
    top: -width * 0.2,
    right: -width * 0.15,
  },
  bubble2: {
    width: width * 0.4,
    height: width * 0.4,
    backgroundColor: 'rgba(255,138,0,0.10)',
    bottom: -width * 0.12,
    left: -width * 0.12,
  },
  bubble3: {
    width: 90,
    height: 90,
    backgroundColor: 'rgba(255,255,255,0.06)',
    top: '20%',
    left: 20,
  },
  smallDot1: {
    position: 'absolute',
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: 'rgba(255,255,255,0.35)',
    top: '30%',
    right: 40,
  },
  smallDot2: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,138,0,0.5)',
    bottom: '18%',
    right: 70,
  },
  logoRing: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#FFFFFF',
    borderWidth: 4,
    borderColor: 'rgba(255,255,255,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    marginBottom: 18,
  },
  logoImg: {
    width: '75%',
    height: '75%',
  },
  brandText: {
    fontSize: 30,
    fontWeight: '700',
    marginTop: 100,
    color: '#FFFFFF',
  },
  brandAccent: {
    color: '#FF8A00',
  },
  tagline: {
    fontSize: 14,
    fontStyle: 'italic',
    color: 'rgba(255,255,255,0.8)',
    marginTop: 6,
  },
  card: {
    backgroundColor: '#FFFFFF',
    marginTop: -36,
    marginHorizontal: 22,
    borderRadius: BorderRadius?.xl ?? 24,
    paddingHorizontal: 22,
    paddingTop: 26,
    paddingBottom: 28,
    shadowColor: '#0B1F4B',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 8,
  },
  loginTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1A1F2B',
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F6F9',
    borderWidth: 1.5,
    borderColor: '#F4F6F9',
    borderRadius: BorderRadius?.lg ?? 14,
    paddingHorizontal: 16,
    height: 56,
    marginBottom: 16,
  },
  inputFocused: {
    borderColor: Colors.primary ?? '#1259C3',
    backgroundColor: '#FFFFFF',
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#1A1F2B',
    height: '100%',
  },
  forgotWrap: {
    alignSelf: 'flex-end',
    marginBottom: 20,
  },
  forgotText: {
    color: Colors.primary ?? '#1259C3',
    fontSize: 13,
    fontWeight: '600',
  },
  loginButton: {
    backgroundColor: Colors.primary ?? '#1259C3',
    borderRadius: BorderRadius?.lg ?? 14,
    paddingVertical: 17,
    alignItems: 'center',
    shadowColor: Colors.primary ?? '#1259C3',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 14,
    elevation: 6,
  },
  loginButtonLoading: {
    opacity: 0.85,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 17,
    letterSpacing: 0.5,
  },
  footer: {
    alignItems: 'center',
    marginTop: 40,
  },
  poweredByLabel: {
    fontSize: 12,
    color: '#9AA3B2',
    marginBottom: 4,
  },
  poweredByName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1259C3',
    marginBottom: 10,
  },
  copyright: {
    fontSize: 11,
    color: '#9AA3B2',
  },
  version: {
    fontSize: 10,
    color: '#B7BEC9',
    marginTop: 4,
  },
});

export default FancyCard;