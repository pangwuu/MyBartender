import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, SafeAreaView, Dimensions } from 'react-native';
import MapView, { Marker, PROVIDER_DEFAULT } from 'react-native-maps';
import { Search, MapPin, Star, Filter } from 'lucide-react-native';
import { theme } from '../theme/tokens';
import { Bar, Cocktail } from '../data/mockData';
import { dataService } from '../services/dataService';
import { BarMenuModal } from '../components/BarMenuModal';

const { width, height } = Dimensions.get('window');

const SYDNEY_REGION = {
  latitude: -33.8688,
  longitude: 151.2093,
  latitudeDelta: 0.03,
  longitudeDelta: 0.03,
};

export const DiscoverScreen: React.FC = () => {
  const [bars, setBars] = useState<Bar[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBar, setSelectedBar] = useState<Bar | null>(null);
  const [matchingBarIds, setMatchingBarIds] = useState<string[]>([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedBarCocktails, setSelectedBarCocktails] = useState<Cocktail[]>([]);

  useEffect(() => {
    loadBars();
  }, []);

  const loadBars = async () => {
    const loadedBars = await dataService.getBars();
    setBars(loadedBars);
    if (loadedBars.length > 0) {
      setSelectedBar(loadedBars[0]);
    }
  };

  const handleSearch = async (text: string) => {
    setSearchQuery(text);
    if (!text.trim()) {
      setMatchingBarIds([]);
      return;
    }
    const matchedCocktails = await dataService.searchCocktails(text);
    const matchedBarIds = matchedCocktails.map(c => c.barId);
    
    // Also match bar names directly
    const barNameMatches = bars.filter(b => b.name.toLowerCase().includes(text.toLowerCase())).map(b => b.id);
    const combinedIds = Array.from(new Set([...matchedBarIds, ...barNameMatches]));
    
    setMatchingBarIds(combinedIds);

    // If there is a single clear match, select it
    if (combinedIds.length > 0) {
      const match = bars.find(b => b.id === combinedIds[0]);
      if (match) setSelectedBar(match);
    }
  };

  const handleOpenMenu = async () => {
    if (!selectedBar) return;
    const cocktails = await dataService.getCocktailsForBar(selectedBar.id);
    setSelectedBarCocktails(cocktails);
    setIsMenuOpen(true);
  };

  return (
    <View style={styles.container}>
      {/* Map View */}
      <MapView
        style={styles.map}
        initialRegion={SYDNEY_REGION}
        provider={PROVIDER_DEFAULT}
        userInterfaceStyle="dark"
      >
        {bars.map((bar) => {
          const isMatch = matchingBarIds.includes(bar.id);
          const isSelected = selectedBar?.id === bar.id;
          return (
            <Marker
              key={bar.id}
              coordinate={{ latitude: bar.latitude, longitude: bar.longitude }}
              onPress={() => setSelectedBar(bar)}
            >
              <View
                style={[
                  styles.marker,
                  isMatch && styles.markerMatch,
                  isSelected && styles.markerSelected,
                ]}
              >
                <MapPin
                  size={isSelected ? 22 : 18}
                  color={isMatch || isSelected ? theme.colors.bgBase : theme.colors.textPrimary}
                />
              </View>
            </Marker>
          );
        })}
      </MapView>

      {/* Floating Header & Search */}
      <SafeAreaView style={styles.headerSafeArea}>
        <View style={styles.searchContainer}>
          <Search size={20} color={theme.colors.textSecondary} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search cocktail or bar (e.g. Negroni, Maybe Sammy)..."
            placeholderTextColor={theme.colors.textSecondary}
            value={searchQuery}
            onChangeText={handleSearch}
          />
          <TouchableOpacity style={styles.filterButton} activeOpacity={0.8}>
            <Filter size={18} color={theme.colors.accentPrimary} />
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      {/* Selected Bar Bottom Sheet Card */}
      {selectedBar && (
        <View style={styles.sheetContainer}>
          <View style={styles.dragHandle} />
          <View style={styles.sheetHeader}>
            <View style={{ flex: 1 }}>
              <Text style={styles.barName}>{selectedBar.name}</Text>
              <Text style={styles.barAddress}>{selectedBar.address}</Text>
            </View>
            {selectedBar.externalRating && (
              <View style={styles.ratingBadge}>
                <Star size={14} color={theme.colors.accentPrimary} fill={theme.colors.accentPrimary} />
                <Text style={styles.ratingText}>{selectedBar.externalRating}</Text>
              </View>
            )}
          </View>

          {selectedBar.vibeTags && selectedBar.vibeTags.length > 0 && (
            <View style={styles.tagRow}>
              {selectedBar.vibeTags.map((tag, idx) => (
                <View key={idx} style={styles.tag}>
                  <Text style={styles.tagText}>{tag}</Text>
                </View>
              ))}
            </View>
          )}

          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.primaryButton} onPress={handleOpenMenu} activeOpacity={0.8}>
              <Text style={styles.primaryButtonText}>View Menu & Cocktails</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Bar Menu Modal */}
      <BarMenuModal
        visible={isMenuOpen}
        bar={selectedBar}
        cocktails={selectedBarCocktails}
        onClose={() => setIsMenuOpen(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.bgBase,
  },
  map: {
    width,
    height,
  },
  headerSafeArea: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.bgSurface,
    marginHorizontal: theme.spacing.lg,
    marginTop: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    height: 50,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  searchIcon: {
    marginRight: theme.spacing.sm,
  },
  searchInput: {
    flex: 1,
    color: theme.colors.textPrimary,
    fontSize: theme.typography.sizes.body,
  },
  filterButton: {
    padding: theme.spacing.xs,
  },
  marker: {
    backgroundColor: theme.colors.bgSurface,
    padding: 8,
    borderRadius: theme.borderRadius.pill,
    borderWidth: 2,
    borderColor: theme.colors.border,
  },
  markerMatch: {
    backgroundColor: theme.colors.accentPrimary,
    borderColor: theme.colors.accentPrimaryStrong,
  },
  markerSelected: {
    backgroundColor: theme.colors.accentPrimary,
    borderColor: theme.colors.textPrimary,
    transform: [{ scale: 1.2 }],
  },
  sheetContainer: {
    position: 'absolute',
    bottom: 20,
    left: theme.spacing.lg,
    right: theme.spacing.lg,
    backgroundColor: theme.colors.bgSurface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  dragHandle: {
    width: 36,
    height: 4,
    backgroundColor: theme.colors.border,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: theme.spacing.md,
  },
  sheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.sm,
  },
  barName: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.sizes.subhead,
    fontFamily: theme.typography.headingFont,
  },
  barAddress: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.sizes.caption,
    marginTop: 2,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.bgBase,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.sm,
    gap: 4,
  },
  ratingText: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.sizes.caption,
    fontWeight: '700',
  },
  tagRow: {
    flexDirection: 'row',
    gap: theme.spacing.xs,
    marginVertical: theme.spacing.sm,
  },
  tag: {
    backgroundColor: theme.colors.bgBase,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.sm,
  },
  tagText: {
    color: theme.colors.textSecondary,
    fontSize: 11,
  },
  actionRow: {
    marginTop: theme.spacing.sm,
  },
  primaryButton: {
    backgroundColor: theme.colors.accentPrimary,
    borderRadius: theme.borderRadius.md,
    paddingVertical: theme.spacing.md,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: theme.colors.bgBase,
    fontSize: theme.typography.sizes.body,
    fontWeight: '700',
  },
});
