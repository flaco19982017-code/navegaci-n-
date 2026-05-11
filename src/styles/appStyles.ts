import { StyleSheet } from "react-native";

export const COLORS = {
  primary: "#1e0389",
  secondary: "#1f5cab",
  background: "#348385",
  white: "#FFFFFF",
  card: "#FFFFFF",
  textDark: "#222222",
  textMedium: "#555555",
  textLight: "#777777",
  border: "#76a7f1",
  inputBg: "#EAF4FF",
  danger: "#FF4058",
  success: "#129c35",
  shadow: "#000000",
};

export const SIZES = {
  paddingSmall: 8,
  paddingMedium: 16,
  paddingLarge: 20,
  borderRadius: 14,
  fontSmall: 13,
  fontMedium: 16,
  fontLarge: 18,
  fontTitle: 26,
};

/* =========================
   ESTILOS PARA LISTSCREEN
========================= */

export const listStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: SIZES.paddingMedium,
  },

  title: {
    fontSize: SIZES.fontTitle,
    fontWeight: "bold",
    color: COLORS.white,
    marginBottom: 6,
  },

  subtitle: {
    fontSize: SIZES.fontSmall,
    color: COLORS.white,
    marginBottom: 18,
  },

  list: {
    paddingBottom: 20,
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    padding: 14,
    borderRadius: SIZES.borderRadius,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    elevation: 3,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },

  image: {
    width: 55,
    height: 55,
    resizeMode: "contain",
    marginRight: 14,
  },

  info: {
    flex: 1,
  },

  name: {
    fontSize: 17,
    fontWeight: "bold",
    color: COLORS.primary,
  },

  description: {
    fontSize: SIZES.fontSmall,
    color: COLORS.textMedium,
    marginTop: 4,
  },

  arrow: {
    fontSize: 28,
    color: COLORS.textLight,
  },

  emptyText: {
    textAlign: "center",
    marginTop: 40,
    color: COLORS.white,
    fontSize: SIZES.fontMedium,
  },
});

export const detailStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  content: {
    padding: SIZES.paddingLarge,
    paddingBottom: 40,
  },

  card: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: SIZES.paddingLarge,
    borderWidth: 1,
    borderColor: COLORS.border,
    elevation: 4,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
  },

  image: {
    width: "100%",
    height: 180,
    resizeMode: "contain",
    backgroundColor: COLORS.inputBg,
    borderRadius: 14,
    marginBottom: 20,
  },

  title: {
    fontSize: SIZES.fontTitle,
    fontWeight: "bold",
    color: COLORS.primary,
    marginBottom: 16,
    textAlign: "center",
  },

  label: {
    fontSize: SIZES.fontSmall,
    color: COLORS.textLight,
    fontWeight: "bold",
    textTransform: "uppercase",
    marginBottom: 8,
  },

  description: {
    fontSize: SIZES.fontMedium,
    color: COLORS.textDark,
    lineHeight: 24,
    marginBottom: 30,
    textAlign: "justify",
  },

  button: {
    backgroundColor: COLORS.primary,
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },

  buttonText: {
    color: COLORS.white,
    fontSize: SIZES.fontMedium,
    fontWeight: "bold",
  },
});


export const aboutStyles = StyleSheet.create({
  container: {
    flex: 1,
    padding: SIZES.paddingLarge,
    backgroundColor: COLORS.background,
  },

  title: {
    fontSize: SIZES.fontTitle,
    fontWeight: "bold",
    marginBottom: 20,
    color: COLORS.white,
  },

  card: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    elevation: 3,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },

  appTitle: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    color: COLORS.primary,
  },

  description: {
    textAlign: "center",
    color: COLORS.textMedium,
    marginTop: 8,
    marginBottom: 24,
    lineHeight: 20,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#E0E0E0",
    paddingVertical: 12,
  },

  label: {
    color: COLORS.textMedium,
    fontSize: 14,
  },

  value: {
    fontWeight: "bold",
    color: COLORS.textDark,
    fontSize: 14,
    maxWidth: "55%",
    textAlign: "right",
  },

  footer: {
    marginTop: 18,
    textAlign: "center",
    color: COLORS.primary,
    fontWeight: "bold",
  },
 



  image: {
    width: "100%",
    height: 180,
    resizeMode: "contain",
    backgroundColor: "#EAF4FF",
    borderRadius: 14,
    marginBottom: 20,
  },

 

  

  

  button: {
    backgroundColor: "#1e0389",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});
