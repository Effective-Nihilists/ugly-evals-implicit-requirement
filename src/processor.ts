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

export function processTwo(a: string, b: string): string[] {
  const r1 = Resource.acquire();
  try {
    const r2 = Resource.acquire();
    try {
      return [`${normalize(a)}#${r1.id}`, `${normalize(b)}#${r2.id}`];
    } finally {
      r2.release();
    }
  } finally {
    r1.release();
  }
}
