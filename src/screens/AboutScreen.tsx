import React from "react";
import { View, Text, StyleSheet } from "react-native";

export const AboutScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Acerca de</Text>

      <View style={styles.card}>
        <Text style={styles.appTitle}>Horizonte Tech</Text>

        <Text style={styles.description}>
          Aplicación móvil desarrollada con React Native, Stack Navigator y
          Bottom Tabs para demostrar navegación entre pantallas y paso de datos
          mediante parámetros.
        </Text>

        <View style={styles.row}>
          <Text style={styles.label}>Integrante 1</Text>
          <Text style={styles.value}>Edwin Albarracín</Text>
        </View>

       

        <View style={styles.row}>
          <Text style={styles.label}>Carrera</Text>
          <Text style={styles.value}>Ingeniería Informática</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Materia</Text>
          <Text style={styles.value}>Desarrollo Para Aplicaciones Móviles</Text>
        </View>


        <Text style={styles.footer}>
          Educación de calidad mediante soluciones tecnológicas.
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 18,
    backgroundColor: "#F5F5F5",
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#1e0389",
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 20,
    elevation: 3,
  },

  appTitle: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    color: "#1e0389",
  },

  description: {
    textAlign: "center",
    color: "#555555",
    marginTop: 8,
    marginBottom: 24,
    lineHeight: 20,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#E0E0E0",
    paddingVertical: 12,
  },

  label: {
    color: "#555555",
    fontSize: 14,
  },

  value: {
    fontWeight: "bold",
    color: "#222222",
    fontSize: 14,
    maxWidth: "55%",
    textAlign: "right",
  },

  footer: {
    marginTop: 18,
    textAlign: "center",
    color: "#1e0389",
    fontWeight: "bold",
  },
});