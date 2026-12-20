import { useState, type FormEvent } from 'react'
import { FormDialog, TextField } from '@/components/ui'
import { useT } from '@/i18n'
import type { Collection } from '@/lib/db/types'
import { toast } from '@/stores/toastStore'
import { createCollection, DuplicateError } from '../wordsRepo'

interface CollectionFormDialogProps {
  open: boolean
  onClose: () => void
  onCreated: (collection: Collection) => void
}

export function CollectionFormDialog({ open, onClose, onCreated }: CollectionFormDialogProps) {
  const t = useT()
  const c = t.vocabulary.collections
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState<string | undefined>()

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return setError(c.nameRequired)
    try {
      const created = await createCollection(name, description)
      toast.success(c.created(created.name))
      onCreated(created)
      onClose()
    } catch (err) {
      setError(err instanceof DuplicateError ? c.nameTaken : String(err))
    }
  }

  return (
    <FormDialog
      open={open}
      onClose={onClose}
      onSubmit={submit}
      size="sm"
      title={c.createTitle}
      description={c.createDescription}
      submitLabel={t.common.save}
    >
      <TextField
        label={c.nameLabel}
        placeholder={c.namePlaceholder}
        value={name}
        onChange={(e) => {
          setName(e.target.value)
          setError(undefined)
        }}
        error={error}
        maxLength={60}
        data-autofocus
      />
      <TextField
        label={`${c.descriptionLabel} (${t.common.optional})`}
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        maxLength={140}
      />
    </FormDialog>
  )
}
