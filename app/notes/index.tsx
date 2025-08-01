import { useState } from 'react';
import { FlatList, Modal, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

interface Note {
  id: string;
  title: string;
  content: string;
}

const NotesScreen = () => {
  const [notes, setNotes] = useState<Note[]>([
    {
      id: '1',
      title: 'Note 1',
      content: 'This is the first note',
    },
    {
      id: '2',
      title: 'Note 2',
      content: 'This is the second note',
    },
    {
      id: '3',
      title: 'Note 3',
      content: 'This is the third note',
    },
  ]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [newNoteTitle, setNewNoteTitle] = useState('');
  const [newNoteContent, setNewNoteContent] = useState('');

  const handleAddNote = () => {
    if (!newNoteTitle.trim() || !newNoteContent.trim()) return;

    const newNoteId = Date.now().toString();
    setNotes((prevNotes) => [...prevNotes, { id: newNoteId, title: newNoteTitle, content: newNoteContent }]);

    setIsModalVisible(false);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    handleFormReset();
  };

  const handleFormReset = () => {
    setNewNoteTitle('');
    setNewNoteContent('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Notes</Text>

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.noteItemContainer}>
            <Text>{item.id}</Text>
            <Text style={styles.noteTitle}>{item.title}</Text>
            <Text style={styles.noteContent}>{item.content}</Text>
          </View>
        )}
      />

      <TouchableOpacity style={styles.addNoteButton} onPress={() => setIsModalVisible(true)}>
        <Text style={styles.addNoteButtonText}>Add Note</Text>
      </TouchableOpacity>

      {/* Modal */}
      <Modal visible={isModalVisible} animationType="slide" transparent onRequestClose={handleCancel} onDismiss={handleFormReset}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add New Note</Text>
            <TextInput
              style={styles.modalTitleInput}
              placeholder="Title"
              placeholderTextColor="#666"
              value={newNoteTitle}
              onChangeText={(text) => setNewNoteTitle(text)}
            />

            <TextInput
              style={styles.modalContentInput}
              placeholder="Content"
              placeholderTextColor="#666"
              value={newNoteContent}
              multiline
              onChangeText={(text) => setNewNoteContent(text)}
            />

            <View style={styles.modalButtonsContainer}>
              <TouchableOpacity style={styles.modalCancelButton} onPress={handleCancel}>
                <Text style={styles.modalCancelButtonText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.modalAddButton} onPress={handleAddNote}>
                <Text style={styles.modalAddButtonText}>Add</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default NotesScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  noteItemContainer: {
    backgroundColor: '#f0f0f0',
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
  },
  noteTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  noteContent: {
    fontSize: 14,
  },
  addNoteButton: {
    backgroundColor: '#003366',
    position: 'absolute',
    bottom: 32,
    right: 16,
    left: 16,
    paddingVertical: 12,
    borderRadius: 8,
  },
  addNoteButtonText: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    width: '80%',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  modalTitleInput: {
    fontSize: 16,
    padding: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    marginBottom: 16,
  },
  modalContentInput: {
    fontSize: 14,
    padding: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    marginBottom: 16,
    height: 100,
  },
  modalButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  modalCancelButton: {
    backgroundColor: '#f4511e',
    padding: 8,
    borderRadius: 8,
    flex: 1,
  },
  modalCancelButtonText: {
    color: '#fff',
    textAlign: 'center',
  },
  modalAddButton: {
    backgroundColor: '#003366',
    padding: 8,
    borderRadius: 8,
    flex: 1,
  },
  modalAddButtonText: {
    color: '#fff',
    textAlign: 'center',
  },
});
