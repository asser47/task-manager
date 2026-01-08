import React, { useState } from 'react';
import { View, FlatList, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { Task, Priority } from '../types/Task';
import TaskItem from './TaskItem';

/**
 * Filter type for tasks
 */
type FilterType = 'all' | 'active' | 'completed';

/**
 * Props for TaskList component
 */
interface TaskListProps {
  tasks: Task[];
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
  onChangePriority?: (id: string, priority: Priority) => void;
}

/**
 * Filter tab definition
 */
interface FilterTab {
  key: FilterType;
  label: string;
  emoji: string;
}

const filterTabs: FilterTab[] = [
  { key: 'all', label: 'All', emoji: '📋' },
  { key: 'active', label: 'Active', emoji: '⏳' },
  { key: 'completed', label: 'Done', emoji: '✅' },
];

/**
 * TaskList Component
 * Modern scrollable list with filter tabs and beautiful empty state
 */
const TaskList: React.FC<TaskListProps> = ({
  tasks,
  onToggleComplete,
  onDelete,
  onChangePriority,
}) => {
  const { colors } = useTheme();
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  /**
   * Filter tasks based on active filter
   */
  const getFilteredTasks = () => {
    switch (activeFilter) {
      case 'active':
        return tasks.filter((t) => !t.completed);
      case 'completed':
        return tasks.filter((t) => t.completed);
      default:
        return tasks;
    }
  };

  /**
   * Get count for each filter type
   */
  const getCounts = () => ({
    all: tasks.length,
    active: tasks.filter((t) => !t.completed).length,
    completed: tasks.filter((t) => t.completed).length,
  });

  const counts = getCounts();
  const filteredTasks = getFilteredTasks();

  // Sort tasks: by priority (high first), then incomplete before complete
  const sortedTasks = [...filteredTasks].sort((a, b) => {
    // First, sort by completion status
    if (a.completed !== b.completed) {
      return a.completed ? 1 : -1;
    }
    // Then sort by priority (high > medium > low)
    const priorityOrder: Record<Priority, number> = { high: 0, medium: 1, low: 2 };
    return priorityOrder[a.priority] - priorityOrder[b.priority];
  });

  /**
   * Render filter tabs
   */
  const renderFilterTabs = () => (
    <View style={styles.filterContainer}>
      {filterTabs.map((tab) => {
        const isActive = activeFilter === tab.key;
        const count = counts[tab.key];
        return (
          <TouchableOpacity
            key={tab.key}
            style={[
              styles.filterTab,
              {
                backgroundColor: isActive ? colors.primaryLight : colors.backgroundSecondary,
                borderColor: isActive ? colors.primary : 'transparent',
              },
            ]}
            onPress={() => setActiveFilter(tab.key)}
            activeOpacity={0.7}
          >
            <Text style={styles.filterEmoji}>{tab.emoji}</Text>
            <Text
              style={[
                styles.filterLabel,
                { color: isActive ? colors.primary : colors.textSecondary },
              ]}
            >
              {tab.label}
            </Text>
            <View
              style={[
                styles.filterCount,
                {
                  backgroundColor: isActive ? colors.primary : colors.border,
                },
              ]}
            >
              <Text
                style={[
                  styles.filterCountText,
                  { color: isActive ? '#FFFFFF' : colors.textSecondary },
                ]}
              >
                {count}
              </Text>
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );

  /**
   * Render beautiful empty state
   */
  const renderEmptyState = () => {
    const emptyMessages: Record<FilterType, { icon: string; title: string; subtitle: string }> = {
      all: {
        icon: '📝',
        title: 'No tasks yet',
        subtitle: 'Start by adding your first task above.\nStay organized and productive!',
      },
      active: {
        icon: '🎉',
        title: 'All caught up!',
        subtitle: 'No active tasks remaining.\nGreat job staying on top of things!',
      },
      completed: {
        icon: '📭',
        title: 'No completed tasks',
        subtitle: 'Completed tasks will appear here.\nStart checking off your to-dos!',
      },
    };

    const message = emptyMessages[activeFilter];

    return (
      <View style={styles.emptyContainer}>
        <View style={[styles.emptyIconContainer, { backgroundColor: colors.primaryLight }]}>
          <Text style={styles.emptyIcon}>{message.icon}</Text>
        </View>
        <Text style={[styles.emptyTitle, { color: colors.text }]}>
          {message.title}
        </Text>
        <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
          {message.subtitle}
        </Text>
      </View>
    );
  };

  /**
   * Render individual task item
   */
  const renderItem = ({ item }: { item: Task }) => (
    <TaskItem
      task={item}
      onToggleComplete={onToggleComplete}
      onDelete={onDelete}
      onChangePriority={onChangePriority}
    />
  );

  return (
    <View style={styles.container}>
      {/* Filter Tabs - Show only if there are tasks */}
      {tasks.length > 0 && renderFilterTabs()}

      {/* Task List */}
      <FlatList
        data={sortedTasks}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={renderEmptyState}
        contentContainerStyle={sortedTasks.length === 0 ? styles.emptyList : styles.list}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 10,
  },
  filterTab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 14,
    borderWidth: 2,
    gap: 6,
  },
  filterEmoji: {
    fontSize: 14,
  },
  filterLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
  filterCount: {
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  filterCountText: {
    fontSize: 11,
    fontWeight: '700',
  },
  list: {
    paddingBottom: 40,
  },
  emptyList: {
    flex: 1,
    justifyContent: 'center',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 48,
    marginTop: -60,
  },
  emptyIconContainer: {
    width: 100,
    height: 100,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  emptyIcon: {
    fontSize: 48,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 12,
    textAlign: 'center',
    letterSpacing: -0.3,
  },
  emptySubtitle: {
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 24,
    fontWeight: '400',
  },
  separator: {
    height: 2,
  },
});

export default TaskList;
