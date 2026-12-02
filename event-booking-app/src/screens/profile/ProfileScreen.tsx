import React, { useState } from 'react';
import {
  Image,
  Modal,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { Feather } from '@expo/vector-icons';
import { appColor } from '../../constants/appColor';

interface InterestTag {
  id: string;
  label: string;
  color: string;
}

const ALL_INTERESTS: InterestTag[] = [
  { id: 'games', label: 'Games Online', color: '#6B7AED' },
  { id: 'concert', label: 'Concert', color: '#EE544A' },
  { id: 'music', label: 'Music', color: '#FF8D5D' },
  { id: 'art', label: 'Art', color: '#7D67EE' },
  { id: 'movie', label: 'Movie', color: '#29D697' },
  { id: 'others', label: 'Others', color: '#39D1F2' },
  { id: 'sports', label: 'Sports', color: '#5669FF' },
  { id: 'food', label: 'Food', color: '#F59E0B' },
];

const DEFAULT_ABOUT =
  'Enjoy your favorite dishe and a lovely your friends and family and have a great time. Food from local food trucks will be available for purchase.';
const EXTRA_ABOUT =
  ' Looking forward to discovering live concerts, art showcases, and weekend community meetups around the city.';

const ProfileScreen = ({ navigation }: any) => {
  const isFocused = useIsFocused();

  const [name, setName] = useState('Ashfak Sayem');
  const [aboutText, setAboutText] = useState(DEFAULT_ABOUT);
  const [isBioExpanded, setIsBioExpanded] = useState(false);

  const [selectedInterestIds, setSelectedInterestIds] = useState<string[]>([
    'games',
    'concert',
    'music',
    'art',
    'movie',
    'others',
  ]);

  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [draftName, setDraftName] = useState(name);
  const [draftAbout, setDraftAbout] = useState(aboutText);

  const [isInterestModalVisible, setIsInterestModalVisible] = useState(false);

  const handleBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('Explore');
    }
  };

  const openEditProfile = () => {
    setDraftName(name);
    setDraftAbout(aboutText);
    setIsEditModalVisible(true);
  };

  const saveEditProfile = () => {
    if (draftName.trim()) {
      setName(draftName.trim());
    }
    if (draftAbout.trim()) {
      setAboutText(draftAbout.trim());
    }
    setIsEditModalVisible(false);
  };

  const toggleInterest = (id: string) => {
    setSelectedInterestIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const activeInterests = ALL_INTERESTS.filter((item) =>
    selectedInterestIds.includes(item.id)
  );

  return (
    <SafeAreaView style={styles.container}>
      {isFocused && (
        <StatusBar
          barStyle="dark-content"
          translucent
          backgroundColor="transparent"
        />
      )}

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={handleBack}
          style={styles.backButton}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Feather name="arrow-left" size={22} color={appColor.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Avatar + Name */}
        <View style={styles.profileTop}>
          <Image
            source={require('../../assets/images/profile_avatar.png')}
            style={styles.avatar}
            resizeMode="cover"
          />
          <Text style={styles.profileName}>{name}</Text>

          {/* Following / Followers */}
          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>350</Text>
              <Text style={styles.statLabel}>Following</Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statBox}>
              <Text style={styles.statNumber}>346</Text>
              <Text style={styles.statLabel}>Followers</Text>
            </View>
          </View>

          {/* Edit Profile Button */}
          <TouchableOpacity
            style={styles.editProfileBtn}
            activeOpacity={0.8}
            onPress={openEditProfile}
          >
            <Feather name="edit" size={20} color={appColor.primary} />
            <Text style={styles.editProfileText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* About Me */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About Me</Text>
          <Text style={styles.aboutText}>
            {aboutText}
            {isBioExpanded ? EXTRA_ABOUT : ''}{' '}
            <Text
              style={styles.readMoreText}
              onPress={() => setIsBioExpanded((prev) => !prev)}
            >
              {isBioExpanded ? 'Read Less ▴' : 'Read More ▾'}
            </Text>
          </Text>
        </View>

        {/* Interest */}
        <View style={styles.section}>
          <View style={styles.interestHeader}>
            <Text style={styles.interestTitle}>Interest</Text>
            <TouchableOpacity
              style={styles.changeButton}
              activeOpacity={0.8}
              onPress={() => setIsInterestModalVisible(true)}
            >
              <Feather name="edit-2" size={11} color={appColor.primary} />
              <Text style={styles.changeButtonText}>CHANGE</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.chipsWrap}>
            {activeInterests.map((tag) => (
              <View
                key={tag.id}
                style={[styles.interestChip, { backgroundColor: tag.color }]}
              >
                <Text style={styles.interestChipText}>{tag.label}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Edit Profile Modal */}
      <Modal
        visible={isEditModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setIsEditModalVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Edit Profile</Text>

            <Text style={styles.modalLabel}>Full Name</Text>
            <TextInput
              style={styles.modalInput}
              value={draftName}
              onChangeText={setDraftName}
              placeholder="Your name"
              placeholderTextColor={appColor.grayText}
            />

            <Text style={styles.modalLabel}>About Me</Text>
            <TextInput
              style={[styles.modalInput, styles.modalTextArea]}
              value={draftAbout}
              onChangeText={setDraftAbout}
              multiline
              placeholder="Write something about yourself"
              placeholderTextColor={appColor.grayText}
            />

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.modalCancelBtn}
                onPress={() => setIsEditModalVisible(false)}
              >
                <Text style={styles.modalCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.modalSaveBtn}
                onPress={saveEditProfile}
              >
                <Text style={styles.modalSaveText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Change Interests Modal */}
      <Modal
        visible={isInterestModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setIsInterestModalVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Select Interests</Text>
            <View style={styles.chipsWrap}>
              {ALL_INTERESTS.map((tag) => {
                const selected = selectedInterestIds.includes(tag.id);
                return (
                  <TouchableOpacity
                    key={tag.id}
                    onPress={() => toggleInterest(tag.id)}
                    style={[
                      styles.interestChip,
                      {
                        backgroundColor: selected ? tag.color : '#F0F1F5',
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.interestChipText,
                        !selected && { color: appColor.grayText },
                      ]}
                    >
                      {tag.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.modalSaveBtn}
                onPress={() => setIsInterestModalVisible(false)}
              >
                <Text style={styles.modalSaveText}>Done</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: appColor.white,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 24 : 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 10,
  },
  backButton: {
    width: 34,
    height: 34,
    justifyContent: 'center',
  },
  headerTitle: {
    marginLeft: 10,
    fontSize: 24,
    fontWeight: '600',
    color: appColor.text,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 110,
  },
  profileTop: {
    alignItems: 'center',
    marginTop: 14,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#E5E7EB',
  },
  profileName: {
    marginTop: 18,
    fontSize: 24,
    fontWeight: '600',
    color: appColor.text,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 18,
  },
  statBox: {
    alignItems: 'center',
    minWidth: 72,
  },
  statNumber: {
    fontSize: 16,
    fontWeight: '600',
    color: appColor.text,
    lineHeight: 24,
  },
  statLabel: {
    fontSize: 14,
    color: appColor.grayText,
    lineHeight: 22,
  },
  statDivider: {
    width: 1,
    height: 32,
    backgroundColor: '#DDDDDD',
    marginHorizontal: 22,
  },
  editProfileBtn: {
    marginTop: 22,
    width: 154,
    height: 50,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: appColor.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  editProfileText: {
    fontSize: 16,
    color: appColor.primary,
    fontWeight: '500',
  },
  section: {
    marginTop: 28,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: appColor.text,
    marginBottom: 10,
  },
  aboutText: {
    fontSize: 16,
    lineHeight: 25,
    color: '#3C3E56',
  },
  readMoreText: {
    fontSize: 16,
    color: appColor.primary,
    fontWeight: '500',
  },
  interestHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  interestTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#172B4D',
  },
  changeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(86, 105, 255, 0.1)',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 7,
    gap: 6,
  },
  changeButtonText: {
    fontSize: 10,
    fontWeight: '600',
    color: appColor.primary,
    letterSpacing: 0.5,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  interestChip: {
    borderRadius: 16,
    paddingHorizontal: 15,
    paddingVertical: 7,
  },
  interestChipText: {
    fontSize: 13,
    fontWeight: '500',
    color: appColor.white,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(18, 13, 38, 0.45)',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  modalCard: {
    backgroundColor: appColor.white,
    borderRadius: 16,
    padding: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: appColor.text,
    marginBottom: 14,
  },
  modalLabel: {
    fontSize: 13,
    color: appColor.grayText,
    marginBottom: 6,
    marginTop: 8,
  },
  modalInput: {
    borderWidth: 1,
    borderColor: '#E4DFDF',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: appColor.text,
  },
  modalTextArea: {
    minHeight: 84,
    textAlignVertical: 'top',
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    marginTop: 18,
  },
  modalCancelBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: '#F2F3F7',
  },
  modalCancelText: {
    fontSize: 14,
    color: appColor.grayText,
    fontWeight: '500',
  },
  modalSaveBtn: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: appColor.primary,
  },
  modalSaveText: {
    fontSize: 14,
    color: appColor.white,
    fontWeight: '600',
  },
});

export default ProfileScreen;
