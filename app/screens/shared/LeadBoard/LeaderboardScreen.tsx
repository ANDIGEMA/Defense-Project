import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  ImageSourcePropType,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { images } from '../../../config/constants';

// ================= TYPES =================
type Region = {
  id: string;
  name: string;
};

interface LeaderboardUser {
  id: string;
  rank: number;
  name: string;
  phoneNumber: string;
  points: number;
  avatarSource: ImageSourcePropType;
}

// ================= REGIONS =================
const REGIONS: Region[] = [
  { id: '1', name: 'Adamawa' },
  { id: '2', name: 'Centre' },
  { id: '3', name: 'East' },
  { id: '4', name: 'Far North' },
  { id: '5', name: 'Littoral' },
  { id: '6', name: 'North' },
  { id: '7', name: 'North West' },
  { id: '8', name: 'West' },
  { id: '9', name: 'South' },
  { id: '10', name: 'South West' },
];

// ================= DATA =================
const LEADERBOARD_BY_REGION: Record<string, LeaderboardUser[]> = {
  Centre: [
    { id: '1', rank: 1, name: 'Mark Essien', phoneNumber: '+237 670 000 000', points: 323, avatarSource: images.person },
    { id: '2', rank: 2, name: 'Peter Coates', phoneNumber: '+237 671 111 111', points: 303, avatarSource: images.person },
    { id: '3', rank: 3, name: 'Tanya Pena', phoneNumber: '+237 676 666 666', points: 179, avatarSource: images.person },
    { id: '4', rank: 4, name: 'Mark Essien', phoneNumber: '+237 670 000 000', points: 323, avatarSource: images.person },
    { id: '5', rank: 5, name: 'Peter Coates', phoneNumber: '+237 671 111 111', points: 303, avatarSource: images.person },
    { id: '6', rank: 6, name: 'Mark Essien', phoneNumber: '+237 670 000 000', points: 323, avatarSource: images.person },
    { id: '7', rank: 7, name: 'Peter Coates', phoneNumber: '+237 671 111 111', points: 303, avatarSource: images.person },
    { id: '8', rank: 8, name: 'Mark Essien', phoneNumber: '+237 670 000 000', points: 323, avatarSource: images.person },
    { id: '9', rank: 9, name: 'Peter Coates', phoneNumber: '+237 671 111 111', points: 303, avatarSource: images.person },
    { id: '10', rank: 10, name: 'Peter Coates', phoneNumber: '+237 671 111 111', points: 303, avatarSource: images.person },
    { id: '11', rank: 11, name: 'Mark Essien', phoneNumber: '+237 670 000 000', points: 323, avatarSource: images.person },
    { id: '12', rank: 12, name: 'Peter Coates', phoneNumber: '+237 671 111 111', points: 303, avatarSource: images.person },
  ],
  Littoral: [
    { id: '1', rank: 1, name: 'David Fayemi', phoneNumber: '+237 672 222 222', points: 298, avatarSource: images.person },
    { id: '2', rank: 2, name: 'Tanya Pena', phoneNumber: '+237 676 666 666', points: 179, avatarSource: images.person },
    { id: '3', rank: 3, name: 'Mark Essien', phoneNumber: '+237 670 000 000', points: 323, avatarSource: images.person },
    { id: '4', rank: 4, name: 'Mark Essien', phoneNumber: '+237 670 000 000', points: 323, avatarSource: images.person },
    { id: '5', rank: 5, name: 'Peter Coates', phoneNumber: '+237 671 111 111', points: 303, avatarSource: images.person },
    { id: '6', rank: 6, name: 'Mark Essien', phoneNumber: '+237 670 000 000', points: 323, avatarSource: images.person },
    { id: '7', rank: 7, name: 'Peter Coates', phoneNumber: '+237 671 111 111', points: 303, avatarSource: images.person },
    { id: '8', rank: 8, name: 'Mark Essien', phoneNumber: '+237 670 000 000', points: 323, avatarSource: images.person },
    { id: '9', rank: 9, name: 'Peter Coates', phoneNumber: '+237 671 111 111', points: 303, avatarSource: images.person },
    { id: '10', rank: 10, name: 'Peter Coates', phoneNumber: '+237 671 111 111', points: 303, avatarSource: images.person },
    { id: '11', rank: 11, name: 'Mark Essien', phoneNumber: '+237 670 000 000', points: 323, avatarSource: images.person },
    { id: '12', rank: 12, name: 'Peter Coates', phoneNumber: '+237 671 111 111', points: 303, avatarSource: images.person },
  ],
  West: [
    { id: '4', rank: 1, name: 'Billie Eilish', phoneNumber: '+237 673 333 333', points: 297, avatarSource: images.person },
  ],
  "North West": [
    { id: '1', rank: 1, name: 'Bruce Warren', phoneNumber: '+237 674 444 444', points: 245, avatarSource: images.person },
    { id: '2', rank: 2, name: 'Mark Essien', phoneNumber: '+237 670 000 000', points: 323, avatarSource: images.person },
    { id: '3', rank: 3, name: 'Peter Coates', phoneNumber: '+237 671 111 111', points: 303, avatarSource: images.person },
    { id: '4', rank: 4, name: 'Mark Essien', phoneNumber: '+237 670 000 000', points: 323, avatarSource: images.person },
    { id: '5', rank: 5, name: 'Peter Coates', phoneNumber: '+237 671 111 111', points: 303, avatarSource: images.person },
    { id: '6', rank: 6, name: 'Mark Essien', phoneNumber: '+237 670 000 000', points: 323, avatarSource: images.person },
    { id: '7', rank: 7, name: 'Peter Coates', phoneNumber: '+237 671 111 111', points: 303, avatarSource: images.person },
    { id: '8', rank: 8, name: 'Peter Coates', phoneNumber: '+237 671 111 111', points: 303, avatarSource: images.person },
    { id: '9', rank: 9, name: 'Mark Essien', phoneNumber: '+237 670 000 000', points: 323, avatarSource: images.person },
    { id: '10', rank: 10, name: 'Peter Coates', phoneNumber: '+237 671 111 111', points: 303, avatarSource: images.person },
  ],
  South: [
    { id: '6', rank: 1, name: 'Ronald Russell', phoneNumber: '+237 675 555 555', points: 185, avatarSource: images.person },
  ],
};

