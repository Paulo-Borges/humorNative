import { useNavigation } from "@react-navigation/native";
import { StyleSheet, Text, TextInput, View } from "react-native";
import { INavigationScreenProps } from "../Routes";
import { Header } from "../shared/components/Header";
import { Footer } from "../shared/components/Footer";
import { BaseInput } from "../shared/components/BaseInput";
import { theme } from "../shared/themes/Theme";

export const HomePage = () => {
  const navigation = useNavigation<INavigationScreenProps>();

  return (
    <>
      <Header name="Borges" />

      <View style={{ flex: 1 }} />

      <Footer>
        <View style={styles.footerContainer}>
          <Text style={styles.footerTitle}>Qual é o seu Nome?</Text>
          <BaseInput
            label="Nome"
            asButton
            onPress={() => navigation.navigate("setUserName")}
          >
            <TextInput
              editable={false}
              pointerEvents="none"
              style={styles.footerInput}
              placeholder="Escreva seu nome aqui..."
              placeholderTextColor={theme.colors.textPlaceholder}
            />
          </BaseInput>
        </View>
      </Footer>
    </>
  );
};

const styles = StyleSheet.create({
  footerContainer: {
    gap: 8,
  },
  footerTitle: {
    textAlign: "center",
    fontSize: theme.fonts.sizes.body,
    fontFamily: theme.fonts.family.regular,
    color: theme.colors.text,
  },
  footerInput: {
    padding: 12,
    fontSize: theme.fonts.sizes.body,
    fontFamily: theme.fonts.family.regular,
    color: theme.colors.text,
  },
});
