import coffee2 from "@/assets/images/coffees/coffee2.jpg";
import { Colors } from "@/constants/theme";
import Entypo from "@expo/vector-icons/Entypo";
import Feather from "@expo/vector-icons/Feather";
import Fontisto from "@expo/vector-icons/Fontisto";
import React from "react";
import {
  Image,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const contact = () => {
  const Container = Platform.OS == "web" ? ScrollView : SafeAreaView;
  const colorScheme = useColorScheme();
  const theme = colorScheme == "dark" ? Colors.dark : Colors.dark;
  const shopAddress = "6000 Kecskemét, Bethlen krt. 57.";
  const emailContact = "oliver88gm@gmail.com";
  const phone = "+36 70 540 1613";

  const handleMap = () => {
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      shopAddress,
    )}`;
    Linking.openURL(url);
  };

  const handleEmail = () => {
    const subject = "Alma";
    const body = "Alma szöveg";
    const url = `mailto:${emailContact}`;
    Linking.openURL(url);
  };

  const handlePhone = () => {
  Linking.openURL(`tel:${phone}`);
};

  return (
    <Container style={styles.container}>
      <Image source={coffee2} style={styles.image} contentFit="cover" />
      <View>
        <Text style={[styles.text, { color: theme.text }]}>
          Keressen minket! Munkatársaink állnak rendelkezésére a nap 24
          órájában.
        </Text>
        <View style={styles.infoBox}>
          <Pressable onPress={handleMap}>
            <Text style={[styles.text, { color: theme.text }]}>
              <Feather name="map-pin" size={24} color="orange" />
              {shopAddress}
            </Text>
          </Pressable>
        </View>
        <View style={styles.infoBox}>
          <Pressable onPress={handlePhone}>
            <Text style={[styles.text, { color: theme.text }]}>
              <Entypo name="phone" size={24} color="orange" />
              {phone}
            </Text>
          </Pressable>
        </View>
        <View style={styles.infoBox}>
          <Pressable onPress={handleEmail}>
            <Text style={[styles.text, { color: theme.text }]}>
              <Fontisto name="email" size={24} color="orange" />
              {emailContact}
            </Text>
          </Pressable>
        </View>
      </View>
    </Container>
  );
};

export default contact;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  image: {
    height: 200,
    width: "100%",
  },
  text: {
    fontSize: 16,
    textAlign: "center",
    marginVertical: 10,
    padding: 5,
  },
  infoBox: {
    padding: 15,
  },
});
