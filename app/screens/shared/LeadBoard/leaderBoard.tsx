import React from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  FlatList, 
  Image, 
  StatusBar,
  ImageSourcePropType 
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { images } from '../../../config/constants';

// --- Types ---
interface LeaderboardUser {
  id: string;
  rank: number;
  name: string;
  phoneNumber: string; 
  points: number;
  avatarSource: ImageSourcePropType; // Added to hold the local asset
}

// --- Mock Data ---
// Mapping your specific assets to users
const LEADERBOARD_DATA: LeaderboardUser[] = [
  { id: '1', rank: 1, name: 'Mark Essien', phoneNumber: '+237 670 000 000', points: 323, avatarSource: images.person },
  { id: '2', rank: 2, name: 'Peter Coates', phoneNumber: '+237 671 111 111', points: 303, avatarSource: images.person },
  { id: '3', rank: 3, name: 'David Fayemi', phoneNumber: '+237 672 222 222', points: 298, avatarSource: images.person },
  { id: '4', rank: 4, name: 'Billie Eilish', phoneNumber: '+237 673 333 333', points: 297, avatarSource: images.person },
  { id: '5', rank: 5, name: 'Bruce Warren', phoneNumber: '+237 674 444 444', points: 245, avatarSource: images.person },
  { id: '6', rank: 6, name: 'Ronald Russell', phoneNumber: '+237 675 555 555', points: 185, avatarSource: images.person },
  { id: '7', rank: 7, name: 'Tanya Pena', phoneNumber: '+237 676 666 666', points: 179, avatarSource: images.person },
];

const LeaderboardRow = ({ item }: { item: LeaderboardUser }) => {
  const isFirst = item.rank === 1;

  return (
    <View style={styles.rowContainer}>
      {/* Rank Section */}
      <View style={styles.rankSection}>
        {isFirst && (
          <MaterialCommunityIcons 
            name="crown" 
            size={20} 
            color="#FFC107" 
            style={styles.crownIcon} 
          />
        )}
        <Text style={[styles.rankNumber, styles.primaryRank]}>
          {item.rank}
        </Text>
      </View>

      {/* Dynamic Avatar from the item data */}
      <Image 
        source={item.avatarSource} 
        style={styles.avatar} 
      />

      {/* User Info */}
      <View style={styles.textSection}>
        <Text style={styles.userName}>
          {item.name}
        </Text>
        <Text style={styles.userPhone} numberOfLines={1}>
          {item.phoneNumber}
        </Text>
      </View>

      {/* Points */}
      <Text style={styles.pointsText}>
        {item.points} <Text style={styles.ptsLabel}>pts</Text>
      </Text>
    </View>
  );
};

export default function Leaderboard() {
  return (
    <View style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <FlatList
        data={LEADERBOARD_DATA}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <LeaderboardRow item={item} />}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F1F8E9',
  },
  listContent: {
    paddingVertical: 5,
  },
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    backgroundColor: '#FFFFFF',
  },
  rankSection: {
    width: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  crownIcon: {
    position: 'absolute',
    top: -16,
  },
  rankNumber: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  primaryRank: {
    color: '#4A4A4A', 
  },
  avatar: {
    width: 50, // Slightly adjusted for better fit
    height: 50,
    borderRadius: 22,
    marginHorizontal: 12,
    backgroundColor: '#f5f5f5',
    borderWidth: 1.5,
    borderColor: '#B2DFDB',
  },
  textSection: {
    flex: 1,
    justifyContent: 'center',
  },
  userName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2D6A4F',
  },
  userPhone: {
    fontSize: 11,
    marginTop: 1,
    color: '#757575', 
  },
  pointsText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#007A33',
    marginLeft: 10,
  },
  ptsLabel: {
    fontSize: 11,
    color: '#757575', 
    fontWeight: 'normal',
  },
  separator: {
    height: 2,
    backgroundColor: '#b9e4ce',
    marginHorizontal: 20,
    opacity: 0.5,
  },
});