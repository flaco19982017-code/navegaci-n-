import React from "react";
import { Text } from "react-native";

import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import { ListScreen } from "../screens/ListScreen";
import { DetailScreen } from "../screens/DetailScreen";
import { AboutScreen } from "../screens/AboutScreen";

import {
  CatalogStackParamList,
  RootTabParamList,
} from "./typesNavigator";

const Stack = createStackNavigator<CatalogStackParamList>();
const Tab = createBottomTabNavigator<RootTabParamList>();

const CatalogStackNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="List"
      screenOptions={{
        headerStyle: {
          backgroundColor: "#1e0389",
        },
        headerTintColor: "#FFFFFF",
        headerTitleStyle: {
          fontWeight: "bold",
        },
      }}
    >
      <Stack.Screen
        name="List"
        component={ListScreen}
        options={{ title: "Catálogo" }}
      />

      <Stack.Screen
        name="Detail"
        component={DetailScreen}
        options={{ title: "Detalle" }}
      />
    </Stack.Navigator>
  );
};

export const StackNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#1e0389",
        tabBarInactiveTintColor: "#777777",
        tabBarStyle: {
          backgroundColor: "#FFFFFF",
          height: 65,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "bold",
        },
      }}
    >
      <Tab.Screen
        name="Catalog"
        component={CatalogStackNavigator}
        options={{
          title: "Catálogo",
          tabBarIcon: () => <Text style={{ fontSize: 22 }}>▦</Text>,
        }}
      />

      <Tab.Screen
        name="About"
        component={AboutScreen}
        options={{
          title: "Acerca de",
          tabBarIcon: () => <Text style={{ fontSize: 22 }}>ⓘ</Text>,
        }}
      />
    </Tab.Navigator>
  );
};