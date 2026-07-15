import { Image, Platform } from 'react-native'
import React from 'react'
import { Colors } from '../Theme/theme'
import ApprovalOptionScreen from './AdminApprovals/ApprovalOptionScreen'
import GPSApprovalScreen from './AdminApprovals/GPSApprovalScreen'
import LeaveApprovalScreen from './AdminApprovals/LeaveApprovalScreen'
import LeavApplication from './AdminEntry/LeavApplication'
import AdminEntryOption from './AdminEntry/AdminEntryOption'
import ManualPunch from './AdminEntry/ManualPunch'
import AdminMoreOption from './AdminMore/AdminMoreOption'
import AccessControl from './AdminMore/AccessControl'
import ChangePassword from './AdminMore/ChangePassword'
import DeviceManagement from './AdminMore/DeviceManagement'
import HelpSupport from './AdminMore/HelpSupport'
import Masters from './AdminMore/Masters'
import PrivacyPolicy from './AdminMore/PrivacyPolicy'
import RateUs from './AdminMore/RateUs'
import ReferToYourFriend from './AdminMore/ReferToYourFriend'
import UserProfile from './AdminMore/UserProfile'
import DailyAttendanceReport from './AdminReport/DailyAttendanceReport'
import DailyAbsentReport from './AdminReport/DailyAbsentReport'
import DailyEarlyDeparture from './AdminReport/DailyEarlyDeparture'
import DailyLateArrivalReport from './AdminReport/DailyLateArrivalReport'
import DailyLeaveReport from './AdminReport/DailyLeaveReport' 
import DailyMispunchReport from './AdminReport/DailyMispunchReport'
import DailyPresentReport from './AdminReport/DailyPresentReport'
import DailyReportOptionScreen from './AdminReport/DailyReportOption'
import GPSPunchReportOption from './AdminReport/GPSPunchReportOption'
import GPSMonthlyPunchReport from './AdminReport/GPSMonthlyPunchReport'
import MonthlyAbsentReport from './AdminReport/MonthlyAbsentReport'
import MonthlyAttendanceReport from './AdminReport/MonthlyAttendanceReport'
import MonthlyEarlyDeparture from './AdminReport/MonthlyEarlyDeparture'
import MonthlyLateArrivalReport from './AdminReport/MonthlyLateArrivalReport'
import MonthlyLeaveReport from './AdminReport/MonthlyLeaveReport '
import MonthlyMispunchReport from './AdminReport/MonthlyMispunchReport'
import MonthlyPresentReport from './AdminReport/MonthlyPresentReport'
import MonthlyReportOption from './AdminReport/MonthlyReportOption'
import MonthlySummaryReport from './AdminReport/MonthlySummaryReport'
import PaySlipReport from './AdminReport/PaySlipReport'
import SalaryRegister from './AdminReport/SalaryRegister'
import SalaryReportOption from './AdminReport/SalaryReportOption'
import AdminDashboard from './AdminDashboard'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import ReportOptionsScreen from '../Screen/ReportOptionsScreen'
import DailyReportOption from './AdminReport/DailyReportOption'
import CompanyMasters from './Masters/CompanyMasters'
import CompanyMasterAddEdit from './Masters/CompanyMasterAddEdit'
import BranchMaster from './Masters/BranchMaster'
import BranchMasterAddEdit from './Masters/BranchMasterAddEdit'
import DepartmentMaster from './Masters/DepartmentMaster'
import DepartmentMasterAddEdit from './Masters/DepartmentMasterAddEdit'
import DesignationMaster from './Masters/DesignationMaster'
import DesignationMasterAddEdit from './Masters/DesignationMasterAddEdit'
import SectionMaster from './Masters/SectionMaster'
import SectionMasterAddEdit from './Masters/SectionMasterAddEdit'
import CategoryMaster from './Masters/CategoryMaster'
import CategoryMasterAddEdit from './Masters/CategoryMasterAddEdit'
import GradeMaster from './Masters/GradeMaster'
import GradeMasterAddEdit from './Masters/GradeMasterAddEdit'
import ShiftMaster from './Masters/ShiftMaster'
import ShiftMasterAddEdit from './Masters/ShiftMasterAddEdit'
import HolidayMaster from './Masters/HolidayMaster'
import HolidayMasterAddEdit from './Masters/HolidayMasterAddEdit'
import MachineMaster from './Masters/MachineMaster'
import MachineMasterAddEdit from './Masters/MachineMasterAddEdit'
import EmployeeMaster from './Masters/EmployeeMaster'
import EmployeeMasterAddEdit from './Masters/EmployeeMasterAddEdit'
import Notification from './AdminMore/Notification'
export type AdminTabParamList = {
  DashBoard: undefined;
  Approvals: undefined;
  Entry: undefined;
  Reports:undefined;
  More:undefined;
};
export type ApprovalOptionList={
  ApprovalOption:undefined;
  GPSApproval:undefined;
  LeaveApproval:undefined;
};
export type AdminReportStackParamList = {
  ReportOptions: undefined;
  DailyReport: undefined;
  MonthlyReport: undefined;
  GPSReport: undefined;
  SalaryReport: undefined;
};
export type AdminDailyOptionReportList={
  AdminDailyReportOptionScreen:{todayDate:string,employee:string};
  AdminDailyAbsentReport:{todayDate:string,employee:string};
  AdminDailyAttendanceReport:{todayDate:string,employee:string};
  AdminDailyEarlyDepartureReport:{todayDate:string,employee:string};
  AdminDailyLateArrivalReport:{todayDate:string,employee:string};
  AdminDailyLeaveReport:{todayDate:string,employee:string};
  AdminDailyMisPunchReport:{todayDate:string,employee:string};
  AdminDailyPresentReport:{todayDate:string,employee:string};
};
export type AdminMonthlyOptionList={
  AdminMonthlyReportOptionScreen:{ReportDateTo:string,ReportDateFrom:string,employee:string};
  AdminMonthlyAttendanceReport:{ReportDateTo:string,ReportDateFrom:string,employee:string};
  AdminMonthlySummaryReport:{ReportDateTo:string,ReportDateFrom:string,employee:string};
  AdminMonthlyPresentReport:{ReportDateTo:string,ReportDateFrom:string,employee:string};
  AdminMonthlyAbsentReport:{ReportDateTo:string,ReportDateFrom:string,employee:string};
  AdminMonthlyLateArrivalReport:{ReportDateTo:string,ReportDateFrom:string,employee:string};
  AdminMonthlyEarlyDepatureReport:{ReportDateTo:string,ReportDateFrom:string,employee:string};
  AdminMonthlyMissingPunchReport:{ReportDateTo:string,ReportDateFrom:string,employee:string};
  AdminMonthlyLeaveReport:{ReportDateTo:string,ReportDateFrom:string,employee:string};
};
export type AdminGPSReportOptionList={
GPSReportOptionScreen:{ReportDateTo:string,ReportDateFrom:string,employee:string};
GPSTrackReport:{ReportDateTo:string,ReportDateFrom:string,employee:string}
};
export type AdminEntryOptionList={
  AdminEntryOptionScreen:undefined;
  AdminLeaveApplication:undefined;
  AdminManualPunch:undefined;
}
export type AdminSalaryOptionList={
AdminSalaryReportOptionScreen:{todayDate:string,employee:string};
AdminSalaryReportScreen:{todayDate:string,employee:string};
AdminPaySlipReportScreen:{todayDate:string,employee:string};
}
export type AdminMoreStackParamList = {
  AdminMoreScreen: undefined;
  AccessControl:undefined;
  ChangePassword: undefined;
  DeviceManagement:undefined;
  Masters:undefined;
  HelpSupport: undefined;
  PrivacyPolicy: undefined;
  RateUs: undefined;
  ReferApp:undefined;
  UserProfile:undefined;
  Notification:undefined;
};
export type MastersSatckParamList={
  MastersOption:undefined;
  CompanyMaster:undefined;
  CompanyMasterAddEdit:{Id:string};
  BranchMaster:undefined;
  BranchMasterAddEdit:{Id:string};
  DepartmentMaster:undefined;
  DepartmentMasterAddEdit:{Id:string};
  DesignatonMaster:undefined;
  DesignationMaster:undefined;
  DesignationMasterAddEdit:{Id:string};
  SectionMaster:undefined;
  SectionMasterAddEdit:{Id:string};
  CategoryMaster:undefined;
  CategoryMasterAddEdit:{Id:string};
  GradeMaster:undefined;
  GradeMasterAddEdit:{Id:string};
  ShiftMaster:undefined;
  ShiftMasterAddEdit:{Id:string};
  HolidayMaster:undefined;
  HolidayMasterAddEdit:{Id:string};
  MachineMaster:undefined;
  MachineMasterAddEdit:{Id:string};
  EmployeeMaster:undefined;
  EmployeeMasterAddEdit:{Id:string};
}
const Tab = createBottomTabNavigator<AdminTabParamList>();
const ApprovalsStack=createNativeStackNavigator<ApprovalOptionList>();
const AdminReportStack=createNativeStackNavigator<AdminReportStackParamList>();
const AdminDailyReportStack=createNativeStackNavigator<AdminDailyOptionReportList>();
const AdminMonthlyReportStack=createNativeStackNavigator<AdminMonthlyOptionList>();
const AdminGPSReportStack=createNativeStackNavigator<AdminGPSReportOptionList>();
const AdminSalaryReportStack=createNativeStackNavigator<AdminSalaryOptionList>();
const AdminEntryOptionStack=createNativeStackNavigator<AdminEntryOptionList>();
const AdminMoreOptionStack=createNativeStackNavigator<AdminMoreStackParamList>();
const AdminMastersOptionStack=createNativeStackNavigator<MastersSatckParamList>();
const AdminDashboardTabNavigator = () => {
  return (
    <Tab.Navigator
    screenOptions={({ route }) => ({
      
      tabBarIcon: ({ focused }) => {
        let iconName;
        let iconColor = focused ? Colors.primary : Colors.disabled;
        let iconSize = focused ? 28 : 24;
        if (route.name === 'DashBoard') {
          iconName = focused ? require('../Android_icon/dashboard_footer.png') : require('../Android_icon/dashboard_footer.png');
        } else if (route.name === 'Approvals') {
          iconName = focused ? require('../Android_icon/approval_footer.png') : require('../Android_icon/approval_footer.png');
        } else if (route.name === 'Entry') {
          iconName = focused ? require('../Android_icon/entry_footer.png') : require('../Android_icon/entry_footer.png');
        } else if (route.name === 'Reports') {
          iconName = focused ? require('../Android_icon/report_footer.png') : require('../Android_icon/report_footer.png');
        }
         else if (route.name === 'More') {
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
      name="DashBoard"
      component={AdminDashboard}
      options={{
        headerStyle:{
          backgroundColor: Colors.primary,
         },
         headerTitleStyle:{
          color: Colors.textOnPrimary,
          fontWeight:'bold',
         },
      }}
      />
      <Tab.Screen
      name="Approvals"
      component={ApprovalStackNavigator}
      options={{
        headerShown:false
      }}
      />
      <Tab.Screen
      name="Entry"
      component={AdminEntryOptionnavigator}
      options={{
        headerShown:false
      }}
      />
      <Tab.Screen
      name="Reports"
      component={AdminReportOptionStackNavigator}
      options={{
        headerShown:false
      }}
      />
      <Tab.Screen
      name="More"
      component={AdminMoreOptionnavigator}
      options={{
      headerShown:false
      }}
      />
    </Tab.Navigator>
  )
}
const ApprovalStackNavigator=()=>{
  return(
    <ApprovalsStack.Navigator>
    <ApprovalsStack.Screen name="ApprovalOption" component={ApprovalOptionScreen} options={{headerShown:false}}/>
    <ApprovalsStack.Screen name="GPSApproval" component={GPSApprovalScreen} options={{headerShown:false}}/>
    <ApprovalsStack.Screen name="LeaveApproval" component={LeaveApprovalScreen} options={{headerShown:false}}/>
  </ApprovalsStack.Navigator>
  );
}
const AdminReportOptionStackNavigator=()=>{
  return(
    <AdminReportStack.Navigator>
      <AdminReportStack.Screen name='ReportOptions' component={ReportOptionsScreen} options={{headerShown:false}} />
      <AdminReportStack.Screen name='DailyReport' component={AdminDailyReportnavigator} options={{headerShown:false}}/>
      <AdminReportStack.Screen name='MonthlyReport' component={AdminMonthlyReportnavigator} options={{headerShown:false}}/>
      <AdminReportStack.Screen name='GPSReport' component={AdminGPSReportnavigator} options={{headerShown:false}}/>
      <AdminReportStack.Screen name='SalaryReport' component={AdnminSalaryReportnavigator} options={{headerShown:false}}/>
    </AdminReportStack.Navigator>
  );
}
const AdminDailyReportnavigator=()=>{
  return(
    <AdminDailyReportStack.Navigator>
      <AdminDailyReportStack.Screen name='AdminDailyReportOptionScreen' component={DailyReportOptionScreen} options={{headerShown:false}} />
      <AdminDailyReportStack.Screen name='AdminDailyAbsentReport' component={DailyAbsentReport} options={{headerShown:false}} />
      <AdminDailyReportStack.Screen name='AdminDailyAttendanceReport' component={DailyAttendanceReport} options={{headerShown:false}} />
      <AdminDailyReportStack.Screen name='AdminDailyEarlyDepartureReport' component={DailyEarlyDeparture} options={{headerShown:false}} />
      <AdminDailyReportStack.Screen name='AdminDailyLateArrivalReport' component={DailyLateArrivalReport} options={{headerShown:false}} />
      <AdminDailyReportStack.Screen name='AdminDailyLeaveReport' component={DailyLeaveReport} options={{headerShown:false}} />
      <AdminDailyReportStack.Screen name='AdminDailyMisPunchReport' component={DailyMispunchReport} options={{headerShown:false}} />
      <AdminDailyReportStack.Screen name='AdminDailyPresentReport' component={DailyPresentReport} options={{headerShown:false}} />
    </AdminDailyReportStack.Navigator>
  )
}
const AdminMonthlyReportnavigator=()=>{
  return(
    <AdminMonthlyReportStack.Navigator>
      <AdminMonthlyReportStack.Screen name='AdminMonthlyReportOptionScreen' component={MonthlyReportOption} options={{headerShown:false}} />
      <AdminMonthlyReportStack.Screen name='AdminMonthlySummaryReport' component={MonthlySummaryReport} options={{headerShown:false}} />
      <AdminMonthlyReportStack.Screen name='AdminMonthlyAbsentReport' component={MonthlyAbsentReport} options={{headerShown:false}} />
      <AdminMonthlyReportStack.Screen name='AdminMonthlyAttendanceReport' component={MonthlyAttendanceReport} options={{headerShown:false}} />
      <AdminMonthlyReportStack.Screen name='AdminMonthlyEarlyDepatureReport' component={MonthlyEarlyDeparture} options={{headerShown:false}} />
      <AdminMonthlyReportStack.Screen name='AdminMonthlyLateArrivalReport' component={MonthlyLateArrivalReport} options={{headerShown:false}} />
      <AdminMonthlyReportStack.Screen name='AdminMonthlyLeaveReport' component={MonthlyLeaveReport} options={{headerShown:false}} />
      <AdminMonthlyReportStack.Screen name='AdminMonthlyMissingPunchReport' component={MonthlyMispunchReport} options={{headerShown:false}} />
      <AdminMonthlyReportStack.Screen name='AdminMonthlyPresentReport' component={MonthlyPresentReport} options={{headerShown:false}} />
    </AdminMonthlyReportStack.Navigator>
  )
}
const AdminGPSReportnavigator=()=>{
  return(
    <AdminGPSReportStack.Navigator>
      <AdminGPSReportStack.Screen name="GPSReportOptionScreen" component={GPSPunchReportOption} options={{headerShown:false}}></AdminGPSReportStack.Screen>
      <AdminGPSReportStack.Screen name="GPSTrackReport" component={GPSMonthlyPunchReport} options={{headerShown:false}}></AdminGPSReportStack.Screen>
    </AdminGPSReportStack.Navigator>
  )
}
const AdnminSalaryReportnavigator=()=>{
  return(
    <AdminSalaryReportStack.Navigator>
      <AdminSalaryReportStack.Screen name="AdminSalaryReportOptionScreen"component={SalaryReportOption} options={{headerShown:false}} />
      <AdminSalaryReportStack.Screen name='AdminSalaryReportScreen' component={SalaryRegister} options={{headerShown:false}} />
      <AdminSalaryReportStack.Screen name='AdminPaySlipReportScreen' component={PaySlipReport} options={{headerShown:false}} />
    </AdminSalaryReportStack.Navigator>
  )
}
const AdminEntryOptionnavigator=()=>{
  return(
    <AdminEntryOptionStack.Navigator>
      <AdminEntryOptionStack.Screen name="AdminEntryOptionScreen" component={AdminEntryOption} options={{headerShown:false}} />
      <AdminEntryOptionStack.Screen name="AdminLeaveApplication" component={LeavApplication} options={{headerShown:false}} />
      <AdminEntryOptionStack.Screen name="AdminManualPunch" component={ManualPunch} options={{headerShown:false}} />
    </AdminEntryOptionStack.Navigator>
  );
}
const AdminMoreOptionnavigator=()=>
{
  return(
    <AdminMoreOptionStack.Navigator>
      <AdminMoreOptionStack.Screen name="AdminMoreScreen" component={AdminMoreOption} options={{headerShown:false}}/>
      <AdminMoreOptionStack.Screen name='AccessControl' component={AccessControl} options={{headerShown:false}}/>
      <AdminMoreOptionStack.Screen name='ChangePassword' component={ChangePassword} options={{headerShown:false}}/>
      <AdminMoreOptionStack.Screen name='DeviceManagement' component={DeviceManagement} options={{headerShown:false}}/>
      <AdminMoreOptionStack.Screen name='HelpSupport' component={HelpSupport} options={{headerShown:false}}/>
      <AdminMoreOptionStack.Screen name='Masters' component={AdminMasternavigator} options={{headerShown:false}}/>
      <AdminMoreOptionStack.Screen name='Notification' component={Notification} options={{headerShown:false}}/>
      <AdminMoreOptionStack.Screen name='PrivacyPolicy' component={PrivacyPolicy} options={{headerShown:false}}/>
      <AdminMoreOptionStack.Screen name='RateUs' component={RateUs} options={{headerShown:false}}/>
      <AdminMoreOptionStack.Screen name='ReferApp' component={ReferToYourFriend} options={{headerShown:false}}/>
      <AdminMoreOptionStack.Screen name='UserProfile' component={UserProfile} options={{headerShown:false}}/>
    </AdminMoreOptionStack.Navigator>
  )
}
const AdminMasternavigator=()=>{
 return(
  <AdminMastersOptionStack.Navigator>
  <AdminMastersOptionStack.Screen name='MastersOption' component={Masters} options={{headerShown:false}}/>
  <AdminMastersOptionStack.Screen name='CompanyMaster' component={CompanyMasters} options={{headerShown:false}}/>
  <AdminMastersOptionStack.Screen name='CompanyMasterAddEdit' component={CompanyMasterAddEdit} options={{headerShown:false}}/>
  <AdminMastersOptionStack.Screen name='BranchMaster' component={BranchMaster} options={{headerShown:false}}/>
  <AdminMastersOptionStack.Screen name='BranchMasterAddEdit' component={BranchMasterAddEdit} options={{headerShown:false}}/>
  <AdminMastersOptionStack.Screen name='CategoryMaster' component={CategoryMaster} options={{headerShown:false}}/>
  <AdminMastersOptionStack.Screen name='CategoryMasterAddEdit' component={CategoryMasterAddEdit} options={{headerShown:false}}/>
  <AdminMastersOptionStack.Screen name='DepartmentMaster' component={DepartmentMaster} options={{headerShown:false}}/>
  <AdminMastersOptionStack.Screen name='DepartmentMasterAddEdit' component={DepartmentMasterAddEdit} options={{headerShown:false}}/>
  <AdminMastersOptionStack.Screen name='DesignationMaster' component={DesignationMaster} options={{headerShown:false}}/>
  <AdminMastersOptionStack.Screen name='DesignationMasterAddEdit' component={DesignationMasterAddEdit} options={{headerShown:false}}/>
  <AdminMastersOptionStack.Screen name='EmployeeMaster' component={EmployeeMaster} options={{headerShown:false}}/>
  <AdminMastersOptionStack.Screen name='EmployeeMasterAddEdit' component={EmployeeMasterAddEdit} options={{headerShown:false}}/>
  <AdminMastersOptionStack.Screen name='GradeMaster' component={GradeMaster} options={{headerShown:false}}/>
  <AdminMastersOptionStack.Screen name='GradeMasterAddEdit' component={GradeMasterAddEdit} options={{headerShown:false}}/>
  <AdminMastersOptionStack.Screen name='HolidayMaster' component={HolidayMaster} options={{headerShown:false}}/>
  <AdminMastersOptionStack.Screen name='HolidayMasterAddEdit' component={HolidayMasterAddEdit} options={{headerShown:false}}/>
  <AdminMastersOptionStack.Screen name='MachineMaster' component={MachineMaster} options={{headerShown:false}}/>
  <AdminMastersOptionStack.Screen name='MachineMasterAddEdit' component={MachineMasterAddEdit} options={{headerShown:false}}/>
  <AdminMastersOptionStack.Screen name='SectionMaster' component={SectionMaster} options={{headerShown:false}}/>
  <AdminMastersOptionStack.Screen name='SectionMasterAddEdit' component={SectionMasterAddEdit} options={{headerShown:false}}/>
  <AdminMastersOptionStack.Screen name='ShiftMaster' component={ShiftMaster} options={{headerShown:false}}/>
  <AdminMastersOptionStack.Screen name='ShiftMasterAddEdit' component={ShiftMasterAddEdit} options={{headerShown:false}}/>
</AdminMastersOptionStack.Navigator>
 )
}
export default AdminDashboardTabNavigator
