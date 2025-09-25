import React, { useState } from "react";
import { View, Image, ScrollView, StyleSheet, Text, TouchableOpacity } from "react-native";

function Banners({ dados }) {
  const [likes, setLikes] = useState(dados.map(() => ({ liked: false, count: 0 })));

  const toggleLike = (index) => {
    const newLikes = [...likes];
    if (newLikes[index].liked) newLikes[index].count -= 1;
    else newLikes[index].count += 1;
    newLikes[index].liked = !newLikes[index].liked;
    setLikes(newLikes);
  };

  return (
    <View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {dados.map((banner, index) => (
          <View key={index} style={styles.card}>
            {/* Imagem da receita */}
            <Image style={styles.banner} source={{ uri: banner.img }} />

            {/* Descrição */}
            <Text style={styles.desc}>{banner.desc}</Text>

            {/* Curtidas + relógio */}
            <View style={styles.likeContainer}>
              {/* Coração */}
              <TouchableOpacity onPress={() => toggleLike(index)}>
                <Image
                  source={{
                    uri: likes[index]?.liked
                      ? "https://cdn-icons-png.flaticon.com/512/833/833472.png" // coração cheio
                      : "https://cdn-icons-png.flaticon.com/512/1077/1077035.png", // coração vazio
                  }}
                  style={styles.heart}
                />
              </TouchableOpacity>

              {/* Contador de curtidas */}
              <Text style={styles.likeCount}>{likes[index]?.count}</Text>

              {/* Ícone de relógio */}
              <Image
                source={{ uri: "https://cdn-icons-png.flaticon.com/512/151/151770.png" }} 
                style={styles.clock}
              />

             <Text style={styles.clockText}>{banner.tempo}</Text>

            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

export default Banners;

const styles = StyleSheet.create({
  card: {
    marginRight: 12,
    alignItems: "center",
    backgroundColor: "#878383ff",
    borderRadius: 10,
    padding: 10,
    width: 160,
  },
  banner: {
    width: 140,
    height: 100,
    borderRadius: 10,
  },
  desc: {
    marginTop: 5,
    fontSize: 14,
    fontWeight: "500",
    textAlign: "center",
    color: "#fff",
  },
  likeContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    marginTop: 8,
  },
  heart: {
    width: 20,
    height: 20,
    marginRight: 10,
  },
  likeCount: {
    fontSize: 14,
    fontWeight: "bold",
    marginRight: 20, // dar espaço
    color: "#fff",
  },
  clock: {
    width: 20,
    height: 20,
  },
  clockText: {
  color: "#fff",
  fontSize: 12,
  marginLeft: 4, 
}

});
