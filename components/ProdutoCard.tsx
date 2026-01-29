import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface Props {
  nome: string;
  preco: number;
}

const ProdutoCard: React.FC<Props> = ({ nome, preco }) => {
  return (
    <View style={styles.card}>
      <Text style={styles.nome}>{nome}</Text>
      <Text style={styles.preco}>R$ {preco.toFixed(2)}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 15,
    borderBottomWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#f9f9f9",
    marginRight: 10,
    width: 140,
    height: 80,
    borderRadius: 8,
  },
  nome: {
    fontSize: 18,
    fontWeight: "bold",
  },
  preco: {
    fontSize: 16,
    color: "green",
    marginTop: 4,
    fontWeight: "bold",
  },
});

export default ProdutoCard;
