import { render } from '@threlte/test'
import { tick } from 'svelte'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import Resize from '../Resize.svelte'

describe('<Resize>', () => {
  beforeEach(() => {
    vi.spyOn(window, 'stop').mockImplementation(() => {})
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  const runFrames = async (advance: () => void) => {
    for (let i = 0; i < 5; i++) {
      await tick()
      advance()
    }
  }

  it('resizes once, not on every frame', async () => {
    const onresize = vi.fn()
    const { advance } = render(Resize, { props: { onresize } })
    await runFrames(advance)
    expect(onresize).toHaveBeenCalledOnce()
  })

  it('does not call window.stop', async () => {
    const { advance } = render(Resize)
    await runFrames(advance)
    expect(window.stop).not.toHaveBeenCalled()
  })

  it('resizes again when axis changes', async () => {
    const onresize = vi.fn()
    const { advance, rerender } = render(Resize, { props: { onresize, axis: 'x' } })
    await runFrames(advance)
    onresize.mockClear()

    await rerender({ axis: 'y' })
    await runFrames(advance)
    expect(onresize).toHaveBeenCalledOnce()
  })
})
