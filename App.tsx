import React, { Component, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Registro } from './src/types/registro';
import { ItemHistorico } from './src/components/ItemHistorico';
import { CardResultado } from './src/components/CardResultdo';
import { HistoricoHeader } from './src/components/HistoricoHeader';


const registro: Registro[] = [];

const formData = [{ id: 'form' }]; //só para renderizar o formulário no FlatList

export default function App() {

  const [nota1, setNota1] = useState<number>(0);
  const [nota2, setNota2] = useState<number>(0);
  const [nota3, setNota3] = useState<number>(0);

  const [media, setMedia] = useState<number>();
  const [situacao, setSituacao] = useState<string>();

  const [listaRegistro, setListaRegistro] = useState<Registro[]>(registro);
 
  const converteValor = (texto :string) => {
    const numeroConvertido = Number(texto);
    return numeroConvertido;
  };

  const calcularMedia = (nota1: number, nota2: number, nota3: number) => {
    if(isNaN(nota1) || isNaN(nota2) || isNaN(nota3) || nota1 < 0 || nota2 < 0 || nota3 < 0 || nota1 > 10 || nota2 > 10 || nota3 > 10){
        
      alert('Digite apenas números entre 0 e 10.');
      return;
    }
    const media = (nota1 + nota2 + nota3) / 3;
    let situacao = '';

    if (media >= 7) {
      situacao = 'Aprovado';
    } else if (media >= 5) {
      situacao = 'Recuperação';
    } else {
      situacao = 'Reprovado';
    }

    const novoRegistro: Registro = {
      id: Math.random().toString(),
      nota1,
      nota2,
      nota3,
      media,
      situacao,
    };

    setMedia(media);
    setSituacao(situacao);
    setListaRegistro([...listaRegistro, novoRegistro]);
  };

  
  const renderForm = () => {
    return (
      <View style={styles.container1}>                    

        <TextInput
          placeholder='Digite a nota 1'
          onChangeText={(valor) => setNota1(converteValor(valor))}
          style={styles.input}
        />
        <TextInput
          placeholder='Digite a nota 2'
          onChangeText={(valor) =>setNota2(converteValor(valor))}
          style={styles.input}
        />
        <TextInput
          placeholder='Digite a nota 3'
          onChangeText={(valor) =>setNota3(converteValor(valor))}
          style={styles.input}
        />
        <TouchableOpacity onPress={() => calcularMedia(nota1, nota2, nota3)} style={styles.button}>
          <Text style={styles.buttonText}>Calcular</Text>
        </TouchableOpacity>
      </View>
    );
  };

  const renderCard = () => {
    return (
      <CardResultado
        media={media}
        situacao={situacao}
      />
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={formData}
        renderItem={() => renderForm()}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={<Text style={styles.titulo}>Calcule sua Média</Text>}
        // ItemSeparatorComponent={() => <View style={styles.separador} />}
      />
      <FlatList
        data={[{ media, situacao }]}
        renderItem={renderCard}
        ListHeaderComponent={<Text style={styles.titulo}>Resultado</Text>}
        // ItemSeparatorComponent={() => <View style={styles.separador} />}
      />
       <FlatList
        data={listaRegistro}
        renderItem={({item}) => <ItemHistorico data={item}/> }
        keyExtractor={(item) => item.id} 
        ListHeaderComponent={<HistoricoHeader />}
        // ItemSeparatorComponent={() => <View  />}
      />
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#ffffff',
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  container1: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  input: {
    padding:10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    marginBottom: 10,
    width: '50%',
  },
  button:{
    backgroundColor: '#f89a42',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
    width: '50%',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
 
});

