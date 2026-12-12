import {
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';

const PROFILE = {
  name: 'Diane Morales',
  course: 'BS Information Technology',
  about:
    'Hi! I am a third-year IT student who loves building mobile apps and learning new tools.',
  hobbies: ['Reading', 'Gaming', 'Cooking'],
  onlineImageUri:
    'https://i.pinimg.com/736x/b5/21/6a/b5216a303633d77df76ec1aaa6752efa.jpg',
};

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor="#383838" />
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <View style={styles.header}>
          <Image
            source={require('./assets/profile.png')}
            style={styles.profileImage}
            accessibilityLabel={`Profile picture of ${PROFILE.name}`}
          />
          <Text style={styles.name}>{PROFILE.name}</Text>
          <Text style={styles.course}>{PROFILE.course}</Text>
        </View>

        <ScrollView
          style={styles.body}
          contentContainerStyle={styles.bodyContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.section}>
            <Text style={styles.sectionHeading}>About Me</Text>
            <Text style={styles.bodyText}>{PROFILE.about}</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionHeading}>Hobbies</Text>
            {PROFILE.hobbies.map((hobby) => (
              <Text key={hobby} style={styles.hobby}>
                {'\u2022'} {hobby}
              </Text>
            ))}
          </View>

          <View style={styles.section}>
  <Text style={styles.sectionHeading}>Online Photo (uri)</Text>

  <View style={styles.onlinePhotoRow}>
    <Image
      source={{ uri: PROFILE.onlineImageUri }}
      style={styles.onlinePhoto}
      resizeMode="contain"
      onLoad={() => console.log('IMAGE LOADED!')}
      onError={(error) =>
        console.log('IMAGE ERROR:', error.nativeEvent)
      }
    />

    <Text style={styles.imageCaption}>Posa na kyot</Text>
  </View>
</View>
        </ScrollView>

        <View style={styles.footer}>
          <Text style={styles.footerText}>{'\u00a9'} 2026 Diane Morales</Text>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#383838',
  },
  header: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 230,
    paddingHorizontal: 20,
    paddingVertical: 24,
    backgroundColor: '#383838',
  },
  profileImage: {
    width: 108,
    height: 108,
    marginBottom: 14,
    borderRadius: 54,
  },
  name: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: '700',
  },
  course: {
    marginTop: 4,
    color: '#d4d4d4',
    fontSize: 16,
  },
  body: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  bodyContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
  section: {
    marginBottom: 22,
  },
  sectionHeading: {
    marginBottom: 8,
    color: '#333333',
    fontSize: 19,
    fontWeight: '700',
  },
  bodyText: {
    color: '#444444',
    fontSize: 16,
    lineHeight: 23,
  },
  hobby: {
    marginBottom: 4,
    color: '#444444',
    fontSize: 16,
    lineHeight: 22,
  },
  onlinePhotoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  onlinePhoto: {
    width: 140,
    height: 100,
    borderRadius: 4,
  },
  imageCaption: {
    flex: 1,
    marginLeft: 14,
    color: '#444444',
    fontSize: 15,
  },
  footer: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 58,
    paddingHorizontal: 20,
    backgroundColor: '#383838',
  },
  footerText: {
    color: '#ffffff',
    fontSize: 14,
  },
});
