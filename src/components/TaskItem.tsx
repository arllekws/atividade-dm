import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Feather, AntDesign } from '@expo/vector-icons';

interface TaskItemProps {
  text: string;
  onUpdate: () => void;
  onDelete: () => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ text, onUpdate, onDelete }) => {
  return (
    <View style={styles.todo}>
      <Text style={styles.text}>{text}</Text>
      <View style={styles.icons}>
        <TouchableOpacity onPress={onUpdate}>
          <Feather name="edit" size={20} color="#fff" style={styles.icon} />
        </TouchableOpacity>
        <TouchableOpacity onPress={onDelete}>
          <AntDesign name="delete" size={20} color="#fff" style={styles.icon} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  todo: {
    backgroundColor: '#000',
    paddingVertical: 24,
    paddingHorizontal: 32, 
    borderRadius: 5,
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  text: {
    color: '#fff',
    fontSize: 16,
    flexShrink: 1,
  },
  icons: {
    flexDirection: 'row',
    gap: 24,
    marginLeft: 16,
  },
  icon: {
    padding: 2,
  },
});

export default TaskItem;
