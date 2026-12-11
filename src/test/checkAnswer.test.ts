import { describe, expect, it } from 'vitest'
import { matches } from '../engine/checkAnswer'

describe('matches', () => {
  it('ignore la casse, les espaces et la ponctuation finale', () => {
    expect(matches('  my name IS karim ', ['My name is Karim.'])).toBe(true)
  })
  it('accepte les apostrophes typographiques', () => {
    expect(matches('I’m not ready', ["I'm not ready."])).toBe(true)
  })
  it('contractions ↔ formes longues', () => {
    expect(matches("I'm hungry", ['I am hungry.'])).toBe(true)
    expect(matches('They are not French', ['They aren’t French.'])).toBe(true)
    expect(matches("she's gone", ['She has gone.'])).toBe(true)
    expect(matches("it's cold", ['It is cold.'])).toBe(true)
    expect(matches("can't", ['cannot'])).toBe(true)
    expect(matches("won't go", ['will not go'])).toBe(true)
    expect(matches("we'd left", ['we had left'])).toBe(true)
  })
  it('refuse les mauvaises réponses', () => {
    expect(matches('He are my brother', ['He is my brother.'])).toBe(false)
    expect(matches('', ['anything'])).toBe(false)
    expect(matches('goed', ['went'])).toBe(false)
  })
  it('ne confond pas le possessif', () => {
    expect(matches("Kate's car", ["Kate's car"])).toBe(true)
  })
})
