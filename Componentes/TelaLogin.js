import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
} from "react-native";

// 1. ADICIONADO: { navigation } nos parâmetros da função
export default function TelaLogin({ navigation }) {
  return (
    <View style={styles.container}>
      <StatusBar style="auto" />

      {/*Logo*/}
      <View style={styles.logoContainer}>
        <View style={styles.logoPlaceholder}>
          <Text style={styles.logoText}>S2</Text>
        </View>
      </View>

      {/*Login*/}
      <View style={styles.card}>
        {/* Campo E-mail/Usuário */}
        <Text style={styles.label}>Nome de usuário ou endereço de e-mail</Text>
        <TextInput
          style={[styles.input, styles.inputFocused]}
          autoCapitalize="none"
          keyboardType="email-address"
        />

        {/*Senha*/}
        <Text style={styles.label}>Senha</Text>
        <TextInput style={styles.input} secureTextEntry={true} />

        {/* Checkbox e Botão */}
        <View style={styles.actionRow}>
          <TouchableOpacity
            style={styles.checkboxContainer}
            activeOpacity={0.7}
          >
            {/* Simulando um checkbox visualmente */}
            <View style={styles.checkbox} />
            <Text style={styles.checkboxText}>Lembrar-me</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.button} activeOpacity={0.8}>
            <Text style={styles.buttonText}>Acessar</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Links de Rodapé */}
      <View style={styles.footerLinks}>
        <TouchableOpacity activeOpacity={0.6}>
          <Text style={styles.linkText}>Perdeu a senha?</Text>
        </TouchableOpacity>

        {/* 2. ADICIONADO: navigation.navigate("Inicial") neste botão */}
        <TouchableOpacity
          style={styles.backLinkContainer}
          activeOpacity={0.6}
          onPress={() => navigation.navigate("Inicial")} // <--- O redirecionamento aqui!
        >
          <Text style={styles.linkText}>← Voltar para o site</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f1f1f1", // Cor de fundo cinza claro exata da imagem
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  logoContainer: {
    marginBottom: 30,
  },
  // Simulação do logotipo amarelo
  logoPlaceholder: {
    width: 70,
    height: 70,
    backgroundColor: "#f1c40f",
    justifyContent: "center",
    alignItems: "center",
    transform: [{ rotate: "45deg" }],
    borderRadius: 8,
  },
  logoText: {
    transform: [{ rotate: "-45deg" }],
    color: "#fff",
    fontWeight: "bold",
    fontSize: 20,
  },
  card: {
    backgroundColor: "#ffffff",
    width: "100%",
    maxWidth: 340, // Mantém o card com um tamanho contido em telas grandes
    padding: 24,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2, // Sombra para Android
    borderWidth: 1,
    borderColor: "#e5e5e5",
  },
  label: {
    fontSize: 14,
    color: "#3c434a",
    marginBottom: 8,
    fontWeight: "400",
  },
  input: {
    borderWidth: 1,
    borderColor: "#dcd7ca",
    backgroundColor: "#ffffff",
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    marginBottom: 16,
    color: "#3c434a",
  },
  // Destaca a borda de azul simulando o campo selecionado na imagem
  inputFocused: {
    borderColor: "#2271b1",
    shadowColor: "#2271b1",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 2,
    elevation: 1,
  },
  actionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
  },
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  checkbox: {
    width: 16,
    height: 16,
    borderWidth: 1,
    borderColor: "#8c8f94",
    marginRight: 8,
    backgroundColor: "#fff",
    borderRadius: 2,
  },
  checkboxText: {
    fontSize: 13,
    color: "#3c434a",
  },
  button: {
    backgroundColor: "#135e96", // Tom de azul do botão
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 3,
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "500",
  },
  footerLinks: {
    marginTop: 24,
    width: "100%",
    maxWidth: 340,
    alignItems: "flex-start",
  },
  linkText: {
    color: "#50575e",
    fontSize: 14,
    marginBottom: 16,
  },
  backLinkContainer: {
    marginTop: 4,
  },
});
