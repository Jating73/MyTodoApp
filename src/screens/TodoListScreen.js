import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function TodoListScreen({ onLogout }) {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');

  const addTodo = () => {
    if (newTodo.trim()) {
      setTodos([
        ...todos,
        { key: `${Date.now()}`, text: newTodo, completed: false },
      ]);
      setNewTodo('');
    }
  };

  const toggleComplete = key => {
    setTodos(
      todos.map(todo =>
        todo.key === key ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const deleteTodo = key => {
    setTodos(todos.filter(todo => todo.key !== key));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Todo List</Text>

      <TextInput
        testID="todoInput"
        style={styles.input}
        placeholder="New Todo"
        value={newTodo}
        onChangeText={setNewTodo}
      />

      <TouchableOpacity
        testID="addTodoButton"
        style={styles.button}
        onPress={addTodo}
      >
        <Text style={styles.buttonText}>ADD TODO</Text>
      </TouchableOpacity>

      {todos.length === 0 ? (
        <Text testID="emptyStateText" style={styles.emptyText}>
          No todos yet. Add one above.
        </Text>
      ) : (
        <FlatList
          testID="todoList"
          data={todos}
          style={styles.todoList}
          contentContainerStyle={{ paddingBottom: 100 }}
          renderItem={({ item }) => (
            <View style={styles.todoItemContainer}>
              <TouchableOpacity
                testID={`toggleComplete-${item.key}`}
                onPress={() => toggleComplete(item.key)}
              >
                <Text
                  style={[
                    styles.todoItemText,
                    item.completed && styles.completedTodo,
                  ]}
                >
                  {item.completed ? '✅ ' : '⬜️ '}
                  {item.text}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                testID={`deleteButton-${item.key}`}
                style={styles.deleteButton}
                onPress={() => deleteTodo(item.key)}
              >
                <Text style={styles.deleteButtonText}>🗑️</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}

      <View style={styles.logoutContainer}>
        <TouchableOpacity
          testID="logoutButton"
          style={styles.logoutButton}
          onPress={onLogout}
        >
          <Text style={styles.logoutButtonText}>LOGOUT</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f9f9f9' },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 15,
    marginBottom: 10,
    backgroundColor: '#fff',
  },
  button: {
    backgroundColor: '#4CAF50',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 15,
  },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
  todoList: {
    flex: 1,
    marginBottom: 20,
  },
  todoItemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 5,
    marginVertical: 5,
  },
  todoItemText: { fontSize: 18 },
  completedTodo: {
    textDecorationLine: 'line-through',
    color: '#888',
  },
  deleteButton: {
    padding: 5,
  },
  deleteButtonText: { fontSize: 18 },
  logoutContainer: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
  },
  logoutButton: {
    backgroundColor: '#F44336',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  logoutButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
});
