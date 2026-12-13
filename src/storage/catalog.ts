import rawBooks from '../data/books.json'
import type { Book } from '../domain/types'

export const BOOKS: Book[] = rawBooks

export function getBookById(id: string): Book | undefined {
  return BOOKS.find((book) => book.id === id)
}

export const GENRES: string[] = Array.from(
  new Set(BOOKS.flatMap((book) => book.genres)),
).sort((a, b) => a.localeCompare(b, 'ru'))
