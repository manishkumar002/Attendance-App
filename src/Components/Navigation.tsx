import React from 'react';
import { Image, Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Colors } from '../Theme/theme';
import LoginScreen from '../Screen/LoginScreen';
import DashboardScreen from '../Screen/HomeScreen';
import LeaveScreen from '../Screen/LeaveScreen';
import ReportOptionsScreen from '../Screen/ReportOptionsScreen';
import DailyReportOptionScreen from '../Screen/Reports/DailyReportOptionScreen';
import MonthlyReportOptionScreen from '../Screen/Reports/MonthlyReportOptionScreen';
import GPSReportOptionScreen from '../Screen/Reports/GPSReportOptionScreen';
import SalaryReportOptionScreen from '../Screen/Reports/SalaryReportOptionScreen';
import MoreScreen from '../Screen/MoreScreen';
import DailyAttendanceReport from '../Screen/Reports/DailyAttendanceReport'
import MonthlyAttendanceReport from '../Screen/Reports/MonthlyAttendanceReport';
import MonthlyPresentReport from '../Screen/Reports/MonthlyPresentReport'
import MonthlyAbsentReport from '../Screen/Reports/MonthlyAbsentReport';
import MonthlyLateArrivalReport from '../Screen/Reports/MonthlyLateArrivalReport';
import MonthlyEarlyDepatureReport from '../Screen/Reports/MonthlyEarlyDepatureReport';
import MonthlyMissingPunchReport from '../Screen/Reports/MonthlyMissingPunchReport';
import MonthlyLeaveReport from '../Screen/Reports/MonthlyLeaveReport';
import GPSReport from '../Screen/Reports/GPSReport';
import SalaryReport from '../Screen/Reports/SalaryReport';
import SalaryPaySlipReport from '../Screen/Reports/SalaryPaySlipReport';
import UserProfile from '../Screen/More/UserProfile';
import ChangePassword from '../Screen/More/ChangePassword';
import ReferApp from '../Screen/More/ReferApp'; 
import RateUs from '../Screen/More/RateUs';
import HelpSupport from '../Screen/More/HelpSupport';
import PrivacyPolicy from '../Screen/More/PrivacyPolicy';
import GpsScreen from '../Screen/GpsScreen'
import AdminDashboardTabNavigator from '../AdminScreen/AdminNavigation';
export type RootStackParamList = {
  Login: undefined;
  Dashboard: undefined;
  GpsScreen:undefined;
  Admin:undefined;
};

 export type TabParamList = {
  Home: undefined;
  Leave: undefined;
  Report: undefined;
  More:undefined;
};
export type DailyOptionReportList={
  DailyAttendanceReport:{todayDate:string};
  DailyReportOptionScreen:{todayDate:string};
};
export type MonthlyOptionList={
  MonthlyReportOptionScreen:{ReportDateTo:string,ReportDateFrom:string};
  MonthlyAttendanceReport:{ReportDateTo:string,ReportDateFrom:string};
  MonthlyPresentReport:{ReportDateTo:string,ReportDateFrom:string};
  MonthlyAbsentReport:{ReportDateTo:string,ReportDateFrom:string};
  MonthlyLateArrivalReport:{ReportDateTo:string,ReportDateFrom:string};
  MonthlyEarlyDepatureReport:{ReportDateTo:string,ReportDateFrom:string};
  MonthlyMissingPunchReport:{ReportDateTo:string,ReportDateFrom:string};
  MonthlyLeaveReport:{ReportDateTo:string,ReportDateFrom:string};
};
export type GPSReportOptionList={
GPSReportOptionScreen:{ReportDateTo:string,ReportDateFrom:string};
GPSTrackReport:{ReportDateTo:string,ReportDateFrom:string}
};
export type SalaryOptionList={
SalaryReportOptionScreen:{todayDate:string};
SalaryReportScreen:{todayDate:string};
PaySlipReportScreen:{todayDate:string};
}
export type ReportStackParamList = {
  ReportOptions: undefined;
  DailyReport: undefined;
  MonthlyReport: undefined;
  GPSReport: undefined;
  SalaryReport: undefined;
};
export type MoreStackParamList = {
  MoreScreen: undefined;
  ChangePassword: undefined;
  HelpSupport: undefined;
  PrivacyPolicy: undefined;
  RateUs: undefined;
  ReferApp:undefined;
  UserProfile:undefined;
};
const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();
const ReportStack = createNativeStackNavigator<ReportStackParamList>();
const DailyStack = createNativeStackNavigator<DailyOptionReportList>();
const MonthlyStack = createNativeStackNavigator<MonthlyOptionList>();
const GPSStack = createNativeStackNavigator<GPSReportOptionList>();
const SalaryStack = createNativeStackNavigator<SalaryOptionList>();
const MoreStack = createNativeStackNavigator<MoreStackParamList>();
 const DashboardTabNavigator = () => {
  return (
    <Tab.Navigator
    screenOptions={({ route }) => ({
      
      tabBarIcon: ({ focused }) => {
        let iconName;
        let iconColor = focused ? Colors.primary : Colors.disabled;
        let iconSize = focused ? 28 : 24;
        if (route.name === 'Home') {
          iconName = focused ? require('../Android_icon/dashboard_footer.png') : require('../Android_icon/dashboard_footer.png');
        } else if (route.name === 'Leave') {
          iconName = focused ? require('../Android_icon/leave_application.png') : require('../Android_icon/leave_application.png');
        } else if (route.name === 'Report') {
          iconName = focused ? require('../Android_icon/report_footer.png') : require('../Android_icon/report_footer.png');
        } else if (route.name === 'More') {
          iconName = focused ? require('../Icons/More.png') : require('../Icons/More.png');
        }
        return <Image source={iconName} style={{ tintColor: iconColor,width:iconSize,height:iconSize }} />;
      },
      tabBarActiveTintColor: Colors.primary,
      tabBarInactiveTintColor: Colors.disabled,
      tabBarHideOnKeyboard:true,
      tabBarActiveBackgroundColor:'transparent',
      tabBarInactiveBackgroundColor:'transparent',
      tabBarStyle:{
        height: Platform.OS === 'ios' ? 85 : 65,
        backgroundColor: Colors.surface,
        borderTopWidth: 0,
        elevation: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -3 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        paddingBottom: Platform.OS === 'ios' ? 20 : 8,
        paddingTop: 8,
      },
      tabBarLabelStyle: {
      fontSize:12,
      fontWeight:'600',
      },
    })}
    >
      <Tab.Screen
        name="Home"
        component={DashboardScreen}
        options={{
          headerShown: false,
        }}
      />
      <Tab.Screen
        name="Leave"
        component={LeaveScreen}
        options={{
          headerShown:false,
        }}
      />
      <Tab.Screen
        name="Report"
        component={ReportStackNavigator}
        options={{
          headerShown:false,
        }}
      />
      <Tab.Screen
        name="More"
        component={MoreNavigator}
        options={{
          headerShown:false
        }}
      />
    </Tab.Navigator>
  );
};
const ReportStackNavigator = () => {
  return (
    <ReportStack.Navigator>
      <ReportStack.Screen name="ReportOptions" component={ReportOptionsScreen} options={{ headerShown: false }} />
      <ReportStack.Screen name="DailyReport" component={DailyStackNavigator} options={{headerShown:false}}/>
      <ReportStack.Screen name="MonthlyReport" component={MonthlyStackNavigator} options={{ headerShown: false }} />
      <ReportStack.Screen name="GPSReport" component={GPSNavigation} options={{ headerShown: false }}/>
      <ReportStack.Screen name="SalaryReport" component={SalaryNavigator} options={{ headerShown: false }}/>
    </ReportStack.Navigator>
  );
};
const DailyStackNavigator =()=>
{
  return(
    <DailyStack.Navigator>
      <DailyStack.Screen name="DailyReportOptionScreen" component={DailyReportOptionScreen} options={{headerShown:false}}/>
      <DailyStack.Screen name="DailyAttendanceReport" component={DailyAttendanceReport} options={{headerShown:false}}/>
    </DailyStack.Navigator>
  )
}
const MonthlyStackNavigator=()=>{
  return(
    <MonthlyStack.Navigator>
      <MonthlyStack.Screen name='MonthlyReportOptionScreen' component={MonthlyReportOptionScreen} options={{headerShown:false}}/>
      <MonthlyStack.Screen name='MonthlyAttendanceReport' component={MonthlyAttendanceReport} options={{headerShown:false}}/>
      <MonthlyStack.Screen name='MonthlyPresentReport' component={MonthlyPresentReport} options={{headerShown:false}}/>
      <MonthlyStack.Screen name='MonthlyLateArrivalReport' component={MonthlyLateArrivalReport} options={{headerShown:false}}/>
      <MonthlyStack.Screen name='MonthlyEarlyDepatureReport' component={MonthlyEarlyDepatureReport} options={{headerShown:false}}/>
      <MonthlyStack.Screen name='MonthlyMissingPunchReport' component={MonthlyMissingPunchReport} options={{headerShown:false}}/>
      <MonthlyStack.Screen name='MonthlyLeaveReport' component={MonthlyLeaveReport} options={{headerShown:false}}/>
      <MonthlyStack.Screen name='MonthlyAbsentReport' component={MonthlyAbsentReport} options={{headerShown:false}}/>
    </MonthlyStack.Navigator>
  )
}
const GPSNavigation=()=>{
  return (
    <GPSStack.Navigator>
      <GPSStack.Screen name='GPSReportOptionScreen' component={GPSReportOptionScreen} options={{headerShown:false}}></GPSStack.Screen>
      <GPSStack.Screen name='GPSTrackReport' component={GPSReport} options={{headerShown:false}}></GPSStack.Screen>
    </GPSStack.Navigator>
  )
}
const SalaryNavigator=()=>{
  return(
    <SalaryStack.Navigator>
      <SalaryStack.Screen name="SalaryReportOptionScreen" component={SalaryReportOptionScreen} options={{headerShown:false}}></SalaryStack.Screen>
      <SalaryStack.Screen name='SalaryReportScreen' component={SalaryReport} options={{headerShown:false}}></SalaryStack.Screen>
      <SalaryStack.Screen name='PaySlipReportScreen' component={SalaryPaySlipReport} options={{headerShown:false}}></SalaryStack.Screen>
    </SalaryStack.Navigator>
  )
}
const MoreNavigator=()=>{
  return(
  <MoreStack.Navigator>
    <MoreStack.Screen name="MoreScreen" component={MoreScreen} options={{headerShown:false}}></MoreStack.Screen>
    <MoreStack.Screen name='UserProfile' component={UserProfile} options={{headerShown:false}}></MoreStack.Screen>
    <MoreStack.Screen name="ChangePassword" component={ChangePassword} options={{headerShown:false}}></MoreStack.Screen>
    <MoreStack.Screen name="HelpSupport" component={HelpSupport} options={{headerShown:false}}></MoreStack.Screen>
    <MoreStack.Screen name="PrivacyPolicy" component={PrivacyPolicy} options={{headerShown:false}}></MoreStack.Screen>
    <MoreStack.Screen name="RateUs" component={RateUs} options={{headerShown:false}}></MoreStack.Screen>
    <MoreStack.Screen name="ReferApp" component={ReferApp} options={{headerShown:false}}></MoreStack.Screen>
  </MoreStack.Navigator>
  )
}
const Navigation = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Dashboard"
          component={DashboardTabNavigator}
          options={{ headerShown: false }}
        />
        <Stack.Screen
        name="GpsScreen"
        component={GpsScreen}
        options={{ headerShown: false }}
        />
        <Stack.Screen
        name="Admin"
        component={AdminDashboardTabNavigator}
        options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
export default Navigation;
