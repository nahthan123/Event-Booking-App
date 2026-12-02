import { StyleSheet } from 'react-native';
import { appColor } from './appColor';

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: appColor.white,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: appColor.text,
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 15,
    color: appColor.text,
    lineHeight: 25,
    marginBottom: 30,
  },
  primaryButton: {
    backgroundColor: appColor.primary,
    height: 56,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: appColor.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 5,
  },
  primaryButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  primaryButtonText: {
    color: appColor.white,
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 1,
  },
  arrowIconContainer: {
    position: 'absolute',
    right: 16,
    width: 30,
    height: 30,
    backgroundColor: '#3D56F0',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 10,
  },
});
