import React, { useState, useEffect, useCallback } from 'react';
import { Text, View, FlatList } from 'react-native';
import estilo from './components/estiloApp';

const request = async (callback) => {
  const response = await fetch('https://valorant-api.com/v1/agents?language=pt-BR');
  const parsed = await response.json();
  callback(parsed.data);
}
export default function App() {
  const [registros, setRegistros] = useState([]);


  useEffect(() => {
    request(setRegistros);
  }, [])

  return (
    <View style={estilo.container}>
      <View>
        <Text style={estilo.superior}>
          Valorant
        </Text>
      </View>

      <FlatList
        data={registros}
        renderItem={({ item }) =>
          <Text style={estilo.item}>
            <Text> Nome: {item.displayName}{'\n'}</Text>
            <Text> Descrição: {item.description}{'\n'}</Text>
            <Text> Desenvolvedor: {item.developerName}{'\n'}</Text>
          </Text>
        } />

    </View>
  );
}
