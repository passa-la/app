import assert from 'node:assert/strict'
import { test } from 'node:test'
import { message } from '../src/core/request.ts'

test('pede a cidade com o nome limpo', () => {
    assert.equal(message('  Caruaru, PE '), 'Oi! Quero o passa lá? em Caruaru, PE.')
})

test('recusa cidade vazia', () => {
    assert.equal(message('   '), null)
})
