import React, { useState } from 'react';
import { View, Text, TextInput, Button, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { TestDataButton } from './components/TestDataButton';
interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export default function App() {
  const [todoText, setTodoText] = useState<string>('');
  const [todos, setTodos] = useState<Todo[]>([]);

  const addTodo = (): void => {
    if (todoText.trim() !== '') {
      const newTodo: Todo = {
        id: Date.now(),
        text: todoText,
        completed: false,
      };
      setTodos([...todos, newTodo]);
      setTodoText('');
    }
  };

  const toggleTodo = (id: number): void => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dan's Generic Todo App</Text>

      <TextInput
        value={todoText}
        onChangeText={setTodoText}
        placeholder="Enter a new to-do"
        style={styles.input}
      />

      <Button title="Add To-do" onPress={addTodo} />
      <TestDataButton onAddTestData={setTodos} />

      <Text style={styles.subTitle}>Tasks:</Text>

      <ScrollView style={styles.scrollView}>
        {todos.length === 0 ? (
          <Text style={styles.emptyText}>No to-dos yet</Text>
        ) : (
          todos.map((todo: Todo) => (
            <TouchableOpacity key={todo.id} onPress={() => toggleTodo(todo.id)}>
              <Text style={[styles.todoItem, todo.completed && styles.completed]}>
                {todo.text} {todo.completed ? '✓' : '✗'}
              </Text>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>

      <View style={styles.footer}>
        <Text style={styles.totalText}>Total: {todos.length}</Text>
        <Text style={styles.totalText}>Completed: {todos.filter(todo=>todo.completed==true).length}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    marginTop: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subTitle: {
    fontSize: 18,
    marginTop: 15,
    marginBottom: 5,
  },
  input: {
    borderColor: '#aaa',
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
  },
  scrollView: {
    maxHeight: 400,
    marginBottom: 10,
  },
  todoItem: {
    fontSize: 16,
    padding: 10,
    backgroundColor: '#eee',
    borderRadius: 5,
    marginBottom: 5,
  },
  completed: {
    textDecorationLine: 'line-through',
    backgroundColor: '#c8e6c9',
  },
  emptyText: {
    fontStyle: 'italic',
    color: '#888',
  },
  footer: {
    marginTop: 10,
  },
  totalText: {
    fontWeight: '600',
  },
});
