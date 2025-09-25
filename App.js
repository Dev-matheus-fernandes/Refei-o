import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView, SafeAreaView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import Carrossel from "./Carrossel";
import Banners from "./Banners";

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Botão voltar fixo na tela */}
      <TouchableOpacity style={styles.containerBack}>
        <Image 
          source={{ uri:"https://cdn.icon-icons.com/icons2/1514/PNG/512/backbutton_104978.png" }} 
          style={styles.back} 
        /> 
      </TouchableOpacity>

      {/* Conteúdo com scroll */}
      <ScrollView 
        style={{ flex: 1, width: "100%" }}
        contentContainerStyle={{ alignItems: "center", paddingBottom: 80 }} // espaço pro footer
        showsVerticalScrollIndicator={false}
      >
        {/* Carrossel principal */}
        <View style={styles.carrossel}>
          <Text style={styles.titulo}> REFEIÇÃO </Text>
          <Carrossel />
        </View>

        {/* Café da manhã */}
        <View style={styles.subReceitas}>
          <Text style={styles.subTitulo}> Café da Manhã </Text>
          <Banners 
            dados={[
              { desc: "Salada de ovo", img: "https://tse2.mm.bing.net/th/id/OIP.03HLltyDqhaGY-w5JKLu1AHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",  tempo: "10 min" },
              { desc:"Pudim de chia", img: "https://th.bing.com/th/id/R.b17364254833615b3c637aea1cd21756?rik=QdofH5SVPOVVIA&pid=ImgRaw&r=0", tempo: "5 min" },
              { desc:"Ovos mexidos", img: "https://ovo.blog.br/wp-content/uploads/2019/08/Ovo-mexido.jpg", tempo: "23 min" },
              { desc:"Granola", img: "https://tse1.mm.bing.net/th/id/OIP.Bv9xGL5zVDefxMa9WNXn5gHaE8?rs=1&pid=ImgDetMain&o=7&rm=3", tempo: "6 min" }
            ]}
          />
        </View>

        {/* Almoço */}
        <View style={styles.subReceitas}>
          <Text style={styles.subTitulo}> Almoço </Text>
          <Banners 
            dados={[
              { desc: "Peito de frango", img: "https://s2.glbimg.com/bKeLd9Dl8wJ2qjhuNqhuOZSDa7o=/1200x/smart/filters:cover():strip_icc()/i.s3.glbimg.com/v1/AUTH_1f540e0b94d8437dbbc39d567a1dee68/internal_photos/bs/2020/B/M/xnbeARQxAyocmUgvKOpA/avipe-peito-de-frango-receita.jpg", tempo:"9 min" },
              { desc:"Arroz integral", img: "https://s2.abcstatics.com/media/bienestar/2020/08/26/arroz-blanco-kUXE--1248x698@abc.jpg", tempo:"12 min" },
              { desc:"Sopa de lentilha", img: "https://www.sabornamesa.com.br/media/k2/items/cache/1a956c46450e1847584fd382f605b0a6_XL.jpg", tempo:"20 min" },
              { desc:"Salada colorida", img: "https://1.bp.blogspot.com/-0P9V3TKTQEc/Xw4IxFFoTQI/AAAAAAAAREs/mUkWXtMkZtIVWEtLz_7oWuKxQVNIBmoKQCNcBGAsYHQ/s1600/photos%2B577.jpg", tempo:"5 min"  }
            ]}
          />
        </View>

        {/* Jantar */}
        <View style={styles.subReceitas}>
          <Text style={styles.subTitulo}> Jantar </Text>
          <Banners 
            dados={[
              { desc: "Omelete ", img: "https://i.ytimg.com/vi/gY4YpCyxV4Q/maxresdefault.jpg", tempo:"8 min" },
              { desc:"Sopa de legumes", img: "https://th.bing.com/th/id/OIP.1pPnja4f5GN2xeHrVggzcAHaEu?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3", tempo:"15 min" },
              { desc:"Atum ", img: "https://tse2.mm.bing.net/th/id/OIP.8iCBwe6vRN2KdGeHRd2x1wHaHa?rs=1&pid=ImgDetMain&o=7&rm=3", tempo:"5 min" },
              { desc:"Creme de abóbora", img: "https://tse1.mm.bing.net/th/id/OIP.UnISyaQ9ptrdWnWhchLgNQHaD5?rs=1&pid=ImgDetMain&o=7&rm=3", tempo:"12 min" }
            ]}
          />
        </View>
      </ScrollView>

      {/* Rodapé fixo */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.footerItem}>
          <Ionicons name="home-outline" size={24} color="#00c47c" />
          <Text style={[styles.footerText, { color: "#00c47c" }]}>Início</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.footerItem}>
          <Ionicons name="water-outline" size={24} color="#00bcd4" />
          <Text style={[styles.footerText, { color: "#00bcd4" }]}>Glicemia</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.footerItem}>
          <MaterialCommunityIcons name="silverware-fork-knife" size={24} color="#d17d6b" />
          <Text style={[styles.footerText, { color: "#d17d6b" }]}>Refeição</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.footerItem}>
          <Ionicons name="barbell-outline" size={24} color="#7c6e7f" />
          <Text style={[styles.footerText, { color: "#7c6e7f" }]}>Exercícios</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  titulo: { fontSize: 15, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  containerBack: { position: "absolute", top: 30, left: 15, zIndex: 10 },
  back: { width: 25, height: 40, resizeMode: "contain" },
  subTitulo: { fontSize: 15, fontWeight: "bold", marginBottom: 10, alignSelf: "flex-start", marginLeft: 15, marginTop: 35 },
  subReceitas: { width: "100%", paddingHorizontal: 10 },

  footer: {
  position: "absolute",
  bottom: 20, // sobe 20px da borda inferior
  left: 0,
  right: 0,
  flexDirection: "row",
  justifyContent: "space-around",
  paddingVertical: 10,
  backgroundColor: "#fff",
  borderRadius: 20,  
  marginHorizontal: 20,
  shadowOpacity: 0.1,
  shadowRadius: 5,
  },
  footerItem: {
    alignItems: "center",
  },
  footerText: {
    fontSize: 12,
    marginTop: 4,
  },
});
