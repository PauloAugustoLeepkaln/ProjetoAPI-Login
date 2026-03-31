import React from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  Platform,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

// 1. ADICIONADO: { navigation } nos parâmetros da função
export default function TelaInicial({ navigation }) {
  const categorias = [
    "Bovinos",
    "Equinos",
    "Cães e Gatos",
    "Suínos",
    "Pragas",
    "Agricultura",
    "Aves",
    "Ovinos",
  ];

  const destaques = [
    { id: 1, nome: "Ibazone 10%", preco: "R$ 45,90", desconto: "12% off" },
    { id: 2, nome: "Petiscão Colágeno", preco: "R$ 29,90", desconto: null },
    { id: 3, nome: "Febrax Injetável", preco: "R$ 85,00", desconto: null },
    { id: 4, nome: "Ração Max", preco: "R$ 120,00", desconto: "42% off" },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Cabeçalho Verde */}
      <View style={styles.header}>
        {/* Topo do Cabeçalho: Menu, Logo e Carrinho */}
        <View style={styles.headerTop}>
          <TouchableOpacity>
            <Ionicons name="menu" size={28} color="#fff" />
          </TouchableOpacity>

          <Text style={styles.logoText}>
            loja agropecuária<Text style={styles.logoComBr}>.com.br</Text>
          </Text>

          <View style={styles.headerIcons}>
            {/* 2. ADICIONADO: onPress no botão do usuário para navegar para o Login */}
            <TouchableOpacity 
              style={styles.iconButton}
              onPress={() => navigation.navigate("Login")}
            >
              <Ionicons name="person-outline" size={24} color="#fff" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.iconButton}>
              <Ionicons name="cart-outline" size={24} color="#fff" />
              {/* Badge de quantidade no carrinho */}
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>0</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Barra de Pesquisa */}
        <View style={styles.searchBar}>
          <TextInput
            style={styles.searchInput}
            placeholder="Olá, o que você precisa hoje?"
            placeholderTextColor="#888"
          />
          <TouchableOpacity>
            <Ionicons
              name="search"
              size={20}
              color="#f05a28"
              style={styles.searchIcon}
            />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        style={styles.mainScroll}
      >
        {/* Banner Promocional Principal */}
        <View style={styles.bannerContainer}>
          <View style={styles.bannerBackground}>
            <Text style={styles.bannerTitle}>DEFESA TOTAL:</Text>
            <Text style={styles.bannerSubtitle}>
              INSTALAÇÕES E PATRIMÔNIO PROTEGIDOS.
            </Text>
            <View style={styles.bannerPill}>
              <Text style={styles.bannerPillText}>
                O choque contra moscas...
              </Text>
            </View>
          </View>
          {/* Indicadores do carrossel do banner */}
          <View style={styles.carouselDots}>
            <View style={[styles.dot, styles.dotActive]} />
            <View style={styles.dot} />
            <View style={styles.dot} />
            <View style={styles.dot} />
          </View>
        </View>

        {/* Carrossel de Categorias (Rolagem Horizontal) */}
        <View style={styles.categoriesWrapper}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesContainer}
          >
            {categorias.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={styles.categoryItem}
                activeOpacity={0.7}
              >
                <View style={styles.categoryCircle}>
                  <Ionicons name="image-outline" size={24} color="#aaa" />
                </View>
                <Text style={styles.categoryText}>{item}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Destaques do Mês */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Destaques do Mês</Text>
          <Text style={styles.sectionSubtitle}>
            Produtos em alta para você aproveitar
          </Text>

          {/* Grid de Produtos (2 colunas) */}
          <View style={styles.productsGrid}>
            {destaques.map((produto) => (
              <TouchableOpacity
                key={produto.id}
                style={styles.productCard}
                activeOpacity={0.8}
              >
                <View style={styles.productImageContainer}>
                  {/* Placeholder da Imagem */}
                  <View style={styles.productImagePlaceholder} />

                  {/* Faixa de Desconto (Renderiza apenas se houver desconto) */}
                  {produto.desconto && (
                    <View style={styles.discountBadge}>
                      <Text style={styles.discountText}>
                        {produto.desconto}
                      </Text>
                    </View>
                  )}
                </View>

                <View style={styles.productInfo}>
                  <Text style={styles.productName} numberOfLines={2}>
                    {produto.nome}
                  </Text>
                  <Text style={styles.productPrice}>{produto.preco}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#1f8946", // Cor de fundo da área segura (para preencher o topo no iOS)
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  header: {
    backgroundColor: "#1f8946", // Verde principal da loja
    paddingHorizontal: 15,
    paddingBottom: 15,
    paddingTop: 10,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  logoText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
  logoComBr: {
    fontSize: 12,
    fontWeight: "normal",
  },
  headerIcons: {
    flexDirection: "row",
  },
  iconButton: {
    marginLeft: 15,
    position: "relative",
  },
  cartBadge: {
    position: "absolute",
    top: -5,
    right: -8,
    backgroundColor: "#f05a28", // Laranja do carrinho
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  cartBadgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "bold",
  },
  searchBar: {
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 25,
    paddingHorizontal: 15,
    height: 45,
  },
  searchInput: {
    flex: 1,
    height: "100%",
    fontSize: 15,
    color: "#333",
  },
  searchIcon: {
    marginLeft: 10,
  },
  mainScroll: {
    backgroundColor: "#fff",
    flex: 1,
  },
  bannerContainer: {
    width: "100%",
    paddingHorizontal: 15,
    paddingTop: 15,
  },
  bannerBackground: {
    backgroundColor: "#1c3481", // Azul escuro do banner
    borderRadius: 8,
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 140,
  },
  bannerTitle: {
    color: "#c9f02c", // Verde limão
    fontSize: 28,
    fontWeight: "900",
  },
  bannerSubtitle: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 5,
  },
  bannerPill: {
    backgroundColor: "#fff",
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 20,
    marginTop: 10,
  },
  bannerPillText: {
    color: "#1c3481",
    fontSize: 12,
    fontWeight: "bold",
  },
  carouselDots: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 10,
  },
  dot: {
    width: 25,
    height: 4,
    backgroundColor: "#ccc",
    marginHorizontal: 3,
    borderRadius: 2,
  },
  dotActive: {
    backgroundColor: "#666",
  },
  categoriesWrapper: {
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
    paddingVertical: 15,
  },
  categoriesContainer: {
    paddingHorizontal: 10,
  },
  categoryItem: {
    alignItems: "center",
    marginHorizontal: 12,
    width: 65,
  },
  categoryCircle: {
    width: 65,
    height: 65,
    borderRadius: 35,
    backgroundColor: "#f5f5f5", // Fundo cinza claro para as imagens circulares
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#e5e5e5",
  },
  categoryText: {
    fontSize: 12,
    color: "#333",
    fontWeight: "500",
    textAlign: "center",
  },
  sectionContainer: {
    paddingHorizontal: 15,
    paddingVertical: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  sectionSubtitle: {
    fontSize: 14,
    color: "#888",
    marginBottom: 15,
  },
  productsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  productCard: {
    width: "48%", // Garante duas colunas com um pequeno espaço no meio
    backgroundColor: "#fff",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#eee",
    marginBottom: 15,
    overflow: "hidden", // Importante para manter a borda arredondada
  },
  productImageContainer: {
    position: "relative",
    width: "100%",
    height: 140,
    backgroundColor: "#f9f9f9",
  },
  productImagePlaceholder: {
    flex: 1,
  },
  discountBadge: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#2e9e5b", // Verde da faixa de desconto
    paddingVertical: 4,
    alignItems: "center",
  },
  discountText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "bold",
  },
  productInfo: {
    padding: 10,
  },
  productName: {
    fontSize: 13,
    color: "#444",
    marginBottom: 6,
    height: 35, // Altura fixa para alinhar os preços independentemente do tamanho do nome
  },
  productPrice: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
});