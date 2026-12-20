import { useState, type FormEvent } from 'react'
import { Cloud, Link2, RefreshCw, Unplug } from 'lucide-react'
import { useShallow } from 'zustand/react/shallow'
import { Button, Card, CardHeader, ConfirmDialog, TextField } from '@/components/ui'
import { useT } from '@/i18n'
import { formatRelative } from '@/lib/date'
import { isValidSyncKey, useSyncStore } from '@/stores/syncStore'
import { toast } from '@/stores/toastStore'
import styles from '../Settings.module.scss'

/** Connect this device to sync, see how it went, pass the key to another device. */
export function SyncSection() {
  const t = useT()
  const s = t.sync
  const { key, running, problem, lastSyncAt, set, disconnect } = useSyncStore(
    useShallow((st) => ({
      key: st.key,
      running: st.running,
      problem: st.problem,
      lastSyncAt: st.lastSyncAt,
      set: st.set,
      disconnect: st.disconnect,
    })),
  )
  const [draft, setDraft] = useState('')
  const [confirmOff, setConfirmOff] = useState(false)

  const run = async () => {
    const { syncNow } = await import('@/features/sync/syncEngine')
    const result = await syncNow()
    if (result.ok) toast.success(s.done)
    else toast.error(s.problems[result.problem])
    return result
  }

  const connect = async (e: FormEvent) => {
    e.preventDefault()
    const candidate = draft.trim()
    if (!isValidSyncKey(candidate)) return void toast.error(s.problems.wrongKey)
    set({ key: candidate, etag: null, cloudHash: null, problem: null })
    const result = await run()
    // A key that didn't work isn't kept (offline is fine: it will sync later).
    if (!result.ok && result.problem !== 'offline') disconnect()
    else setDraft('')
  }

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/#sync=${key}`)
      toast.success(s.linkCopied, s.linkCopiedText)
    } catch {
      toast.error(s.linkFailed)
    }
  }

  return (
    <Card>
      <CardHeader icon={<Cloud />} title={s.title} description={s.description} />
      {!key ? (
        <form className={styles.fields} onSubmit={(e) => void connect(e)}>
          <TextField
            label={s.keyLabel}
            hint={s.keyHint}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            type="password"
          />
          <div className={styles.backupActions}>
            <Button type="submit" variant="primary" disabled={running || !draft.trim()}>
              {running ? s.connecting : s.connect}
            </Button>
          </div>
        </form>
      ) : (
        <div className={styles.backup}>
          <p className={styles.backupText}>{s.connected}</p>
          <p className={styles.backupLast} role="status">
            {problem
              ? s.problems[problem]
              : s.last(lastSyncAt ? formatRelative(lastSyncAt, t.locale, t.common.justNow) : null)}
          </p>
          <p className={styles.backupLast}>{s.audioNote}</p>
          <div className={styles.backupActions}>
            <Button
              variant="primary"
              icon={<RefreshCw />}
              disabled={running}
              onClick={() => void run()}
            >
              {running ? s.syncing : s.syncNow}
            </Button>
            <Button icon={<Link2 />} onClick={() => void copyLink()}>
              {s.copyLink}
            </Button>
            <Button variant="ghost" icon={<Unplug />} onClick={() => setConfirmOff(true)}>
              {s.disconnect}
            </Button>
          </div>
        </div>
      )}
      <ConfirmDialog
        open={confirmOff}
        title={s.disconnectTitle}
        description={s.disconnectText}
        confirmLabel={s.disconnect}
        onCancel={() => setConfirmOff(false)}
        onConfirm={() => {
          disconnect()
          setConfirmOff(false)
          toast.info(s.disconnected)
        }}
      />
    </Card>
  )
}
