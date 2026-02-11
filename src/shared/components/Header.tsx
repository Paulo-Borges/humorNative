import { StyleSheet, Text, View } from "react-native";
import { theme } from "../themes/Theme";

interface IHeaderProps {
  name?: string | undefined;
}

export const Header = ({ name }: IHeaderProps) => {
  return (
    <View style={styles.headerContainer}>
      <Text style={styles.headerText}> Olá, </Text>
      <Text style={styles.headerTextBoldText}>
        {!name ? "Seu nome é?" : `${name}!`}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    padding: 16,
    gap: 8,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },
  headerText: {
    fontSize: theme.fonts.sizes.title,
    fontFamily: theme.fonts.family.regular,
  },
  headerTextBoldText: {
    fontSize: theme.fonts.sizes.title,
    fontFamily: theme.fonts.family.bold,
    color: theme.colors.primary,
  },
});
