import { StyleSheet, Text, TextInput, View } from "react-native";
import { BaseInput } from "../shared/components/BaseInput";
import { theme } from "../shared/themes/Theme";
import { Button } from "../shared/components/Button";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { TNavigationScreenProps } from "../Routes";

export const SetUserNamePage = () => {
  const navigation = useNavigation<TNavigationScreenProps>();
  const insets = useSafeAreaInsets();

  const [name, setName] = useState("");

  return (
    <View style={{ ...styles.container, paddingBottom: insets.bottom }}>
      <Text style={styles.title}>Qual é o seu nome? </Text>
      <BaseInput label="Nome">
        <TextInput
          autoFocus
          value={name}
          onChangeText={(text) => setName(text)}
          pointerEvents="none"
          style={styles.input}
          placeholder="Escreva seu nome aqui..."
          placeholderTextColor={theme.colors.textPlaceholder}
        />
      </BaseInput>

      <View style={{ flex: 1 }} />

      <Button
        onPress={() => navigation.popTo("home", { newName: name })}
        title="Salvar"
      />
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    gap: 8,
    flex: 1,
  },
  title: {
    textAlign: "center",
    fontSize: theme.fonts.sizes.body,
    fontFamily: theme.fonts.family.regular,
    color: theme.colors.text,
  },
  input: {
    padding: 12,
    fontSize: theme.fonts.sizes.body,
    fontFamily: theme.fonts.family.regular,
    color: theme.colors.text,
  },
});
