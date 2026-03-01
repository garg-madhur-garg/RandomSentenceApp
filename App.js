import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
  const [sentences, setSentences] = useState([]);
  const [newSentence, setNewSentence] = useState('');
  const [randomSentence, setRandomSentence] = useState('');
  const [editingSentence, setEditingSentence] = useState(null);
  const [editText, setEditText] = useState('');

  // Load sentences from AsyncStorage on app launch
  useEffect(() => {
    const loadSentences = async () => {
      try {
        const storedSentences = await AsyncStorage.getItem('sentences');
        if (storedSentences) {
          setSentences(JSON.parse(storedSentences));
        }
      } catch (error) {
        console.error('Error loading sentences:', error);
      }
    };
    loadSentences();
  }, []);

  // Save sentences to AsyncStorage whenever they change
  useEffect(() => {
    const saveSentences = async () => {
      try {
        await AsyncStorage.setItem('sentences', JSON.stringify(sentences));
      } catch (error) {
        console.error('Error saving sentences:', error);
      }
    };
    saveSentences();
  }, [sentences]);

  const addSentence = () => {
    if (newSentence.trim() !== '') {
      setSentences([...sentences, newSentence.trim()]);
      setNewSentence('');
    }
  };

  const generateRandomSentence = () => {
    if (sentences.length > 0) {
      const randomIndex = Math.floor(Math.random() * sentences.length);
      setRandomSentence(sentences[randomIndex]);
    }
  };

  const deleteSentence = (index) => {
    const updatedSentences = sentences.filter((_, i) => i !== index);
    setSentences(updatedSentences);
  };

  const startEditing = (index) => {
    setEditingSentence(index);
    setEditText(sentences[index]);
  };

  const saveEditedSentence = () => {
    const updatedSentences = [...sentences];
    updatedSentences[editingSentence] = editText.trim();
    setSentences(updatedSentences);
    setEditingSentence(null);
    setEditText('');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : null}
    >
      <Text style={styles.header}>Sentence Generator</Text>

      {/* Generate Random Sentence Container */}
      <View style={styles.randomSentenceContainer}>
        <Text style={styles.sentence}>
          {randomSentence || 'Click below to generate a random sentence from a list of sentences'}
        </Text>
        <TouchableOpacity style={styles.button} onPress={generateRandomSentence}>
          <Text style={styles.buttonText}>Generate Random Sentence</Text>
        </TouchableOpacity>
      </View>

      {/* Add Sentence Container */}
      <View style={styles.addSentenceContainer}>
        <TextInput
          style={styles.input}
          placeholder="Add a new sentence"
          value={newSentence}
          onChangeText={setNewSentence}
        />
        <TouchableOpacity style={styles.addButton} onPress={addSentence}>
          <Text style={styles.addButtonText}>Add Sentence</Text>
        </TouchableOpacity>
      </View>

      {/* Sentences List */}
      <ScrollView style={styles.listContainer}>
        {sentences.map((sentence, index) => (
          <View key={index} style={styles.sentenceCard}>
            <Text style={styles.sentenceText}>{sentence}</Text>
            <View style={styles.buttonContainer}>
              <TouchableOpacity
                style={styles.editButton}
                onPress={() => startEditing(index)}
              >
                <Text style={styles.editText}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => deleteSentence(index)}
              >
                <Text style={styles.deleteText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Edit Sentence Container */}
      {editingSentence !== null && (
        <View style={styles.editContainer}>
          <TextInput
            style={styles.input}
            placeholder="Edit the sentence"
            value={editText}
            onChangeText={setEditText}
          />
          <TouchableOpacity
            style={styles.saveButton}
            onPress={saveEditedSentence}
          >
            <Text style={styles.saveButtonText}>Save</Text>
          </TouchableOpacity>
        </View>
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingTop: 1,
    backgroundColor: '#f1f3f6',
    paddingHorizontal: 10,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#3f51b5',
    textAlign: 'center',
    marginBottom: 15,
    marginTop: 1,
  },
  randomSentenceContainer: {
    backgroundColor: '#ffffff',
    paddingVertical: 50,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginBottom: 15,
    width: '95%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  sentence: {
    fontSize: 20,
    textAlign: 'center',
    marginBottom: 10,
    color: '#333',
    fontStyle: 'italic',
  },
  input: {
    width: '100%',
    height: 40,
    borderColor: '#3f51b5',
    borderWidth: 1,
    paddingLeft: 12,
    borderRadius: 30,
    backgroundColor: '#fff',
    fontSize: 16,
    marginBottom: 10,
    elevation: 1,
  },
  addSentenceContainer: {
    backgroundColor: '#ffffff',
    paddingVertical: 35,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginBottom: 15,
    width: '95%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  button: {
    backgroundColor: '#3f51b5',
    paddingVertical: 6,
    paddingHorizontal: 18,
    borderRadius: 30,
    marginBottom: 1,
    width: '100%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  addButton: {
    backgroundColor: '#4caf50',
    paddingVertical: 6,
    paddingHorizontal: 20,
    borderRadius: 30,
    marginBottom: 10,
    width: '100%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  listContainer: {
    flex: 1,
    width: '95%',
    paddingBottom: 20,
  },
  sentenceCard: {
    backgroundColor: '#ffffff',
    padding: 10,
    borderRadius: 8,
    marginBottom: 2,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },
  sentenceText: {
    fontSize: 12,
    color: '#333',
    width: '70%',
  },
  buttonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  editButton: {
    backgroundColor: '#ff9800',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 6,
    marginRight: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  editText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  deleteButton: {
    backgroundColor: '#f44336',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  deleteText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  editContainer: {
    marginTop: 20,
    width: '100%',
    padding: 15,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  saveButton: {
    backgroundColor: '#2196f3',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 30,
    marginTop: 20,
    width: '100%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
});
// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   ScrollView,
//   StyleSheet,
//   KeyboardAvoidingView,
//   Platform,
// } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// export default function App() {
//   const [sentences, setSentences] = useState([]);
//   const [newSentence, setNewSentence] = useState('');
//   const [randomSentence, setRandomSentence] = useState('');
//   const [editingSentence, setEditingSentence] = useState(null);
//   const [editText, setEditText] = useState('');
//   const [searchQuery, setSearchQuery] = useState('');

//   const filteredSentences = sentences.filter((sentence) =>
//     sentence.toLowerCase().includes(searchQuery.toLowerCase())
//   );

//   useEffect(() => {
//     const loadSentences = async () => {
//       try {
//         const storedSentences = await AsyncStorage.getItem('sentences');
//         if (storedSentences) {
//           setSentences(JSON.parse(storedSentences));
//         }
//       } catch (error) {
//         console.error('Error loading sentences:', error);
//       }
//     };
//     loadSentences();
//   }, []);

//   useEffect(() => {
//     const saveSentences = async () => {
//       try {
//         await AsyncStorage.setItem('sentences', JSON.stringify(sentences));
//       } catch (error) {
//         console.error('Error saving sentences:', error);
//       }
//     };
//     saveSentences();
//   }, [sentences]);

//   const addSentence = () => {
//     if (newSentence.trim() !== '') {
//       setSentences([...sentences, newSentence.trim()]);
//       setNewSentence('');
//     }
//   };

//   const generateRandomSentence = () => {
//     if (sentences.length > 0) {
//       const randomIndex = Math.floor(Math.random() * sentences.length);
//       setRandomSentence(sentences[randomIndex]);
//     }
//   };

//   const deleteSentence = (index) => {
//     const updatedSentences = sentences.filter((_, i) => i !== index);
//     setSentences(updatedSentences);
//   };

//   const startEditing = (index) => {
//     setEditingSentence(index);
//     setEditText(sentences[index]);
//   };

//   const saveEditedSentence = () => {
//     const updatedSentences = [...sentences];
//     updatedSentences[editingSentence] = editText.trim();
//     setSentences(updatedSentences);
//     setEditingSentence(null);
//     setEditText('');
//   };

//   return (
//     <KeyboardAvoidingView
//       style={styles.container}
//       behavior={Platform.OS === 'ios' ? 'padding' : null}
//     >
//       <Text style={styles.header}>Sentence Generator</Text>

//       {/* Search Bar */}
//       <TextInput
//         style={styles.searchBar}
//         placeholder="Search sentences"
//         value={searchQuery}
//         onChangeText={setSearchQuery}
//       />

//       {/* Generate Random Sentence Container */}
//       <View style={styles.randomSentenceContainer}>
//         <Text style={styles.sentence}>
//           {randomSentence || 'Click below to generate a random sentence from a list of sentences'}
//         </Text>
//         <TouchableOpacity style={styles.button} onPress={generateRandomSentence}>
//           <Text style={styles.buttonText}>Generate Random Sentence</Text>
//         </TouchableOpacity>
//       </View>

//       {/* Add Sentence Container */}
//       <View style={styles.addSentenceContainer}>
//         <TextInput
//           style={styles.input}
//           placeholder="Add a new sentence"
//           value={newSentence}
//           onChangeText={setNewSentence}
//         />
//         <TouchableOpacity style={styles.addButton} onPress={addSentence}>
//           <Text style={styles.addButtonText}>Add Sentence</Text>
//         </TouchableOpacity>
//       </View>

//       {/* Sentences List */}
//       <ScrollView style={styles.listContainer}>
//         {filteredSentences.map((sentence, index) => (
//           <View key={index} style={styles.sentenceCard}>
//             <Text style={styles.sentenceText}>{sentence}</Text>
//             <View style={styles.buttonContainer}>
//               <TouchableOpacity
//                 style={styles.editButton}
//                 onPress={() => startEditing(index)}
//               >
//                 <Text style={styles.editText}>Edit</Text>
//               </TouchableOpacity>
//               <TouchableOpacity
//                 style={styles.deleteButton}
//                 onPress={() => deleteSentence(index)}
//               >
//                 <Text style={styles.deleteText}>Delete</Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//         ))}
//       </ScrollView>

//       {/* Edit Sentence Container */}
//       {editingSentence !== null && (
//         <View style={styles.editContainer}>
//           <TextInput
//             style={styles.input}
//             placeholder="Edit the sentence"
//             value={editText}
//             onChangeText={setEditText}
//           />
//           <TouchableOpacity
//             style={styles.saveButton}
//             onPress={saveEditedSentence}
//           >
//             <Text style={styles.saveButtonText}>Save</Text>
//           </TouchableOpacity>
//         </View>
//       )}
//     </KeyboardAvoidingView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'flex-start',
//     alignItems: 'center',
//     paddingTop: 50,
//     backgroundColor: '#f1f3f6',
//     paddingHorizontal: 10,
//   },
//   header: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     color: '#3f51b5',
//     textAlign: 'center',
//     marginBottom: 20,
//   },
//   searchBar: {
//     width: '90%',
//     height: 40,
//     borderColor: '#bbb',
//     borderWidth: 1,
//     paddingHorizontal: 10,
//     borderRadius: 20,
//     backgroundColor: '#fff',
//     marginBottom: 15,
//     fontSize: 14,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 3,
//     elevation: 3,
//   },
//   randomSentenceContainer: {
//     backgroundColor: '#ffffff',
//     paddingVertical: 50,
//     paddingHorizontal: 20,
//     borderRadius: 8,
//     marginBottom: 20,
//     width: '90%',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 3,
//     elevation: 3,
//   },
//   sentence: {
//     fontSize: 20,
//     textAlign: 'center',
//     marginBottom: 10,
//     color: '#333',
//     fontStyle: 'italic',
//   },
//   input: {
//     width: '100%',
//     height: 40,
//     borderColor: '#3f51b5',
//     borderWidth: 1,
//     paddingLeft: 12,
//     borderRadius: 30,
//     backgroundColor: '#fff',
//     fontSize: 14,
//     marginBottom: 10,
//     elevation: 1,
//   },
//   addSentenceContainer: {
//     backgroundColor: '#ffffff',
//     paddingVertical: 35,
//     paddingHorizontal: 20,
//     borderRadius: 8,
//     marginBottom: 15,
//     width: '90%',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 3,
//     elevation: 3,
//   },
//   button: {
//     backgroundColor: '#3f51b5',
//     paddingVertical: 6,
//     paddingHorizontal: 18,
//     borderRadius: 30,
//     marginBottom: 10,
//     width: '100%',
//     alignItems: 'center',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.2,
//     shadowRadius: 6,
//     elevation: 4,
//   },
//   buttonText: {
//     color: '#fff',
//     fontSize: 14,
//     fontWeight: 'bold',
//   },
//   addButton: {
//     backgroundColor: '#4caf50',
//     paddingVertical: 6,
//     paddingHorizontal: 20,
//     borderRadius: 30,
//     marginBottom: 10,
//     width: '100%',
//     alignItems: 'center',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.2,
//     shadowRadius: 6,
//     elevation: 4,
//   },
//   addButtonText: {
//     color: '#fff',
//     fontSize: 14,
//     fontWeight: 'bold',
//   },
//   listContainer: {
//     flex: 1,
//     width: '100%',
//     paddingBottom: 20,
//   },
//   sentenceCard: {
//     backgroundColor: '#ffffff',
//     padding: 10,
//     borderRadius: 8,
//     marginBottom: 8,
//     elevation: 4,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     width: '100%',
//   },
//   sentenceText: {
//     fontSize: 12,
//     color: '#333',
//     width: '70%',
//   },
//   buttonContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   editButton: {
//     backgroundColor: '#ff9800',
//     paddingVertical: 4,
//     paddingHorizontal: 12,
//     borderRadius: 6,
//     marginRight: 8,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 3,
//     elevation: 3,
//   },
//   editText: {
//     color: '#fff',
//     fontSize: 10,
//     fontWeight: 'bold',
//   },
//   deleteButton: {
//     backgroundColor: '#f44336',
//     paddingVertical: 4,
//     paddingHorizontal: 14,
//     borderRadius: 6,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 3,
//     elevation: 3,
//   },
//   deleteText: {
//     color: '#fff',
//     fontSize: 10,
//     fontWeight: 'bold',
//   },
//   editContainer: {
//     marginTop: 20,
//     width: '100%',
//     padding: 15,
//     backgroundColor: '#ffffff',
//     borderRadius: 8,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 3,
//     elevation: 3,
//   },
//   saveButton: {
//     backgroundColor: '#2196f3',
//     paddingVertical: 6,
//     paddingHorizontal: 20,
//     borderRadius: 6,
//     marginTop: 10,
//     alignSelf: 'center',
//   },
//   saveButtonText: {
//     color: '#fff',
//     fontWeight: 'bold',
//     fontSize: 14,
//   },
// });
