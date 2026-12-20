import '@testing-library/jest-dom/vitest'
import 'fake-indexeddb/auto'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

// Unmount rendered components between tests (automatic only with `globals: true`).
afterEach(() => cleanup())

window.scrollTo = () => {}
Element.prototype.scrollIntoView = () => {}

// jsdom has <dialog> but not its modal API; the UI kit's Dialog opens with showModal().
if (!HTMLDialogElement.prototype.showModal) {
  HTMLDialogElement.prototype.showModal = function (this: HTMLDialogElement) {
    this.open = true
  }
  HTMLDialogElement.prototype.close = function (this: HTMLDialogElement) {
    this.open = false
  }
}
