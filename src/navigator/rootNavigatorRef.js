import React from "react";
import { DrawerActions } from "@react-navigation/native";
export const navigationRef = React.createRef();

export function navigate(name, params) {
  //@ts-ignore
  navigationRef.current?.navigate(name, params);
}

export function reset(name, params) {
  //@ts-ignore
  navigationRef.current?.reset({
    index: 0,
    routes: [{ name: name, params: params }],
  });
}

export function replace(name, params) {
  //@ts-ignore
  navigationRef.current?.replace({
    index: 0,
    routes: [{ name: name, params: params }],
  });
}

export function goBack() {
  //@ts-ignore
  navigationRef.current?.goBack();
}

export function pop() {
  //@ts-ignore
  navigationRef.current?.pop();
}
/*
export function openDrawer() {
  //@ts-ignore
  navigationRef.current?.dispatch(DrawerActions.openDrawer());
}

export function closeDrawer() {
  //@ts-ignore
  navigationRef.current?.dispatch(DrawerActions.closeDrawer());
}

export function toggleDrawer() {
  //@ts-ignore
  navigationRef.current?.dispatch(DrawerActions.toggleDrawer());
}
*/