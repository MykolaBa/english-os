import { useId, type FormEvent, type ReactNode } from 'react'
import { useT } from '@/i18n'
import { Button } from './Button'
import { Dialog } from './Dialog'
import styles from './FormDialog.module.scss'

interface FormDialogProps {
  open: boolean
  onClose: () => void
  onSubmit: (e: FormEvent<HTMLFormElement>) => void
  title: string
  description?: ReactNode
  /** The submit button: "Save", "Save changes"… */
  submitLabel: string
  /** True while saving: the submit button waits. */
  busy?: boolean
  size?: 'sm' | 'md' | 'lg'
  children: ReactNode
}

/**
 * A dialog holding one form: the fields, then Cancel and a submit button in the footer.
 * Enter in a field submits; the form checks its own fields (`noValidate`).
 */
export function FormDialog({
  open,
  onClose,
  onSubmit,
  title,
  description,
  submitLabel,
  busy = false,
  size,
  children,
}: FormDialogProps) {
  const formId = useId()
  const t = useT()
  return (
    <Dialog
      open={open}
      onClose={onClose}
      size={size}
      title={title}
      description={description}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            {t.common.cancel}
          </Button>
          <Button variant="primary" type="submit" form={formId} disabled={busy}>
            {submitLabel}
          </Button>
        </>
      }
    >
      <form id={formId} className={styles.form} onSubmit={onSubmit} noValidate>
        {children}
      </form>
    </Dialog>
  )
}
