import bgImg from "@/assets/images/coffees/coffee1.jpg";
import { Link } from "expo-router";
import React from "react";
import {
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

const index = () => {
  return (
    <View style={styles.container}>
      <ImageBackground source={bgImg} resizeMode="cover" style={styles.image}>
        <Text style={styles.title}>Coffee Shop</Text>
        <Link href="/contact" style={{ marginHorizontal: "auto" }} asChild>
          <Pressable style={styles.button}>
            <Text style={styles.buttonText}>Contact</Text>
          </Pressable>
        </Link>
      </ImageBackground>
    </View>
  );
};

export default index;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  image: {
    flex: 1,
    justifyContent: "center",
  },
  title: {
    color: "white",
    fontSize: 42,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 50,
  },
  link: {
    color: "white",
    fontSize: 32,
    textAlign: "center",
    marginTop: 40,
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: 5,
  },
  buttonText: {
    color: "white",
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    padding: 5,
  },
  button: {
    height: 60,
    borderRadius: 20,
    backgroundColor: "rgba(0,0,0,0.75)",
    padding: 6,
    justifyContent: "center",
    alignItems: "center",
    width: 180,
  },
});
