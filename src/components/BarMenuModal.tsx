import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, FlatList, SafeAreaView } from 'react-native';
import { X, GlassWater, Award, Tag } from 'lucide-react-native';
import { theme } from '../theme/tokens';
import { Bar, Cocktail } from '../data/mockData';

interface BarMenuModalProps {
  visible: boolean;
  bar: Bar | null;
  cocktails: Cocktail[];
  onClose: () => void;
}

export const BarMenuModal: React.FC<BarMenuModalProps> = ({ visible, bar, cocktails, onClose }) => {
  if (!bar) return null;

  const renderCocktailItem = ({ item }: { item: Cocktail }) => (
    <View style={styles.menuItem}>
      <View style={styles.itemHeader}>
        <View style={styles.nameRow}>
          <Text style={styles.cocktailName}>{item.name}</Text>
          {item.type === 'SPECIAL' && (
            <View style={styles.specialBadge}>
              <Award size={10} color={theme.colors.bgBase} />
              <Text style={styles.specialBadgeText}>House Special</Text>
            </View>
          )}
        </View>
        <Text style={styles.priceText}>{item.price ? `$${item.price} AUD` : 'M/P'}</Text>
      </View>

      {item.description && <Text style={styles.description}>{item.description}</Text>}

      {item.ingredients && item.ingredients.length > 0 && (
        <View style={styles.ingredientsRow}>
          <GlassWater size={12} color={theme.colors.accentPrimary} />
          <Text style={styles.ingredientsText}>{item.ingredients.join(' • ')}</Text>
        </View>
      )}
    </View>
  );

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose}>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <View>
            <Text style={styles.barTitle}>{bar.name}</Text>
            <Text style={styles.barSubtitle}>Cocktail Menu & House Specials</Text>
          </View>
          <TouchableOpacity style={styles.closeButton} onPress={onClose} activeOpacity={0.8}>
            <X size={20} color={theme.colors.textPrimary} />
          </TouchableOpacity>
        </View>

        <FlatList
          data={cocktails}
          keyExtractor={(item) => item.id}
          renderItem={renderCocktailItem}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No cocktails available for this bar yet.</Text>
            </View>
          }
        />
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.bgBase,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: theme.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  barTitle: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.sizes.heading,
    fontFamily: theme.typography.headingFont,
  },
  barSubtitle: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.sizes.caption,
    marginTop: 2,
  },
  closeButton: {
    padding: theme.spacing.xs,
    backgroundColor: theme.colors.bgSurface,
    borderRadius: theme.borderRadius.pill,
  },
  listContent: {
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  menuItem: {
    backgroundColor: theme.colors.bgSurface,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.xs,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  cocktailName: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.sizes.bodyLg,
    fontFamily: theme.typography.headingFont,
  },
  specialBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.accentPrimary,
    paddingHorizontal: theme.spacing.xs,
    paddingVertical: 2,
    borderRadius: theme.borderRadius.sm,
    gap: 3,
  },
  specialBadgeText: {
    color: theme.colors.bgBase,
    fontSize: 10,
    fontWeight: '700',
  },
  priceText: {
    color: theme.colors.accentPrimary,
    fontSize: theme.typography.sizes.body,
    fontWeight: '700',
  },
  description: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.sizes.body,
    lineHeight: 20,
    marginVertical: theme.spacing.xs,
  },
  ingredientsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
    marginTop: theme.spacing.xs,
  },
  ingredientsText: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.sizes.caption,
  },
  emptyContainer: {
    padding: theme.spacing.hero,
    alignItems: 'center',
  },
  emptyText: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.sizes.body,
  },
});
