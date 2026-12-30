import assert from 'node:assert/strict'
import { test } from 'node:test'
import { fetchCharacters } from './rickAndMortyApi.js'

const MORTY = { info: { count: 1, pages: 1 }, results: [{ id: 2, name: 'Morty Smith' }] }

// Replaces the network: every call gets this answer
function answerWith(t, body, status = 200) {
  return t.mock.method(globalThis, 'fetch', async () => new Response(JSON.stringify(body), { status }))
}

const search = (changes) => fetchCharacters({ name: '', page: 1, signal: new AbortController().signal, ...changes })

test('asks for the page and the name, and gives the characters', async (t) => {
  const fetch = answerWith(t, MORTY)

  assert.deepEqual(await search({ name: 'morty & co', page: 2 }), MORTY)
  assert.equal(String(fetch.mock.calls[0].arguments[0]),
    'https://rickandmortyapi.com/api/character?page=2&name=morty+%26+co')
})

test('does not send the name when the search is empty', async (t) => {
  const fetch = answerWith(t, MORTY)

  await search()

  assert.equal(String(fetch.mock.calls[0].arguments[0]), 'https://rickandmortyapi.com/api/character?page=1')
})

test('a name that nobody has is an empty list, not an error', async (t) => {
  answerWith(t, { error: 'There is nothing here' }, 404)

  assert.deepEqual(await search({ name: 'nobody' }), { info: { count: 0, pages: 0 }, results: [] })
})

test('any other answer of the API is an error', async (t) => {
  for (const status of [429, 500]) {
    answerWith(t, {}, status)
    await assert.rejects(search(), /Could not load characters/)
  }
})

test('the page can cancel the request, and it also ends after 10 seconds', async (t) => {
  const timeout = new AbortController()
  const limit = t.mock.method(AbortSignal, 'timeout', () => timeout.signal)
  const fetch = answerWith(t, MORTY)
  const page = new AbortController()

  await search({ signal: page.signal })
  await search()
  const [first, second] = fetch.mock.calls.map((call) => call.arguments[1].signal)
  assert.equal(limit.mock.calls[0].arguments[0], 10_000)

  page.abort()
  assert.deepEqual([first.aborted, second.aborted], [true, false])
  timeout.abort()
  assert.equal(second.aborted, true)
})
