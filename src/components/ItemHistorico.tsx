import React, {Component} from "react";
import { View, Text, StyleSheet } from "react-native";
import { Registro } from "../types/registro";


interface ItemHistoricoProps {
  data: Registro;
}

export class ItemHistorico extends Component <ItemHistoricoProps> {
  render() {
    const { data } = this.props;
    return (
                
    <View style={[styles.areaRegistro, { backgroundColor: data.situacao === 'Aprovado' ? '#71ec75' : data.situacao === 'Recuperação' ? '#f5d166' : '#fa6c62' }]}>
      <Text style={styles.textoRegistro}>{this.props.data.nota1}</Text>
      <Text style={styles.textoRegistro}>{this.props.data.nota2}</Text>
      <Text style={styles.textoRegistro}>{this.props.data.nota3}</Text>
      <Text style={styles.textoRegistro}>{this.props.data.media.toFixed(2)}</Text>
      <Text style={styles.textoRegistro}>{this.props.data.situacao}</Text>
    </View>
    );
  }
}


const styles = StyleSheet.create({
  areaRegistro: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    padding: 10,
    
  },
  textoRegistro: {
    fontSize: 18,
  }
});
