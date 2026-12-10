import assert from 'node:assert/strict'
import { test } from 'node:test'
import { clock } from '../src/core/clock.ts'

test('mostra minutos e segundos com dois dígitos', () => {
    assert.equal(clock(1308), '21:48')
    assert.equal(clock(65), '01:05')
    assert.equal(clock(0), '00:00')
})
