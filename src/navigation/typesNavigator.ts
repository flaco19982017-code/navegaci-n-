import { StackScreenProps } from "@react-navigation/stack";
import { BottomTabScreenProps } from "@react-navigation/bottom-tabs";

export type Item = {
  id: string;
  name: string;
  description: string;
  image: string;
};

export type CatalogStackParamList = {
  List: undefined;
  Detail: {
    item: Item;
  };
};

export type RootTabParamList = {
  Catalog: undefined;
  About: undefined;
};

export type CatalogScreenProps<
  T extends keyof CatalogStackParamList
> = StackScreenProps<CatalogStackParamList, T>;

export type TabScreenProps<
  T extends keyof RootTabParamList
> = BottomTabScreenProps<RootTabParamList, T>;