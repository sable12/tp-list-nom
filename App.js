import React, { useState } from 'react';
import { StatusBar, StyleSheet, Text, View, FlatList } from 'react-native';
import PersonneItem from './components/PersonneItem';
import PersonneForm from './components/PersonneForm';

export default function App() {
  const [personnes, setPersonnes] = useState([
    {id: '1', nom: 'ali', prenom: 'jsp', age: '20'},
    {id: '2', nom: 'waaa', prenom: 'dhjbdjbef', age: '20'},
    {id: '3', nom: 'sable', prenom: 'noir', age: '20'}
  ]);

  const ajouterPersonne = (nouvellePersonne) => {
    setPersonnes(prevPersonnes => [...prevPersonnes, nouvellePersonne]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Liste des personnes</Text>
      
      <PersonneForm onAddPersonne={ajouterPersonne} />

      <FlatList
        data={personnes}
        renderItem={({ item }) => (
          <PersonneItem 
            nom={item.nom} 
            prenom={item.prenom} 
            age={item.age} 
          />
        )}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
      />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
    paddingTop: 50,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  list: {
    width: '100%',
  }
});