import React from "react";
import { View, Text, Image, Dimensions, StyleSheet } from "react-native";
import Carousel from "react-native-reanimated-carousel";

const { width } = Dimensions.get("window");

const imagens = [
  { id: "1", titulo: "Falafel caseiro", img: "https://receitasdepesos.com.br/wp-content/uploads/2024/09/falafel-balls2.jpeg" },
  { id: "2", titulo: "Caracol de chocolate", img: "https://devaneiosdechocolate.files.wordpress.com/2018/09/devaneios-de-chocolate-caracc3b3is-de-chocolate-e-canela.jpg?w=1200" },
  { id: "3", titulo: "sanduiche com pasta de ..", img: "https://th.bing.com/th/id/R.3f1b72bbdd707ec3707d20b10227661f?rik=GUT8dUqA74L9og&pid=ImgRaw&r=0" },
];

export default function Carrossel() {
  return (
    <Carousel
      loop
      width={width}
      height={250}
      autoPlay={true}
      data={imagens}
      scrollAnimationDuration={1000}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Image source={{ uri: item.img }} style={styles.image} />
          <Text style={styles.text}>{item.titulo}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  image: { width: "90%", height: 200, borderRadius: 15 },
  text: { marginTop: 10, fontSize: 16, fontWeight: "bold" },
});
