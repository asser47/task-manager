import React, { useState, useRef } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
  Keyboard,
  Animated,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { Priority } from '../types/Task';

/**
 * Props for TaskInput component
 */
interface TaskInputProps {
  onAddTask: (text: string, priority: Priority) => void;
}

/**
 * Priority option definition
 */
interface PriorityOption {
  value: Priority;
  label: string;
  emoji: string;
}

const priorityOptions: PriorityOption[] = [
  { value: 'low', label: 'Low', emoji: '🟢' },
  { value: 'medium', label: 'Med', emoji: '🟡' },
  { value: 'high', label: 'High', emoji: '🔴' },
];

/**
 * TaskInput Component
 * Modern input field with floating label effect and priority selector
 */
const TaskInput: React.FC<TaskInputProps> = ({ onAddTask }) => {
  const [taskText, setTaskText] = useState('');
  const [selectedPriority, setSelectedPriority] = useState<Priority>('medium');
  const [isFocused, setIsFocused] = useState(false);
  const { colors } = useTheme();
  const scaleAnim = useRef(new Animated.Value(1)).current;

  /**
   * Get priority color based on selected priority
   */
  const getPriorityColor = (priority: Priority) => {
    switch (priority) {
      case 'low':
        return colors.priorityLow;
      case 'medium':
        return colors.priorityMedium;
      case 'high':
        return colors.priorityHigh;
    }
  };

  const getPriorityLightColor = (priority: Priority) => {
    switch (priority) {
      case 'low':
        return colors.priorityLowLight;
      case 'medium':
        return colors.priorityMediumLight;
      case 'high':
        return colors.priorityHighLight;
    }
  };

  /**
   * Handle adding a new task with animation
   */
  const handleAddTask = () => {
    const trimmedText = taskText.trim();
    if (trimmedText) {
      // Button press animation
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 0.95,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 100,
          useNativeDriver: true,
        }),
      ]).start();

      onAddTask(trimmedText, selectedPriority);
      setTaskText('');
      setSelectedPriority('medium');
      Keyboard.dismiss();
    }
  };

  const hasText = taskText.length > 0;

  return (
    <View style={styles.container}>
      {/* Priority Selector */}
      <View style={styles.priorityContainer}>
        <Text style={[styles.priorityLabel, { color: colors.textSecondary }]}>
          Priority:
        </Text>
        <View style={styles.priorityButtons}>
          {priorityOptions.map((option) => (
            <TouchableOpacity
              key={option.value}
              style={[
                styles.priorityButton,
                {
                  backgroundColor:
                    selectedPriority === option.value
                      ? getPriorityLightColor(option.value)
                      : colors.backgroundSecondary,
                  borderColor:
                    selectedPriority === option.value
                      ? getPriorityColor(option.value)
                      : 'transparent',
                },
              ]}
              onPress={() => setSelectedPriority(option.value)}
              activeOpacity={0.7}
            >
              <Text style={styles.priorityEmoji}>{option.emoji}</Text>
              <Text
                style={[
                  styles.priorityButtonText,
                  {
                    color:
                      selectedPriority === option.value
                        ? getPriorityColor(option.value)
                        : colors.textSecondary,
                  },
                ]}
              >
                {option.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Input Field */}
      <View
        style={[
          styles.inputWrapper,
          {
            backgroundColor: colors.surface,
            borderColor: isFocused ? colors.primary : colors.border,
            shadowColor: colors.shadow,
          },
          isFocused && styles.inputWrapperFocused,
        ]}
      >
        <View style={styles.inputIcon}>
          <Text style={{ fontSize: 18 }}>✏️</Text>
        </View>
        <TextInput
          style={[
            styles.input,
            { color: colors.text },
          ]}
          placeholder="What needs to be done?"
          placeholderTextColor={colors.textTertiary}
          value={taskText}
          onChangeText={setTaskText}
          onSubmitEditing={handleAddTask}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          returnKeyType="done"
        />
        <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
          <TouchableOpacity
            style={[
              styles.addButton,
              {
                backgroundColor: hasText ? colors.primary : colors.backgroundSecondary,
              },
            ]}
            onPress={handleAddTask}
            activeOpacity={0.8}
            disabled={!hasText}
          >
            <Text style={[
              styles.addButtonText,
              { color: hasText ? '#FFFFFF' : colors.textTertiary }
            ]}>
              +
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  priorityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  priorityLabel: {
    fontSize: 13,
    fontWeight: '600',
    marginRight: 12,
  },
  priorityButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  priorityButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 2,
    gap: 4,
  },
  priorityEmoji: {
    fontSize: 12,
  },
  priorityButtonText: {
    fontSize: 13,
    fontWeight: '600',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    borderWidth: 2,
    paddingLeft: 16,
    paddingRight: 6,
    paddingVertical: 6,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  inputWrapperFocused: {
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    height: 48,
    fontSize: 16,
    fontWeight: '500',
  },
  addButton: {
    width: 48,
    height: 48,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    fontSize: 28,
    fontWeight: '400',
    marginTop: -2,
  },
});

export default TaskInput;
