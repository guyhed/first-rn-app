import Collapsible from '@/components/Collapsible';
import { useState } from 'react';
import { Button, ScrollView, StyleSheet, Text, TouchableOpacity, useWindowDimensions, View } from 'react-native';

export default function CollapsibleDemo() {
  const [visibleSections, setVisibleSections] = useState([2]);
  const [accordionMode, setAccordionMode] = useState(false);
  const { height } = useWindowDimensions();

  const handleToggle = (section: 1 | 2 | 3) => {
    if (accordionMode) {
      // In accordion mode, close others when opening one
      setVisibleSections((vs) => (vs.includes(section) ? [] : [section]));
    } else {
      // Normal mode - toggle independently
      setVisibleSections((vs) =>
        vs.includes(section)
          ? vs.filter((s) => s !== section)
          : [...vs, section]
      );
    }
  };

  return (
    <View style={[styles.container, { height }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Collapsible Demo</Text>
        <Text style={styles.subtitle}>Height transitions smoothly between 0 and content height</Text>

        {/* Accordion mode checkbox */}
        <TouchableOpacity 
          style={styles.checkboxContainer}
          onPress={() => setAccordionMode(s => !s)}
        >
          <View style={[styles.checkbox, accordionMode && styles.checkboxChecked]}>
            {accordionMode && <Text style={styles.checkmark}>✓</Text>}
          </View>
          <Text style={styles.checkboxLabel}>Accordion Mode (only one open at a time)</Text>
        </TouchableOpacity>

        {/* Example 1: Simple toggle */}
        <View style={styles.section}>
          <Button 
            title={visibleSections.includes(1) ? "Hide Section 1" : "Show Section 1"} 
            onPress={() => handleToggle(1)} 
          />
          <Collapsible show={visibleSections.includes(1)} style={styles.animatedBox}>
            <View style={styles.content}>
              <Text style={styles.contentText}>This is section 1</Text>
              <Text style={styles.contentText}>It smoothly animates in and out</Text>
              <Text style={styles.contentText}>Height goes from 0 to full content height</Text>
            </View>
          </Collapsible>
        </View>

        {/* Example 2: Different content size */}
        <View style={styles.section}>
          <Button 
            title={visibleSections.includes(2) ? "Hide Section 2" : "Show Section 2"} 
            onPress={() => handleToggle(2)} 
          />
          <Collapsible show={visibleSections.includes(2)} duration={500} style={styles.animatedBox}>
            <View style={[styles.content, { backgroundColor: '#E3F2FD' }]}>
              <Text style={styles.contentText}>Section 2 with slower animation (500ms)</Text>
              <Text style={styles.contentText}>🎨 Different background color</Text>
              <Text style={styles.contentText}>More content here...</Text>
              <Text style={styles.contentText}>And here...</Text>
              <Text style={styles.contentText}>Even more content to show height adaptation!</Text>
            </View>
          </Collapsible>
        </View>

        {/* Example 3: Fast animation */}
        <View style={styles.section}>
          <Button 
            title={visibleSections.includes(3) ? "Hide Section 3" : "Show Section 3"} 
            onPress={() => handleToggle(3)} 
          />
          <Collapsible show={visibleSections.includes(3)} duration={150} style={styles.animatedBox}>
            <View style={[styles.content, { backgroundColor: '#F3E5F5' }]}>
              <Text style={styles.contentText}>⚡ Fast animation (150ms)</Text>
              <Text style={styles.contentText}>Quick toggle effect</Text>
            </View>
          </Collapsible>
        </View>

        {/* Toggle all */}
        <View style={styles.section}>
          <Button 
            title="Close All" 
            onPress={() => {
              setVisibleSections([]);
            }} 
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
  },
  scrollContent: {
    padding: 20,
    flexGrow: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
    textAlign: 'center',
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    padding: 10,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: '#4CAF50',
    borderRadius: 4,
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#4CAF50',
  },
  checkmark: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    top: -2,
  },
  checkboxLabel: {
    fontSize: 16,
    flex: 1,
  },
  section: {
    marginBottom: 20,
  },
  animatedBox: {
    marginTop: 10,
  },
  content: {
    backgroundColor: '#E8F5E9',
    padding: 15,
    borderRadius: 8,
  },
  contentText: {
    fontSize: 16,
    marginBottom: 5,
  },
});
