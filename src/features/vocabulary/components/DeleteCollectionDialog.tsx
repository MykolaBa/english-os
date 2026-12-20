import { ConfirmDialog } from '@/components/ui'
import { useT } from '@/i18n'
import type { Collection } from '@/lib/db/types'
import { toast } from '@/stores/toastStore'
import { deleteCollection } from '../wordsRepo'

interface DeleteCollectionDialogProps {
  /** The collection to delete; null keeps the dialog closed. */
  collection: Collection | null
  onClose: () => void
  onDeleted: () => void
}

/** Asks before deleting a collection; its words stay in the vocabulary. */
export function DeleteCollectionDialog({
  collection,
  onClose,
  onDeleted,
}: DeleteCollectionDialogProps) {
  const t = useT()
  const c = t.vocabulary.collections
  return (
    <ConfirmDialog
      open={collection !== null}
      title={collection ? c.deleteTitle(collection.name) : ''}
      description={c.deleteText}
      confirmLabel={t.common.delete}
      danger
      onCancel={onClose}
      onConfirm={async () => {
        if (!collection) return
        try {
          await deleteCollection(collection.id)
          onDeleted()
          onClose()
          toast.success(c.deleted)
        } catch (err) {
          toast.error(t.errors.title, String(err))
        }
      }}
    />
  )
}
