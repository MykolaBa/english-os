import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useSettings } from '@/stores/settingsStore'
import { useDocumentSync } from './useDocumentSync'

const root = document.documentElement
const themeColor = () => document.querySelector('meta[name="theme-color"]')?.getAttribute('content')

/** Stands in for the device's light/dark setting. */
function fakeDevice() {
  const listeners = new Set<() => void>()
  vi.stubGlobal('matchMedia', () => ({
    addEventListener: (_: string, fn: () => void) => listeners.add(fn),
    removeEventListener: (_: string, fn: () => void) => listeners.delete(fn),
  }))
  return { listeners, change: () => listeners.forEach((fn) => fn()) }
}

describe('useDocumentSync', () => {
  beforeEach(() => {
    document.head.innerHTML = '<meta name="theme-color" content="#000000" />'
    // Stands in for the theme's token: jsdom doesn't load the stylesheet.
    root.style.setProperty('--bg', '#131628')
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    root.removeAttribute('style')
    act(() => useSettings.setState(useSettings.getInitialState()))
  })

  it('puts the theme and the language on <html> and colours the browser bar', () => {
    fakeDevice()
    act(() => useSettings.setState({ theme: 'dark', uiLanguage: 'uk' }))
    renderHook(() => useDocumentSync())
    expect(root.dataset.theme).toBe('dark')
    expect(root.lang).toBe('uk')
    expect(themeColor()).toBe('#131628')

    root.style.setProperty('--bg', '#f4f0e6')
    act(() => useSettings.setState({ theme: 'light' }))
    expect(root.dataset.theme).toBe('light')
    expect(themeColor()).toBe('#f4f0e6')
  })

  it('follows the device only while the theme is "system"', () => {
    const device = fakeDevice()
    act(() => useSettings.setState({ theme: 'system' }))
    const { unmount } = renderHook(() => useDocumentSync())
    expect(themeColor()).toBe('#131628')

    root.style.setProperty('--bg', '#f4f0e6')
    device.change()
    expect(themeColor()).toBe('#f4f0e6')

    act(() => useSettings.setState({ theme: 'dark' }))
    expect(device.listeners.size).toBe(0)

    act(() => useSettings.setState({ theme: 'system' }))
    expect(device.listeners.size).toBe(1)
    unmount()
    expect(device.listeners.size).toBe(0)
  })
})
