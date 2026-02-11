import { useRoute } from "@react-navigation/native";
import { Text } from "react-native";
import { IRouteProps } from "../Routes";

export const DetailPage = () => {
  const { params } = useRoute<IRouteProps<"detail">>();

  return (
    <>
      <Text>Detail Page {params.rate}</Text>
    </>
  );
};
