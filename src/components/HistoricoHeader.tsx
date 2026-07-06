import { Component } from "react";
import { View, Text, StyleSheet } from "react-native";

export const HistoricoHeader = ()=> {
    return (      
      <View>
        <Text style={styles.titulo}>Histórico</Text>
        <View style={styles.header}>
            <Text style={styles.textoHeader}>Nota 1</Text>
            <Text style={styles.textoHeader}>Nota 2</Text>
            <Text style={styles.textoHeader}>Nota 3</Text>
            <Text style={styles.textoHeader}>Media</Text>
            <Text style={styles.textoHeader}>Situação</Text>
        </View>
      </View>
    );
}

const styles = StyleSheet.create({
  header: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f89a42',
    marginBottom: 20,
    padding: 10,
    borderRadius: 5,
  },
   titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  textoHeader: {
    fontSize: 20,
    fontWeight: 'bold',
    backgroundColor:'#f89a42',
  },
  
});
