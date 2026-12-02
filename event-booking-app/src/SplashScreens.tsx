import { ActivityIndicator, Image, ImageBackground } from 'react-native';

const SplashScreens = () => {
  return (
    <ImageBackground
      source={require('./assets/images/splash-screen.png')}
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      }}
      imageStyle={{ resizeMode: 'cover' }}
    >
      <Image
        source={require('./assets/images/splash-logo.png')}
        style={{ width: 180, height: 180, resizeMode: 'contain' }}
      />

      <ActivityIndicator
        size="large"
        color="gray"
        style={{ marginTop: 16 }}
      />
    </ImageBackground>
  );
};

export default SplashScreens