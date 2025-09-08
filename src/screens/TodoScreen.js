import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native';
import { loadTodos, saveTodos } from '../storage/todos';

export default function TodoScreen() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    (async () => {
      const initial = await loadTodos();
      setTodos(initial);
    })();
  }, []);

  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  const addTodo = useCallback(() => {
    const trimmed = title.trim();
    if (!trimmed) return;
    const newTodo = {
      id: Date.now().toString(),
      title: trimmed,
      done: false,
      createdAt: Date.now(),
    };
    setTodos(prev => [newTodo, ...prev]);
    setTitle('');
  }, [title]);

  const toggleTodo = useCallback((id) => {
    setTodos(prev => prev.map(t => (t.id === id ? { ...t, done: !t.done } : t)));
  }, []);

  const startEdit = useCallback((id, currentTitle) => {
    setEditingId(id);
    setTitle(currentTitle);
  }, []);

  const saveEdit = useCallback(() => {
    const trimmed = title.trim();
    if (!trimmed) {
      setEditingId(null);
      setTitle('');
      return;
    }
    setTodos(prev => prev.map(t => (t.id === editingId ? { ...t, title: trimmed } : t)));
    setEditingId(null);
    setTitle('');
  }, [editingId, title]);

  const deleteTodo = useCallback((id) => {
    setTodos(prev => prev.filter(t => t.id !== id));
  }, []);

  const clearCompleted = useCallback(() => {
    setTodos(prev => prev.filter(t => !t.done));
  }, []);

  const filteredTodos = useMemo(() => {
    if (filter === 'active') return todos.filter(t => !t.done);
    if (filter === 'completed') return todos.filter(t => t.done);
    return todos;
  }, [todos, filter]);

  const renderItem = ({ item }) => (
    <View style={styles.todoRow}>
      <TouchableOpacity onPress={() => toggleTodo(item.id)} style={[styles.checkbox, item.done && styles.checkboxDone]} />
      <TouchableOpacity style={styles.todoTextWrap} onLongPress={() => startEdit(item.id, item.title)}>
        <Text style={[styles.todoText, item.done && styles.todoTextDone]} numberOfLines={2}>{item.title}</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => deleteTodo(item.id)} style={styles.deleteBtn}>
        <Text style={styles.deleteText}>Excluir</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Minhas Tarefas</Text>

      <View style={styles.inputRow}>
        <TextInput
          placeholder={editingId ? 'Editar tarefa...' : 'Adicionar nova tarefa...'}
          value={title}
          onChangeText={setTitle}
          onSubmitEditing={editingId ? saveEdit : addTodo}
          style={styles.input}
          returnKeyType="done"
        />
        <TouchableOpacity onPress={editingId ? saveEdit : addTodo} style={styles.addBtn}>
          <Text style={styles.addBtnText}>{editingId ? 'Salvar' : 'Adicionar'}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.filtersRow}>
        <FilterButton label="Todas" active={filter === 'all'} onPress={() => setFilter('all')} />
        <FilterButton label="Ativas" active={filter === 'active'} onPress={() => setFilter('active')} />
        <FilterButton label="Concluídas" active={filter === 'completed'} onPress={() => setFilter('completed')} />
        <TouchableOpacity onPress={clearCompleted} style={styles.clearBtn}>
          <Text style={styles.clearText}>Limpar concluídas</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={filteredTodos}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={<Text style={styles.emptyText}>Sem tarefas</Text>}
      />
    </View>
  );
}

import FilterButton from '../components/FilterButton';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 64,
    paddingHorizontal: 16,
    backgroundColor: '#000000',
  },
  header: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 12,
    color: '#22C55E',
    textAlign: 'center',
  },
  inputRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  input: {
    flex: 1,
    backgroundColor: '#0A0A0A',
    borderWidth: 1,
    borderColor: '#16A34A',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: '#F8FAFC',
  },
  addBtn: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#16A34A',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtnText: {
    color: '#000000',
    fontWeight: '700',
  },
  filtersRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
    flexWrap: 'wrap',
  },
  clearBtn: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#052e13',
    borderWidth: 1,
    borderColor: '#16A34A',
  },
  clearText: {
    color: '#86EFAC',
    fontWeight: '600',
  },
  listContent: {
    paddingVertical: 12,
  },
  todoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0A0A0A',
    borderWidth: 1,
    borderColor: '#16A34A',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
    marginBottom: 10,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#16A34A',
    marginRight: 12,
  },
  checkboxDone: {
    backgroundColor: '#22C55E',
    borderColor: '#22C55E',
  },
  todoTextWrap: {
    flex: 1,
  },
  todoText: {
    fontSize: 16,
    color: '#F8FAFC',
  },
  todoTextDone: {
    color: '#6EE7B7',
    textDecorationLine: 'line-through',
  },
  deleteBtn: {
    marginLeft: 12,
    paddingHorizontal: 8,
    paddingVertical: 6,
    backgroundColor: '#3f0b0b',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#ef4444',
  },
  deleteText: {
    color: '#FF6B6B',
    fontWeight: '700',
  },
  emptyText: {
    textAlign: 'center',
    color: '#A7F3D0',
    marginTop: 24,
  },
});


