import React, { useState, useRef } from 'react';
import { StyleSheet, Text, View, FlatList, Image, TouchableOpacity, Dimensions } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

const FEED_DATA = [
  { id: '1', uri: 'https://preview.redd.it/8iw9dk6j98u51.jpg?width=640&crop=smart&auto=webp&s=a8a4938bb7e1b1115cfa1c7e620663e45094bc0f', filter: 'Pixel Art', user: 'cjsxhlee', time: '1h atrás', isReposted: false, likes: 12, isLiked: false },
  { id: '2', uri: 'https://www.hitsvalenews.com.br/uploads/images/2025/03/studio-ghibli-do-chatgpt-viraliza-nas-redes-saiba-o-que-e-a-trend-e-como-fazer-f240f.jpeg', filter: 'Ghibli', user: 'zlotin', time: '3h atrás', isReposted: true, likes: 25, isLiked: false },
  { id: '3', uri: 'https://store-images.s-microsoft.com/image/apps.25982.13510798887177569.c6ed490e-3ac2-4196-a59c-b369be254082.53876600-ccfe-4c25-9338-6152fcf57539', filter: 'Vintage', user: 'joiakca', time: '1d atrás', isReposted: false, likes: 5, isLiked: false },
  { id: '4', uri: 'https://wallpapers.com/images/hd/cyberpunk-pictures-7igngbms5xat7tuh.jpg', filter: 'Cyberpunk', user: 'bob_ross', time: '2d atrás', isReposted: false, likes: 30, isLiked: false },
  { id: '5', uri: 'https://static.vecteezy.com/ti/fotos-gratis/p1/15885880-cais-de-madeira-monocromatico-preto-e-branco-sobre-o-mar-raso-conceito-de-tristeza-sozinha-caminha-para-lugar-nenhum-sem-destino-e-ninguem-ajuda-a-guiar-o-caminho-foto.jpg', filter: 'P&B', user: 'gnivan', time: '2d atrás', isReposted: false, likes: 30, isLiked: false },
];

const FeedScreen = ({ allFilters }) => {
  const [posts, setPosts] = useState(FEED_DATA);
  const [selectedFilters, setSelectedFilters] = useState([]);
  const lastTap = useRef(null);

  const handleDoubleTap = (postId) => {
    const now = Date.now();
    const DOUBLE_TAP_DELAY = 300;
    if (lastTap.current && now - lastTap.current < DOUBLE_TAP_DELAY) {
      handleLike(postId);
    } else {
      lastTap.current = now;
    }
  };

  const handleLike = (postId) => {
    const updatedPosts = posts.map(post => {
      if (post.id === postId) {
        return { ...post, isLiked: !post.isLiked, likes: post.isLiked ? post.likes - 1 : post.likes + 1 };
      }
      return post;
    });
    setPosts(updatedPosts);
  };

  const toggleFilter = (filter) => {
    if (selectedFilters.includes(filter)) {
      setSelectedFilters(selectedFilters.filter(f => f !== filter));
    } else {
      setSelectedFilters([...selectedFilters, filter]);
    }
  };

  const filteredPosts = selectedFilters.length > 0
    ? posts.filter(post => selectedFilters.includes(post.filter))
    : posts;

  const renderItem = ({ item }) => (
    <View style={styles.postContainer}>
      <TouchableOpacity onPress={() => handleDoubleTap(item.id)}>
        <Image source={{ uri: item.uri }} style={styles.postImage} />
      </TouchableOpacity>
      <View style={styles.postFooter}>
        <View style={styles.postInfo}>
          <Text style={styles.postUsername}>{item.user}</Text>
          <Text style={styles.postTime}>{item.time}</Text>
        </View>
        <View style={styles.postActions}>
          <TouchableOpacity onPress={() => handleLike(item.id)}>
            <FontAwesome
              name={item.isLiked ? 'star' : 'star-o'}
              size={20}
              color={item.isLiked ? '#E98851' : '#556270'}
              style={styles.actionIcon}
            />
          </TouchableOpacity>
          <Text style={styles.filterTag}>{item.filter}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.filterBar}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={allFilters}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.filterButton, selectedFilters.includes(item) && styles.selectedFilterButton]}
              onPress={() => toggleFilter(item)}
            >
              <Text style={styles.filterText}>{item}</Text>
            </TouchableOpacity>
          )}
          contentContainerStyle={styles.filterList}
        />
      </View>
      <FlatList
        data={filteredPosts}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EAEAEA',
  },
  filterBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 10,
    backgroundColor: '#EAEAEA',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#B0C4DE',
  },
  filterTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginRight: 10,
    color: '#273142',
  },
  filterList: {
    alignItems: 'center',
  },
  filterButton: {
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 15,
    backgroundColor: '#B0C4DE',
    borderWidth: 1,
    borderColor: '#556270',
    marginRight: 5,
  },
  selectedFilterButton: {
    backgroundColor: '#E98851',
    borderColor: '#E98851',
  },
  filterText: {
    color: '#556270',
    fontSize: 12,
  },
  listContent: {
    paddingVertical: 10,
  },
  postContainer: {
    marginBottom: 20,
    backgroundColor: '#EAEAEA',
  },
  postImage: {
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').width,
    resizeMode: 'cover',
  },
  postFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 15,
  },
  postInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  postUsername: {
    color: '#556270',
    fontWeight: 'bold',
    marginRight: 10,
  },
  postTime: {
    color: '#B0C4DE',
    fontSize: 12,
  },
  postActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionIcon: {
    marginHorizontal: 5,
  },
  filterTag: {
    backgroundColor: '#B0C4DE',
    color: '#556270',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 5,
    fontSize: 12,
    marginLeft: 10,
  }
});

export default FeedScreen;