import { View, Text, StyleSheet } from 'react-native';
import React, { FC, useState } from 'react';
import fileExp from './fileExplorer.json';
import FileExlporer from './src/components/FileExlporer';

const App: FC = () => {
  const [fileExplorer, setFileExplorer] = useState(fileExp);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>File Explorer</Text>
      <FileExlporer data={fileExplorer} />
    </View>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    paddingTop: 70,
    padding: 15,
  },
  title: {
    marginBottom: 20,
    fontSize: 22,
  },
});
