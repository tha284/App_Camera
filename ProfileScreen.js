import React, { useState } from 'react';
import { StyleSheet, Text, View, FlatList, Image, Dimensions, TouchableOpacity, TextInput } from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';

const numColumns = 2;
const size = Dimensions.get('window').width / numColumns;

const ProfileScreen = ({ recentPosts }) => {
  const [profilePic, setProfilePic] = useState(null);
  const [username, setUsername] = useState('');
  const [bio, setBio] = useState('');

  const handleChoosePhoto = () => {
    const options = { mediaType: 'photo', quality: 1 };
    launchImageLibrary(options, (response) => {
      if (response.didCancel || response.error) { return; }
      setProfilePic(response.assets[0].uri);
    });
  };

  const renderRecentItem = ({ item }) => (
    <View style={styles.photoWrapper}>
      <Image source={{ uri: item.uri }} style={styles.photo} />
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.userInfo}>
        <TouchableOpacity onPress={handleChoosePhoto}>
          <Image
            source={profilePic ? { uri: profilePic } : require('./assets/profile.jpg')}
            style={styles.profilePic}
          />
        </TouchableOpacity>
        <TextInput
          style={styles.username}
          onChangeText={setUsername}
          value={username}
          placeholder="Seu nome"
          placeholderTextColor="#B0C4DE"
        />
        <TextInput
          style={styles.bio}
          onChangeText={setBio}
          value={bio}
          multiline
          placeholder="Sua bio aqui..."
          placeholderTextColor="#B0C4DE"
        />
      </View>
      <View style={styles.tabs}>
        <Text style={[styles.tabText, styles.tabTextActive]}>RECENT</Text>
      </View>
      <FlatList
        data={recentPosts}
        renderItem={renderRecentItem}
        keyExtractor={item => item.id}
        numColumns={numColumns}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EAEAEA',
  },
  userInfo: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  profilePic: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#ccc',
  },
  username: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#556270',
    marginTop: 10,
    textAlign: 'center',
  },
  bio: {
    fontSize: 16,
    color: '#556270',
    marginTop: 5,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  tabs: {
    flexDirection: 'row',
    justifyContent: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#B0C4DE',
    marginBottom: 10,
  },
  tabText: {
    color: '#B0C4DE',
    fontSize: 14,
    fontWeight: 'bold',
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
  tabTextActive: {
    color: '#556270',
    fontSize: 14,
    fontWeight: 'bold',
    paddingHorizontal: 20,
    paddingBottom: 10,
    borderBottomWidth: 2,
    borderBottomColor: '#E98851',
  },
  photoWrapper: {
    width: size,
    height: size,
    padding: 1,
  },
  photo: {
    flex: 1,
    resizeMode: 'cover',
  },
});

export default ProfileScreen;