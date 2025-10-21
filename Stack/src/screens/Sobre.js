import React from "react";
import { View, Text, StyleSheet, Button } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";

export default function Sobre() {
  const route = useRoute();
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Página Sobre</Text>
      <Text style={styles.subtitulo}>Parâmetros importados:</Text>

      <Text style={styles.texto}>Nome: {route.params?.nome}</Text>
      <Text style={styles.texto}>Email: {route.params?.email}</Text>

      <Button
        title="Ir para página 'Outra'"
        onPress={() => navigation.navigate('Outra')}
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
    marginBottom: 10,
  },
  subtitulo: {
    fontSize: 18,
    marginBottom: 10,
  },
  texto: {
    fontSize: 16,
    marginBottom: 5,
  },
});
