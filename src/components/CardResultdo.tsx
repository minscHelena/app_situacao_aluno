import { View, Text, StyleSheet } from "react-native";

type CardProps = {
  media: number,
  situacao: string,
};
export const CardResultado = ({ media, situacao }: CardProps) => {

  return (
    <View style={styles.card}>
      <Text style={styles.textoCard}>Média: {media}</Text>
      <Text style={styles.textoCard}>Situação: {situacao}</Text>
    </View>
  );
 
}
const styles = StyleSheet.create({
    card:{
        backgroundColor: '#fcc67f',
        padding: 20,
        borderRadius: 25,
        alignItems: 'center',
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        margin:20,
        width:'80%',
        height: '100%',
        alignSelf: 'center',
    },
    textoCard: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#fff',
    },
  });