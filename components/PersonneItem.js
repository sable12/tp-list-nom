import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const PersonneItem = ({ nom, prenom, age }) => {
  return (
    <View style={styles.item}>
      <Text style={styles.text}>Nom: {nom}</Text>
      <Text style={styles.text}>Prénom: {prenom}</Text>
      <Text style={styles.text}>Âge: {age} ans</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  item: {
    backgroundColor: 'white',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    elevation: 2,
  },
  text: {
    fontSize: 16,
    color: '#333',
    marginVertical: 2,
  }
});

export default PersonneItem;