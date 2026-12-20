import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'

/**
 * The add-word form: opened by an Add button, or once by the dashboard's quick action
 * (/vocabulary?add=1). `key` changes per opening, so the form starts empty each time.
 */
export function useAddWordDialog() {
  const [params, setParams] = useSearchParams()
  const [open, setOpen] = useState(() => params.get('add') === '1')
  const [key, setKey] = useState(0)

  // Opened from the link: drop the flag from the URL, so a refresh doesn't reopen it.
  useEffect(() => {
    if (params.get('add') !== '1') return
    setParams(
      (prev) => {
        prev.delete('add')
        return prev
      },
      { replace: true },
    )
  }, [params, setParams])

  return {
    open,
    key,
    openAdd: () => {
      setKey((k) => k + 1)
      setOpen(true)
    },
    close: () => setOpen(false),
  }
}
