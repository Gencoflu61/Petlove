import { useState, useEffect } from 'react';
import Select from 'react-select';
import { getFilterOptions } from '../../services/api';
import SearchField from '../common/SearchField';
import styles from './NoticesFilters.module.css';

export default function NoticesFilters({ filters, onFilterChange, onReset }) {
  const [options, setOptions] = useState({
    categories: [],
    sexes: [],
    species: [],
    cities: []
  });
  const [loading, setLoading] = useState(true);

  // Filtre seçeneklerini yükle
  useEffect(() => {
    loadFilterOptions();
  }, []);

  const loadFilterOptions = async () => {
    const result = await getFilterOptions();
    if (result.success) {
      setOptions({
        categories: result.categories.map(cat => ({ value: cat, label: cat })),
        sexes: result.sexes.map(sex => ({ value: sex, label: sex === 'male' ? 'Erkek' : 'Dişi' })),
        species: result.species.map(spec => ({ value: spec, label: spec })),
        cities: result.cities.map(city => ({ value: city, label: city }))
      });
    }
    setLoading(false);
  };

  const handleSelectChange = (field, value) => {
    onFilterChange({ ...filters, [field]: value?.value || '' });
  };

  const handleSortChange = (sortBy) => {
    onFilterChange({ ...filters, sortBy });
  };

  if (loading) return <div className={styles.loading}>Loading filters...</div>;

  return (
    <div className={styles.filtersContainer}>
      <div className={styles.filtersRow}>
        {/* Kategori Seçimi */}
        <div className={styles.filterGroup}>
          <label>Category</label>
          <Select
            options={options.categories}
            value={options.categories.find(c => c.value === filters.category)}
            onChange={(val) => handleSelectChange('category', val)}
            placeholder="All categories"
            isClearable
            className={styles.select}
          />
        </div>

        {/* Cinsiyet Seçimi */}
        <div className={styles.filterGroup}>
          <label>Gender</label>
          <Select
            options={options.sexes}
            value={options.sexes.find(s => s.value === filters.sex)}
            onChange={(val) => handleSelectChange('sex', val)}
            placeholder="All genders"
            isClearable
            className={styles.select}
          />
        </div>

        {/* Tür Seçimi */}
        <div className={styles.filterGroup}>
          <label>Species</label>
          <Select
            options={options.species}
            value={options.species.find(s => s.value === filters.species)}
            onChange={(val) => handleSelectChange('species', val)}
            placeholder="All species"
            isClearable
            className={styles.select}
          />
        </div>

        {/* Şehir Seçimi */}
        <div className={styles.filterGroup}>
          <label>City</label>
          <Select
            options={options.cities}
            value={options.cities.find(c => c.value === filters.city)}
            onChange={(val) => handleSelectChange('city', val)}
            placeholder="All cities"
            isClearable
            className={styles.select}
          />
        </div>
      </div>

      <div className={styles.filtersRow}>
        {/* Sıralama Radyo Butonları */}
        <div className={styles.sortGroup}>
          <label>Sort by:</label>
          <div className={styles.radioGroup}>
            <label className={styles.radioLabel}>
              <input
                type="radio"
                name="sortBy"
                value="popular"
                checked={filters.sortBy === 'popular'}
                onChange={() => handleSortChange('popular')}
              />
              Most Popular
            </label>
            <label className={styles.radioLabel}>
              <input
                type="radio"
                name="sortBy"
                value="price"
                checked={filters.sortBy === 'price'}
                onChange={() => handleSortChange('price')}
              />
              Price
            </label>
          </div>
        </div>

        {/* Reset Butonu */}
        <button onClick={onReset} className={styles.resetBtn}>
          Reset Filters
        </button>
      </div>
    </div>
  );
}