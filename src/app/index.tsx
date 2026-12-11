import axios from 'axios';
import { useState } from "react";
import { Button, Image, StyleSheet, Text, TextInput, View } from "react-native";


export default function HomeScreen() {
  //versão SDK nova
  const [value, setValue] = useState<string>("") // string: informa que o campo de texto receberá textos. "": começa vazio, em vez de null.
  const [respDaApi, setRespDaApi] = useState<any>({}) // any:permite que a resposta da API tenha propriedades como image, name, status e species
  const [error, setError] = useState(false)
  //versão SDK antiga
  const [value, setValue] = useState(null) 
  const [respDaApi, setRespDaApi] = useState({})
  const [error, setError] = useState(false)

  const chamaApi = async () => {
    await axios.get(`https://rickandmortyapi.com/api/character/${value}`).then((resp) => {
      setError(false)
        setRespDaApi(resp.data)
    }).catch((err) => {
      if(err) {
        alert("Deu erro") //se quiser colocar o alert
        setRespDaApi({})
        setError(true)
      }
    })
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Rick and Morty API</Text>
      <TextInput
        value={value}
        onChangeText={setValue}
        style={styles.campoDeTexto}
      />
      <Image
        source={{uri: respDaApi?.image}}
        style={styles.styleImage}
      />
      <Text style={styles.nome}>{respDaApi?.name}</Text> //na API da raça por cachorro, trocar por "value"
      <Text style={styles.info}>Status: {respDaApi?.status}</Text>
      <Text style={styles.info}>Espécie: {respDaApi?.species}</Text>

      <Button
        title='Buscar Personagem'
        onPress={chamaApi}
      />
      {error && <Text style={{color: 'red'}}>ERRO: Personagem não encontrado</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  campoDeTexto: {
    height: 50,
    width: 250,
    borderWidth: 2,
    borderRadius: 15,
    borderColor: 'black',
    paddingHorizontal: 15,
    marginBottom: 20
  },

  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 80,
    backgroundColor: 'lightgreen'
  },

  styleImage: {
    height: 200,
    width: 200,
    borderWidth: 3,
    borderColor: 'black',
    borderRadius: 15,
    marginBottom: 20
  },
  
  titulo: {
  fontSize: 26,
  fontWeight: 'bold',
  marginBottom: 25,
  color: 'black'
  },

  nome: {
  fontSize: 20,
  fontWeight: 'bold',
  marginBottom: 10
  },

  info: {
  fontSize: 15,
  fontWeight: 'normal',
  marginBottom: 5
  }
})

//altere o layout.tsx

//caso não seja solicitado um campo de busca para algo, apenas um botão, não precisa do value;
//exemplo: API: https://api.adviceslip.com/advice - pra chamar seria: axios.get(`https://api.adviceslip.com/advice`)
// e no texto pra exibir: <Text style={styles.info}>{respDaApi?.slip?.advice}</Text>  --> obs: olhe a documentação
// caso consuma imagem aleatoria puxe assim: source={{uri: respDaApi?.[0]?.url}} --> por raça gatos: axios.get(`https://api.thecatapi.com/v1/images/search?breed_ids=${value}`)
//api do pokémon, as imagens estão no sprite, para puxar: respDaApi?.sprites?.front_default
