// Replaces the old CDN pattern (`<script src="unpkg.com/lucide">` +
// `if (window.lucide) lucide.createIcons()`) with a proper npm import.
// Call refreshIcons() anywhere the original code called lucide.createIcons().
import { createIcons, icons } from 'lucide';

export function refreshIcons() {
  createIcons({ icons });
}
