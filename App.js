import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, SafeAreaView, TouchableOpacity, StatusBar, Image, Animated, Dimensions, Platform } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';

import FeedScreen from './FeedScreen';
import ProfileScreen from './ProfileScreen';
import PhotoEditorScreen from './PhotoEditorScreen';

const LOGO_SOURCE = require('./assets/logo.png');

const initialFilters = ['Ghibli', 'Pixel Art', 'Vintage', 'Cyberpunk', 'P&B'];

export default function App() {
  const [appReady, setAppReady] = useState(false);
  const [currentScreen, setCurrentScreen] = useState('feed');
  const [profilePosts, setProfilePosts] = useState([]);
  const [availableFilters, setAvailableFilters] = useState(initialFilters);
  const fadeAnim = useState(new Animated.Value(0))[0];

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1500,
      useNativeDriver: Platform.OS !== 'web',
    }).start(() => {
      setTimeout(() => setAppReady(true), 1500);
    });
  }, []);

  const addPostToProfile = (imageUri, selectedFilter) => {
    const newPost = { id: Date.now().toString(), uri: imageUri, filter: selectedFilter };
    setProfilePosts(prevPosts => [newPost, ...prevPosts]);
  };
  
  const addFilterToFeed = (filterName) => {
    const formattedFilter = filterName.charAt(0).toUpperCase() + filterName.slice(1);
    if (!availableFilters.includes(formattedFilter)) {
      setAvailableFilters(prevFilters => [...prevFilters, formattedFilter]);
    }
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'feed':
        return <FeedScreen allFilters={availableFilters} />;
      case 'profile':
        return <ProfileScreen recentPosts={profilePosts} />;
      case 'editor':
        return <PhotoEditorScreen 
          onBackToHome={() => setCurrentScreen('feed')} 
          onPostSuccess={addPostToProfile} 
          onNewFilter={addFilterToFeed}
        />;
      default:
        return <FeedScreen allFilters={availableFilters} />;
    }
  };

  if (!appReady) {
    return (
      <View style={styles.splashContainer}>
        <Animated.View style={{ opacity: fadeAnim }}>
          <Image source={LOGO_SOURCE} style={styles.splashLogo} resizeMode="contain" />
        </Animated.View>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Image source={LOGO_SOURCE} style={styles.logo} resizeMode="contain" />
      </View>
      {renderScreen()}
      <View style={styles.tabBar}>
        <TouchableOpacity style={styles.tabItem} onPress={() => setCurrentScreen('feed')}>
          <Icon name="globe" size={24} color={currentScreen === 'feed' ? '#E98851' : '#556270'} />
          <Text style={[styles.tabText, currentScreen === 'feed' && styles.activeTabText]}>Feed</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem} onPress={() => setCurrentScreen('editor')}>
          <Icon name="plus" size={24} color={currentScreen === 'editor' ? '#E98851' : '#556270'} />
          <Text style={[styles.tabText, currentScreen === 'editor' && styles.activeTabText]}>Postar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem} onPress={() => setCurrentScreen('profile')}>
          <Icon name="user" size={24} color={currentScreen === 'profile' ? '#E98851' : '#556270'} />
          <Text style={[styles.tabText, currentScreen === 'profile' && styles.activeTabText]}>Perfil</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EAEAEA',
  },
  splashContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#EAEAEA',
  },
  splashLogo: {
    width: Dimensions.get('window').width * 0.5,
    height: Dimensions.get('window').width * 0.5,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 80,
    backgroundColor: '#EAEAEA',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#B0C4DE',
  },
  logo: {
    width: 70,
    height: 70,
  },
  tabBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#EAEAEA',
    height: 60,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#B0C4DE',
  },
  tabItem: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabText: {
    color: '#556270',
    fontSize: 10,
    marginTop: 2,
  },
  activeTabText: {
    color: '#E98851',
    fontWeight: 'bold',
  },
});