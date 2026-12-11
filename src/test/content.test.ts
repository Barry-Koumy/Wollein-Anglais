import { describe, expect, it } from 'vitest'
import { ALL_READINGS, ALL_UNITS, contentErrors } from '../content/all'
import { MANIFEST } from '../content/reading/manifest'
import { hasUnit } from '../content'
import { unitId } from '../content/schema'
import { LEVELS } from '../content/syllabus'
import { PLACEMENT } from '../content/placement'
import { IRREGULAR_VERBS } from '../content/appendix/irregular-verbs'
import { expectedAnswer, questionByKey, unitQuestions } from '../engine/questions'
import { matches } from '../engine/checkAnswer'

describe('contenu', () => {
  it('toutes les unités respectent le schéma', () => {
    expect(contentErrors).toEqual([])
    expect(ALL_UNITS.length).toBeGreaterThan(0)
    for (const u of ALL_UNITS) expect(hasUnit(unitId(u.level, u.number))).toBe(true)
  })

  it('le programme a des numéros uniques et continus', () => {
    for (const level of Object.values(LEVELS)) {
      const ns = level.sections.flatMap((s) => s.units.map((u) => u.n))
      expect(ns).toEqual(ns.map((_, i) => i + 1))
    }
  })

  for (const unit of ALL_UNITS) {
    describe(unit.id, () => {
      it('niveau A bilingue, B/C sans français', () => {
        for (const b of unit.lesson) expect(Boolean(b.fr)).toBe(unit.level === 'A')
        if (unit.level === 'A') {
          expect(unit.titleEn, 'titleEn').toBeTruthy()
          for (const b of unit.lesson) {
            expect(b.titleEn, `titleEn du bloc « ${b.title} »`).toBeTruthy()
            if (b.table) expect(b.tableEn?.length, `tableEn du bloc « ${b.title} »`).toBe(b.table.length)
          }
        }
        for (const ex of unit.exercises) {
          expect(Boolean(ex.instruction.fr)).toBe(unit.level === 'A')
          if (unit.level !== 'A') expect(ex.type).not.toBe('translate')
        }
      })

      it('chaque item est cohérent et sa réponse attendue est acceptée', () => {
        for (const ex of unit.exercises) {
          if (ex.type === 'gap') {
            for (const it of ex.items) expect(it.prompt.split('___').length - 1, it.prompt).toBe(it.blanks.length)
          }
          if (ex.type === 'choice') {
            for (const it of ex.items) {
              expect(it.answer).toBeLessThan(it.options.length)
              expect(new Set(it.options).size, it.prompt).toBe(it.options.length)
            }
          }
          if (ex.type === 'match') {
            expect(new Set(ex.pairs.map((p) => p[1])).size).toBe(ex.pairs.length)
          }
        }
        for (const q of unitQuestions(unit)) {
          expect(questionByKey(q.key)?.key).toBe(q.key)
          // Mode anglais : toute explication française doit avoir sa version anglaise
          if ('item' in q && q.item.explain && unit.level === 'A') expect(q.item.explainEn, q.item.explain).toBeTruthy()
          if (q.kind === 'correct' || q.kind === 'transform' || q.kind === 'translate') {
            expect(matches(expectedAnswer(q), q.item.answers)).toBe(true)
          }
          if (q.kind === 'correct') {
            // la phrase de départ doit vraiment être fausse
            expect(matches(q.item.prompt, q.item.answers), q.item.prompt).toBe(false)
          }
        }
      })

      it('le contenu est substantiel', () => {
        expect(unit.lesson.length).toBeGreaterThanOrEqual(2)
        expect(unit.exercises.length).toBeGreaterThanOrEqual(5)
        expect(unitQuestions(unit).length).toBeGreaterThanOrEqual(25)
      })
    })
  }

  it('test de niveau valide', () => {
    for (const q of PLACEMENT) expect(q.answer).toBeLessThan(q.options.length)
    expect(PLACEMENT.length).toBe(40)
  })

  it('textes de lecture valides', () => {
    const READINGS = ALL_READINGS
    expect(new Set(READINGS.map((r) => r.id)).size).toBe(READINGS.length)
    for (const level of ['A', 'B', 'C'] as const)
      expect(READINGS.filter((r) => r.level === level).length, `lectures ${level}`).toBeGreaterThanOrEqual(100)
    const range = { A: [100, 220], B: [200, 420], C: [300, 650] } as const
    // Les 10 premiers textes (écrits à la main, fichiers r01) sont plus courts.
    const legacy = new Set(MANIFEST.filter((m) => m.file.endsWith('/r01.ts')).map((m) => m.id))
    for (const r of READINGS) {
      expect(r.id.startsWith(r.level + '-'), r.id).toBe(true)
      const words = r.text.split(/\s+/).filter(Boolean).length
      if (!legacy.has(r.id)) expect(words, `${r.id} : ${words} mots`).toBeGreaterThanOrEqual(range[r.level][0])
      expect(words, `${r.id} : ${words} mots`).toBeLessThanOrEqual(range[r.level][1])
      expect(r.questions.length, r.id).toBeGreaterThanOrEqual(3)
      expect(Boolean(r.glossary), r.id).toBe(r.level === 'A')
      if (r.level !== 'A') expect(r.titleFr, r.id).toBeUndefined()
      for (const q of r.questions) {
        expect(q.answer, `${r.id} ${q.prompt}`).toBeLessThan(q.options.length)
        expect(new Set(q.options).size, `${r.id} ${q.prompt}`).toBe(q.options.length)
      }
    }
  })

  it('le manifeste des lectures est à jour', () => {
    expect(MANIFEST.map((m) => m.id).sort()).toEqual(ALL_READINGS.map((r) => r.id).sort())
  })

  it('pas de texte mal encodé (mojibake)', () => {
    const bad = /Ã|â€/
    for (const u of ALL_UNITS) expect(bad.test(JSON.stringify(u)), u.id).toBe(false)
    for (const r of ALL_READINGS) expect(bad.test(JSON.stringify(r)), r.id).toBe(false)
  })

  it('verbes irréguliers sans doublon', () => {
    expect(new Set(IRREGULAR_VERBS.map((v) => v[0])).size).toBe(IRREGULAR_VERBS.length)
  })
})
