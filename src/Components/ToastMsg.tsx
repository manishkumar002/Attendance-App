import { ToastAndroid } from "react-native";

export const toastMsg=(msg:string)=>
  {
    ToastAndroid.showWithGravityAndOffset(
      msg,
    ToastAndroid.LONG,
    ToastAndroid.BOTTOM,
    0,
    0 
      );
  }