import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { UserRole } from "@core/constants/roles";
import { RouteProp } from "@react-navigation/native";

type RegisterRouteProp = RouteProp<
  { Register: { role: UserRole } },
  "Register"
>;

interface Props {
  route: RegisterRouteProp;
}

const RegisterScreen = ({ route }: Props) => {
  const { role } = route.params ?? { role: "guess" };
  return (
    <View style={styles.center}>
      <Text style={styles.title}>Waitress App</Text>
      <Text>Register as: {role}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
  },
});

export default RegisterScreen;
