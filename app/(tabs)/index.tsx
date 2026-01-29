import React, { useEffect, useState } from "react";
import {
  Button,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import ProdutoCard from "../../components/ProdutoCard";

const produtos = [
  { id: "1", nome: "Produto 1", preco: 10.0 },
  { id: "2", nome: "Produto 2", preco: 20.0 },
  { id: "3", nome: "Produto 3", preco: 30.0 },
  { id: "4", nome: "Produto 4", preco: 35.0 },
  { id: "5", nome: "Produto 5", preco: 40.0 },
  { id: "6", nome: "Produto 6", preco: 50.0 },
  { id: "7", nome: "Produto 7", preco: 54.0 },
  { id: "8", nome: "Produto 8", preco: 55.0 },
  { id: "9", nome: "Produto 9", preco: 60.0 },
  { id: "10", nome: "Produto 10", preco: 70.0 },
  // Adicione mais itens...
];

const ITEM_ALTURA = 80; // Altura fixa para getItemLayout
const ITEM_LARGURA = 160; // Largura total: 140 (item) + 10 (marginRight) + 10 (separator)

const getItemLayout = (_: any, index: number) => ({
  length: ITEM_LARGURA,
  offset: ITEM_LARGURA * index,
  index,
});

const Header = ({ isHorizontal }: { isHorizontal: boolean }) => (
  <View style={styles.header}>
    <Text style={styles.headerText}>
      {isHorizontal
        ? "Lista Horizontal (≤5 itens)"
        : "Lista Vertical (>5 itens)"}
    </Text>
  </View>
);

const Separator = () => <View style={styles.separator} />;

export default function App() {
  const [ehHorizontal, setEhHorizontal] = useState(true);
  const [filtroPreco, setFiltroPreco] = useState(""); // 🆕 Filtro preço
  const [produtosFiltrados, setProdutosFiltrados] = useState(produtos); // 🆕 Lista filtrada

  // ✅ Auto-muda baseado no tamanho dos dados
  useEffect(() => {
    //  console.log("Filtro:", filtroPreco); // 🆕 DEBUG
    let limite = Infinity;
    if (filtroPreco) {
      limite = parseFloat(filtroPreco);
      if (isNaN(limite)) limite = Infinity;
    }
    const filtrados = produtos.filter(
      (p) => p.preco <= (parseFloat(filtroPreco) || Infinity),
    );
    setProdutosFiltrados(filtrados);
  }, [filtroPreco]);

  useEffect(() => {
    setEhHorizontal(produtos.length <= 5); // Com 10 itens → vertical
  }, []);

  const alternarOrientacao = () => {
    setEhHorizontal(!ehHorizontal);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Lista de Produtos (Auto-Orientação)</Text>
      <TextInput //  🆕 ANTES do Button!
        style={styles.inputFiltro}
        placeholder="Filtro max preço (ex: 50)"
        value={filtroPreco}
        onChangeText={setFiltroPreco}
        keyboardType="numeric"
      />

      <Button // ✅ Adicione <Button
        title={`Alternar: ${ehHorizontal ? "Vertical" : "Horizontal"}`}
        onPress={alternarOrientacao}
      />

      <FlatList
        data={produtosFiltrados}
        renderItem={({ item }) => (
          <ProdutoCard nome={item.nome} preco={item.preco} />
        )}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={Separator}
        ListHeaderComponent={() => <Header isHorizontal={ehHorizontal} />}
        horizontal={ehHorizontal}
        pagingEnabled={ehHorizontal}
        decelerationRate={ehHorizontal ? "fast" : "normal"}
        showsHorizontalScrollIndicator={ehHorizontal ? false : true}
        getItemLayout={getItemLayout}
        removeClippedSubviews={true}
        style={
          ehHorizontal ? styles.flatlistHorizontal : styles.flatlistVertical
        } // ✅ Diferentes estilos
        key={ehHorizontal ? "horizontal" : "vertical"} // ✅ Força re-render
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  titulo: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  flatlistHorizontal: { flex: 1 },
  flatlistVertical: { flex: 1 },
  inputFiltro: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 12,
    marginVertical: 10,
    borderRadius: 8,
    fontSize: 16,
  },
  /*
  item: {
    padding: 15,
    borderBottomWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#f9f9f9",
    marginRight: 10, // ✅ Fixo para horizontal (vertical ignora)
    //    width: ehHorizontal ? 140 : "100%", // ✅ Dinâmico (styles usa estado do componente)
    height: ITEM_ALTURA,
  },
  nome: { fontSize: 18 },
  preco: { fontSize: 16, color: "green", fontWeight: "bold" },
  separator: {
    width: 1,
    backgroundColor: "#ddd",
    marginHorizontal: 5,
  },
  */
  header: {
    padding: 15,
    backgroundColor: "#4CAF50",
    borderRadius: 8,
    marginBottom: 10,
    alignItems: "center",
  },
  headerText: { color: "white", fontSize: 18, fontWeight: "bold" },
});
