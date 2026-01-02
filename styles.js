import { StyleSheet } from 'react-native';

export const colors = {
  background: '#000000',
  text: '#FFFFFF',
  accent: '#FFD700',
  border: '#FFD700',
  cardBackground: '#1a1a1a',
};

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 18,
    color: colors.text,
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    color: colors.text,
  },
  button: {
    backgroundColor: colors.accent,
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 8,
    marginVertical: 10,
  },
  buttonText: {
    color: colors.background,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  card: {
    backgroundColor: colors.cardBackground,
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 20,
    marginVertical: 10,
    marginHorizontal: 20,
  },
  cardText: {
    color: colors.text,
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'wrap',
    paddingHorizontal: 10,
  },
  logoIcon: {
    flexDirection: 'row',
    marginRight: 10,
  },
  logoBar: {
    width: 4,
    height: 30,
    backgroundColor: colors.accent,
    marginHorizontal: 2,
  },
  logoText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
  },
  logoSeparator: {
    width: 2,
    height: 40,
    backgroundColor: colors.accent,
    marginHorizontal: 15,
  },
  logoSubtext: {
    fontSize: 12,
    color: colors.text,
    marginTop: 5,
  },
  videoContainer: {
    width: '100%',
    height: 200,
    marginVertical: 20,
    backgroundColor: colors.cardBackground,
    borderRadius: 8,
    overflow: 'hidden',
  },
  // Grain texture effect (simulated with CSS-like approach)
  grainTexture: {
    opacity: 0.1,
  },
  timerContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },
  timerText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: colors.accent,
  },
  timerButton: {
    backgroundColor: colors.accent,
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
    marginTop: 15,
  },
  exerciseInfo: {
    padding: 20,
  },
  exerciseName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 10,
  },
  exerciseDescription: {
    fontSize: 16,
    color: colors.text,
    marginBottom: 15,
    lineHeight: 22,
  },
  exerciseDetails: {
    fontSize: 18,
    color: colors.accent,
    marginBottom: 10,
  },
  navigationButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  navButton: {
    backgroundColor: colors.accent,
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
    minWidth: 100,
  },
  navButtonDisabled: {
    backgroundColor: '#666',
    opacity: 0.5,
  },
  navButtonText: {
    color: colors.background,
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  progressBar: {
    width: '100%',
    height: 8,
    backgroundColor: colors.cardBackground,
    borderRadius: 4,
    marginVertical: 20,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.accent,
  },
  completionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  completionText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.accent,
    marginBottom: 20,
  },
  completionTime: {
    fontSize: 24,
    color: colors.text,
    marginTop: 10,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    padding: 10,
  },
  gridCard: {
    width: '45%',
    backgroundColor: colors.cardBackground,
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 20,
    marginVertical: 10,
    minHeight: 120,
    justifyContent: 'center',
  },
  listItem: {
    backgroundColor: colors.cardBackground,
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 15,
    marginVertical: 8,
    marginHorizontal: 20,
  },
  listItemText: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '600',
  },
  header: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.cardBackground,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.text,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.accent,
    marginTop: 20,
    marginBottom: 10,
    paddingHorizontal: 20,
  },
});

