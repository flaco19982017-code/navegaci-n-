import React from "react";
import {
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  View,
} from "react-native";

import { CatalogScreenProps } from "../navigation/typesNavigator";
import { detailStyles } from "../styles/appStyles";

type Props = CatalogScreenProps<"Detail">;

export const DetailScreen = ({ route, navigation }: Props) => {
  const { item } = route.params;

  return (
    <ScrollView
      style={detailStyles.container}
      contentContainerStyle={detailStyles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={detailStyles.card}>
        <Image
          source={{ uri: item.image }}
          style={detailStyles.image}
        />

        <Text style={detailStyles.title}>{item.name}</Text>

        <Text style={detailStyles.label}>Descripción</Text>

        <Text style={detailStyles.description}>
          {item.description}
        </Text>

        <TouchableOpacity
          style={detailStyles.button}
          onPress={() => navigation.goBack()}
        >
          <Text style={detailStyles.buttonText}>
            Volver al catálogo
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};