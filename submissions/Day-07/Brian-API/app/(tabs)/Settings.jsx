import { View, Text, StyleSheet, Switch } from 'react-native';
import { useTheme } from '../../context/ThemeContext'; 

const Settings = () => {
  const { isDarkMode, toggleTheme, colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.header, { color: colors.text }]}>Settings</Text>

      <View style={styles.row}>
        <Text style={[styles.rowText,{ color: colors.text }]}>Enable Notifications</Text>
         <Switch value={true} 
         trackColor={{ false: '#767577', true: '#019727' }}
          thumbColor={isDarkMode ? '#f4f3f4' : '#f4f3f4'} />
       </View>

      <View style={[styles.row, { borderBottomColor: isDarkMode ? '#333' : '#eee' }]}>
        <Text style={[styles.rowText, { color: colors.text }]}>Dark Mode</Text>
        <Switch
          trackColor={{ false: '#767577', true: '#019727' }}
          thumbColor={isDarkMode ? '#f4f3f4' : '#f4f3f4'}
          onValueChange={toggleTheme}
          value={isDarkMode}
        />
      </View>

      <View style={styles.infoBox}>
        <Text style={{ color: colors.text, opacity: 0.6 }}>
          Current Mode: {isDarkMode ? 'Dark mode ' : 'Light mode'}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
  },
  rowText: {
    fontSize: 18,
  },
  infoBox: {
    marginTop: 20,
    alignItems: 'center',
  }
});

export default Settings;