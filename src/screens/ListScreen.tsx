import React from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
} from "react-native";

import { CatalogScreenProps, Item } from "../navigation/typesNavigator";
import { listStyles } from "../styles/appStyles";

type Props = CatalogScreenProps<"List">;

const items: Item[] = [
  {
    id: "1",
    name: "Horizonte Tech",
    description:
      "Aplicación móvil para capacitación digital comunitaria, enfocada en cursos tecnológicos, inclusión digital y apoyo al emprendimiento.",
    image: "https://cdn-icons-png.flaticon.com/512/2920/2920244.png",
  },
  {
    id: "2",
    name: "Cursos Digitales",
    description:
      "Módulo para acceder a cursos de informática básica, Word, Excel, PowerPoint y herramientas digitales.",
    image: "https://cdn-icons-png.flaticon.com/512/3135/3135755.png",
  },
  {
    id: "3",
    name: "Emprendimiento",
    description:
      "Espacio para que los usuarios aprendan sobre redes sociales, ventas digitales y promoción de productos.",
    image: "https://cdn-icons-png.flaticon.com/512/2331/2331970.png",
  },
  {
    id: "4",
    name: "Seguridad Digital",
    description:
      "Contenido educativo sobre contraseñas seguras, protección de datos y prevención de fraudes digitales.",
    image: "https://cdn-icons-png.flaticon.com/512/3064/3064197.png",
  },
  {
    id: "5",
    name: "Certificados",
    description:
      "Funcionalidad para visualizar certificados de participación al finalizar los cursos disponibles.",
    image: "https://cdn-icons-png.flaticon.com/512/3135/3135810.png",
  },
];

export const ListScreen = ({ navigation }: Props) => {
  return (
    <View style={listStyles.container}>
      <Text style={listStyles.title}>Catálogo Horizonte Tech</Text>

      <Text style={listStyles.subtitle}>
        Selecciona una opción para ver más detalles
      </Text>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        contentContainerStyle={listStyles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={listStyles.card}
            onPress={() =>
              navigation.navigate("Detail", {
                item: item,
              })
            }
          >
            <Image source={{ uri: item.image }} style={listStyles.image} />

            <View style={listStyles.info}>
              <Text style={listStyles.name}>{item.name}</Text>

              <Text style={listStyles.description} numberOfLines={2}>
                {item.description}
              </Text>
            </View>

            <Text style={listStyles.arrow}>›</Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={listStyles.emptyText}>
            No existen elementos registrados
          </Text>
        }
      />
    </View>
  );
};