// ================= ROW =================
const LeaderboardRow = ({ item }: { item: LeaderboardUser }) => {
  const isFirst = item.rank === 1;

  return (
    <View style={styles.rowContainer}>
      <View style={styles.rankSection}>
        {isFirst && (
          <MaterialCommunityIcons
            name="crown"
            size={16}
            color="#FFC107"
            style={styles.crownIcon}
          />
        )}
        <Text style={styles.rankNumber}>{item.rank}</Text>
      </View>

      <Image source={item.avatarSource} style={styles.avatar} />

      <View style={styles.textSection}>
        <Text style={styles.userName}>{item.name}</Text>
        <Text style={styles.userPhone}>{item.phoneNumber}</Text>
      </View>

      <Text style={styles.pointsText}>
        {item.points} <Text style={styles.ptsLabel}>pts</Text>
      </Text>
    </View>
  );
};

// ================= SCREEN =================
export default function LeaderBoardScreen() {
  const [selectedRegion, setSelectedRegion] = useState<string>('Centre');

  const data = LEADERBOARD_BY_REGION[selectedRegion] || [];

  return (
    <View style={styles.safeArea}>

      {/* REGION SELECTOR */}
      <FlatList
        data={REGIONS}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.regionContainer}
        renderItem={({ item }) => {
          const isSelected = item.name === selectedRegion;

          return (
            <TouchableOpacity
              style={[
                styles.regionButton,
                isSelected && styles.selectedRegion,
              ]}
              onPress={() => setSelectedRegion(item.name)}
            >
              <Text
                style={[
                  styles.regionText,
                  isSelected && styles.selectedRegionText,
                ]}
              >
                {item.name}
              </Text>
            </TouchableOpacity>
          );
        }}
      />

      {/* TITLE */}
      <Text style={styles.title}>
        {selectedRegion} Leaderboard
      </Text>

      {/* LIST */}
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <LeaderboardRow item={item} />}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        contentContainerStyle={styles.listContent}
        style={{ marginTop: 0 }}
      />

      {data.length === 0 && (
        <Text style={styles.emptyText}>
          No leaderboard data for this region
        </Text>
      )}
    </View>
  );
}

// ================= STYLES =================
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F1F8E9',
    paddingTop: 2,
    paddingBottom: 0,
    marginBottom: 0,
  },

  regionContainer: {
    paddingHorizontal: 6,
    paddingTop: 4,
    paddingBottom: 0, // 🔽 reduced bottom spacing
  },

  regionButton: {
    width: 90,
    height: 45,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E0E0E0',
    borderRadius: 20,
    marginRight: 6,
    marginVertical: 20,
  },

  selectedRegion: {
    backgroundColor: '#2E7D32',
  },

  regionText: {
    fontSize: 12,
    color: '#333',
    fontWeight: '500',
  },

  selectedRegionText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  title: {
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 14,
    marginTop: 10,     // 🔽 reduced space above title
    marginBottom: 10,  // 🔽 reduced space below title
  },

  listContent: {
    paddingTop: 0,
    paddingBottom: 10,
  },

  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 12,
    backgroundColor: '#FFFFFF',
  },

  rankSection: {
    width: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },

  crownIcon: {
    position: 'absolute',
    top: -10,
  },

  rankNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4A4A4A',
  },

  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginHorizontal: 8,
    backgroundColor: '#f5f5f5',
    borderWidth: 1,
    borderColor: '#B2DFDB',
  },

  textSection: {
    flex: 1,
  },

  userName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#2D6A4F',
  },

  userPhone: {
    fontSize: 10,
    color: '#757575',
  },

  pointsText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#007A33',
  },

  ptsLabel: {
    fontSize: 9,
    color: '#757575',
  },

  separator: {
    height: 1,
    backgroundColor: '#b9e4ce',
    marginHorizontal: 12,
    opacity: 0.4,
  },

  emptyText: {
    textAlign: 'center',
    marginTop: 20,
    fontSize: 12,
    color: '#757575',
  },
});