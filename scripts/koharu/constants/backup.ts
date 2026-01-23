/** Backup Type */
export type BackupType = 'full' | 'basic';

/** Manifest App Name */
export const MANIFEST_NAME = 'astro-koharu-backup';

/** Manifest Filename */
export const MANIFEST_FILENAME = 'manifest.json';

/** Backup File Extension */
export const BACKUP_FILE_EXTENSION = '.tar.gz';

/** Temporary Backup Directory Prefix */
export const TEMP_DIR_PREFIX = '.tmp-backup-';

/** Backup Item Configuration */
export interface BackupItem {
  /** Source path (relative to project root) */
  src: string;
  /** Destination path inside backup */
  dest: string;
  /** Display Label */
  label: string;
  /** Is required (included in basic mode) */
  required: boolean;
}

/** Backup Item List */
export const BACKUP_ITEMS: BackupItem[] = [
  {
    src: 'src/content/blog',
    dest: 'content/blog',
    label: 'Blog Posts',
    required: true,
  },
  {
    src: 'config/site.yaml',
    dest: 'config/site.yaml',
    label: 'Site Config',
    required: true,
  },
  {
    src: 'src/pages/about.md',
    dest: 'pages/about.md',
    label: 'About Page',
    required: true,
  },
  { src: 'public/img', dest: 'img', label: 'User Images', required: true },
  { src: '.env', dest: 'env', label: 'Environment Variables', required: true },
  // Extra items for full backup
  {
    src: 'public/favicon.ico',
    dest: 'favicon.ico',
    label: 'Favicon',
    required: false,
  },
  {
    src: 'src/assets/lqips.json',
    dest: 'assets/lqips.json',
    label: 'LQIP Data',
    required: false,
  },
  {
    src: 'src/assets/similarities.json',
    dest: 'assets/similarities.json',
    label: 'Similarity Data',
    required: false,
  },
  {
    src: 'src/assets/summaries.json',
    dest: 'assets/summaries.json',
    label: 'AI Summary Data',
    required: false,
  },
];

/** Restore file map (automatically generated from BACKUP_ITEMS: backup path -> project path) */
export const RESTORE_MAP: Record<string, string> = Object.fromEntries(BACKUP_ITEMS.map((item) => [item.dest, item.src]));
