import React from "react";
import { View, Text, StyleSheet, Button } from "react-native";
import { useNavigation, StackActions } from "@react-navigation/native";

export default function Outra() {
  const navigation = useNavigation();

  function handleHome() {
    navigation.dispatch(StackActions.popToTop());
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Página Outra</Text>

      <Button
        title="Ir para Home"
        onPress ={handleHome}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },
});
