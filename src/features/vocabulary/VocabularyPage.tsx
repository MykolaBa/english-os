import { useDeferredValue, useMemo, useState } from 'react'
import { BookOpen, Download, Plus, Upload } from 'lucide-react'
import { Button, Card, EmptyState, NoResults, PageHeader, Skeleton } from '@/components/ui'
import { useT } from '@/i18n'
import type { Collection } from '@/lib/db/types'
import { CollectionBar } from './components/CollectionBar'
import { CollectionFormDialog } from './components/CollectionFormDialog'
import { DeleteCollectionDialog } from './components/DeleteCollectionDialog'
import { ExportDialog } from './components/ExportDialog'
import { ImportDialog } from './components/ImportDialog'
import { VocabularyToolbar } from './components/VocabularyToolbar'
import { WordFormDialog } from './components/WordFormDialog'
import { WordList } from './components/WordList'
import { countByCollection, filterWords, sortWords } from './filters'
import { useCollections, useWords } from './hooks'
import { useAddWordDialog } from './useAddWordDialog'
import { useWordFilters } from './useWordFilters'
import styles from './Vocabulary.module.scss'

export default function VocabularyPage() {
  const t = useT()
  const v = t.vocabulary
  const words = useWords()
  const collections = useCollections()
  const { filters, update, clear } = useWordFilters()
  const add = useAddWordDialog()
  const [collectionOpen, setCollectionOpen] = useState(false)
  const [importOpen, setImportOpen] = useState(false)
  const [exportOpen, setExportOpen] = useState(false)
  const [toDelete, setToDelete] = useState<Collection | null>(null)

  // Typing stays responsive: filtering re-runs with the deferred query.
  const query = useDeferredValue(filters.query)
  const { collectionId, status, level, favoritesOnly, sort } = filters
  // Depends on the filter values, not the `filters` object (a new one on every keystroke),
  // so the list is recomputed only with the deferred query.
  const visible = useMemo(
    () =>
      words
        ? sortWords(
            filterWords(words, { query, collectionId, status, level, favoritesOnly, sort }),
            sort,
          )
        : [],
    [words, query, collectionId, status, level, favoritesOnly, sort],
  )

  const counts = useMemo(() => countByCollection(words ?? []), [words])

  const loading = !words || !collections
  const total = words?.length ?? 0

  return (
    <>
      <PageHeader
        title={v.title}
        description={words ? v.subtitle(total) : undefined}
        actions={
          <>
            <Button variant="ghost" icon={<Upload />} onClick={() => setImportOpen(true)}>
              {t.transfer.import}
            </Button>
            {total > 0 && (
              <Button variant="ghost" icon={<Download />} onClick={() => setExportOpen(true)}>
                {t.transfer.export}
              </Button>
            )}
            <Button variant="primary" icon={<Plus />} onClick={add.openAdd}>
              {v.addWord}
            </Button>
          </>
        }
      />

      {loading ? (
        <Skeleton height={480} />
      ) : total === 0 ? (
        <Card padding="lg">
          <EmptyState
            icon={<BookOpen />}
            title={v.emptyTitle}
            description={v.emptyText}
            action={
              <Button variant="primary" icon={<Plus />} onClick={add.openAdd}>
                {v.addWord}
              </Button>
            }
          />
        </Card>
      ) : (
        <>
          <CollectionBar
            collections={collections}
            counts={counts}
            total={total}
            selectedId={filters.collectionId}
            onSelect={(collectionId) => update({ collectionId })}
            onCreate={() => setCollectionOpen(true)}
            onDelete={setToDelete}
          />
          <VocabularyToolbar filters={filters} onChange={update} onClear={clear} />
          <p className={styles.resultCount} aria-live="polite">
            {v.results(visible.length, total)}
          </p>
          {visible.length === 0 ? (
            <NoResults onClear={clear} title={v.noResultsTitle} description={v.noResultsText} />
          ) : (
            <WordList
              key={[query, collectionId, status, level, favoritesOnly, sort].join('|')}
              words={visible}
            />
          )}
        </>
      )}

      {collections && (
        <WordFormDialog
          key={add.key}
          open={add.open}
          onClose={add.close}
          collections={collections}
          defaultCollectionId={filters.collectionId}
        />
      )}
      {importOpen && <ImportDialog open onClose={() => setImportOpen(false)} />}
      {exportOpen && words && collections && (
        <ExportDialog
          open
          onClose={() => setExportOpen(false)}
          all={words}
          visible={visible}
          collections={collections}
        />
      )}
      {collectionOpen && (
        <CollectionFormDialog
          open
          onClose={() => setCollectionOpen(false)}
          onCreated={(c) => update({ collectionId: c.id })}
        />
      )}
      <DeleteCollectionDialog
        collection={toDelete}
        onClose={() => setToDelete(null)}
        onDeleted={() => update({ collectionId: null })}
      />
    </>
  )
}
