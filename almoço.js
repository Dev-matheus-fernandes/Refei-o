import React from "react";
import { View, Image, ScrollView, StyleSheet, Text } from "react-native";

function Banners({ dados }) {
  return (
    <View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {dados.map((almoço, index) => (
          <View key={index} style={styles.card}>
            <Image 
              style={styles.banner} 
              source={{ uri: almoço.img }} 
            />
            <Text style={styles.desc}>{almoço.desc}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

export default Banners;

const styles = StyleSheet.create({
  card: {
    marginRight: 10,
    alignItems: "center",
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
  }
});
