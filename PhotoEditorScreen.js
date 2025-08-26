import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
  FlatList,
  ActivityIndicator,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';

import { launchCamera, launchImageLibrary } from 'react-native-image-picker';

const filters = [
  { name: 'Ghibli', key: 'ghibli' },
  { name: 'Pixel Art', key: 'pixelart' },
  { name: 'Bobbie Goods', key: 'bobbiegoods' },
  { name: 'Cyberpunk', key: 'cyberpunk' },
  { name: 'Pistache', key: 'pistache' },
  { name: 'Vintage', key: 'vintage' },
  { name: 'P&B', key: 'blackandwhite' },
];

export default function PhotoEditorScreen({ onBackToHome, onPostSuccess, onNewFilter }) {
  const [photo, setPhoto] = useState(null);
  const [filteredPhoto, setFilteredPhoto] = useState(null);
  const [selectedFilter, setSelectedFilter] = useState('none');
  const [loading, setLoading] = useState(false);

  function openAlbum() {
    const options = { mediaType: 'photo', quality: 1, selectionLimit: 1 };
    launchImageLibrary(options, (response) => {
      if (response.didCancel || response.error) { return; }
      setPhoto(response.assets[0].uri);
      setFilteredPhoto(null);
      setSelectedFilter('none');
    });
  }

  async function openCamera() {
    const options = { mediaType: 'photo', quality: 1, selectionLimit: 1 };
    const response = await launchCamera(options);
    if (response.didCancel || response.error) { return; }
    setPhoto(response.assets[0].uri);
    setFilteredPhoto(null);
    setSelectedFilter('none');
  }

  async function handleFilterSelection(filterName) {
    if (loading) return;
    setSelectedFilter(filterName);
    await applyFilter(filterName);
  }

  async function applyFilter(filterName) {
    if (!photo) {
      Alert.alert("Aviso", "Por favor, selecione uma foto para editar.");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    try {
      const photoResponse = await fetch(photo);
      const blob = await photoResponse.blob();
      
      formData.append('imagem', blob, 'photo.jpg');
      formData.append('tema', filterName);

      const response = await fetch('https://api-mural.onrender.com/api/editar-imagem', {
        method: 'POST',
        body: formData,
        headers: {},
      });
      
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Erro na API: ${response.status} - ${errorText}`);
      }
      
      const result = await response.json();
      
      if (result.novaImagemUrl) {
        setFilteredPhoto(result.novaImagemUrl);
      } else {
        throw new Error('A resposta da API não contém a URL da imagem.');
      }
    } catch (error) {
      console.error('Erro ao aplicar o filtro:', error);
      Alert.alert('Erro', `Não foi possível aplicar o filtro. Tente novamente. Erro: ${error.message}`);
    } finally {
      setLoading(false);
    }
  }

  function handlePost() {
    if (!filteredPhoto) {
      Alert.alert('Aviso', 'Aplique um filtro antes de postar!');
      return;
    }
    
    onNewFilter(selectedFilter);
    onPostSuccess(filteredPhoto, selectedFilter);
    
    Alert.alert('Sucesso', 'Foto postada com sucesso!');
    onBackToHome();
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onBackToHome} style={styles.backButton}>
        <Icon name="arrow-left" size={24} color="#E98851" />
        <Text style={styles.backButtonText}>Voltar</Text>
      </TouchableOpacity>
      {!photo && (
        <View style={styles.initialContainer}>
          <Text style={styles.initialTitle}>Escolha uma foto</Text>
          <View style={styles.buttons}>
            <TouchableOpacity style={styles.button} onPress={openAlbum}>
              <Text style={styles.buttonText}>Álbum</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.button} onPress={openCamera}>
              <Text style={styles.buttonText}>Câmera</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
      {photo && (
        <>
          <View style={[styles.photoWrapper, { pointerEvents: 'box-none' }]}>
            {loading ? (
              <ActivityIndicator size="large" color="#E98851" />
            ) : (
              <Image 
                source={{ uri: filteredPhoto || photo }} 
                style={styles.image} 
                resizeMode="contain"
              />
            )}
          </View>
          <View style={styles.filterContainer}>
            <FlatList
              horizontal
              showsHorizontalScrollIndicator={false}
              data={filters}
              keyExtractor={(item) => item.key}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[ 
                    styles.filterButton, 
                    selectedFilter === item.key && styles.selectedFilterButton, 
                  ]}
                  onPress={() => handleFilterSelection(item.key)}
                  disabled={loading}
                >
                  <Text style={styles.filterText}>{item.name}</Text>
                </TouchableOpacity>
              )}
              contentContainerStyle={styles.filterList}
            />
          </View>
          <TouchableOpacity 
            style={[styles.postButton, !filteredPhoto && styles.postButtonDisabled]} 
            onPress={handlePost}
            disabled={!filteredPhoto || loading}
          >
            <Text style={styles.postButtonText}>
              {loading ? 'Processando...' : 'Postar'}
            </Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EAEAEA',
    alignItems: 'center',
    paddingTop: 20
  },
  backButton: {
    alignSelf: 'flex-start',
    marginLeft: 20,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButtonText: {
    color: '#E98851',
    fontWeight: 'bold',
    marginLeft: 5,
  },
  initialContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  initialTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#273142',
    marginBottom: 20,
  },
  buttons: {
    flexDirection: 'row',
    gap: 16,
  },
  button: {
    backgroundColor: '#E98851',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  buttonText: {
    color: '#EAEAEA',
    fontWeight: 'bold',
  },
  photoWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  image: {
    width: '95%',
    aspectRatio: 1,
    borderRadius: 12,
  },
  filterContainer: {
    height: 80,
    width: '100%',
    paddingVertical: 10,
  },
  filterList: {
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  filterButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginHorizontal: 5,
    borderRadius: 20,
    backgroundColor: '#B0C4DE',
  },
  selectedFilterButton: {
    backgroundColor: '#E98851',
  },
  filterText: {
    color: '#556270',
    fontWeight: '600',
  },
  postButton: {
    backgroundColor: '#556270',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
    marginTop: 20,
    marginBottom: 30,
  },
  postButtonDisabled: {
    backgroundColor: '#CCCCCC',
  },
  postButtonText: {
    color: '#EAEAEA',
    fontSize: 18,
    fontWeight: 'bold',
  },
});