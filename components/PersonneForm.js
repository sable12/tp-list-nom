import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, Keyboard } from 'react-native';

const PersonneForm = ({ onAddPersonne }) => {
  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [age, setAge] = useState('');

  const handleSubmit = () => {
    if (nom.trim() === '' || prenom.trim() === '' || age.trim() === '') return;
    
    onAddPersonne({
      id: Date.now().toString(),
      nom: nom.trim(),
      prenom: prenom.trim(),
      age: age.trim()
    });

    setNom('');
    setPrenom('');
    setAge('');
    Keyboard.dismiss();
  };

  return (
    <View style={styles.form}>
      <TextInput
        style={styles.input}
        placeholder="Nom"
        value={nom}
        onChangeText={setNom}
      />
      <TextInput
        style={styles.input}
        placeholder="Prénom"
        value={prenom}
        onChangeText={setPrenom}
      />
      <TextInput
        style={styles.input}
        placeholder="Âge"
        value={age}
        onChangeText={setAge}
        keyboardType="numeric"
      />
      <TouchableOpacity 
        style={styles.bouton} 
        onPress={handleSubmit}
      >
        <Text style={styles.texteBouton}>Ajouter</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  form: {
    marginBottom: 20,
    width: '100%',
  },
  input: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  bouton: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  texteBouton: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  }
});

export default PersonneForm;