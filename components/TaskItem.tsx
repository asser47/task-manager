import React, { useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Pressable,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { Task, Priority } from '../types/Task';

/**
 * Props for TaskItem component
 */
interface TaskItemProps {
  task: Task;
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
  onChangePriority?: (id: string, priority: Priority) => void;
}

/**
 * TaskItem Component
 * Modern task card with priority indicator and smooth animations
 */
const TaskItem: React.FC<TaskItemProps> = ({
  task,
  onToggleComplete,
  onDelete,
  onChangePriority,
}) => {
  const { colors } = useTheme();
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const checkScaleAnim = useRef(new Animated.Value(1)).current;

  /**
   * Get priority color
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

  const getPriorityLabel = (priority: Priority) => {
    switch (priority) {
      case 'low':
        return 'Low';
      case 'medium':
        return 'Med';
      case 'high':
        return 'High';
    }
  };

  const getPriorityEmoji = (priority: Priority) => {
    switch (priority) {
      case 'low':
        return '🟢';
      case 'medium':
        return '🟡';
      case 'high':
        return '🔴';
    }
  };

  /**
   * Animate card on press
   */
  const animatePress = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.98,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  /**
   * Animate checkbox with bounce effect
   */
  const animateCheck = () => {
    Animated.sequence([
      Animated.timing(checkScaleAnim, {
        toValue: 1.2,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.spring(checkScaleAnim, {
        toValue: 1,
        friction: 4,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleToggle = () => {
    animatePress();
    animateCheck();
    onToggleComplete(task.id);
  };

  const handleDelete = () => {
    onDelete(task.id);
  };

  /**
   * Cycle through priorities on long press
   */
  const handleLongPress = () => {
    if (onChangePriority && !task.completed) {
      const priorities: Priority[] = ['low', 'medium', 'high'];
      const currentIndex = priorities.indexOf(task.priority);
      const nextPriority = priorities[(currentIndex + 1) % priorities.length];
      onChangePriority(task.id, nextPriority);
    }
  };

  // Format the creation time
  const formatTime = (date: Date) => {
    const now = new Date();
    const taskDate = new Date(date);
    const diffMs = now.getTime() - taskDate.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return taskDate.toLocaleDateString();
  };

  const priorityColor = getPriorityColor(task.priority);

  return (
    <Animated.View
      style={[
        styles.container,
        {
          backgroundColor: colors.surface,
          shadowColor: colors.shadow,
          transform: [{ scale: scaleAnim }],
        },
      ]}
    >
      {/* Priority indicator bar on left */}
      <View
        style={[
          styles.priorityBar,
          { backgroundColor: task.completed ? colors.success : priorityColor },
        ]}
      />

      <Pressable
        style={styles.content}
        onPress={handleToggle}
        onLongPress={handleLongPress}
        delayLongPress={300}
      >
        {/* Custom Checkbox */}
        <Animated.View
          style={[
            styles.checkbox,
            {
              borderColor: task.completed ? colors.success : colors.border,
              backgroundColor: task.completed ? colors.success : 'transparent',
              transform: [{ scale: checkScaleAnim }],
            },
          ]}
        >
          {task.completed && (
            <Text style={styles.checkmark}>✓</Text>
          )}
        </Animated.View>

        {/* Task Content */}
        <View style={styles.textContainer}>
          <View style={styles.taskHeader}>
            <Text
              style={[
                styles.taskText,
                {
                  color: task.completed ? colors.textTertiary : colors.text,
                  textDecorationLine: task.completed ? 'line-through' : 'none',
                },
              ]}
              numberOfLines={2}
            >
              {task.text}
            </Text>
          </View>
          <View style={styles.taskMeta}>
            {/* Priority Badge */}
            {!task.completed && (
              <View
                style={[
                  styles.priorityBadge,
                  { backgroundColor: getPriorityLightColor(task.priority) },
                ]}
              >
                <Text style={styles.priorityEmoji}>{getPriorityEmoji(task.priority)}</Text>
                <Text style={[styles.priorityText, { color: priorityColor }]}>
                  {getPriorityLabel(task.priority)}
                </Text>
              </View>
            )}
            <Text style={[styles.timeText, { color: colors.textTertiary }]}>
              {formatTime(task.createdAt)}
            </Text>
          </View>
        </View>

        {/* Delete Button */}
        <TouchableOpacity
          style={[
            styles.deleteButton,
            { backgroundColor: colors.dangerLight },
          ]}
          onPress={handleDelete}
          activeOpacity={0.7}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Text style={[styles.deleteIcon, { color: colors.danger }]}>×</Text>
        </TouchableOpacity>
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
    marginVertical: 6,
    borderRadius: 20,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
    overflow: 'hidden',
    flexDirection: 'row',
  },
  priorityBar: {
    width: 4,
    borderTopLeftRadius: 20,
    borderBottomLeftRadius: 20,
  },
  content: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  checkbox: {
    width: 26,
    height: 26,
    borderRadius: 8,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  textContainer: {
    flex: 1,
    marginRight: 12,
  },
  taskHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  taskText: {
    fontSize: 16,
    fontWeight: '500',
    lineHeight: 22,
    letterSpacing: 0.1,
    flex: 1,
  },
  taskMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    gap: 8,
  },
  priorityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    gap: 4,
  },
  priorityEmoji: {
    fontSize: 10,
  },
  priorityText: {
    fontSize: 11,
    fontWeight: '600',
  },
  timeText: {
    fontSize: 12,
    fontWeight: '400',
  },
  deleteButton: {
    width: 36,
    height: 36,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteIcon: {
    fontSize: 24,
    fontWeight: '300',
    marginTop: -2,
  },
});

export default TaskItem;
