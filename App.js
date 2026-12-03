import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

const EMPTY_MESSAGE = 'Chưa lưu nội dung';

export default function App() {
  const [input, setInput] = useState('');
  const [savedText, setSavedText] = useState('');

  const handleSave = () => {
    const value = input.trim();
    if (!value) return; // Rỗng hoặc chỉ có khoảng trắng: giữ nguyên kết quả cũ
    setSavedText(value);
  };

  const handleClear = () => {
    setInput('');
    setSavedText('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ghi nhớ nhanh</Text>

      <TextInput
        style={styles.input}
        placeholder="Nhập nội dung cần ghi nhớ"
        value={input}
        onChangeText={setInput}
      />

      <View style={styles.buttonRow}>
        <View style={styles.button}>
          <Button title="Lưu" onPress={handleSave} />
        </View>
        <View style={styles.button}>
          <Button title="Xóa" color="#c0392b" onPress={handleClear} />
        </View>
      </View>

      <Text style={styles.result}>
        {savedText ? `Nội dung đã lưu: ${savedText}` : EMPTY_MESSAGE}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 12,
  },
  buttonRow: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  button: {
    flex: 1,
    marginHorizontal: 4,
  },
  result: {
    fontSize: 18,
    textAlign: 'center',
  },
});
