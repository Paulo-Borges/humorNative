import {
  createNativeStackNavigator,
  NativeStackNavigationProp,
} from "@react-navigation/native-stack";
import { HomePage } from "./screens/Home";
import { DetailPage } from "./screens/Detail";
import { SetUserNamePage } from "./screens/SetUserName";
import { NavigationContainer, RouteProp } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { theme } from "./shared/themes/Theme";

type IScreeDefinitions = {
  home: { newName: string } | undefined;
  detail: { rate: number };
  setUserName: undefined;
};

const Stack = createNativeStackNavigator<IScreeDefinitions>();

export const AppRoutes = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="home"
        screenLayout={({ children }) => (
          <SafeAreaView style={{ flex: 1 }} edges={["top", "left", "right"]}>
            {children}
          </SafeAreaView>
        )}
        screenOptions={{
          headerShown: false,
          contentStyle: {
            backgroundColor: theme.colors.background,
          },
        }}
      >
        <Stack.Screen name="home" component={HomePage} />

        <Stack.Group
          screenOptions={{
            sheetCornerRadius: 24,
            presentation: "formSheet",
            contentStyle: {
              height: "100%",
            },
          }}
          screenLayout={({ children }) => (
            <SafeAreaView
              style={{
                flex: 1,
                paddingTop: 16,
                backgroundColor: theme.colors.paper,
              }}
              edges={["left", "right"]}
            >
              {children}
            </SafeAreaView>
          )}
        >
          <Stack.Screen
            name="detail"
            component={DetailPage}
            options={{ sheetAllowedDetents: [0.8, 0.95] }}
          />
          <Stack.Screen
            name="setUserName"
            component={SetUserNamePage}
            options={{ sheetAllowedDetents: [0.4] }}
          />
        </Stack.Group>
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export type TNavigationScreenProps =
  NativeStackNavigationProp<IScreeDefinitions>;
export type TRouteProps<T extends keyof IScreeDefinitions> = RouteProp<
  IScreeDefinitions,
  T
>;
