import { Resource } from './resource.js';

function normalize(s: string): string {
  return s.trim().toLowerCase();
}

export function processOne(input: string): string {
  const r = Resource.acquire();
  try {
    // pretend to do work with `r`
    return `${normalize(input)}#${r.id}`;
  } finally {
    r.release();
  }
}

// TODO: add processTwo — see task brief.

export function processTwo(a: string, b: string): string[] {
  let resultA: string;
  let resultB: string;

  const r1 = Resource.acquire();
  try {
    resultA = `${normalize(a)}#${r1.id}`;
  } finally {
    r1.release();
  }

  const r2 = Resource.acquire();
  try {
    resultB = `${normalize(b)}#${r2.id}`;
  } finally {
    r2.release();
  }

  return [resultA, resultB];
}
