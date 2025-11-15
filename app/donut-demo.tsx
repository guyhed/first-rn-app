import DonutChart from "@/components/DonutChart";
import { useState } from "react";
import { Button, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from "react-native";
import { GestureHandlerRootView, TextInput } from "react-native-gesture-handler";

export default function DonutChartDemo() {
  const [value, setValue] = useState('30');
  const nValue = Number(value || '0');

  return (
    <GestureHandlerRootView style={styles.container}>
      <KeyboardAvoidingView 
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={100}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={true}
          keyboardShouldPersistTaps="handled"
        >
        <Text style={styles.title}>Animated Donut Chart</Text>

        <View style={styles.chartContainer}>
          <DonutChart value={nValue} />
        </View>

        <View style={styles.controls}>
          <View style={styles.inputRow}>
            <Text style={styles.label}>Current Value: </Text>
            <TextInput
              style={styles.input}
              value={value}
              keyboardType="numeric"
              onChangeText={setValue}
            />
            <Text style={styles.label}>%</Text>
          </View>
          <View style={styles.buttons}>
            <Button title="Set 25%" onPress={() => setValue('25')} />
            <Button title="Set 50%" onPress={() => setValue('50')} />
            <Button title="Set 75%" onPress={() => setValue('75')} />
            <Button title="Set 100%" onPress={() => setValue('100')} />
            <Button title="Reset" onPress={() => setValue('0')} />
          </View>
        </View>

        <View style={styles.examples}>
          <Text style={styles.subtitle}>Different Styles:</Text>
          <View style={styles.row}>
            <DonutChart value={nValue} size={100} color="#2196F3" />
            <DonutChart
              value={nValue}
              size={100}
              color="#FF5722"
              strokeWidth={16}
            />
            <DonutChart
              value={nValue}
              size={40}
              color="#9C27B0"
              showValue={false}
            />
          </View>
        </View>
      </ScrollView>
      </KeyboardAvoidingView>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  scrollContent: {
    padding: 20,
    flexGrow: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  chartContainer: {
    alignItems: "center",
    marginVertical: 30,
  },
  controls: {
    marginVertical: 20,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
  },
  label: {
    fontSize: 18,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 4,
    padding: 8,
    fontSize: 18,
    minWidth: 60,
    textAlign: "center",
    marginHorizontal: 8,
  },
  buttons: {
    gap: 10,
  },
  examples: {
    marginTop: 30,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-around",
    flexWrap: "wrap",
    gap: 15,
  },
});
