import { Search } from 'lucide-react'
import styles from './SearchField.module.scss'

interface SearchFieldProps {
  /** Read out instead of a visible label, e.g. "Search words". */
  label: string
  placeholder: string
  value: string
  onChange: (value: string) => void
}

/** The search box of a list toolbar. */
export function SearchField({ label, placeholder, value, onChange }: SearchFieldProps) {
  return (
    <label className={styles.search}>
      <Search aria-hidden />
      <span className="visually-hidden">{label}</span>
      <input
        type="search"
        value={value}
        placeholder={placeholder}
        enterKeyHint="search"
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  )
}
