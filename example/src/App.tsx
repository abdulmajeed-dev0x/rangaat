import { View, StyleSheet, ScrollView, Text } from 'react-native';
import { ThemeProvider, Button, useTheme } from 'rangaat';

function Showcase() {
  const theme = useTheme();

  return (
    <ScrollView contentContainerStyle={[styles.scrollContent, { backgroundColor: theme.colors.background }]}>
      <Text style={[styles.title, { color: theme.colors.onBackground }]}>Material Expressive UI</Text>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.primary }]}>Button Variants</Text>
        <Button variant="filled" size="large">Filled Button</Button>
        <Button variant="tonal" size="medium">Tonal Button</Button>
        <Button variant="elevated" size="medium">Elevated Button</Button>
        <Button variant="outlined" size="small">Outlined Button</Button>
        <Button variant="text" size="medium">Text Button</Button>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.primary }]}>Disabled States</Text>
        <Button variant="filled" disabled>Disabled Filled</Button>
        <Button variant="outlined" disabled>Disabled Outlined</Button>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.primary }]}>Full Width</Text>
        <Button variant="filled" fullWidth>Full Width Button</Button>
      </View>
    </ScrollView>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <View style={styles.container}>
        <Showcase />
      </View>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingTop: 60,
    gap: 32,
    flexGrow: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  section: {
    gap: 16,
    alignItems: 'flex-start',
    width: '100%',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
});
